import { Box, Button, Card, Chip, Dialog, DialogActions, DialogContent, DialogTitle, Divider, IconButton, List, Stack, Typography, useTheme, useMediaQuery } from "@mui/material";
import { useCartStoreData, useCartStoreClearCart, useCartStoreRemoveFromCart, useCartStoreSetGenValue, useCartStoreOpen, useCartStoreGetTotal } from "../stores/useCartStore";
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import { useNavigate } from "react-router-dom";

const CartDialog = () => {
    const cartData = useCartStoreData();
    const clearCart = useCartStoreClearCart();
    const removeFromCart = useCartStoreRemoveFromCart();
    const open = useCartStoreOpen();
    const setGenValue = useCartStoreSetGenValue();
    const total = useCartStoreGetTotal();

    const navigate = useNavigate();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    const handleClose = () => setGenValue("open", false);

    const handleCheckout = () => {
        setGenValue("open", false);
        navigate("/checkout");
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            fullWidth
            maxWidth="sm"
            PaperProps={{
                sx: { borderRadius: "2px", borderTop: "4px solid #FF5E00", bgcolor: "#FFFFFF" }
            }}
        >
            <DialogTitle sx={{ fontWeight: "900", textTransform: "uppercase", color: "#1A1D20", pb: 1, pt: 3 }}>
                Orden de Compra
            </DialogTitle>

            <DialogContent dividers sx={{ px: { xs: 2, sm: 3 }, bgcolor: "#F4F6F8" }}>
                {cartData.length === 0 ? (
                    <Typography variant="body1" sx={{ textAlign: "center", my: 5, color: "#5A6B7C", fontWeight: "700" }}>
                        Tu carrito de herramientas está vacío.
                    </Typography>
                ) : (
                    <>
                        <List disablePadding>
                            {cartData.map((item) => (
                                <Card
                                    key={item.id}
                                    sx={{
                                        mb: 2, borderRadius: "2px", p: 1.5,
                                        border: "1px solid #E0E4E8", boxShadow: "none", bgcolor: "#FFFFFF"
                                    }}
                                >
                                    <Stack direction="row" spacing={2} alignItems="center">

                                        <Box
                                            component="img"
                                            src={`${import.meta.env.VITE_API_URL}${item.imagenes?.[0]}`}
                                            alt={item.nombre}
                                            onError={(e) => (e.target.src = "/placeholder.png")}
                                            sx={{
                                                width: 70, height: 70, objectFit: "contain",
                                                bgcolor: "#F4F6F8", p: 0.5, borderRadius: "2px",
                                                mixBlendMode: "multiply", border: "1px solid #E0E4E8"
                                            }}
                                        />

                                        <Box sx={{ flex: 1, width: "100%" }}>
                                            <Typography fontWeight="800" color="#1A1D20" lineHeight={1.2}>
                                                {item.nombre}
                                            </Typography>
                                            <Typography variant="body2" color="#FF5E00" fontWeight="bold" mb={0.5}>
                                                ${item.precioBase?.toFixed(2)} c/u
                                            </Typography>

                                            <Stack direction="row" spacing={1} flexWrap="wrap">
                                                {item.variantes?.map((variante, idx) => (
                                                    <Chip
                                                        key={idx}
                                                        label={`${variante.atributo} (x${variante.cantidad})`}
                                                        size="small"
                                                        sx={{ fontSize: "0.75rem", fontWeight: "700", borderRadius: "2px", bgcolor: "#E0E4E8", color: "#1A1D20" }}
                                                    />
                                                ))}
                                            </Stack>

                                            <Typography variant="body2" fontWeight="800" color="#1A1D20" sx={{ mt: 1 }}>
                                                Subtotal: ${item.subtotal?.toFixed(2)}
                                            </Typography>
                                        </Box>

                                        <IconButton color="error" onClick={() => removeFromCart(item.id)} sx={{ border: "1px solid #f8d7da", borderRadius: "2px", "&:hover": { bgcolor: "#f8d7da" } }}>
                                            <DeleteForeverIcon />
                                        </IconButton>
                                    </Stack>
                                </Card>
                            ))}
                        </List>

                        <Divider sx={{ my: 2, borderColor: "#E0E4E8" }} />

                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography variant="subtitle1" fontWeight="800" color="#5A6B7C" textTransform="uppercase">
                                Total Estimado
                            </Typography>
                            <Typography variant="h5" fontWeight="900" color="#1A1D20">
                                ${total.toFixed(2)} MXN
                            </Typography>
                        </Stack>
                    </>
                )}
            </DialogContent>

            <DialogActions sx={{ justifyContent: "space-between", p: 3, bgcolor: "#FFFFFF" }}>
                <Button variant="outlined" onClick={clearCart} disabled={cartData.length === 0} sx={{ color: "#D32F2F", borderColor: "#D32F2F", fontWeight: "700", borderRadius: "2px" }}>
                    VACIAR
                </Button>

                <Button
                    variant="contained"
                    startIcon={<ShoppingCartCheckoutIcon />}
                    onClick={handleCheckout}
                    disabled={cartData.length === 0}
                    sx={{ bgcolor: "#FF5E00", color: "#FFFFFF", fontWeight: "800", px: 4, py: 1.5, borderRadius: "2px", "&:hover": { bgcolor: "#E65500" } }}
                >
                    PROCESAR ORDEN
                </Button>
            </DialogActions>
        </Dialog>
    );
};
export default CartDialog;