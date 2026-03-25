/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingPhone from "./components/FloatingPhone";
import Home from "./pages/Home";
import CariesTreatment from "./pages/CariesTreatment";
import TeethCleaning from "./pages/TeethCleaning";
import AestheticFillings from "./pages/AestheticFillings";
import Endodontics from "./pages/Endodontics";
import TeethWhitening from "./pages/TeethWhitening";
import VeneersAndBonding from "./pages/VeneersAndBonding";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-dental-blue selection:text-white flex flex-col">
        <Header />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/uslugi/lechenie-na-karies" element={<CariesTreatment />} />
            <Route path="/uslugi/pochistvane-na-zaben-kamak" element={<TeethCleaning />} />
            <Route path="/uslugi/estetichni-plombi" element={<AestheticFillings />} />
            <Route path="/uslugi/endodontia" element={<Endodontics />} />
            <Route path="/uslugi/izbelvane-na-zabi" element={<TeethWhitening />} />
            <Route path="/uslugi/faseti-i-bonding" element={<VeneersAndBonding />} />
          </Routes>
        </div>
        <Footer />
        <FloatingPhone />
      </div>
    </Router>
  );
}
