import { motion } from "framer-motion";
import { Container, Typography, Stack, Box } from "@mui/material";
import HardwareIcon from '@mui/icons-material/Hardware';
import PaymentIcon from '@mui/icons-material/Payment';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';

const pasos = [
  {
    icon: <HardwareIcon sx={{ fontSize: 60, color: "#FF5E00" }} />,
    paso: "1. COTIZA Y SELECCIONA",
    descripcion: "Explora nuestro catálogo de equipos y selecciona las herramientas exactas que tu proyecto requiere.",
  },
  {
    icon: <PaymentIcon sx={{ fontSize: 60, color: "#FF5E00" }} />,
    paso: "2. PROCESA LA ORDEN",
    descripcion: "Confirma tu carrito, aplica tus descuentos y elige tu método de pago preferido.",
  },
  {
    icon: <LocalShippingIcon sx={{ fontSize: 60, color: "#FF5E00" }} />,
    paso: "3. LOGÍSTICA DE ENTREGA",
    descripcion: "Recolecta en un punto seguro o recibe el equipo directamente en tu obra o taller.",
  },
];

const ComoFuncionamos = ({ beneficiosRef, beneficiosVisible }) => {
  return (
    <motion.div
      ref={beneficiosRef}
      initial={{ opacity: 0, y: 30 }}
      animate={beneficiosVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
    >
      <Container>
        <Typography
          variant="h4"
          fontWeight="900"
          gutterBottom
          textAlign="center"
          textTransform="uppercase"
          sx={{ color: "#FFFFFF", mb: 6 }}
        >
          Proceso de Compra
        </Typography>

        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={6}
          justifyContent="center"
          alignItems="flex-start"
        >
          {pasos.map((item, index) => (
            <Stack
              key={index}
              spacing={2}
              alignItems="center"
              sx={{ maxWidth: 300, textAlign: "center" }}
            >
              <Box
                sx={{
                  p: 3,
                  bgcolor: "rgba(255, 255, 255, 0.05)",
                  borderRadius: "2px",
                  border: "1px solid rgba(255, 255, 255, 0.1)"
                }}
              >
                {item.icon}
              </Box>
              <Typography variant="h6" fontWeight="800" sx={{ color: "#FFFFFF", mt: 2 }}>
                {item.paso}
              </Typography>
              <Typography variant="body2" sx={{ color: "#A0AAB4", lineHeight: 1.6 }}>
                {item.descripcion}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Container>
    </motion.div>
  );
};

export default ComoFuncionamos;