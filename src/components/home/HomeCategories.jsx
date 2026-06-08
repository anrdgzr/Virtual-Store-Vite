import { useEffect, useState } from "react";
import { Grid, Box, Typography, Skeleton } from "@mui/material";
import { api } from "../../network/api";
import CategoryCard from "./CategoryCard";

const HomeCategories = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await api.get("/api/categories");
                setCategories(res.data);
            } catch (error) {
                console.error("Error fetching categories", error);
            } finally {
                setLoading(false);
            }
        };
        fetchCategories();
    }, []);

    if (loading) {
        return <Skeleton variant="rectangular" width="100%" height={200} />;
    }

    if (categories.length === 0) return null;

    return (
        <Box sx={{ py: 6, bgcolor: "#FFFFFF" }}>
            <Typography variant="h5" fontWeight="900" textAlign="center" mb={4} color="#1A1D20" textTransform="uppercase">
                Comprar por Categoría
            </Typography>
            <Grid container spacing={3} justifyContent="center">
                {categories.map((cat) => (
                    <Grid item xs={6} sm={4} md={3} key={cat._id}>
                        <CategoryCard category={cat} />
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default HomeCategories;