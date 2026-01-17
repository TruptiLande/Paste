import React from 'react';
import './App.css';
import {useState, useEffect, useRef, useContext} from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Paste from './components/Paste';
import ViewPaste from './components/ViewPaste';

const router = createBrowserRouter(
  [
    {
      path : "/",
      element : 
      <div>
        <Navbar />
        <Home />
      </div>
    },

    {
      path : "/pastes",
      element : 
      <div>
        <Navbar />
        <Paste />
      </div>
    },

    {
      path : "/pastes/:id",
      element : 
      <div>
        <Navbar />
        <ViewPaste />
      </div>
    }
  ]
)

function App() {
  return(
    <div>
      {/* <h1 className='text-red-500 text-4xl font-bold'>Tailwind is Working</h1> */}
      <RouterProvider router = {router}/>
    </div>
  );
}

export default App;


