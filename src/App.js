
import './App.css';
import Login from './component/Login';
import UserList from './component/Userlist';
import {Routes, Route } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import Dashboard from './component/Dashboard';
import UserDetail from './component/Userdetail';
import ProductList from './component/Productlist';
import ProductDetail from './component/Productdetail';
import EditProductModal from './component/Editproduct';
import EditUserDrawer from './component/Edituser';

function App() {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard"
          element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />}
        />
        <Route path="/userlist" element={<UserList />} />
        <Route path="/userdetail/:userId" element={<UserDetail />} />
        <Route path="/productlist" element={<ProductList />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/editproduct/:id" element={<EditProductModal />} />
        <Route path="/edituser/:id" element={<EditUserDrawer />} />
      </Routes>
    </div>
  );
}

export default App;