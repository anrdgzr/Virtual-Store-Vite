import { Grid, Box, Typography } from "@mui/material";

const BrandMosaic = ({ brands }) => {
  if (!brands || brands.length === 0) return null;

  return (
    <Grid container spacing={2} justifyContent="center" alignItems="center">
      {brands.map((brand, idx) => (
        <Grid item xs={6} sm={4} md={2} key={idx}>
          <Box
            sx={{
              height: 100,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              p: 2,
              bgcolor: "#F4F6F8",
              border: "1px solid #E0E4E8",
              borderRadius: "2px",
              transition: "all 0.3s ease",
              filter: "grayscale(100%)",
              opacity: 0.6,
              cursor: "pointer",
              "&:hover": {
                filter: "grayscale(0%)",
                opacity: 1,
                borderColor: "#FF5E00",
                boxShadow: "0px 4px 12px rgba(0,0,0,0.05)",
                transform: "translateY(-2px)"
              }
            }}
          >
            {brand.imagenes && brand.imagenes.length > 0 ? (
              <Box
                component="img"
                src={`${import.meta.env.VITE_API_URL}${brand.imagenes[0]}`}
                alt={brand.marca}
                sx={{
                  maxWidth: "100%",
                  maxHeight: "100%",
                  objectFit: "contain",
                  mixBlendMode: "multiply"
                }}
              />
            ) : (
              <Typography variant="caption" fontWeight="900" color="#5A6B7C" textTransform="uppercase">
                {brand.marca}
              </Typography>
            )}
          </Box>
        </Grid>
      ))}
    </Grid>
  );
};

export default BrandMosaic;