import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Entities from "../pages/Entities";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/entities" element={<Entities />} />
      </Routes>
    </BrowserRouter>
  );
}