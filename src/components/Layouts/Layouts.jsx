import Navbar from "../Header/Navbar";
import { Outlet } from "react-router";
import Footer from "../Footer/Footer";

import { Toaster } from "react-hot-toast";



const Layouts = () => {
 
  return (
    <div className="bg-blue-50">
      <Toaster position="top-center" reverseOrder={false} />
      <header className="w-11/12 mx-auto bg-blue-50">
        <Navbar></Navbar>
      </header>
      <main className="bg-blue-50 ">
       <Outlet></Outlet>
      </main>
      <footer className="bg-blue-50">
        <Footer></Footer>
      </footer>
      <Toaster />
    </div>
  );
};

export default Layouts;
