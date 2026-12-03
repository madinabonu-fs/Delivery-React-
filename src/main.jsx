import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import "./index.css";
import i18n from "./services/i18n.js";
import App from "./App.jsx";

const theme = createTheme({
  palette: {
    primary: {
      main: "#ec4899",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#09090b",
    },
  },
  shape: {
    borderRadius: 10,
  }
})

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>
  </StrictMode>
)
