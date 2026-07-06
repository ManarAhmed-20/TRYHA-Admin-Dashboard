import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "./components/layout/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import UsersManagement from "./pages/admin/UsersManagement";
import Login from "./pages/Login";
import SellersManagement from "./pages/admin/SellersManagement";
import ProductsManagement from "./pages/admin/ProductsManagement";
import AttributesManagement from "./pages/admin/AttributesManagement";
import AdministratorsManagement from "./pages/admin/AdministratorsManagement";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("adminToken");
  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="users" element={<UsersManagement />} />
          <Route path="sellers" element={<SellersManagement />} />
          <Route path="products" element={<ProductsManagement />} />
          <Route path="attributes" element={<AttributesManagement />} />
          <Route path="administrators" element={<AdministratorsManagement />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
