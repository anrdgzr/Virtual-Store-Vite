import { useState } from "react";
import { TextField, Button, Box, Typography, Stack, Divider } from "@mui/material";
import { GoogleLogin } from '@react-oauth/google';
import { api } from "../../network/api";
import { useNavigate } from "react-router-dom";
import { notify } from "../../utils/notify";

const Register = () => {
    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            notify.warning("Las contraseñas no coinciden");
            return;
        }

        if (password.length < 6) {
            notify.warning("La contraseña debe tener al menos 6 caracteres");
            return;
        }

        setLoading(true);

        try {
            const res = await api.post("/api/auth/register", {
                nombre,
                email,
                password
            });

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("role", JSON.stringify(res.data.role));

            notify.success("¡Cuenta creada con éxito!");
            window.location.href = "/cat";

        } catch (err) {
            console.error(err);
            const errorMsg = err.response?.data?.message || "Error al crear la cuenta";
            notify.error(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSuccess = async (credentialResponse) => {
        try {
            const res = await api.post("/api/auth/google", {
                token: credentialResponse.credential
            });

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("role", JSON.stringify(res.data.role));

            notify.success("¡Cuenta vinculada con Google exitosamente!");
            window.location.href = "/cat";
        } catch (error) {
            console.error(error);
            notify.error("Error al registrar con Google");
        }
    };

    return (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="85vh" p={2} bgcolor="#F4F6F8">
            <Box
                sx={{
                    p: { xs: 4, sm: 5 },
                    width: "100%",
                    maxWidth: 450,
                    bgcolor: "#FFFFFF",
                    border: "1px solid #E0E4E8",
                    borderTop: "4px solid #FF5E00",
                    borderRadius: "2px",
                    boxShadow: "0px 8px 24px rgba(0,0,0,0.05)"
                }}
            >
                <Typography variant="h5" fontWeight="900" textAlign="center" mb={1} color="#1A1D20" textTransform="uppercase">
                    Registro de Usuario
                </Typography>
                <Typography variant="body2" textAlign="center" color="#5A6B7C" fontWeight="700" mb={4}>
                    Crea tu cuenta para gestionar herramientas y órdenes.
                </Typography>

                <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
                    <GoogleLogin
                        onSuccess={handleGoogleSuccess}
                        onError={() => notify.error("El registro con Google falló")}
                        theme="outline"
                        size="large"
                        shape="rectangular"
                        text="signup_with"
                        width="100%"
                    />
                </Box>

                <Divider sx={{ my: 3, "&::before, &::after": { borderColor: "#E0E4E8" } }}>
                    <Typography fontWeight="800" color="#8C92AC" fontSize="0.8rem">O CON CORREO</Typography>
                </Divider>

                <form onSubmit={handleSubmit}>
                    <Stack spacing={2.5}>
                        <TextField
                            label="Nombre Completo"
                            type="text"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            required
                            fullWidth
                        />
                        <TextField
                            label="Correo electrónico"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            fullWidth
                        />
                        <TextField
                            label="Contraseña"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            fullWidth
                        />
                        <TextField
                            label="Confirmar Contraseña"
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            fullWidth
                        />

                        <Button
                            type="submit"
                            fullWidth
                            disabled={loading}
                            sx={{
                                py: 1.5,
                                mt: 2,
                                bgcolor: "#FF5E00", // Safety Orange for primary action
                                color: "#FFFFFF",
                                fontSize: "1rem",
                                fontWeight: "800",
                                borderRadius: "2px",
                                "&:hover": {
                                    bgcolor: "#E65500",
                                }
                            }}
                        >
                            {loading ? "PROCESANDO..." : "CREAR CUENTA"}
                        </Button>
                    </Stack>
                </form>

                <Typography textAlign="center" mt={4} fontWeight="700" color="#5A6B7C" fontSize="0.9rem">
                    ¿Ya tienes cuenta?{' '}
                    <Box
                        component="span"
                        onClick={() => navigate("/login")}
                        sx={{
                            color: "#FF5E00",
                            cursor: "pointer",
                            fontWeight: "800",
                            "&:hover": { textDecoration: "underline" }
                        }}
                    >
                        Inicia sesión aquí
                    </Box>
                </Typography>
            </Box>
        </Box>
    );
};

export default Register;