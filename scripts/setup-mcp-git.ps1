# Verify Git & Yaak MCP Server Integration
param(
  [string]$WorkspacePath = "$env:APPDATA\app.yaak.desktop\bruno-import"
)

$ErrorActionPreference = "Stop"

Write-Host "=== Git Check ===" -ForegroundColor Cyan
git --version
git status -s

Write-Host "`n=== Yaak MCP Server Config Template ===" -ForegroundColor Cyan
$mcpConfig = @{
  mcpServers = @{
    yaak = @{
      command = "yaak"
      args    = @("mcp")
    }
  }
} | ConvertTo-Json -Depth 4
Write-Host $mcpConfig

Write-Host "`nTo run Yaak MCP in HTTP mode (local loopback only):" -ForegroundColor Yellow
Write-Host "  yaak mcp --http"

Write-Host "`n=== Local Bruno Export Folder ===" -ForegroundColor Cyan
if (Test-Path $WorkspacePath) {
  Get-ChildItem $WorkspacePath | Select-Object Name, Length, LastWriteTime
} else {
  Write-Host "Not generated yet. Run: node scripts/export-bruno-to-yaak.mjs"
}
