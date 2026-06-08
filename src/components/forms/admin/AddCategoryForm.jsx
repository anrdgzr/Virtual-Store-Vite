import { useState } from "react";
import { Button, TextField, Stack, CircularProgress, IconButton, Box, Typography } from "@mui/material";
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import { api } from "../../../network/api";
import { notify } from "../../../utils/notify";
import { AdminFormContainer } from "./AdminFormComponents";

const AddCategoryForm = () => {
    const [nombre, setNombre] = useState("");
    const [imagen, setImagen] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!imagen) {
            notify.warning("La imagen representativa es obligatoria.");
            return;
        }

        setLoading(true);
        try {
            const slug = nombre.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

            const formData = new FormData();
            formData.append("nombre", nombre);
            formData.append("slug", slug);
            formData.append("imagenes", imagen);

            await api.post("/api/categories", formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            notify.success("Categoría creada con éxito");
            setNombre("");
            setImagen(null);
        } catch (error) {
            notify.error("Error al crear categoría");
        } finally {
            setLoading(false);
        }
    };

    return (
        <AdminFormContainer title="Registrar Nueva Categoría">
            <form onSubmit={handleSubmit}>
                <Stack spacing={3}>
                    <TextField
                        label="Nombre de la Categoría"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        required
                        fullWidth
                    />

                    <Box sx={{ border: "1px solid #E0E4E8", p: 2, borderRadius: "2px" }}>
                        <Typography variant="subtitle2" fontWeight="bold" mb={1}>
                            Fotografía de Categoría (Obligatoria) *
                        </Typography>
                        <Stack direction="row" alignItems="center" spacing={2}>
                            <Button variant="outlined" component="label" startIcon={<PhotoLibraryIcon />} sx={{ color: "#1A1D20", borderColor: "#E0E4E8" }}>
                                SELECCIONAR IMAGEN
                                <input type="file" hidden accept="image/*" onChange={(e) => setImagen(e.target.files[0])} />
                            </Button>
                            {imagen && <Typography variant="body2" color="success.main">Imagen lista: {imagen.name}</Typography>}
                        </Stack>
                    </Box>

                    <Button type="submit" variant="contained" color="primary" disabled={loading} sx={{ py: 1.5, fontSize: "1.1rem" }}>
                        {loading ? <CircularProgress size={24} color="inherit" /> : "Guardar Categoría"}
                    </Button>
                </Stack>
            </form>
        </AdminFormContainer>
    );
};

export default AddCategoryForm;