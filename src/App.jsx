import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Header from "./component/Header";
import { Toaster } from "react-hot-toast";
import { useTranslation } from "react-i18next";
function App() {
  const language = useTranslation();
  return (
    <>
      <Toaster position={language === 'en' ? 'top-right' : 'top-left'} toastOptions={{
        style: { direction: language === "ar" ? "rtl" : "ltr" },
      }} />
      <Header />
      <Routes>
        <Route path="/" element={<Home />}></Route>
      </Routes>
    </>
  )
}

export default App
