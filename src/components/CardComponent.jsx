import {
    Card,
    CardContent,
    IconButton,
    Typography,
    Box,
    Stack,
    Chip
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

const backUrl = import.meta.env.VITE_API_URL;

const CardComponent = ({
    producto,
    handleOpen,
    token,
    favorites = [],
    handleToggleFavorite,
}) => {
    const isFavorite = favorites?.includes(producto._id ?? producto.id);

    return (
        <Card
            sx={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                borderRadius: "2px",
                border: "1px solid #E0E4E8",
                boxShadow: "none",
                bgcolor: "#FFFFFF",
                position: "relative",
                transition: "all 0.2s ease-in-out",
                "&:hover": {
                    borderColor: "#FF5E00",
                    boxShadow: "0px 8px 24px rgba(0,0,0,0.08)",
                    transform: "translateY(-4px)",
                    cursor: "pointer",
                },
            }}
            onClick={() => handleOpen(producto)}
        >
            {token && (
                <IconButton
                    onClick={(e) => {
                        e.stopPropagation();
                        handleToggleFavorite(e, producto._id ? producto._id : producto.id);
                    }}
                    onMouseDown={(e) => e.stopPropagation()}
                    sx={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        bgcolor: "#FFFFFF",
                        border: "1px solid #E0E4E8",
                        borderRadius: "2px",
                        padding: "6px",
                        zIndex: 10,
                        transition: "all 0.2s ease",
                        "&:hover": {
                            bgcolor: "#FFF0F0",
                            borderColor: "#FF5E00",
                        }
                    }}
                >
                    {isFavorite ? (
                        <FavoriteIcon sx={{ color: "#FF5E00", fontSize: "1.2rem" }} />
                    ) : (
                        <FavoriteBorderIcon sx={{ color: "#8C92AC", fontSize: "1.2rem" }} />
                    )}
                </IconButton>
            )}

            <Box
                sx={{
                    width: "100%",
                    height: 220,
                    bgcolor: "#F4F6F8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    p: 3,
                    borderBottom: "1px solid #E0E4E8"
                }}
            >
                {producto.imagenes && producto.imagenes.length > 0 ? (
                    <img
                        src={`${backUrl}${producto.imagenes[0]}`}
                        alt={producto.nombre}
                        style={{
                            maxWidth: "100%",
                            maxHeight: "100%",
                            objectFit: "contain",
                            mixBlendMode: "multiply",
                            transition: "transform 0.3s ease",
                        }}
                        onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                        onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
                    />
                ) : (
                    <Typography variant="caption" color="text.secondary">Sin Imagen</Typography>
                )}
            </Box>

            <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column", p: 2 }}>

                {producto.marca?.marca && (
                    <Typography variant="caption" fontWeight="800" color="#5A6B7C" textTransform="uppercase" letterSpacing="0.5px" mb={0.5}>
                        {producto.marca.marca}
                    </Typography>
                )}

                <Typography
                    variant="subtitle1"
                    fontWeight="800"
                    color="#1A1D20"
                    sx={{
                        lineHeight: 1.2,
                        mb: 1,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                    }}
                >
                    {producto.nombre}
                </Typography>

                <Box sx={{ mt: "auto" }}>
                    <Stack direction="row" alignItems="flex-end" justifyContent="space-between">
                        <Typography variant="h6" fontWeight="900" color="#FF5E00">
                            ${producto.precioBase}
                        </Typography>

                        {producto.variantes && producto.variantes.length > 0 && (
                            <Chip
                                label={`${producto.variantes.length} Variantes`}
                                size="small"
                                sx={{
                                    bgcolor: "#F4F6F8",
                                    color: "#5A6B7C",
                                    fontWeight: "700",
                                    borderRadius: "2px",
                                    height: "20px",
                                    fontSize: "0.7rem"
                                }}
                            />
                        )}
                    </Stack>
                </Box>

            </CardContent>
        </Card>
    )
};

export default CardComponent;