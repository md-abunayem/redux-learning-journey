import React from 'react';
import {BrowserRouter, Routes,Route} from "react-router";

import Home from '../pages/Home';
import AddBooks from '../features/books/AddBooks';
import ShowBooks from '../features/books/ShowBooks';
import Error from '../pages/Error';
import NavBar from '../layouts/NavBar';
import Footer from '../layouts/Footer';
import EditBook from '../features/books/EditBook';

const AppRoutes = () => {
  return (
    <BrowserRouter>
        <NavBar></NavBar>
        <Routes>
            <Route path='/' element={<Home/>}></Route>
            <Route path='/home' element={<Home/>}></Route>
            <Route path='/show-books' element={<ShowBooks/>}></Route>
            <Route path='/add-books' element={<AddBooks/>}></Route>
            <Route path='/edit-book' element={<EditBook/>}></Route>
            <Route path='*' element={<Error/>}></Route>
        </Routes>
            <Footer></Footer>
    </BrowserRouter>
  )
}

export default AppRoutes