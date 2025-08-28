import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import BottomNav from "./components/BottomNav.jsx";
import Home from "./pages/Home.jsx";
import Ping from "./pages/Ping.jsx";
import Voice from "./pages/Voice.jsx";
import Challenge from "./pages/Challenge.jsx";
import Call from "./pages/Call.jsx";
import './index.css';
import './App.css';

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FEFEFE] via-[#FEFEFE] to-[#FFB4A2]/5">
      <div className="max-w-md mx-auto bg-[#FEFEFE] min-h-screen">
        <Header />
        <div className="p-4 pb-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ping" element={<Ping />} />
            <Route path="/voice" element={<Voice />} />
            <Route path="/challenge" element={<Challenge />} />
            <Route path="/call" element={<Call />} />
          </Routes>
        </div>
        <BottomNav />
      </div>
    </div>
  );
};

export default App;