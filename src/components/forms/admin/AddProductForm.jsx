import { useEffect, useState } from "react";
import { Button, TextField, Typography, Grid, IconButton, Stack, Tooltip, FormControl, Select, InputLabel, MenuItem, CircularProgress, Divider, Box } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddCircleIcon from '@mui/icons-material/AddCircle';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { api } from "../../../network/api";
import { notify } from "../../../utils/notify";
import { AdminFormContainer, ImagePreviewGrid } from "./AdminFormComponents";

const AddProductForm = () => {
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [precioBase, setPrecioBase] = useState("");
    const [imagenes, setImagenes] = useState([]);

    const [variantes, setVariantes] = useState([{ sku: "", atributo: "", cantidad: 0 }]);
    const [isStar, setIsStar] = useState(false);

    const [marca, setMarca] = useState("");
    const [categoria, setCategoria] = useState("");
    const [storedBrands, setStoredBrands] = useState([]);
    const [storedCategories, setStoredCategories] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [brandsRes, catRes] = await Promise.all([
                    api.get("/api/brands"),
                    api.get("/api/categories")
                ]);
                setStoredBrands(brandsRes.data);
                setStoredCategories(catRes.data);
            } catch (error) {
                console.error("Error fetching form data", error);
            }
        };
        fetchData();
    }, []);

    const handleVarianteChange = (idx, field, value) => {
        const nuevasVariantes = [...variantes];
        nuevasVariantes[idx][field] = field === "cantidad" ? Number(value) : value;
        setVariantes(nuevasVariantes);
    };

    const handleAddVariante = () => setVariantes([...variantes, { sku: "", atributo: "", cantidad: 0 }]);
    const handleRemoveVariante = (idx) => setVariantes(variantes.filter((_, i) => i !== idx));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const formData = new FormData();
            formData.append("nombre", nombre);
            formData.append("descripcion", descripcion);
            formData.append("precioBase", Number(precioBase));
            formData.append("marca", marca);
            formData.append("categoria", categoria);
            formData.append("star", isStar);
            formData.append("variantes", JSON.stringify(variantes.filter(v => v.atributo !== "")));

            imagenes.forEach((img) => formData.append("imagenes", img));

            await api.post("/api/products", formData, { headers: { "Content-Type": "multipart/form-data" } });
            notify.success("Herramienta creada con éxito");

            setNombre("");
            setDescripcion("");
            setPrecioBase("");
            setImagenes([]);
            setVariantes([{
                sku: "",
                atributo: "",
                cantidad: 0
            }]);
            setMarca("");
            setCategoria("");
            setIsStar(false);
        } catch (error) {
            notify.error("Error al crear herramienta");
        } finally {
            setLoading(false);
        }
    };

    return (
        <AdminFormContainer title="Registrar Nueva Herramienta">
            <form onSubmit={handleSubmit}>
                <Stack spacing={4}>

                    <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                        <TextField
                            label="Nombre del Producto"
                            fullWidth
                            value={nombre}
                            onChange={
                                (e) => setNombre(e.target.value)
                            }
                            required
                        />
                        <TextField
                            label="Precio Base"
                            type="number"
                            value={precioBase}
                            onChange={
                                (e) => setPrecioBase(e.target.value)
                            }
                            required
                            sx={{ minWidth: "150px" }}
                        />
                    </Stack>

                    <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                        <FormControl fullWidth required>
                            <InputLabel>Marca</InputLabel>
                            <Select value={marca} label="Marca" onChange={(e) => setMarca(e.target.value)}>
                                {storedBrands.map((m) => <MenuItem key={m._id} value={m._id}>{m.marca}</MenuItem>)}
                            </Select>
                        </FormControl>

                        <FormControl fullWidth required>
                            <InputLabel>Categoría</InputLabel>
                            <Select value={categoria} label="Categoría" onChange={(e) => setCategoria(e.target.value)}>
                                {storedCategories.map((c) => <MenuItem key={c._id} value={c._id}>{c.nombre}</MenuItem>)}
                            </Select>
                        </FormControl>
                    </Stack>

                    <TextField label="Descripción Técnica" fullWidth multiline rows={3} value={descripcion} onChange={(e) => setDescripcion(e.target.value)} required />

                    <Divider />

                    <Box>
                        <Stack direction="row" alignItems="center" spacing={2} mb={2}>
                            <Typography variant="h6" fontWeight="bold">Variantes y Stock</Typography>
                            <Button startIcon={<AddCircleIcon />} size="small" variant="outlined" onClick={handleAddVariante}>Añadir Variante</Button>
                        </Stack>

                        <Stack spacing={2}>
                            {variantes.map((variante, idx) => (
                                <Stack direction={{ xs: "column", sm: "row" }} key={idx} spacing={2} alignItems="center">
                                    <TextField
                                        label="SKU (Cod. Barras)"
                                        value={variante.sku}
                                        onChange={
                                            (e) => handleVarianteChange(idx, "sku", e.target.value)
                                        }
                                        required
                                        fullWidth
                                    />
                                    <TextField
                                        label="Atributo (ej. 20V, 16oz)"
                                        value={variante.atributo}
                                        onChange={
                                            (e) => handleVarianteChange(idx, "atributo", e.target.value)
                                        }
                                        required
                                        fullWidth
                                    />
                                    <TextField
                                        label="Stock"
                                        type="number"
                                        value={variante.cantidad}
                                        onChange={
                                            (e) => handleVarianteChange(idx, "cantidad", e.target.value)
                                        }
                                        required
                                        sx={{ minWidth: "100px" }}
                                    />

                                    {variantes.length > 1 && (
                                        <IconButton color="error" onClick={() => handleRemoveVariante(idx)}><DeleteIcon /></IconButton>
                                    )}
                                </Stack>
                            ))}
                        </Stack>
                    </Box>

                    <Divider />

                    <Stack direction="row" alignItems="center" spacing={3}>
                        <Button
                            component="label"
                            variant="outlined"
                            startIcon={<PhotoLibraryIcon />}
                            sx={{ borderColor: "#E0E4E8", color: "#1A1D20" }}
                        >
                            Subir Fotografías
                            <input
                                type="file"
                                hidden multiple accept="image/*"
                                onChange={
                                    (e) => setImagenes([...imagenes, ...Array.from(e.target.files)])
                                }
                            />
                        </Button>

                        <Button
                            variant={isStar ? "contained" : "outlined"}
                            color="warning"
                            startIcon={isStar ? <StarIcon /> : <StarBorderIcon />}
                            onClick={() => setIsStar(!isStar)}
                        >
                            {isStar ? "Producto Destacado" : "Destacar Producto"}
                        </Button>
                    </Stack>

                    <ImagePreviewGrid files={imagenes} onDelete={(idx) => setImagenes(imagenes.filter((_, i) => i !== idx))} />

                    <Button type="submit" variant="contained" color="primary" disabled={loading} sx={{ py: 1.5, fontSize: "1.1rem" }}>
                        {loading ? <CircularProgress size={24} color="inherit" /> : "Publicar Herramienta"}
                    </Button>
                </Stack>
            </form>
        </AdminFormContainer>
    );
};

export default AddProductForm;