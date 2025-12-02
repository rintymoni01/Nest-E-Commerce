import React from 'react';
import { Link, Outlet } from 'react-router';
import TopHeader from '../Components/Sheard/Header/TopHeader';
import Header from '../Components/Sheard/Header/Header';
import Hero from '../Page/Home/HomeComponents/Hero';
import Headerh from '../Components/Sheard/Header/Headerh';
import Footer from '../Components/Footer';


const Root = () => {
    return (
        <div>
           

         <Headerh></Headerh>
        
            <Outlet></Outlet>
           <Footer></Footer>
          
        </div>
    );
};

export default Root;