import { Box, Typography, CardActionArea } from "@mui/material";
import { Link } from "react-router-dom";

const CategoryCard = ({ category }) => {
    return (
        <Box
            sx={{
                width: "100%",
                borderRadius: "2px",
                border: "1px solid #E0E4E8",
                bgcolor: "#FFFFFF",
                overflow: "hidden",
                transition: "all 0.2s ease-in-out",
                "&:hover": {
                    borderColor: "#FF5E00",
                    boxShadow: "0px 8px 24px rgba(0,0,0,0.08)",
                    transform: "translateY(-4px)"
                }
            }}
        >
            <CardActionArea
                component={Link}
                to={`/cat?categoria=${category._id}`}
                sx={{ height: "100%", display: "flex", flexDirection: "column" }}
            >
                <Box
                    sx={{
                        width: "100%",
                        height: "180px",
                        bgcolor: "#F4F6F8",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        p: 2
                    }}
                >
                    <img
                        src={category.imagen ? `${import.meta.env.VITE_API_URL}${category.imagen}` : "/placeholder-tool.png"}
                        alt={category.nombre}
                        style={{
                            maxWidth: "100%",
                            maxHeight: "100%",
                            objectFit: "contain",
                            mixBlendMode: "multiply"
                        }}
                    />
                </Box>
                <Box
                    sx={{
                        p: 2,
                        width: "100%",
                        borderTop: "1px solid #E0E4E8",
                        bgcolor: "#1A1D20",
                        color: "#fff"
                    }}
                >
                    <Typography
                        variant="h6"
                        fontWeight="800"
                        textTransform="uppercase"
                        textAlign="center"
                        letterSpacing="0.5px"
                    >
                        {category.nombre}
                    </Typography>
                </Box>
            </CardActionArea>
        </Box>
    );
};

export default CategoryCard;