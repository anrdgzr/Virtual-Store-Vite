import { AppBar, Toolbar, Typography, Button, IconButton, Drawer, List, ListItem, ListItemText, Box, Badge } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";
import { Link } from "react-router-dom";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import LogoutIcon from '@mui/icons-material/Logout';
import PersonIcon from '@mui/icons-material/Person';
import { useCartStoreSetOpen, useCartStoreGetItemCount } from "../stores/useCartStore";

const Navbar = () => {
    const [openMenu, setOpenMenu] = useState(false);
    const setCartOpen = useCartStoreSetOpen();
    const cartItemCount = useCartStoreGetItemCount();

    const token = localStorage.getItem("token");
    const role = JSON.parse(localStorage.getItem("role"));

    const baseMenu = [
        { text: "Inicio", path: "/" },
        { text: "Catálogo", path: "/cat" },
    ];

    const userMenu = [
        ...baseMenu,
        { text: "Mi Perfil", path: "/profile" },
        { text: "Logout", path: "/" }
    ];

    const guestMenu = [
        ...baseMenu,
        { text: "Iniciar Sesión", path: "/login" }
    ];

    const menuItemsAdmin = [
        ...baseMenu,
        { text: "Mi Perfil", path: "/profile" },
        { text: "Administrar", path: "/admin/panel" },
        { text: "Dashboard", path: "/admin/dashboard" },
        { text: "Logout", path: "/" }
    ];

    let activeMenu = guestMenu;
    if (token) {
        activeMenu = role === "admin" ? menuItemsAdmin : userMenu;
    }

    const desktopMenu = activeMenu.filter(item => item.text !== "Logout" && item.text !== "Iniciar Sesión");

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        window.location.reload();
    };

    const iconButtonStyle = {
        color: "#FFFFFF",
        bgcolor: "transparent",
        borderRadius: "2px",
        transition: "all 0.2s",
        "&:hover": {
            bgcolor: "rgba(255, 255, 255, 0.1)",
            color: "#FF5E00"
        }
    };

    return (
        <>
            <AppBar position="sticky" sx={{ bgcolor: "#1A1D20", color: "#FFFFFF", borderBottom: "2px solid #FF5E00", boxShadow: "0px 4px 12px rgba(0,0,0,0.1)", zIndex: 1100 }}>
                <Toolbar sx={{ display: "flex", justifyContent: "space-between", py: 1 }}>

                    <Typography
                        variant="h6"
                        component={Link}
                        to="/"
                        sx={{
                            fontWeight: "900",
                            textDecoration: "none",
                            color: "#FFFFFF",
                            letterSpacing: "1px",
                            textTransform: "uppercase",
                            transition: "color 0.2s",
                            "&:hover": { color: "#FF5E00" }
                        }}
                    >
                        HERRAMIENTAS & SALDOS
                    </Typography>

                    <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1, alignItems: "center" }}>
                        {desktopMenu.map((item) => (
                            <Button
                                key={item.text}
                                component={Link}
                                to={item.path}
                                sx={{
                                    color: "#A0AAB4",
                                    fontWeight: "800",
                                    fontSize: "0.95rem",
                                    borderRadius: "2px",
                                    px: 2,
                                    py: 1,
                                    transition: "all 0.2s",
                                    "&:hover": {
                                        color: "#FFFFFF",
                                        bgcolor: "rgba(255, 255, 255, 0.05)"
                                    }
                                }}
                            >
                                {item.text}
                            </Button>
                        ))}
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>

                        {!token && (
                            <IconButton component={Link} to="/login" sx={{ ...iconButtonStyle, display: { xs: "none", md: "flex" } }}>
                                <PersonIcon />
                            </IconButton>
                        )}

                        {token && (
                            <IconButton onClick={handleLogout} sx={{ ...iconButtonStyle, display: { xs: "none", md: "flex" } }}>
                                <LogoutIcon />
                            </IconButton>
                        )}

                        {(!token || role !== "admin") && (
                            <IconButton onClick={() => setCartOpen(true)} sx={iconButtonStyle}>
                                <Badge
                                    badgeContent={cartItemCount}
                                    sx={{
                                        "& .MuiBadge-badge": {
                                            bgcolor: "#FF5E00",
                                            color: "#FFFFFF",
                                            fontWeight: "bold",
                                            boxShadow: "0 0 0 2px #1A1D20",
                                        }
                                    }}
                                >
                                    <ShoppingCartIcon />
                                </Badge>
                            </IconButton>
                        )}

                        <IconButton
                            sx={{ ...iconButtonStyle, display: { xs: "flex", md: "none" }, ml: 1 }}
                            onClick={() => setOpenMenu(true)}
                        >
                            <MenuIcon />
                        </IconButton>
                    </Box>
                </Toolbar>
            </AppBar>

            <Drawer
                anchor="right"
                open={openMenu}
                onClose={() => setOpenMenu(false)}
                PaperProps={{
                    sx: {
                        width: 250,
                        borderLeft: "2px solid #FF5E00",
                        bgcolor: "#1A1D20",
                        color: "#FFFFFF"
                    }
                }}
            >
                <List sx={{ mt: 2 }}>
                    {activeMenu.map((item) => (
                        <ListItem
                            button
                            key={item.text}
                            component={item.text === "Logout" ? "div" : Link}
                            to={item.text !== "Logout" ? item.path : undefined}
                            onClick={() => {
                                if (item.text === "Logout") handleLogout();
                                setOpenMenu(false);
                            }}
                            sx={{
                                mb: 1,
                                mx: 1,
                                borderRadius: "2px",
                                color: "#A0AAB4",
                                transition: "all 0.2s",
                                "&:hover": {
                                    bgcolor: "rgba(255, 255, 255, 0.05)",
                                    color: "#FF5E00"
                                }
                            }}
                        >
                            <ListItemText
                                primary={item.text}
                                sx={{ "& span": { fontWeight: "800" } }}
                            />
                        </ListItem>
                    ))}
                </List>
            </Drawer>
        </>
    );
}

export default Navbar;