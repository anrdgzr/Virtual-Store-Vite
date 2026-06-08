import { createTheme } from "@mui/material/styles";

export const tacticalTheme = createTheme({
    palette: {
        background: {
            default: "#F4F6F8",
            paper: "#FFFFFF",
            surfaceDark: "#1A1D20",
        },
        primary: {
            main: "#FF5E00",
            dark: "#E65500",
            contrastText: "#FFFFFF",
        },
        secondary: {
            main: "#00A8FF",
            contrastText: "#FFFFFF",
        },
        text: {
            primary: "#0F1115",
            secondary: "#5A6B7C",
        },
        divider: "#E0E4E8",
    },
    shape: {
        borderRadius: 2,
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: { fontWeight: 900, textTransform: "uppercase", letterSpacing: "-1px" },
        h2: { fontWeight: 900, textTransform: "uppercase", letterSpacing: "-0.5px" },
        h4: { fontWeight: 800, textTransform: "uppercase" },
        h6: { fontWeight: 700 },
        button: { fontWeight: 800, letterSpacing: "0.5px" },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: "none", //uppercase
                    boxShadow: "none",
                    "&:hover": {
                        boxShadow: "none",
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    boxShadow: "none",
                    border: "1px solid #E0E4E8",
                    transition: "all 0.2s ease-in-out",
                    "&:hover": {
                        borderColor: "#0F1115",
                        boxShadow: "0px 4px 12px rgba(0,0,0,0.05)",
                    },
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    "& .MuiOutlinedInput-root": {
                        "& fieldset": { borderColor: "#E0E4E8", borderWidth: "2px" },
                        "&:hover fieldset": { borderColor: "#0F1115" },
                        "&.Mui-focused fieldset": { borderColor: "#FF5E00" },
                    },
                },
            },
        },
    },
});