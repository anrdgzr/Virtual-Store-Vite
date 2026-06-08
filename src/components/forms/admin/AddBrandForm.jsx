import { useState } from "react";
import { Button, TextField, Grid, IconButton, Stack, Tooltip, InputAdornment, CircularProgress } from "@mui/material";
import { api } from "../../../network/api";
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import DeleteIcon from "@mui/icons-material/Delete";
import AddCircleIcon from '@mui/icons-material/AddCircle';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import { notify } from "../../../utils/notify";
import { AdminFormContainer, ImagePreviewGrid } from "./AdminFormComponents"; // Import the new tools!

const AddBrandForm = () => {
    const [loading, setLoading] = useState(false);
    const [marcas2Add, setMarcas2Add] = useState([{ marca: "", imagenes: [], star: false, color: "#000000" }]);

    const handleAddMarca = () => setMarcas2Add([...marcas2Add, { marca: "", imagenes: [], star: false, color: "#000000" }]);
    const handleRemoveMarca = (idx) => setMarcas2Add(marcas2Add.filter((_, i) => i !== idx));

    const handleFieldChange = (idx, field, value) => {
        const updated = [...marcas2Add];
        updated[idx][field] = field === "imagenes" ? [...updated[idx][field], ...value] : value;
        setMarcas2Add(updated);
    };

    const handleDeleteImage = (idx, imgIndex) => {
        const updated = [...marcas2Add];
        updated[idx].imagenes.splice(imgIndex, 1);
        setMarcas2Add(updated);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append("marcas", JSON.stringify(marcas2Add.map(m => ({ marca: m.marca, star: m.star, color: m.color }))));

            marcas2Add.forEach((m, idx) => {
                Array.from(m.imagenes).forEach(file => formData.append(`file_${idx}`, file));
            });

            await api.post("/api/brands", formData, { headers: { "Content-Type": "multipart/form-data" } });
            notify.success("Marcas subidas con éxito");
            setMarcas2Add([{ marca: "", imagenes: [], star: false, color: "#000000" }]);
        } catch (err) {
            notify.error("Error subiendo marcas");
        } finally {
            setLoading(false);
        }
    };

    return (
        <AdminFormContainer title="Registrar Marcas">
            <form onSubmit={handleSubmit}>
                <Stack spacing={4}>
                    {marcas2Add.map((m, idx) => (
                        <Stack key={idx} spacing={2} sx={{ p: 2, border: "1px dashed #E0E4E8", borderRadius: "2px" }}>
                            <Stack direction={{ xs: "column", sm: "row" }} alignItems="center" spacing={2}>
                                <TextField
                                    label="Nombre de la Marca"
                                    value={m.marca}
                                    onChange={(e) => handleFieldChange(idx, "marca", e.target.value)}
                                    required
                                    fullWidth
                                />

                                <TextField
                                    label="Color"
                                    type="color"
                                    value={m.color}
                                    onChange={(e) => handleFieldChange(idx, "color", e.target.value)}
                                    sx={{ width: { xs: "100%", sm: "150px" } }}
                                />

                                <Stack direction="row" spacing={1}>
                                    <Tooltip title="Imágenes de la marca">
                                        <IconButton component="label" sx={{ border: "1px solid #E0E4E8", borderRadius: "2px" }}>
                                            <PhotoLibraryIcon color="action" />
                                            <input type="file" hidden multiple accept="image/*" onChange={(e) => handleFieldChange(idx, "imagenes", e.target.files)} />
                                        </IconButton>
                                    </Tooltip>

                                    <Tooltip title="Destacar Marca">
                                        <IconButton onClick={() => handleFieldChange(idx, "star", !m.star)} sx={{ border: "1px solid #E0E4E8", borderRadius: "2px" }}>
                                            {m.star ? <StarIcon sx={{ color: "#FF5E00" }} /> : <StarBorderIcon />}
                                        </IconButton>
                                    </Tooltip>

                                    {marcas2Add.length > 1 && (
                                        <IconButton color="error" onClick={() => handleRemoveMarca(idx)} sx={{ border: "1px solid #f8d7da", borderRadius: "2px" }}>
                                            <DeleteIcon />
                                        </IconButton>
                                    )}
                                </Stack>
                            </Stack>

                            <ImagePreviewGrid files={m.imagenes} onDelete={(imgIdx) => handleDeleteImage(idx, imgIdx)} />
                        </Stack>
                    ))}

                    <Button startIcon={<AddCircleIcon />} onClick={handleAddMarca} variant="outlined" color="inherit" sx={{ alignSelf: "flex-start" }}>
                        Agregar otra marca
                    </Button>

                    <Button type="submit" variant="contained" color="primary" disabled={loading} sx={{ py: 1.5, fontSize: "1.1rem" }}>
                        {loading ? <CircularProgress size={24} color="inherit" /> : "Guardar Marcas"}
                    </Button>
                </Stack>
            </form>
        </AdminFormContainer>
    );
};

export default AddBrandForm;