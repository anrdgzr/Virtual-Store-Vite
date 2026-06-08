import { Grid, Box, Typography, Slider, Stack, Drawer, Button, Chip, Divider } from "@mui/material";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../network/api";
import Cards from "../components/Cards";
import WhaFab from "../components/WhaFab";
import FilterListIcon from "@mui/icons-material/FilterList";
import { notify } from "../utils/notify";

const Catalogo = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const [productos, setProductos] = useState([]);
    const [brands, setBrands] = useState([]);
    const [categories, setCategories] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const token = localStorage.getItem("token");

    const urlCategory = searchParams.get("categoria");
    const [selectedMarca, setSelectedMarca] = useState("");
    const [selectedCategoria, setSelectedCategoria] = useState(urlCategory || "");
    const initialPrecio = [0, 50000];
    const [precio, setPrecio] = useState(initialPrecio);

    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const newUrlCat = searchParams.get("categoria");
        if (newUrlCat) setSelectedCategoria(newUrlCat);
    }, [searchParams]);

    const fetchData = async () => {
        try {
            const [prodRes, brandRes, catRes] = await Promise.all([
                api.get("/api/products"),
                api.get("/api/brands"),
                api.get("/api/categories")
            ]);
            setProductos(prodRes.data);
            setBrands(brandRes.data);
            setCategories(catRes.data);
        } catch (error) {
            console.error("Error fetching catalog data", error);
        }
    };

    console.log(productos)

    const fetchFavorites = async () => {
        if (!token) return;
        try {
            const res = await api.get("/api/user/profile", { headers: { Authorization: `Bearer ${token}` } });
            setFavorites(res.data.favorites.map(fav => fav._id));
        } catch (err) {
            console.error("Error fetching favorites", err);
        }
    };

    useEffect(() => {
        fetchData();
        fetchFavorites();
    }, [token]);

    const handleToggleFavorite = async (e, productId) => {
        e.stopPropagation();
        try {
            const res = await api.post("/api/user/favorites", { productId }, { headers: { Authorization: `Bearer ${token}` } });
            setFavorites(res.data.favorites);
            res.data.favorites.includes(productId) ? notify.success("Guardado en favoritos") : notify.warning("Removido de favoritos");
        } catch (error) {
            notify.error("Error al actualizar favoritos");
        }
    };

    const resetFilters = () => {
        setSelectedMarca("");
        setSelectedCategoria("");
        setPrecio(initialPrecio);
        setSearchParams({});
    };

    const toggleDrawer = () => setMobileOpen(!mobileOpen);

    const productosFiltrados = productos.filter((p) => {
        const pMarcaId = p.marca?._id || p.marca;
        const pCatId = p.categoria?._id || p.categoria;

        const matchMarca = !selectedMarca || pMarcaId === selectedMarca;
        const matchCategoria = !selectedCategoria || pCatId === selectedCategoria;
        const matchPrecio = p.precioBase >= precio[0] && p.precioBase <= precio[1];

        return matchMarca && matchCategoria && matchPrecio;
    });

    const marcasAgrupadas = [...new Set(productosFiltrados.map((p) => p.marca?.marca || "Sin Marca"))];

    const isPriceChanged = precio[0] !== initialPrecio[0] || precio[1] !== initialPrecio[1];

    const SidebarContent = (
        <Box sx={{ width: "100%", p: 3, boxSizing: "border-box" }}>
            <Typography variant="h6" fontWeight="900" mb={3} textTransform="uppercase" color="#1A1D20" sx={{ borderBottom: "2px solid #FF5E00", pb: 1 }}>
                Filtros de Equipo
            </Typography>

            <Typography variant="subtitle2" color="#5A6B7C" fontWeight="800" textTransform="uppercase" mb={1}>
                Categoría
            </Typography>
            <Stack direction="row" flexWrap="wrap" gap={1} mb={3}>
                <Chip
                    label="Todas"
                    onClick={() => { setSelectedCategoria(""); setSearchParams({}); }}
                    sx={{
                        fontWeight: "700", borderRadius: "2px",
                        bgcolor: selectedCategoria === "" ? "#1A1D20" : "#F4F6F8",
                        color: selectedCategoria === "" ? "#fff" : "#1A1D20",
                        "&:hover": { bgcolor: "#1A1D20", color: "#fff" }
                    }}
                />
                {categories.map((c) => (
                    <Chip
                        key={c._id} label={c.nombre}
                        onClick={() => { setSelectedCategoria(c._id); setSearchParams({ categoria: c._id }); }}
                        sx={{
                            fontWeight: "700", borderRadius: "2px",
                            bgcolor: selectedCategoria === c._id ? "#FF5E00" : "#F4F6F8",
                            color: selectedCategoria === c._id ? "#fff" : "#1A1D20",
                            "&:hover": { bgcolor: "#FF5E00", color: "#fff" }
                        }}
                    />
                ))}
            </Stack>

            <Divider sx={{ mb: 3 }} />

            <Typography variant="subtitle2" color="#5A6B7C" fontWeight="800" textTransform="uppercase" mb={1}>
                Marca Fabricante
            </Typography>
            <Stack direction="row" flexWrap="wrap" gap={1} mb={3}>
                <Chip
                    label="Todas" onClick={() => setSelectedMarca("")}
                    sx={{
                        fontWeight: "700", borderRadius: "2px",
                        bgcolor: selectedMarca === "" ? "#1A1D20" : "#F4F6F8",
                        color: selectedMarca === "" ? "#fff" : "#1A1D20"
                    }}
                />
                {brands.map((m) => (
                    <Chip
                        key={m._id} label={m.marca}
                        onClick={() => setSelectedMarca(m._id)}
                        sx={{
                            fontWeight: "700", borderRadius: "2px",
                            bgcolor: selectedMarca === m._id ? "#00A8FF" : "#F4F6F8",
                            color: selectedMarca === m._id ? "#fff" : "#1A1D20"
                        }}
                    />
                ))}
            </Stack>

            <Divider sx={{ mb: 3 }} />

            <Box sx={{ mb: 4 }}>
                <Typography variant="subtitle2" color="#5A6B7C" fontWeight="800" textTransform="uppercase" mb={2}>
                    Rango de Precio
                </Typography>
                <Slider
                    value={precio}
                    onChange={(e, newValue) => setPrecio(newValue)}
                    valueLabelDisplay="auto"
                    min={0}
                    max={50000}
                    step={500}
                    sx={{
                        color: "#FF5E00",
                        "& .MuiSlider-thumb": { borderRadius: "2px", width: 20, height: 20 },
                    }}
                />
                <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" fontWeight="800">${precio[0]}</Typography>
                    <Typography variant="body2" fontWeight="800">${precio[1]}</Typography>
                </Stack>
            </Box>

            <Button
                fullWidth onClick={resetFilters}
                sx={{
                    bgcolor: "#1A1D20", color: "#fff", borderRadius: "2px",
                    py: 1.5, fontWeight: "800", "&:hover": { bgcolor: "#0F1115" }
                }}
            >
                RESTAURAR FILTROS
            </Button>
        </Box>
    );

    return (
        <Box sx={{ display: "flex", mt: 1, minHeight: "100vh", bgcolor: "#F4F6F8" }}>
            <Box sx={{ display: { xs: "none", sm: "block" }, width: "280px", flexShrink: 0, bgcolor: "#fff", borderRight: "1px solid #E0E4E8" }}>
                {SidebarContent}
            </Box>

            <Drawer anchor="left" open={mobileOpen} onClose={toggleDrawer} sx={{ "& .MuiDrawer-paper": { width: "300px", borderRight: "4px solid #FF5E00" } }}>
                {SidebarContent}
            </Drawer>

            <Box sx={{ flexGrow: 1, p: { xs: 2, sm: 4 } }}>
                <Box sx={{ display: { xs: "flex", sm: "none" }, justifyContent: "flex-end", mb: 2 }}>
                    <Button
                        startIcon={<FilterListIcon />}
                        onClick={toggleDrawer}
                        sx={{ bgcolor: "#FF5E00", color: "#fff", fontWeight: "800", borderRadius: "2px", "&:hover": { bgcolor: "#E65500" } }}
                    >
                        FILTRAR CATÁLOGO
                    </Button>
                </Box>

                {productosFiltrados.length === 0 ? (
                    <Typography variant="h5" color="text.secondary" textAlign="center" mt={10}>
                        No se encontraron herramientas con estos filtros.
                    </Typography>
                ) : (
                    marcasAgrupadas.map((mName) => {
                        const productosDeMarca = productosFiltrados.filter((p) => (p.marca?.marca || "Sin Marca") === mName);

                        return (
                            <Box key={mName} sx={{ mb: 6 }}>
                                <Typography variant="h4" fontWeight="900" color="#1A1D20" mb={3} sx={{ textTransform: "uppercase", borderBottom: "2px solid #E0E4E8", pb: 1 }}>
                                    {mName}
                                </Typography>
                                <Grid container spacing={3}>
                                    <Cards
                                        productos={productosDeMarca}
                                        token={token}
                                        favorites={favorites}
                                        handleToggleFavorite={handleToggleFavorite}
                                    />
                                </Grid>
                            </Box>
                        );
                    })
                )}
                <WhaFab />
            </Box>
        </Box>
    );
};

export default Catalogo;