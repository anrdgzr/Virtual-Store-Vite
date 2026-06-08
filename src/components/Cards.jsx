import { Box, Grid, IconButton, Stack, Typography } from "@mui/material";
import MoreInfoDialog from "./MoreInfoDialog";
import { useState } from "react";
import CardComponent from "./CardComponent";
import FavoriteIcon from "@mui/icons-material/Favorite";

const backUrl = import.meta.env.VITE_API_URL;

const Cards = ({ productos, token, favorites, handleToggleFavorite, section = "cat" }) => {
    const [open, setOpen] = useState(false);
    const [productoSeleccionado, setProductoSeleccionado] = useState(null);

    const handleOpen = (producto) => {
        setProductoSeleccionado(producto);
        setOpen(true);
    };

    const handleClose = () => {
        setProductoSeleccionado(null);
        setOpen(false);
    }

    return (
        <>
            {section === "cat" ? (
                <Box sx={{ display: "flex", justifyContent: "center", width: "100%" }}>
                    <Grid container spacing={3}>
                        {productos.map((producto) => (
                            <Grid item xs={12} sm={6} md={4} lg={3} key={producto._id || producto.id}>
                                <CardComponent
                                    producto={producto}
                                    handleOpen={handleOpen}
                                    token={token}
                                    favorites={favorites}
                                    handleToggleFavorite={handleToggleFavorite}
                                />
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            ) : (
                <Stack spacing={2}>
                    {favorites.map((fav) => (
                        <Box
                            key={fav._id}
                            position="relative"
                            display="flex"
                            alignItems="center"
                            gap={2}
                            p={2}
                            bgcolor="#FFFFFF"
                            border="1px solid #E0E4E8"
                            borderRadius="2px"
                            sx={{
                                cursor: "pointer",
                                transition: "all 0.2s ease-in-out",
                                "&:hover": {
                                    borderColor: "#1A1D20",
                                    boxShadow: "0px 4px 12px rgba(0,0,0,0.05)",
                                    transform: "translateY(-2px)"
                                }
                            }}
                            onClick={() => handleOpen(fav)}
                        >
                            <IconButton
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    handleToggleFavorite(e, fav._id ? fav._id : fav.id);
                                }}
                                sx={{
                                    position: "absolute",
                                    top: -12,
                                    right: -12,
                                    bgcolor: "#fff",
                                    border: "1px solid #E0E4E8",
                                    color: "#FF5E00",
                                    zIndex: 10,
                                    transition: "all 0.2s ease",
                                    "&:hover": { bgcolor: "#FFF0F0", borderColor: "#FF5E00" }
                                }}
                            >
                                <FavoriteIcon sx={{ fontSize: "1.2rem" }} />
                            </IconButton>

                            <Box
                                sx={{
                                    width: 60,
                                    height: 60,
                                    bgcolor: "#F4F6F8",
                                    p: 0.5,
                                    borderRadius: "2px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center"
                                }}
                            >
                                <img
                                    src={`${backUrl}${fav.imagenes[0]}`}
                                    alt={fav.nombre}
                                    style={{
                                        maxWidth: "100%",
                                        maxHeight: "100%",
                                        objectFit: "contain",
                                        mixBlendMode: "multiply"
                                    }}
                                />
                            </Box>

                            <Box flex={1}>
                                <Typography fontWeight="800" color="#1A1D20" lineHeight={1.2} mb={0.5}>
                                    {fav.nombre}
                                </Typography>
                                <Typography variant="body2" color="#FF5E00" fontWeight="bold">
                                    ${fav.precioBase} MXN
                                </Typography>
                            </Box>
                        </Box>
                    ))}
                </Stack>
            )}

            {open && (
                <MoreInfoDialog
                    onClose={handleClose}
                    productoSeleccionado={productoSeleccionado}
                    open={open}
                    setOpen={setOpen}
                />
            )}
        </>
    )
}

export default Cards;