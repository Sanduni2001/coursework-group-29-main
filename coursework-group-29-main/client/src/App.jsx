import React from "react";
import { Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage.jsx";
import Menu from "./pages/Menu.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Reviews from "./pages/Reviews.jsx";
import Cart from "./pages/Cart.jsx";
import Login from "./pages/auth/login.jsx"; 
import AdminDashboard from "./pages/Admin/AdminDashboard.jsx";
import AdminRoute from "./components/AdminRoute.jsx"; 
import Signup from "./pages/auth/signup.jsx";
import ForgetPassword from "./pages/auth/forgetpassword.jsx";
import ResetPassword from "./pages/auth/resetpassword.jsx";
import AdminNav from "./components/admin/adminNav.jsx";
import AdminProducts from "./pages/Admin/adminProducts.jsx";
import AdminUsers from "./pages/Admin/adminUsers.jsx";
import AdminEmployees from "./pages/Admin/adminEmployees.jsx";
import AdminOrder from "./pages/Admin/adminOrder.jsx";


const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/reviews" element={<Reviews />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgetpassword" element={<ForgetPassword />} />
      <Route path="/resetpassword" element={<ResetPassword />} />
      <Route 
        path="/admin/dashboard" 
        element={
          <AdminRoute>
            <AdminNav />
            <AdminDashboard />
          </AdminRoute>
        } 
      />
      <Route 
        path="/admin/products" 
        element={
          <AdminRoute>
            <AdminNav />
            <AdminProducts />
          </AdminRoute>
        } 
      />
      <Route 
        path="/admin/users" 
        element={
          <AdminRoute>
            <AdminNav />
            <AdminUsers />
          </AdminRoute>
        } 
      />
      <Route 
        path="/admin/employees" 
        element={
          <AdminRoute>
            <AdminNav />
            <AdminEmployees />
          </AdminRoute>
        } 
      />
      <Route 
        path="/admin/orders" 
        element={
          <AdminRoute>
            <AdminNav />
            <AdminOrder />
          </AdminRoute>
        } 
      />
    </Routes>
  );
}

export default App;