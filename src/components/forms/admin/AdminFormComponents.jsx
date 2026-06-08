import { Paper, Typography, Box, Grid, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export const AdminFormContainer = ({ title, children }) => (
    <Box sx={{ maxWidth: { xs: "95%", sm: "80%", md: "900px" }, margin: "auto", py: 4 }}>
        <Paper
            elevation={0}
            sx={{
                p: { xs: 3, md: 5 },
                borderRadius: "2px",
                border: "1px solid #E0E4E8",
                borderTop: "4px solid #FF5E00",
                bgcolor: "#FFFFFF"
            }}
        >
            <Typography variant="h5" fontWeight="900" textTransform="uppercase" mb={4} color="#1A1D20">
                {title}
            </Typography>
            {children}
        </Paper>
    </Box>
);

export const ImagePreviewGrid = ({ files, onDelete }) => {
    if (!files || files.length === 0) return null;

    return (
        <Grid container spacing={2} sx={{ mt: 1 }}>
            {files.map((file, idx) => (
                <Grid item key={idx}>
                    <Box
                        sx={{
                            position: "relative",
                            width: 100, height: 100,
                            borderRadius: "2px",
                            border: "1px solid #E0E4E8",
                            overflow: "hidden",
                        }}
                    >
                        <Box
                            component="img"
                            src={URL.createObjectURL(file)}
                            alt={`preview-${idx}`}
                            sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                        <IconButton
                            size="small"
                            color="error"
                            onClick={() => onDelete(idx)}
                            sx={{
                                position: "absolute", top: 2, right: 2,
                                bgcolor: "rgba(255,255,255,0.9)",
                                borderRadius: "2px",
                                "&:hover": { bgcolor: "#fff" },
                            }}
                        >
                            <DeleteIcon fontSize="small" />
                        </IconButton>
                    </Box>
                </Grid>
            ))}
        </Grid>
    );
};