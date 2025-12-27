import React from 'react';

import { Outlet } from 'react-router';

import Navbar from './Navbar';
import Footer from './Footer';

const Root = () => {
    return (
        <div>
            <Navbar ></Navbar>
            <div className='  bg-gray-200'>
            </div>
            <div className='mt-18  mb-5  min-h-[calc(100vh-200px)]'>
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;