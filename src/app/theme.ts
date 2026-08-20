"use client";
import { createTheme } from "@mui/material/styles";
export const theme = createTheme({
  palette: { mode: "light", primary: { main: "#3157d5", dark: "#2342aa", light: "#e9eeff" }, background: { default: "#f5f7fb", paper: "#fff" }, text: { primary: "#172033", secondary: "#657086" }, divider: "#e4e8f0", success: { main: "#18855b" } },
  shape: { borderRadius: 12 },
  typography: { fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif', h5: { fontWeight: 700, letterSpacing: "-0.02em" }, button: { textTransform: "none", fontWeight: 650 } },
  components: { MuiButton: { styleOverrides: { root: { borderRadius: 10, boxShadow: "none" } } }, MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } } },
});
