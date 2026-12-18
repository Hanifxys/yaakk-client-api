#!/usr/bin/env node
/**
 * Zero-dependency Bruno (OpenCollection .yml & legacy .bru) -> Yaak Export v4 converter.
 * SECURITY: Outputs strictly to local AppData by default (never inside the git repo)
 * and never prints secret values to stdout.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const sourceRoot = process.argv[2] || path.join(process.env.USERPROFILE || ".", "Documents", "01_work", "klik", "api-collections", "bruno");
const outputDir = process.argv[3] || path.join(process.env.APPDATA || ".", "app.yaak.desktop", "bruno-import");
const outputFile = path.join(outputDir, "yaak-bruno-export.json");

const makeId = (prefix) => `${prefix}_${crypto.randomBytes(6).toString("hex")}`;
const now = () => new Date().toISOString().replace("T", " ").slice(0, 19);

function parseYamlValue(raw) {
  let v = raw.trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
    return v.slice(1, -1).replace(/\\"/g, '"').replace(/\\n/g, "\n");
  }
  if (v === "true") return true;
  if (v === "false") return false;
  if (v === "null" || v === "~") return null;
  return v;
}

function parseSimpleYamlRequest(content, fallbackName) {
  const lines = content.split(/\r?\n/);
  let section = "";
  let inHeaders = false;
  let inBodyData = false;
  let bodyLines = [];
  let bodyType = "none";
  let currentHeader = null;

  const req = {
    name: fallbackName,
    type: "http",
    seq: 0,
    method: "GET",
    url: "",
    headers: [],
    body: {},
    bodyType: null,
    description: "",
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const topMatch = line.match(/^([a-zA-Z_][\w-]*):\s*(.*)$/);
    if (topMatch && !line.startsWith(" ")) {
      if (inBodyData && bodyLines.length) {
        req.body = { text: bodyLines.join("\n").trimEnd() };
        inBodyData = false;
        bodyLines = [];
      }
      section = topMatch[1];
      inHeaders = false;
      const rest = topMatch[2].trim();
      if (section === "docs" && rest) req.description = String(parseYamlValue(rest));
      continue;
    }

    if (inBodyData) {
      if (line.match(/^ {0,4}\S/) && !line.startsWith("      ") && !line.startsWith("\t\t")) {
        req.body = { text: bodyLines.join("\n").trimEnd() };
        inBodyData = false;
        bodyLines = [];
      } else {
        bodyLines.push(line.replace(/^ {6}/, ""));
        continue;
      }
    }

    if (section === "info") {
      const m = line.match(/^\s+(name|type|seq):\s*(.+)$/);
      if (m) {
        if (m[1] === "name") req.name = String(parseYamlValue(m[2]));
        if (m[1] === "type") req.type = String(parseYamlValue(m[2]));
        if (m[1] === "seq") req.seq = Number(m[2]) || 0;
      }
    } else if (section === "http") {
      if (line.match(/^\s{2}headers:\s*$/)) {
        inHeaders = true;
        continue;
      }
      if (inHeaders) {
        const hStart = line.match(/^\s{4}-\s*name:\s*(.*)$/);
        if (hStart) {
          currentHeader = { name: String(parseYamlValue(hStart[1])), value: "", enabled: true };
          req.headers.push(currentHeader);
          continue;
        }
        if (currentHeader) {
          const hv = line.match(/^\s{6}value:\s*(.*)$/);
          if (hv) {
            currentHeader.value = String(parseYamlValue(hv[1]));
            continue;
          }
          const hd = line.match(/^\s{6}disabled:\s*(true|false)$/);
          if (hd) {
            currentHeader.enabled = hd[1] !== "true";
            continue;
          }
        }
        if (line.match(/^\s{2}[a-zA-Z_][\w-]*:/)) {
          inHeaders = false;
          currentHeader = null;
        }
      }
      if (!inHeaders) {
        const m = line.match(/^\s{2}(method|url):\s*(.*)$/);
        if (m) {
          if (m[1] === "method") req.method = String(parseYamlValue(m[2])).toUpperCase();
          if (m[1] === "url") req.url = String(parseYamlValue(m[2]));
        }
        const bt = line.match(/^\s{4}type:\s*(.*)$/);
        if (bt) {
          bodyType = String(parseYamlValue(bt[1])).toLowerCase();
          if (bodyType === "json") req.bodyType = "application/json";
          else if (bodyType === "text") req.bodyType = "text/plain";
          else if (bodyType === "xml") req.bodyType = "text/xml";
          else if (bodyType === "form-urlencoded") req.bodyType = "application/x-www-form-urlencoded";
        }
        const bd = line.match(/^\s{4}data:\s*([|>]?-?)\s*(.*)$/);
        if (bd) {
          if (bd[1] && !bd[2]) {
            inBodyData = true;
            bodyLines = [];
          } else if (bd[2]) {
            req.body = { text: String(parseYamlValue(bd[2])) };
          }
        }
      }
    }
  }
  if (inBodyData && bodyLines.length) {
    req.body = { text: bodyLines.join("\n").trimEnd() };
  }
  return req;
}

function parseYamlEnv(content, fallbackName) {
  const lines = content.split(/\r?\n/);
  let envName = fallbackName;
  const vars = [];
  let cur = null;

  for (const line of lines) {
    const nm = line.match(/^name:\s*(.+)$/);
    if (nm) {
      envName = String(parseYamlValue(nm[1]));
      continue;
    }
    const vs = line.match(/^\s*-\s*name:\s*(.*)$/);
    if (vs) {
      cur = { name: String(parseYamlValue(vs[1])), value: "", enabled: true, secret: false };
      vars.push(cur);
      continue;
    }
    if (cur) {
      const vm = line.match(/^\s+value:\s*(.*)$/);
      if (vm) cur.value = String(parseYamlValue(vm[1]));
      const sm = line.match(/^\s+secret:\s*(true|false)$/);
      if (sm) cur.secret = sm[1] === "true";
      const dm = line.match(/^\s+disabled:\s*(true|false)$/);
      if (dm) cur.enabled = dm[1] !== "true";
    }
  }
  return { name: envName, variables: vars };
}

function parseBruEnv(content, fallbackName) {
  const vars = [];
  let mode = "";
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (trimmed === "vars {") { mode = "vars"; continue; }
    if (trimmed === "vars:secret [") { mode = "secret"; continue; }
    if (trimmed === "}" || trimmed === "]") { mode = ""; continue; }
    if (mode === "vars") {
      const m = trimmed.match(/^([~!]?)([^:]+):\s*(.*)$/);
      if (m) {
        vars.push({
          name: m[2].trim(),
          value: m[3].trim(),
          enabled: m[1] !== "~",
          secret: false,
        });
      }
    } else if (mode === "secret") {
      const key = trimmed.replace(/,$/, "").trim();
      if (key) vars.push({ name: key, value: "", enabled: true, secret: true });
    }
  }
  return { name: fallbackName, variables: vars };
}

function parseBruRequest(content, fallbackName) {
  const req = {
    name: fallbackName,
    type: "http",
    seq: 0,
    method: "GET",
    url: "",
    headers: [],
    body: {},
    bodyType: null,
    description: "",
  };
  let block = "";
  const bodyLines = [];
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    const bm = trimmed.match(/^([\w:-]+)\s*\{$/);
    if (bm && !block) { block = bm[1].toLowerCase(); continue; }
    if (trimmed === "}" && block) {
      if (block === "body:json" || block === "body:text" || block === "body:xml") {
        req.body = { text: bodyLines.join("\n") };
        req.bodyType = block === "body:json" ? "application/json" : block === "body:xml" ? "text/xml" : "text/plain";
        bodyLines.length = 0;
      }
      block = "";
      continue;
    }
    if (block === "meta") {
      const nm = trimmed.match(/^name:\s*(.+)$/);
      const sm = trimmed.match(/^seq:\s*(\d+)$/);
      if (nm) req.name = nm[1].trim();
      if (sm) req.seq = Number(sm[1]);
    } else if (["get", "post", "put", "patch", "delete", "head", "options"].includes(block)) {
      req.method = block.toUpperCase();
      const um = trimmed.match(/^url:\s*(.+)$/);
      if (um) req.url = um[1].trim();
    } else if (block === "headers") {
      const hm = trimmed.match(/^([~!]?)([^:]+):\s*(.*)$/);
      if (hm) req.headers.push({ name: hm[2].trim(), value: hm[3].trim(), enabled: hm[1] !== "~" });
    } else if (block.startsWith("body:")) {
      bodyLines.push(line);
    }
  }
  return req;
}

function walkCollection(dir, workspaceId, folderId, resources, stats) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "environments") {
        for (const envFile of fs.readdirSync(fullPath)) {
          const envPath = path.join(fullPath, envFile);
          if (!fs.statSync(envPath).isFile()) continue;
          const content = fs.readFileSync(envPath, "utf8");
          const envName = path.basename(envFile, path.extname(envFile));
          const parsed = envFile.endsWith(".yml") || envFile.endsWith(".yaml")
            ? parseYamlEnv(content, envName)
            : envFile.endsWith(".bru")
              ? parseBruEnv(content, envName)
              : null;
          if (parsed && parsed.variables.length > 0) {
            resources.environments.push({
              model: "environment",
              id: makeId("ev"),
              createdAt: now(),
              updatedAt: now(),
              workspaceId,
              name: parsed.name,
              public: false,
              parentModel: "environment",
              parentId: null,
              variables: parsed.variables.map((v) => ({
                enabled: v.enabled,
                name: v.name,
                value: v.value,
                secret: v.secret,
              })),
            });
            stats.environments++;
            stats.variables += parsed.variables.length;
            stats.secrets += parsed.variables.filter((v) => v.secret || /token|secret|key|pass|auth/i.test(v.name)).length;
          }
        }
        continue;
      }
      if (entry.name === ".git" || entry.name === "node_modules") continue;
      const newFolderId = makeId("fl");
      resources.folders.push({
        model: "folder",
        id: newFolderId,
        createdAt: now(),
        updatedAt: now(),
        workspaceId,
        folderId,
        name: entry.name,
        description: "",
        sortPriority: 0,
        headers: [],
        authentication: {},
        authenticationType: null,
      });
      stats.folders++;
      walkCollection(fullPath, workspaceId, newFolderId, resources, stats);
    } else if (entry.isFile()) {
      if (["opencollection.yml", "workspace.yml", "folder.yml", "bruno.json", "collection.bru", "folder.bru"].includes(entry.name)) {
        continue;
      }
      if (entry.name.endsWith(".yml") || entry.name.endsWith(".yaml")) {
        const content = fs.readFileSync(fullPath, "utf8");
        const parsed = parseSimpleYamlRequest(content, path.basename(entry.name, path.extname(entry.name)));
        if (parsed.url || parsed.type === "http") {
          resources.httpRequests.push({
            model: "http_request",
            id: makeId("rq"),
            createdAt: now(),
            updatedAt: now(),
            workspaceId,
            folderId,
            name: parsed.name,
            description: parsed.description,
            url: parsed.url,
            method: parsed.method,
            headers: parsed.headers.map((h) => ({ enabled: h.enabled, name: h.name, value: h.value })),
            body: parsed.body,
            bodyType: parsed.bodyType,
            authentication: {},
            authenticationType: null,
            urlParameters: [],
            sortPriority: parsed.seq,
          });
          stats.requests++;
        }
      } else if (entry.name.endsWith(".bru")) {
        const content = fs.readFileSync(fullPath, "utf8");
        const parsed = parseBruRequest(content, path.basename(entry.name, ".bru"));
        if (parsed.url) {
          resources.httpRequests.push({
            model: "http_request",
            id: makeId("rq"),
            createdAt: now(),
            updatedAt: now(),
            workspaceId,
            folderId,
            name: parsed.name,
            description: parsed.description,
            url: parsed.url,
            method: parsed.method,
            headers: parsed.headers.map((h) => ({ enabled: h.enabled, name: h.name, value: h.value })),
            body: parsed.body,
            bodyType: parsed.bodyType,
            authentication: {},
            authenticationType: null,
            urlParameters: [],
            sortPriority: parsed.seq,
          });
          stats.requests++;
        }
      }
    }
  }
}

if (!fs.existsSync(sourceRoot)) {
  console.error(`Source Bruno folder not found: ${sourceRoot}`);
  process.exit(1);
}

const resources = {
  workspaces: [],
  environments: [],
  folders: [],
  httpRequests: [],
  grpcRequests: [],
  websocketRequests: [],
};
const stats = { workspaces: 0, environments: 0, variables: 0, secrets: 0, folders: 0, requests: 0 };

const topEntries = fs.readdirSync(sourceRoot, { withFileTypes: true }).filter((e) => e.isDirectory());
for (const entry of topEntries) {
  const wsPath = path.join(sourceRoot, entry.name);
  const workspaceId = makeId("wk");
  resources.workspaces.push({
    model: "workspace",
    id: workspaceId,
    createdAt: now(),
    updatedAt: now(),
    name: entry.name,
    description: `Imported from Bruno: ${entry.name}`,
    headers: [],
    authentication: {},
    authenticationType: null,
    encryptionKeyChallenge: null,
    settingValidateCertificates: true,
    settingFollowRedirects: true,
    settingRequestTimeout: 0,
  });
  stats.workspaces++;
  walkCollection(wsPath, workspaceId, null, resources, stats);
}

fs.mkdirSync(outputDir, { recursive: true });
const exportDoc = {
  yaakVersion: "2026.12.1",
  yaakSchema: 4,
  timestamp: new Date().toISOString(),
  resources,
};
fs.writeFileSync(outputFile, JSON.stringify(exportDoc, null, 2), "utf8");

console.log(`Exported Bruno -> Yaak v4 bundle successfully:`);
console.log(`  Output: ${outputFile}`);
console.log(`  Workspaces:   ${stats.workspaces}`);
console.log(`  Folders:      ${stats.folders}`);
console.log(`  Requests:     ${stats.requests}`);
console.log(`  Environments: ${stats.environments}`);
console.log(`  Variables:    ${stats.variables} (potential secret-like keys: ${stats.secrets})`);
console.log(`  SECURITY: File saved locally outside git repository.`);
