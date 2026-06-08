import { Container, Typography, Stack, Box, Paper } from "@mui/material";
import { motion } from "framer-motion";
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import PermPhoneMsgIcon from '@mui/icons-material/PermPhoneMsg';
import PlaceIcon from '@mui/icons-material/Place';

const ContactSection = ({ redesRef, redesVisible }) => {
    const whaMessage = "Hola, me interesa realizar un pedido. ¿Podrían darme más información sobre sus herramientas?";
    const phone = "5215644889629";
    const waLink = `https://wa.me/${phone}?text=${encodeURIComponent(whaMessage)}`;

    return (
        <motion.div
            ref={redesRef}
            initial={{ opacity: 0, y: 30 }}
            animate={redesVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
        >
            <Container maxWidth="md">
                <Paper
                    elevation={0}
                    sx={{
                        p: { xs: 4, md: 6 },
                        textAlign: "center",
                        bgcolor: "#F4F6F8",
                        border: "1px solid #E0E4E8",
                        borderTop: "4px solid #FF5E00",
                        borderRadius: "2px"
                    }}
                >
                    <Typography variant="h4" fontWeight="900" textTransform="uppercase" color="#1A1D20" gutterBottom>
                        Atención a Clientes
                    </Typography>

                    <Typography variant="body1" color="#5A6B7C" fontWeight="700" sx={{ mb: 4, maxWidth: "600px", mx: "auto" }}>
                        Contáctanos para cotizaciones mayoristas, información sobre inventario o dudas sobre tu envío.
                    </Typography>

                    <Stack direction={{ xs: "column", sm: "row" }} spacing={4} justifyContent="center" alignItems="center" mb={5}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "#1A1D20" }}>
                            <PermPhoneMsgIcon sx={{ color: "#FF5E00" }} />
                            <Typography fontWeight="800">+52 56 4488 9629</Typography>
                        </Box>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "#1A1D20" }}>
                            <PlaceIcon sx={{ color: "#FF5E00" }} />
                            <Typography fontWeight="800">CDMX, México</Typography>
                        </Box>
                    </Stack>

                    <Typography variant="subtitle2" fontWeight="800" color="#8C92AC" textTransform="uppercase" mb={2}>
                        Nuestras Redes
                    </Typography>

                    <Stack direction="row" spacing={3} justifyContent="center" alignItems="center">
                        <Box component="a" href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" sx={{ color: "#1A1D20", transition: "color 0.2s", "&:hover": { color: "#E1306C" } }}>
                            <InstagramIcon sx={{ fontSize: 32 }} />
                        </Box>
                        <Box component="a" href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" sx={{ color: "#1A1D20", transition: "color 0.2s", "&:hover": { color: "#1877F2" } }}>
                            <FacebookIcon sx={{ fontSize: 32 }} />
                        </Box>
                        <Box component="a" href={waLink} target="_blank" rel="noopener noreferrer" sx={{ color: "#1A1D20", transition: "color 0.2s", "&:hover": { color: "#25D366" } }}>
                            <WhatsAppIcon sx={{ fontSize: 32 }} />
                        </Box>
                    </Stack>
                </Paper>
            </Container>
        </motion.div>
    );
};

export default ContactSection;