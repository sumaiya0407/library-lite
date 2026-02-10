import Footer from "./Footer";
import NavigationBar from "./NavigationBar";

const Layout = ({children}) => {
    return ( <>
    <header>

    <NavigationBar/>
    </header>
    <main className=" min-vh-100  container-fluid px-3">
        {children}
    </main>

    <footer className=" p-2 bg-dark">
        <Footer/>
    </footer>

    </> );
}
 
export default Layout;