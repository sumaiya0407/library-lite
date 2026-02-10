import { Route, Routes } from "react-router-dom";
// import  HomePage  from "../pages/HomePage.jsx";
// import AboutPage from "../pages/AboutPage.jsx";
import BooksPage from "../pages/BooksPage.jsx";
import ContactPage from "../pages/ContactPage.jsx";
import { lazy, Suspense } from "react";
import Loading from "../components/Loading.jsx";
import AdminLogin from "../pages/AdminLogin.jsx";
const HomePage= lazy(()=> import('../pages/HomePage.jsx'))
const AboutPage= lazy(()=> import('../pages/AboutPage.jsx'))
const AdminPage= lazy(()=> import('../pages/AdminPage.jsx'))
const AppRoutes = () => {
    return ( <Routes>
        <Route path="/" element={<Suspense fallback={<Loading/>}><HomePage/></Suspense>}/>
        <Route path="/about" element={<Suspense fallback={<Loading/>} ><AboutPage/></Suspense>}/>
        <Route path="/book" element={<BooksPage/>}/>
        <Route path="/contact" element={<ContactPage/>}/>
        
        <Route path="/admin-login" element={<AdminLogin/>}/>
        <Route path="/admin-page" element={<AdminPage/>}/>
    </Routes> );
}
 
export default AppRoutes;