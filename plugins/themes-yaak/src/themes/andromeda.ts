import type { Theme } from "@yaakapp/api";

/*
  Andromeda, re-tuned for depth.

  Reason (keystone rule): the original palette packed every surface into a 2pt band
  (11%–15%), so panes never read as separate layers and the magenta accent had nothing to
  pop against. This keeps Andromeda's identity — the violet-magenta hue — but forces a real
  chrome-vs-content ramp: title bar 8% < sidebar 10.5% < response 11.5% < request 13% <
  dialog 15.5%. A single accent (magenta) still carries action/selection/focus only.
*/
export const andromeda: Theme = {
  id: "andromeda",
  label: "Andromeda",
  dark: true,
  base: {
    surface: "hsl(251, 20%, 13%)",
    surfaceHighlight: "hsl(251, 18%, 19%)",
    text: "hsl(220, 12%, 88%)",
    textSubtle: "hsl(220, 9%, 63%)",
    textSubtlest: "hsl(220, 8%, 50%)",
    border: "hsl(251, 16%, 22%)",
    primary: "hsl(293, 78%, 70%)",
    secondary: "hsl(220, 9%, 60%)",
    info: "hsl(180, 58%, 58%)",
    success: "hsl(85, 55%, 55%)",
    notice: "hsl(38, 92%, 64%)",
    warning: "hsl(25, 92%, 60%)",
    danger: "hsl(358, 78%, 62%)",
  },
  components: {
    dialog: {
      surface: "hsl(251, 22%, 15.5%)",
      border: "hsl(251, 16%, 25%)",
    },
    sidebar: {
      surface: "hsl(251, 24%, 10.5%)",
      border: "hsl(251, 16%, 19%)",
      surfaceHighlight: "hsl(251, 18%, 16%)",
    },
    appHeader: {
      surface: "hsl(251, 28%, 8%)",
      border: "hsl(251, 18%, 14%)",
    },
    responsePane: {
      surface: "hsl(251, 22%, 11.5%)",
      border: "hsl(251, 16%, 19%)",
    },
    button: {
      primary: "hsl(293, 74%, 62%)",
      secondary: "hsl(220, 9%, 27%)",
      info: "hsl(180, 58%, 51%)",
      success: "hsl(85, 55%, 48%)",
      notice: "hsl(38, 92%, 56%)",
      warning: "hsl(25, 92%, 53%)",
      danger: "hsl(358, 78%, 55%)",
    },
  },
};
