import React from 'react';
import { Link, Outlet } from 'react-router';
import TopHeader from '../Components/Sheard/Header/TopHeader';
import Header from '../Components/Sheard/Header/Header';


const Root = () => {
    return (
        <div>
           

            <Link to="/"></Link>
            <Link to="/about"></Link>
            <Link to="/contact"></Link>
            <Outlet></Outlet>
           
          
        </div>
    );
};

export default Root;