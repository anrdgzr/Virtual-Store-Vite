import { Typography, Stack, Box, Button, Container } from "@mui/material";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";
import { api } from "../network/api";
import { Link } from "react-router-dom";
import BrandMosaic from "../components/home/BrandMosaic";
import ProductosFavSlider from "../components/home/ProductosFavSlider";
import ComoFuncionamos from "../components/home/ComoFuncionamos";
import ContactSection from "../components/home/ContactSection";
import WhaFab from "../components/WhaFab";
import "../css/Home.css";
import HomeCategories from "../components/home/HomeCategories";

const Home = () => {
  const [productosFav, setProductosFav] = useState([]);
  const [brands, setBrands] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await api.get("/api/products");
      const filteredProducts = res.data?.filter(product => product.star === true);
      setProductosFav(filteredProducts);
    } catch (e) {
      console.error("Error fetching products", e);
    }
  };

  const fetchBrands = async () => {
    try {
      const res = await api.get("/api/brands");
      console.log("RES BRANDS: ", res)
      setBrands(res.data);
    } catch (e) {
      console.error("Error fetching brands", e);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchBrands();
  }, []);

  const { ref: productosRef, inView: productosVisible } = useInView({ triggerOnce: true, threshold: 0.2 });
  const { ref: beneficiosRef, inView: beneficiosVisible } = useInView({ triggerOnce: true, threshold: 0.2 });
  const { ref: redesRef, inView: redesVisible } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <Box sx={{ width: "100%", minHeight: "100vh", bgcolor: "#F4F6F8" }}>
      <Box
        sx={{
          bgcolor: "#1A1D20",
          color: "#fff",
          py: { xs: 8, md: 12 },
          px: 2,
          textAlign: "center",
          borderBottom: "4px solid #FF5E00"
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h2"
            fontWeight="900"
            textTransform="uppercase"
            letterSpacing="1px"
            sx={{ mb: 2, fontSize: { xs: "2.5rem", md: "4rem" } }}
          >
            Equipamiento de <br />
            <span style={{ color: "#FF5E00" }}>Grado Profesional</span>
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ mb: 5, maxWidth: "600px", mx: "auto", color: "#A0AAB4" }}
          >
            Las mejores marcas en herramientas manuales y eléctricas para contratistas y talleres.
          </Typography>
          <Button
            variant="contained"
            size="large"
            component={Link}
            to={"/cat"}
            sx={{
              bgcolor: "#FF5E00",
              color: "#fff",
              fontWeight: "bold",
              fontSize: "1.1rem",
              px: 4,
              py: 1.5,
              borderRadius: "2px",
              "&:hover": { bgcolor: "#E65500" }
            }}
          >
            EXPLORAR CATÁLOGO
          </Button>
        </Container>
      </Box>

      <Box sx={{ bgcolor: "#FFFFFF", py: 6, borderBottom: "1px solid #E0E4E8" }}>
        <Container maxWidth="lg">
          <Typography variant="h5" fontWeight="800" textAlign="center" mb={4} color="#1A1D20">
            MARCAS DISTRIBUIDAS
          </Typography>
          <BrandMosaic brands={brands} />
        </Container>
      </Box>

      <Box>
        <HomeCategories />
      </Box>

      <Box sx={{ py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" fontWeight="900" mb={4} color="#1A1D20" sx={{ textTransform: "uppercase" }}>
            Equipos Destacados
          </Typography>
          <ProductosFavSlider
            productos={productosFav}
            productosRef={productosRef}
            productosVisible={productosVisible}
          />
        </Container>
      </Box>

      <Box sx={{ bgcolor: "#1A1D20", py: 8, color: "#fff", borderTop: "4px solid #FF5E00" }}>
        <Container maxWidth="lg">
          <ComoFuncionamos
            beneficiosRef={beneficiosRef}
            beneficiosVisible={beneficiosVisible}
          />
        </Container>
      </Box>

      <Box sx={{ bgcolor: "#FFFFFF", py: 8 }}>
        <Container maxWidth="lg">
          <ContactSection
            redesRef={redesRef}
            redesVisible={redesVisible}
          />
        </Container>
      </Box>

      <WhaFab />
    </Box>
  );
};

export default Home;