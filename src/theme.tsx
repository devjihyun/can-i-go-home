import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#424242", // Dark grey
    },
    secondary: {
      main: "#616161", // Medium grey
    },
    background: {
      default: "#f5f5f5", // Light grey background
      paper: "#ffffff", // White paper background
    },
    text: {
      primary: "#212121", // Dark text
      secondary: "#757575", // Lighter text
    },
  },
  typography: {
    fontFamily: "Roboto, sans-serif",
    h4: {
      fontWeight: 600,
      fontSize: "1.8rem",
      marginBottom: "1rem",
    },
    h5: {
      fontWeight: 500,
      fontSize: "1.5rem",
      marginBottom: "0.8rem",
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.6,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: "none",
          padding: "10px 20px",
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 8,
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.05)",
        },
      },
    },
  },
});

export default theme;
