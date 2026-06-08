import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Catalogo from "../pages/Catalogo";
import AdminPanel from "../pages/AdminPanel";
import Login from "../pages/users/Login";
import ProtectedRoutes from "../components/ProtectedRoutes";
import Checkout from "../pages/Checkout";
import AdminLayout from "../components/layouts/AdminLayout";
import Dashboard from "../pages/Dashboard";
import Register from "../pages/users/Register";
import Profile from "../pages/users/Profile";

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cat" element={<Catalogo />} />
            <Route path="/login" element={<Login />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/register" element={<Register />} />

            <Route
                path="/profile"
                element={
                    <ProtectedRoutes allowedRoles={["admin", "user"]}>
                        <Profile />
                    </ProtectedRoutes>
                }
            />

            <Route
                path="/admin"
                element={
                    <ProtectedRoutes allowedRoles={["admin"]}>
                        <AdminLayout />
                    </ProtectedRoutes>
                }
            >
                <Route path="panel" element={<AdminPanel />} />
                <Route path="dashboard" element={<Dashboard />} />
            </Route>
        </Routes>
    );
};

export default AppRoutes;