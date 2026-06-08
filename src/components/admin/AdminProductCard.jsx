import { useState } from "react";
import { Box, Typography, Stack, Card, CardMedia, CardContent, Chip, Button, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Switch, FormControlLabel, FormControl, InputLabel, Select, MenuItem, Divider } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import StarIcon from "@mui/icons-material/Star";
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import { api } from "../../network/api";
import { notify } from "../../utils/notify";

const AdminProductCard = ({ producto, refreshProducts, storedBrands = [], storedCategories = [] }) => {
    const [openEdit, setOpenEdit] = useState(false);
    const [loading, setLoading] = useState(false);

    const [editData, setEditData] = useState({ ...producto });
    const [existingImages, setExistingImages] = useState([...producto.imagenes]);
    const [newImages, setNewImages] = useState([]);

    const handleDeleteProduct = async () => {
        if (window.confirm(`¿Estás seguro de eliminar ${producto.nombre}? Esto borrará también las imágenes del servidor.`)) {
            try {
                const productId = producto._id || producto.id;
                await api.delete(`/api/products/${productId}`);
                notify.success("Herramienta eliminada");
                refreshProducts();
            } catch (err) {
                console.error(err);
                notify.error("Error eliminando herramienta");
            }
        }
    };

    const handleChange = (e) => {
        setEditData({ ...editData, [e.target.name]: e.target.value });
    };

    const handleVarianteChange = (idx, field, value) => {
        const updatedVariantes = [...editData.variantes];
        updatedVariantes[idx][field] = field === "cantidad" ? Number(value) : value;
        setEditData({ ...editData, variantes: updatedVariantes });
    };

    const handleRemoveExistingImage = (indexToRemove) => {
        setExistingImages(existingImages.filter((_, idx) => idx !== indexToRemove));
    };

    const handleAddNewImages = (e) => {
        const files = Array.from(e.target.files);
        setNewImages((prevImages) => [...prevImages, ...files]);
    };

    const handleRemoveNewImage = (indexToRemove) => {
        setNewImages(newImages.filter((_, idx) => idx !== indexToRemove));
    };

    const handleSaveEdit = async () => {
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append("nombre", editData.nombre);
            formData.append("descripcion", editData.descripcion);
            formData.append("precioBase", Number(editData.precioBase));
            formData.append("marca", editData.marca._id || editData.marca);
            formData.append("categoria", editData.categoria._id || editData.categoria);
            formData.append("star", editData.star);
            formData.append("variantes", JSON.stringify(editData.variantes));
            formData.append("existingImages", JSON.stringify(existingImages));

            Array.from(newImages).forEach((file) => {
                formData.append("newImages", file);
            });

            const productId = producto._id || producto.id;
            await api.put(`/api/products/${productId}`, formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            notify.success("Herramienta actualizada");
            setOpenEdit(false);
            refreshProducts();
        } catch (err) {
            console.error(err);
            notify.error("Error actualizando herramienta");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Card
                sx={{
                    minWidth: 320, maxWidth: 320, flexShrink: 0,
                    display: "flex", flexDirection: "column",
                    border: "1px solid #E0E4E8", borderRadius: "2px",
                    boxShadow: "none", position: "relative",
                    transition: "all 0.2s",
                    "&:hover": { borderColor: "#0F1115", boxShadow: "0px 4px 12px rgba(0,0,0,0.05)" }
                }}
            >
                {producto.star && (
                    <Box sx={{ position: "absolute", top: 10, right: 10, bgcolor: "#FF5E00", borderRadius: "2px", p: 0.5 }}>
                        <StarIcon sx={{ color: "#fff", fontSize: "1.2rem" }} />
                    </Box>
                )}

                <CardMedia
                    component="img"
                    height="180"
                    image={`${import.meta.env.VITE_API_URL}${producto.imagenes[0]}`}
                    alt={producto.nombre}
                    sx={{ objectFit: "contain", p: 2, borderBottom: "1px solid #E0E4E8", bgcolor: "#F4F6F8", mixBlendMode: "multiply" }}
                />

                <CardContent sx={{ flexGrow: 1, bgcolor: "#fff", p: 2 }}>
                    <Typography variant="h6" fontWeight="800" color="#1A1D20" mb={0.5} sx={{ lineHeight: 1.2 }}>
                        {producto.nombre}
                    </Typography>
                    <Typography variant="subtitle1" fontWeight="700" color="#FF5E00" mb={2}>
                        ${producto.precioBase} MXN
                    </Typography>

                    <Stack direction="row" flexWrap="wrap" gap={1} mb={1}>
                        {producto.variantes.map((v, idx) => (
                            <Chip
                                key={idx}
                                label={`${v.atributo} (${v.cantidad})`}
                                size="small"
                                sx={{
                                    fontWeight: "700", borderRadius: "2px",
                                    bgcolor: v.cantidad <= 0 ? "#FFF0F0" : "#F4F6F8",
                                    color: v.cantidad <= 0 ? "#D32F2F" : "#5A6B7C",
                                    border: `1px solid ${v.cantidad <= 0 ? "#D32F2F" : "#E0E4E8"}`
                                }}
                            />
                        ))}
                    </Stack>
                </CardContent>

                <Stack direction="row" sx={{ borderTop: "1px solid #E0E4E8" }}>
                    <Button
                        fullWidth onClick={() => setOpenEdit(true)}
                        startIcon={<EditIcon />}
                        sx={{ color: "#1A1D20", fontWeight: "700", borderRight: "1px solid #E0E4E8", borderRadius: 0, "&:hover": { bgcolor: "#F4F6F8" } }}
                    >
                        EDITAR
                    </Button>
                    <Button
                        fullWidth onClick={handleDeleteProduct}
                        startIcon={<DeleteIcon />}
                        sx={{ color: "#D32F2F", fontWeight: "700", borderRadius: 0, "&:hover": { bgcolor: "#FFF0F0" } }}
                    >
                        ELIMINAR
                    </Button>
                </Stack>
            </Card>

            <Dialog open={openEdit} onClose={() => setOpenEdit(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { border: "1px solid #E0E4E8", borderRadius: "2px", borderTop: "4px solid #FF5E00" } }}>
                <DialogTitle sx={{ fontWeight: "900", textTransform: "uppercase", bgcolor: "#fff", color: "#1A1D20" }}>
                    Modificar Herramienta
                </DialogTitle>
                <DialogContent sx={{ mt: 1 }}>
                    <Stack spacing={3} mt={1}>

                        <FormControlLabel
                            control={<Switch checked={editData.star} onChange={(e) => setEditData({ ...editData, star: e.target.checked })} color="primary" />}
                            label={<Typography fontWeight="700">Destacar en Inicio</Typography>}
                        />

                        <TextField label="Nombre del Producto" name="nombre" value={editData.nombre} onChange={handleChange} fullWidth />

                        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                            <TextField label="Precio Base" name="precioBase" type="number" value={editData.precioBase} onChange={handleChange} fullWidth />

                            <FormControl fullWidth>
                                <InputLabel>Marca</InputLabel>
                                <Select name="marca" value={editData.marca._id || editData.marca} onChange={handleChange}>
                                    {storedBrands.map((m) => <MenuItem key={m._id} value={m._id}>{m.marca}</MenuItem>)}
                                </Select>
                            </FormControl>

                            <FormControl fullWidth>
                                <InputLabel>Categoría</InputLabel>
                                <Select name="categoria" value={editData.categoria._id || editData.categoria} onChange={handleChange}>
                                    {storedCategories.map((c) => <MenuItem key={c._id} value={c._id}>{c.nombre}</MenuItem>)}
                                </Select>
                            </FormControl>
                        </Stack>

                        <TextField label="Descripción Técnica" name="descripcion" value={editData.descripcion} onChange={handleChange} multiline rows={3} fullWidth />

                        <Divider />
                        <Typography fontWeight="800" color="#1A1D20">VARIANTES Y STOCK (SKU)</Typography>

                        {editData.variantes.map((v, idx) => (
                            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} key={idx} alignItems="center">
                                <TextField label="SKU" value={v.sku} onChange={(e) => handleVarianteChange(idx, "sku", e.target.value)} fullWidth />
                                <TextField label="Atributo" value={v.atributo} onChange={(e) => handleVarianteChange(idx, "atributo", e.target.value)} fullWidth />
                                <TextField label="Stock" type="number" value={v.cantidad} onChange={(e) => handleVarianteChange(idx, "cantidad", e.target.value)} sx={{ width: "120px" }} />
                            </Stack>
                        ))}
                        <Button variant="outlined" startIcon={<AddCircleIcon />} onClick={() => setEditData({ ...editData, variantes: [...editData.variantes, { sku: "", atributo: "", cantidad: 0 }] })} sx={{ alignSelf: "flex-start" }}>
                            Añadir Variante
                        </Button>

                        <Divider />
                        <Typography fontWeight="800" color="#1A1D20">IMÁGENES DEL SERVIDOR</Typography>
                        <Stack direction="row" spacing={2} overflow="auto" pb={1}>
                            {existingImages.map((img, idx) => (
                                <Box key={idx} position="relative" border="1px solid #E0E4E8" borderRadius="2px" p={0.5}>
                                    <img src={`${import.meta.env.VITE_API_URL}${img}`} alt="preview" width={80} height={80} style={{ objectFit: "contain" }} />
                                    <IconButton size="small" sx={{ position: "absolute", top: -10, right: -10, bgcolor: "#fff", border: "1px solid #E0E4E8", color: "#D32F2F", "&:hover": { bgcolor: "#FFF0F0" } }} onClick={() => handleRemoveExistingImage(idx)}>
                                        <DeleteForeverIcon fontSize="small" />
                                    </IconButton>
                                </Box>
                            ))}
                        </Stack>

                        {newImages.length > 0 && (
                            <>
                                <Typography fontWeight="800" color="#FF5E00" mt={2}>NUEVAS IMÁGENES</Typography>
                                <Stack direction="row" spacing={2} overflow="auto" pb={1}>
                                    {newImages.map((file, idx) => (
                                        <Box key={`new-${idx}`} position="relative" border="2px solid #FF5E00" borderRadius="2px" p={0.5} sx={{ flexShrink: 0 }}>
                                            <img src={URL.createObjectURL(file)} alt="new preview" width={80} height={80} style={{ objectFit: "contain" }} />
                                            <IconButton size="small" sx={{ position: "absolute", top: -10, right: -10, bgcolor: "#fff", border: "1px solid #FF5E00", color: "#D32F2F" }} onClick={() => handleRemoveNewImage(idx)}>
                                                <DeleteForeverIcon fontSize="small" />
                                            </IconButton>
                                        </Box>
                                    ))}
                                </Stack>
                            </>
                        )}

                        <Button variant="outlined" component="label" startIcon={<PhotoLibraryIcon />} sx={{ color: "#1A1D20", borderColor: "#E0E4E8" }}>
                            AÑADIR FOTOGRAFÍAS
                            <input type="file" hidden multiple accept="image/*" onChange={handleAddNewImages} />
                        </Button>

                    </Stack>
                </DialogContent>
                <DialogActions sx={{ p: 3, borderTop: "1px solid #E0E4E8" }}>
                    <Button onClick={() => setOpenEdit(false)} sx={{ color: "#5A6B7C", fontWeight: "700" }}>CANCELAR</Button>
                    <Button onClick={handleSaveEdit} disabled={loading} variant="contained" sx={{ bgcolor: "#FF5E00", color: "#fff", fontWeight: "800", borderRadius: "2px", "&:hover": { bgcolor: "#E65500" } }}>
                        {loading ? "GUARDANDO..." : "GUARDAR CAMBIOS"}
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

export default AdminProductCard;