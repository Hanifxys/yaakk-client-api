import type { Theme } from "@yaakapp-internal/plugins";

export const defaultDarkTheme: Theme = {
  id: "yaak-dark",
  label: "Yaak Obsidian",
  dark: true,
  base: {
    surface: "hsl(228, 22%, 8%)",
    surfaceHighlight: "hsl(228, 20%, 14%)",
    text: "hsl(224, 24%, 92%)",
    textSubtle: "hsl(224, 15%, 64%)",
    textSubtlest: "hsl(224, 12%, 44%)",
    border: "hsl(228, 18%, 17%)",
    primary: "hsl(258, 95%, 74%)",
    secondary: "hsl(222, 18%, 58%)",
    info: "hsl(198, 96%, 62%)",
    success: "hsl(154, 78%, 52%)",
    notice: "hsl(43, 96%, 60%)",
    warning: "hsl(28, 98%, 62%)",
    danger: "hsl(348, 92%, 65%)",
  },
  components: {
    button: {
      primary: "hsl(258, 90%, 66%)",
      secondary: "hsl(228, 18%, 24%)",
      info: "hsl(198, 90%, 54%)",
      success: "hsl(154, 72%, 42%)",
      notice: "hsl(43, 90%, 48%)",
      warning: "hsl(28, 92%, 52%)",
      danger: "hsl(348, 86%, 58%)",
    },
    dialog: {
      surface: "hsl(228, 24%, 10%)",
      border: "hsl(228, 20%, 20%)",
    },
    sidebar: {
      surface: "hsl(228, 24%, 6.5%)",
      border: "hsl(228, 18%, 14%)",
      surfaceHighlight: "hsl(228, 22%, 12%)",
    },
    responsePane: {
      surface: "hsl(228, 22%, 7.5%)",
      border: "hsl(228, 18%, 15%)",
    },
    appHeader: {
      surface: "hsl(228, 26%, 5.5%)",
      border: "hsl(228, 18%, 13%)",
    },
  },
};

export const defaultLightTheme: Theme = {
  id: "yaak-light",
  label: "Yaak Porcelain",
  dark: false,
  base: {
    surface: "hsl(220, 20%, 99%)",
    surfaceHighlight: "hsl(220, 20%, 94%)",
    text: "hsl(224, 28%, 12%)",
    textSubtle: "hsl(222, 16%, 40%)",
    textSubtlest: "hsl(222, 12%, 56%)",
    border: "hsl(220, 16%, 89%)",
    primary: "hsl(258, 88%, 58%)",
    secondary: "hsl(220, 18%, 48%)",
    info: "hsl(202, 92%, 42%)",
    success: "hsl(152, 72%, 34%)",
    notice: "hsl(40, 95%, 38%)",
    warning: "hsl(26, 92%, 44%)",
    danger: "hsl(346, 82%, 50%)",
  },
  components: {
    dialog: {
      surface: "hsl(0, 0%, 100%)",
      border: "hsl(220, 18%, 87%)",
    },
    sidebar: {
      surface: "hsl(220, 22%, 96.5%)",
      border: "hsl(220, 16%, 88%)",
      surfaceHighlight: "hsl(220, 22%, 92%)",
    },
    responsePane: {
      surface: "hsl(220, 20%, 98%)",
      border: "hsl(220, 16%, 89%)",
    },
    appHeader: {
      surface: "hsl(220, 22%, 95.5%)",
      border: "hsl(220, 16%, 87%)",
    },
  },
};
