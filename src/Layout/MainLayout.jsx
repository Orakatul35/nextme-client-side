import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Component/Navbar';
import Home from '../Pages/Home';


const Layout = () => {
    return (
        <div>
           <Navbar></Navbar>
           <Home></Home>
            <Outlet></Outlet>
        </div>
    );
};

export default Layout;