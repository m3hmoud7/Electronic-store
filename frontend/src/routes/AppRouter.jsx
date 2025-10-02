import React from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home";
import Contact from "../pages/Contact";
import About from "../pages/About";
import Blog from "../pages/Blog";
import ErrorPage from "../pages/ErrorPage";
import PrivacyPolicyPage from "../pages/PrivacyPolicyPage";
import FAQPage from "../pages/FAQPage";
import ProductsDetails from "../components/productsDetails/ProductsDetails";
import ShopPage from "../pages/ShopPage";
import MyAccountPage from "../pages/MyAccountPage";
import WishListPage from "../pages/WishListPage";
import CartPage from './../pages/CartPage';

export default function AppRouter() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route
            path="frequentlyquestions"
            element={<FAQPage/>}
          />
          <Route path="privacypolicy" element={<PrivacyPolicyPage/>} />
          <Route path="checkout" element={<h1>Checkout</h1>} />
          <Route path="cart" element={<CartPage/>} />
          <Route path="wishlist" element={<WishListPage/>} />
          <Route path="myaccount" element={<MyAccountPage/>} />
          <Route path="shop" element={<ShopPage/>} />
          <Route path="productdetails" element={ <ProductsDetails/> } />
          <Route path="contact" element={<Contact />} />
          <Route path="about" element={<About />} />
          <Route path="blog" element={<Blog />} />
          <Route path="*" element={<ErrorPage />} />
        </Route>
      </Routes>
    </>
  );
}
