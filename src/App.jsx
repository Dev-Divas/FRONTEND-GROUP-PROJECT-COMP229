
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import MyAccount from './pages/MyAccount';
import Checkout from './pages/Checkout';
import ManageProducts from './pages/ManageProducts';

import { AuthProvider } from './components/AuthContext';

function App() {
  const currentPath = window.location.pathname;

  return (
    <AuthProvider>
      <Navbar />

      {currentPath === '/shop' ? (
        <Shop />
      ) : currentPath === '/product-details' ? (
        <ProductDetails />
      ) : currentPath === '/login' ? (
        <Login />
      ) : currentPath === '/register' ? (
        <Register />
      ) : currentPath === '/my-account' ? (
        <MyAccount />
      ) : currentPath === '/checkout' ? (
        <Checkout />
      ) : currentPath === '/manage-products' ? (
        <ManageProducts />
      ) : (
        <Home />
      )}

      <Footer />
    </AuthProvider>
  );
}

export default App;
