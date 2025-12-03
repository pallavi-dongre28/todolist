

import React from 'react';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import Tasktracker from './task-tracker/Tasktracker';
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from './auth/Login';
import Signup from './auth/Signup';

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />  
        <Route path="/tasktracker" element ={<Tasktracker/>} />
      </Routes>
    </>
  );
};

export default App;
