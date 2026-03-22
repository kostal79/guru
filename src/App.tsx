import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { AuthProvider } from "./contexts/AuthProvider";
import { AppRoutes } from "./routes";

const theme = createTheme({
    palette: {
        mode: "light",
        primary: {
            main: "#242EDB",
            light: "#42a5f5",
            dark: "#1565c0",
        },
        secondary: {
            main: "#dc004e",
            light: "#ff4081",
            dark: "#c51162",
        },
        background: {
            default: "#F3F3F3",
            paper: "#ffffff",
        },
        text: {
            secondary: "#9C9C9C",
            primary: "#232323",
        },
    },
    typography: {
        fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        h1: {
            fontSize: "2.5rem",
            fontWeight: 700,
        },
        h2: {
            fontSize: "2rem",
            fontWeight: 500,
        },
        h3: {
            fontSize: "1.75rem",
            fontWeight: 500,
        },
        h4: {
            fontSize: "1.5rem",
            fontWeight: 500,
        },
        h5: {
            fontSize: "1.25rem",
            fontWeight: 500,
        },
        h6: {
            fontSize: "1.1rem",
            fontWeight: 500,
        },
    },
    shape: {
        borderRadius: 8,
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: "none",
                    fontWeight: 500,
                    fontSize: "1rem",
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    borderRadius: 34,
                    boxShadow: "0 12px 8px rgba(0,0,0, 0.03)",
                },
            },
        },
        MuiInputBase: {
            styleOverrides: {
                root: {
                    borderRadius: "12px",
                    fontSize: "18px",
                    borderWidth: "1.5px",
                },
            },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                input: {
                    padding: "14px 16px",
                },
                root: {
                    borderRadius: "12px",
                },
                notchedOutline: {
                    borderWidth: "1.5px",
                },
            },
        },
        MuiFormControl: {
            styleOverrides: {
                root: {
                    marginBottom: "8px",
                    fontSize: "18px",
                },
            },
        },
        MuiFormLabel: {
            styleOverrides: {
                root: ({ theme }) => ({
                    marginBottom: "6px",
                    color: theme.palette.text.primary,
                    fontSize: "18px",
                }),
            },
        },
    },
});

function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </ThemeProvider>
    );
}

export default App;
