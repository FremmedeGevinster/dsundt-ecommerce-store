import Signup from "./components/Signup.jsx";
import Signin from "./components/Signin.jsx";
import Account from "./components/Account.jsx";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import ProtectedRouter from "./components/ProtectedRouter.js";
import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import Cart from "./components/Cart.jsx";
import ProductDetails from "./components/ProductDetails.jsx"
import Footer from "./components/Footer.jsx"
import Favorites from "./components/Favorites.jsx";
import Categories from "./components/Categories.jsx";
import Orders from "./components/Orders.jsx";
import Orderconfirmation from "./components/Orderconfirmation.jsx";

function App() {
  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/account" element={
            <ProtectedRouter>
              <Account />
            </ProtectedRouter>
          } />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/favorites" element={
            <ProtectedRouter>
              <Favorites />
            </ProtectedRouter>
          } />
          <Route path="/categories" element={<Categories />} />
          <Route path="/orders" element={
            <ProtectedRouter>
              <Orders />
            </ProtectedRouter>
          } />
          <Route path="/orderconfirmation" element={
            <ProtectedRouter>
              <Orderconfirmation />
            </ProtectedRouter>
          } />
        </Routes>
        {/* <Footer /> */}
      </Router>
    </>
  );
}

export default App;
