import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Header from "./component/Header";
import ScrollTopBtn from "./component/Scroll-Top-Btn";
import WhatsappBtn from "./component/Whatsapp-Btn";
import { Toaster } from "react-hot-toast";
import { useTranslation } from "react-i18next";
function App() {
  const language = useTranslation();
  return (
    <>
      <Toaster position="top-center" toastOptions={{
        style: { direction: language === "ar" ? "rtl" : "ltr", textAlign: 'center' },
      }} />
      <Header />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/shop" element={<Shop />}></Route>
      </Routes>
      <ScrollTopBtn />
      <WhatsappBtn />
    </>
  )
}

export default App;
