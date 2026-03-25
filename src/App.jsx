import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./assets/pages/Login";
import Signup from "./assets/pages/Signup";
import AdminDashboard from "./assets/pages/AdminDashboard";
import CustomerDashboard from "./assets/pages/CustomerDashboard";
import AddProduct from "./assets/pages/AddProduct";
import UpdateProduct from "./assets/pages/UpdateProduct";
import DeleteProduct from "./assets/pages/DeleteProduct";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/customer-dashboard" element={<CustomerDashboard />} />

        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/update-product/:id" element={<UpdateProduct />} />
        <Route path="/delete-product/:id" element={<DeleteProduct />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;

