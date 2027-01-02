import { BrowserRouter, Routes, Route } from "react-router-dom";

import PublicLayout from "./workspaces/public-website/PublicLayout";
import Home from "./workspaces/public-website/pages/Home";
import Products from "./workspaces/public-website/pages/Products";
import About from "./workspaces/public-website/pages/About";
import Contact from "./workspaces/public-website/pages/Contact";
import Login from "./workspaces/user-panel/pages/Login";
import Register from "./workspaces/user-panel/pages/Register";
import Dashboard from "./workspaces/user-panel/pages/Dashboard";
import Profile from "./workspaces/user-panel/pages/Profile";
import MyOrders from "./workspaces/user-panel/pages/MyOrders";
import AdminLayout from "./workspaces/web-admin/layouts/AdminLayout";
import AdminDashboard from "./workspaces/web-admin/pages/Dashboard";
import AdminProducts from "./workspaces/web-admin/pages/Products";
import AdminOrders from "./workspaces/web-admin/pages/Orders";
import AdminCustomers from "./workspaces/web-admin/pages/Customers";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Public authentication pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected user pages */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/my-orders" element={<MyOrders />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;