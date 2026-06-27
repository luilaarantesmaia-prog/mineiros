import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LangProvider } from "./i18n/LangContext";
import { CartProvider } from "./cart/CartContext";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { CartDrawer } from "./components/CartDrawer";
import { ScrollToTop } from "./components/ScrollToTop";
import { HomePage } from "./pages/HomePage";
import { MenuPage } from "./pages/MenuPage";
import { CateringPage } from "./pages/CateringPage";
import { StoryPage } from "./pages/StoryPage";
import { ContactPage } from "./pages/ContactPage";
import { Toaster } from "./components/ui/sonner";

function App() {
  return (
    <div className="App min-h-screen flex flex-col bg-[#FDF6EC] text-[#6B3A2A]">
      <LangProvider>
        <CartProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Header />
            <div className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/menu" element={<MenuPage />} />
                <Route path="/catering" element={<CateringPage />} />
                <Route path="/story" element={<StoryPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </div>
            <Footer />
            <CartDrawer />
            <Toaster position="top-right" richColors />
          </BrowserRouter>
        </CartProvider>
      </LangProvider>
    </div>
  );
}

export default App;
