import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer.js";

import "./styles/global.css";

import Home from "./pages/Home/Home";
import News from "./pages/News/News";
import Sport from "./pages/Sport/Sport";
import Weather from "./pages/Weather/Weather";
import IPlayer from "./pages/iPlayer/IPlayer";
import Sounds from "./pages/Sounds/Sounds";
import Bitesize from "./pages/Bitesize/bitesize";
import CBeebies from "./pages/CBeebies/CBeebies";
import Cbbc from "./pages/Cbbc/Cbbc";
import Food from "./pages/Food/Food.js";
import SearchButton from "./pages/SearchButton/SearchButton";

function App() {
  return (
    <div className="app">
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/home" element={<Home />} />

          <Route path="/news" element={<News />} />
          <Route path="/sport" element={<Sport />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/iplayer" element={<IPlayer />} />
          <Route path="/sounds" element={<Sounds />} />
          <Route path="/bitesize" element={<Bitesize />} />
          <Route path="/cbeebies" element={<CBeebies />} />
          <Route path="/cbbc" element={<Cbbc />} />
          <Route path="/food" element={<Food />} />
          <Route path="/search-button" element={<SearchButton />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
