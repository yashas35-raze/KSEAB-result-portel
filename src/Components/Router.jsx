import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Info from "./Heading-2";
import Card from "./Card-Result-5";
import Home from "./Nav-Home-3";
import Navbar from "./Navbar-1";
import Newpage from "./Banner-4";
import Table from "./Table";
import Insert from "./Crud/Insert";
import Edit from "./Crud/Edit";

export default function Router() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <div>
                <Navbar />
                <Info />
                <Home />
                <Newpage />
                <Card />
              </div>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/table" element={<Table />} />
          <Route path="/insert" element={<Insert />} />
          <Route path="/edit/:id"element={<Edit />} />
     

          {/* <Route path="/Rnav" element={<Rnav/>} /> */}
        </Routes>
      </BrowserRouter>
    </div>
  );
}
