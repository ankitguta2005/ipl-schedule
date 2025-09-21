// import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Outlet, Link } from 'react-router-dom';
import MatchDetail from './component/MatchDetail';
import Home from './component/home';
import Table from './component/Table';
import "./App.css";

function App() {
  return (
    <>
      <nav className="fixed z-50 top-0 left-0 w-full bg-gradient-to-br from-black via-gray-800 to-gray-600 text-green-500 font-semibold flex items-center justify-center gap-4 
        px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5
        text-base sm:text-lg md:text-xl lg:text-2xl
        sm:justify-around sm:gap-8 lg:gap-12">
        
        <Link to="/" className="group">
          <h1 className="transition-all duration-300 ease-in-out cursor-pointer text-center
            hover:scale-110 hover:underline hover:text-green-400
            active:scale-95 active:text-green-300
            sm:text-left
            group-focus:outline-none group-focus-visible:ring-2 group-focus-visible:ring-green-500 group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-gray-800 rounded-sm px-1">
            Matches
          </h1>
        </Link>
        
        <Link to="/table" className="group">
          <h1 className="transition-all duration-300 ease-in-out cursor-pointer text-center
            hover:scale-110 hover:underline hover:text-green-400
            active:scale-95 active:text-green-300
            sm:text-left
            group-focus:outline-none group-focus-visible:ring-2 group-focus-visible:ring-green-500 group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-gray-800 rounded-sm px-1">
            Points Table
          </h1>
        </Link>
      </nav>

      <Outlet />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/match/:id/team1/:teamid1/team2/:teamid2' element={<MatchDetail />} />
        <Route path='/table' element={<Table />} />
      </Routes>
    </>
  );
}

export default App;