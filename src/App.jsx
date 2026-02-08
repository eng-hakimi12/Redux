import Product from "./pages/Product"
import Header from "./components/Header"
import Home from "./pages/Home"
import Data from "./components/Data"
import Cart from "./pages/Cart"
import { Routes, Route } from "react-router-dom"

function App() {
  return <>

  <Header />
  <Routes >
    <Route path="/" element={<Home />} />
    <Route path="/product" element={<Product Data={Data}  />} />
    <Route path="/cart" element={<Cart />} />
  </Routes>

  </>
}

export default App