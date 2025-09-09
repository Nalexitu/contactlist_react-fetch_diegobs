import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Route, Routes } from "react-router-dom";

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import './styles.css'

// components
import Navbar from './components/Navbar';
import AddUserForm from './components/AddUserForm';
import UserCard from './components/UserCard';
import NotFound404 from './components/NotFound404';
import EditUserForm from './components/EditUserForm';
// import Form from './Form';

function App() {

    return (
        <>
        <BrowserRouter>
            <Navbar />
                <Routes>
                    <Route path ={"/"} element={<UserCard />} />
                    <Route path ={"adduser"} element={<AddUserForm />} />
                    <Route path ={"edituser/:id"} element={<EditUserForm />} />
                    <Route path = {"*"} element={<NotFound404 />} />
                </Routes>
        </BrowserRouter>
        </>
    )
}
export default App;