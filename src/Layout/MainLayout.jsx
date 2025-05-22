import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Component/Navbar';
import Home from '../Pages/Home';
import Footer from '../Component/Footer';


const Layout = () => {
    return (
        <div>
           <Navbar></Navbar>
           <Home></Home>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Layout;