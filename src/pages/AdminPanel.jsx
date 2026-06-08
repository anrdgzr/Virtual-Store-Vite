import { useEffect, useState } from "react";
import AddBrandForm from "../components/forms/admin/AddBrandForm";
import AddProductForm from "../components/forms/admin/AddProductForm";
import AddCategoryForm from "../components/forms/admin/AddCategoryForm";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DeleteIcon from "@mui/icons-material/Delete"
import { api } from "../network/api";
import { Accordion, AccordionDetails, AccordionSummary, Box, Stack, Typography, List, ListItem, ListItemText, IconButton } from "@mui/material";
import AdminProductCard from "../components/admin/AdminProductCard";

const AdminPanel = () => {
    const [productos, setProductos] = useState([]);
    const [brands, setBrands] = useState([]);
    const [categories, setCategories] = useState([]);
    const [expanded, setExpanded] = useState(false);

    const handleChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
    };

    const fetchAllData = async () => {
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
            console.error("Error fetching admin data", error);
        }
    };

    useEffect(() => {
        fetchAllData();
    }, []);

    const productosAgrupados = productos.reduce((acc, producto) => {
        const marcaName = producto.marca?.marca || "Sin Marca";
        if (!acc[marcaName]) {
            acc[marcaName] = [];
        }
        acc[marcaName].push(producto);
        return acc;
    }, {});

    const tacticalAccordion = {
        border: "1px solid #E0E4E8",
        mb: 2,
        borderRadius: "2px !important",
        boxShadow: "none",
        "&:before": { display: "none" },
        overflow: "hidden"
    };

    return (
        <Box maxWidth="lg" mx="auto" p={3} sx={{ minHeight: "100vh", bgcolor: "#F4F6F8" }}>
            <Typography variant="h4" fontWeight="900" mb={4} color="#1A1D20" sx={{ textTransform: "uppercase", borderLeft: "4px solid #FF5E00", pl: 2 }}>
                Panel de Control Operativo
            </Typography>

            <Box mb={6}>
                <Accordion expanded={expanded === 'panel1'} onChange={handleChange('panel1')} sx={tacticalAccordion}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: "#1A1D20" }} />} sx={{ bgcolor: expanded === 'panel1' ? "#E0E4E8" : "#fff" }}>
                        <Typography variant="subtitle1" fontWeight="800" color="#1A1D20">
                            1. GESTIONAR CATEGORÍAS
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails sx={{ bgcolor: "#F4F6F8", p: 0 }}>
                        <AddCategoryForm />
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={expanded === 'panel2'} onChange={handleChange('panel2')} sx={tacticalAccordion}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: "#1A1D20" }} />} sx={{ bgcolor: expanded === 'panel2' ? "#E0E4E8" : "#fff" }}>
                        <Typography variant="subtitle1" fontWeight="800" color="#1A1D20">
                            2. GESTIONAR MARCAS
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails sx={{ bgcolor: "#F4F6F8", p: 0 }}>
                        <AddBrandForm />
                    </AccordionDetails>
                </Accordion>

                <Accordion expanded={expanded === 'panel3'} onChange={handleChange('panel3')} sx={tacticalAccordion}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: "#1A1D20" }} />} sx={{ bgcolor: expanded === 'panel3' ? "#E0E4E8" : "#fff", borderLeft: "4px solid #FF5E00" }}>
                        <Typography variant="subtitle1" fontWeight="800" color="#1A1D20">
                            3. INGRESAR NUEVA HERRAMIENTA
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails sx={{ bgcolor: "#F4F6F8", p: 0 }}>
                        <AddProductForm />
                    </AccordionDetails>
                </Accordion>
            </Box>

            {/* MANAGEMENT (DELETE) SECTION */}
            <Typography variant="h5" fontWeight="900" mb={3} mt={4} color="#1A1D20" sx={{ borderBottom: "2px solid #E0E4E8", pb: 1 }}>
                GESTIONAR CATÁLOGOS BASE
            </Typography>
            <Stack direction={{ xs: "column", md: "row" }} spacing={4} mb={6}>

                <Box sx={{ flex: 1, bgcolor: "#fff", p: 3, border: "1px solid #E0E4E8", borderRadius: "2px" }}>
                    <Typography variant="subtitle1" fontWeight="800" color="#5A6B7C" mb={2}>CATEGORÍAS ACTIVAS</Typography>
                    {categories.length === 0 ? <Typography variant="body2">No hay categorías.</Typography> : (
                        <List disablePadding>
                            {categories.map(cat => (
                                <ListItem key={cat._id} sx={{ borderBottom: "1px solid #F4F6F8", px: 0 }}>
                                    <ListItemText primary={cat.nombre} primaryTypographyProps={{ fontWeight: "700" }} />
                                    <IconButton
                                        color="error" size="small"
                                        onClick={async () => {
                                            if (window.confirm(`¿Eliminar categoría ${cat.nombre}?`)) {
                                                try {
                                                    await api.delete(`/api/categories/${cat._id}`);
                                                    fetchAllData();
                                                } catch (err) {
                                                    alert(err.response?.data?.message || "Error al eliminar.");
                                                }
                                            }
                                        }}
                                    >
                                        <DeleteIcon fontSize="small" />
                                    </IconButton>
                                </ListItem>
                            ))}
                        </List>
                    )}
                </Box>

                <Box sx={{ flex: 1, bgcolor: "#fff", p: 3, border: "1px solid #E0E4E8", borderRadius: "2px" }}>
                    <Typography variant="subtitle1" fontWeight="800" color="#5A6B7C" mb={2}>MARCAS DISTRIBUIDAS</Typography>
                    {brands.length === 0 ? <Typography variant="body2">No hay marcas.</Typography> : (
                        <List disablePadding>
                            {brands.map(brand => (
                                <ListItem key={brand._id} sx={{ borderBottom: "1px solid #F4F6F8", px: 0 }}>
                                    <ListItemText primary={brand.marca} primaryTypographyProps={{ fontWeight: "700" }} />
                                    <IconButton
                                        color="error" size="small"
                                        onClick={async () => {
                                            if (window.confirm(`¿Eliminar marca ${brand.marca}?`)) {
                                                try {
                                                    await api.delete(`/api/brands/${brand._id}`);
                                                    fetchAllData();
                                                } catch (err) {
                                                    alert("Error al eliminar la marca.");
                                                }
                                            }
                                        }}
                                    >
                                        <DeleteIcon fontSize="small" />
                                    </IconButton>
                                </ListItem>
                            ))}
                        </List>
                    )}
                </Box>
            </Stack>

            <Typography variant="h5" fontWeight="900" mb={4} color="#1A1D20" sx={{ borderBottom: "2px solid #E0E4E8", pb: 1 }}>
                INVENTARIO ACTIVO
            </Typography>

            {Object.keys(productosAgrupados).map((marca) => (
                <Box key={marca} sx={{ mb: 6, p: 3, bgcolor: "#fff", border: "1px solid #E0E4E8", borderRadius: "2px" }}>
                    <Typography variant="h5" fontWeight="800" sx={{ mb: 3, color: "#1A1D20", textTransform: "uppercase" }}>
                        {marca}
                    </Typography>

                    <Stack
                        direction="row"
                        spacing={3}
                        sx={{
                            overflowX: "auto",
                            pb: 2,
                            // Sleek, tactical scrollbar
                            "&::-webkit-scrollbar": { height: "8px" },
                            "&::-webkit-scrollbar-track": { bgcolor: "#F4F6F8", borderRadius: "4px" },
                            "&::-webkit-scrollbar-thumb": { bgcolor: "#8C92AC", borderRadius: "4px", "&:hover": { bgcolor: "#5A6B7C" } },
                        }}
                    >
                        {productosAgrupados[marca].map((producto) => (
                            <AdminProductCard
                                key={producto._id}
                                producto={producto}
                                refreshProducts={fetchAllData}
                                storedBrands={brands}
                                storedCategories={categories}
                            />
                        ))}
                    </Stack>
                </Box>
            ))}
        </Box>
    );
};

export default AdminPanel;