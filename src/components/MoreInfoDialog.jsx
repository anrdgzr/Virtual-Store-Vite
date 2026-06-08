import { useState, useEffect } from "react";
import { Box, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, IconButton, Stack, TextField, Typography, Divider, Chip } from "@mui/material";
import { useCartStoreAddToCart, useCartStoreData } from "../stores/useCartStore";
import ProductCarousel from "./ProductCarousel";
import CustomSelect from "./CustomSelect";
import AddCircleIcon from '@mui/icons-material/AddCircle';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { notify } from "../utils/notify";

const MoreInfoDialog = ({
    productoSeleccionado,
    onClose = () => { },
    open
}) => {
    const initialStateVariantes = [{
        sku: "",
        atributo: "",
        cantidad: "",
    }];

    const addToCart = useCartStoreAddToCart();
    const cart = useCartStoreData();

    const [variantesSeleccionadas, setVariantesSeleccionadas] = useState(initialStateVariantes);

    useEffect(() => {
        if (open) {
            setVariantesSeleccionadas([{ sku: "", atributo: "", cantidad: "" }]);
        }
    }, [open]);

    const handleAddToCart = () => {
        const variantesIncorrectas = variantesSeleccionadas.filter(v => v.cantidad <= 0 || !v.sku);
        if (variantesIncorrectas.length > 0) {
            notify.warning("Por favor, selecciona una variante y una cantidad válida.");
            return;
        }

        for (let varianteDeseada of variantesSeleccionadas) {
            const varianteDB = productoSeleccionado.variantes.find(v => v.sku === varianteDeseada.sku);
            const stockDisponible = varianteDB ? Number(varianteDB.cantidad) : 0;

            const itemEnCarrito = cart.find(item => item.id === (productoSeleccionado._id || productoSeleccionado.id));
            const varianteEnCarrito = itemEnCarrito?.variantes?.find(v => v.sku === varianteDeseada.sku);
            const cantidadYaEnCarrito = varianteEnCarrito ? Number(varianteEnCarrito.cantidad) : 0;

            const totalIntentado = Number(varianteDeseada.cantidad) + cantidadYaEnCarrito;

            if (totalIntentado > stockDisponible) {
                notify.error(`Solo quedan ${stockDisponible} unidades de "${varianteDeseada.atributo}". (Ya tienes ${cantidadYaEnCarrito} en tu carrito).`);
                return;
            }
        }

        const itemCarrito = {
            ...productoSeleccionado,
            variantes: variantesSeleccionadas.map((v) => ({
                sku: v.sku,
                atributo: v.atributo,
                cantidad: Number(v.cantidad)
            }))
        };

        addToCart(itemCarrito, variantesSeleccionadas);
        notify.success("¡Herramienta agregada al carrito!");

        handleClose();
    };

    const handleChangeVariante = (idx, valueObj, field) => {
        setVariantesSeleccionadas((prev) =>
            prev.map((v, i) => {
                if (i !== idx) return v;

                if (field === "dropdown") {
                    return { ...v, sku: valueObj.sku, atributo: valueObj.atributo };
                }

                if (field === "q") {
                    return { ...v, cantidad: valueObj };
                }

                return v;
            })
        );
    };

    const handleAddVarianteRow = () => {
        setVariantesSeleccionadas((prev) => [
            ...prev,
            { sku: "", atributo: "", cantidad: "" }
        ]);
    };

    const handleDeleteVarianteRow = (idx) => {
        setVariantesSeleccionadas((prev) => {
            if (prev.length === 1) return initialStateVariantes;
            return prev.filter((_, i) => i !== idx);
        });
    };

    const handleClose = () => {
        onClose();
        setVariantesSeleccionadas(initialStateVariantes);
    }

    return (
        <>
            {productoSeleccionado && (
                <Dialog
                    open={open}
                    onClose={handleClose}
                    maxWidth="sm"
                    fullWidth
                    PaperProps={{
                        sx: {
                            border: "1px solid #E0E4E8",
                            borderRadius: "2px",
                            boxShadow: "0px 8px 24px rgba(0,0,0,0.1)",
                            bgcolor: "#FFFFFF",
                        }
                    }}
                >
                    <DialogTitle sx={{
                        fontWeight: "900",
                        textTransform: "uppercase",
                        color: "#1A1D20",
                        borderBottom: "1px solid #E0E4E8",
                        bgcolor: "#F4F6F8",
                        pb: 2
                    }}>
                        {productoSeleccionado.nombre}
                    </DialogTitle>

                    <DialogContent sx={{ p: 0 }}>
                        <Box sx={{ p: 2, bgcolor: "#F4F6F8" }}>
                            <ProductCarousel producto={productoSeleccionado} />
                        </Box>

                        <Box sx={{ p: 3 }}>
                            <Stack direction="row" alignItems="center" justifyContent="space-between" mb={2}>
                                {productoSeleccionado.marca?.marca && (
                                    <Chip
                                        label={productoSeleccionado.marca.marca}
                                        size="small"
                                        sx={{ bgcolor: "#E0E4E8", color: "#1A1D20", fontWeight: "700", borderRadius: "2px" }}
                                    />
                                )}
                                <Typography variant="h5" fontWeight="900" color="#FF5E00">
                                    ${productoSeleccionado.precioBase}
                                </Typography>
                            </Stack>

                            <DialogContentText sx={{ fontSize: "0.95rem", color: "#5A6B7C", mb: 3 }}>
                                {productoSeleccionado.descripcion}
                            </DialogContentText>

                            <Divider sx={{ mb: 3 }} />

                            <Typography variant="subtitle2" fontWeight="800" color="#1A1D20" textTransform="uppercase" mb={2}>
                                SELECCIONAR ESPECIFICACIONES
                            </Typography>

                            <Stack spacing={2}>
                                {variantesSeleccionadas.map((v, idx) => (
                                    <Box key={idx} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                        <CustomSelect
                                            label="Variante (Atributo)"
                                            value={v.atributo}
                                            onChange={(e) => {
                                                const selectedOption = productoSeleccionado.variantes.find(dbVar => dbVar.atributo === e.target.value);
                                                handleChangeVariante(idx, selectedOption, "dropdown");
                                            }}
                                            options={productoSeleccionado.variantes}
                                            getOptionLabel={(o) => `${o.atributo} (Stock: ${o.cantidad})`}
                                            getOptionValue={(o) => o.atributo}
                                            emptyOptionLabel="Seleccionar variante"
                                            sx={{ flex: 2 }}
                                            required
                                        />
                                        <TextField
                                            label="Cantidad"
                                            type="number"
                                            size="small"
                                            value={v.cantidad}
                                            onChange={(e) => handleChangeVariante(idx, e.target.value, "q")}
                                            sx={{ flex: 1 }}
                                        />
                                        {variantesSeleccionadas.length > 1 && (
                                            <IconButton
                                                color="error"
                                                onClick={() => handleDeleteVarianteRow(idx)}
                                                sx={{ border: "1px solid #f8d7da", borderRadius: "2px" }}
                                            >
                                                <DeleteForeverIcon />
                                            </IconButton>
                                        )}
                                    </Box>
                                ))}

                                <Button
                                    variant="outlined"
                                    startIcon={<AddCircleIcon />}
                                    onClick={handleAddVarianteRow}
                                    sx={{ alignSelf: "flex-start", color: "#5A6B7C", borderColor: "#E0E4E8", borderRadius: "2px" }}
                                >
                                    Añadir otra variante
                                </Button>
                            </Stack>
                        </Box>
                    </DialogContent>

                    <DialogActions sx={{ p: 3, bgcolor: "#F4F6F8", borderTop: "1px solid #E0E4E8", justifyContent: "space-between" }}>
                        <Button onClick={handleClose} sx={{ color: "#5A6B7C", fontWeight: "700" }}>
                            CANCELAR
                        </Button>
                        <Button
                            variant="contained"
                            startIcon={<ShoppingCartIcon />}
                            onClick={handleAddToCart}
                            sx={{
                                bgcolor: "#FF5E00",
                                color: "#FFFFFF",
                                fontWeight: "800",
                                borderRadius: "2px",
                                px: 4,
                                py: 1.5,
                                "&:hover": { bgcolor: "#E65500" }
                            }}
                        >
                            AGREGAR
                        </Button>
                    </DialogActions>
                </Dialog>
            )}
        </>
    )
}

export default MoreInfoDialog;