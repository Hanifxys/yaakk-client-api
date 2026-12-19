import type { Theme } from "@yaakapp-internal/plugins";

/*
  Built-in theme palette. Direction: a premium native desktop tool (Linear-like calm).

  Reasons (one line each, per the keystone rule):
  - Dark is neutral charcoal, light is warm porcelain. A tool that runs all day must not cast a
    hue on the work, so the base is neutral; a neutral base also lets one accent carry every signal.
  - Exactly one accent (indigo). It marks action, selection, and focus only, never decoration.
  - Lightness levels are kept close to the previous themes so no contrast ratio regresses; hue and
    chroma carry the change, not luminance.
  - Semantic hues keep their meaning and stay distinguishable: info cyan, success green,
    notice yellow, warning orange, danger red, each at reduced chroma to stay calm.
*/

export const defaultDarkTheme: Theme = {
  id: "yaak-dark",
  label: "Yaak Graphite",
  dark: true,
  base: {
    surface: "hsl(240, 7%, 8%)",
    surfaceHighlight: "hsl(240, 6%, 14%)",
    text: "hsl(240, 14%, 93%)",
    textSubtle: "hsl(240, 9%, 66%)",
    textSubtlest: "hsl(240, 10%, 57%)",
    border: "hsl(240, 7%, 21%)",
    primary: "hsl(245, 62%, 72%)",
    secondary: "hsl(240, 8%, 60%)",
    info: "hsl(205, 80%, 64%)",
    success: "hsl(156, 62%, 55%)",
    notice: "hsl(42, 84%, 62%)",
    warning: "hsl(28, 86%, 64%)",
    danger: "hsl(352, 80%, 67%)",
  },
  components: {
    button: {
      primary: "hsl(245, 60%, 64%)",
      secondary: "hsl(240, 8%, 25%)",
      info: "hsl(205, 80%, 55%)",
      success: "hsl(156, 62%, 44%)",
      notice: "hsl(42, 84%, 50%)",
      warning: "hsl(28, 86%, 54%)",
      danger: "hsl(352, 80%, 60%)",
    },
    dialog: {
      surface: "hsl(240, 8%, 10%)",
      border: "hsl(240, 7%, 24%)",
    },
    sidebar: {
      surface: "hsl(240, 8%, 6.5%)",
      border: "hsl(240, 7%, 18%)",
      surfaceHighlight: "hsl(240, 7%, 12%)",
    },
    responsePane: {
      surface: "hsl(240, 7%, 7.5%)",
      border: "hsl(240, 7%, 19%)",
    },
    appHeader: {
      surface: "hsl(240, 9%, 5.5%)",
      border: "hsl(240, 7%, 17%)",
    },
  },
};

export const defaultLightTheme: Theme = {
  id: "yaak-light",
  label: "Yaak Paper",
  dark: false,
  base: {
    // Warm porcelain, not a cool grey SaaS panel: a low-chroma warm neutral so
    // light mode reads as paper. The single indigo accent is deliberately cool
    // against the warm ground, and every lightness level holds WCAG contrast.
    surface: "hsl(38, 26%, 99%)",
    surfaceHighlight: "hsl(38, 24%, 95%)",
    text: "hsl(28, 14%, 13%)",
    textSubtle: "hsl(30, 10%, 38%)",
    textSubtlest: "hsl(32, 10%, 42%)",
    border: "hsl(34, 14%, 88%)",
    primary: "hsl(245, 62%, 52%)",
    secondary: "hsl(34, 10%, 45%)",
    info: "hsl(205, 84%, 40%)",
    success: "hsl(156, 62%, 32%)",
    notice: "hsl(42, 90%, 36%)",
    warning: "hsl(28, 88%, 42%)",
    danger: "hsl(352, 74%, 48%)",
  },
  components: {
    dialog: {
      surface: "hsl(0, 0%, 100%)",
      border: "hsl(34, 14%, 87%)",
    },
    sidebar: {
      surface: "hsl(38, 28%, 97%)",
      border: "hsl(34, 14%, 89%)",
      surfaceHighlight: "hsl(38, 26%, 93%)",
    },
    responsePane: {
      surface: "hsl(38, 26%, 98%)",
      border: "hsl(34, 14%, 89%)",
    },
    appHeader: {
      surface: "hsl(38, 28%, 96%)",
      border: "hsl(34, 14%, 88%)",
    },
  },
};
