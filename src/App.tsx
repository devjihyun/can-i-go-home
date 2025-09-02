import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "./theme";
import TimeCheckApp from "./TimeCheckApp";
import { LocaleProvider } from "./locale-context";

export default function App() {
  return (
    <LocaleProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <TimeCheckApp />
      </ThemeProvider>
    </LocaleProvider>
  );
}
