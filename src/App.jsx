import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
import Home from "./page/home/Home";
import About from "./page/about/About";
import LoginPage from "./page/auth/LoginPage";
import RegisterPage from "./page/auth/RegisterPage";
import NotFound from "./page/NotFound"; 
import MainLayout from "./component/Layout/MainLayout"
import Role from "./page/role/Role";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout/>}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/role" element={<Role />} />
        <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
