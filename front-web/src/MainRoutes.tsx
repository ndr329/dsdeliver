import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from "./Home";
import Orders from "./Orders";
import Navbar from "./Navbar";

function MainRoutes() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/orders" element={<Orders />} />
                <Route path="/" element={<Home />} />
            </Routes>
        </BrowserRouter>
    );
}

export default MainRoutes;