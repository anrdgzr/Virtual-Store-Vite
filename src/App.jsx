import { BrowserRouter as Router } from "react-router-dom";
import './App.css';
import Navbar from "./components/NavBar";
import CartDialog from "./components/CartDialog";
import { Toaster } from "react-hot-toast";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <Router>
      <Navbar />
      <Toaster position="bottom-center" reverseOrder={false} />
      <AppRoutes />
      <CartDialog />
    </Router>
  )
}

export default App;