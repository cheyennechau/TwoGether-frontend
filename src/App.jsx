import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "@/lib/ProtectedRoute";
import RedirectIfAuthed from "@/lib/RedirectIfAuthed";

import InternalLayout from "@/layouts/InternalLayout.jsx"; // new wrapper
import Home from "@/pages/Home.jsx";
import Call from "@/pages/Call.jsx";
import Challenge from "@/pages/Challenge.jsx";
import Ping from "@/pages/Ping.jsx";
import Voice from "@/pages/Voice.jsx";
import AuthPage from "@/pages/AuthPage.jsx";
import "./App.css";
import "./index.css";

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FEFEFE] via-[#FEFEFE] to-[#FFB4A2]/5">
      <Routes>
        {/* Public (redirect authed users away) */}
        <Route element={<RedirectIfAuthed />}>
          <Route path="/auth" element={<AuthPage />} />
        </Route>

        {/* Private with layout */}
        <Route element={<ProtectedRoute />}>
          <Route element={<InternalLayout />}>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home />} />
            <Route path="/call" element={<Call />} />
            <Route path="/challenge" element={<Challenge />} />
            <Route path="/ping" element={<Ping />} />
            <Route path="/voice" element={<Voice />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </div>
  );
};

export default App;



























// import { Routes, Route, Navigate } from "react-router-dom";
// import ProtectedRoute from "@/lib/ProtectedRoute";
// import RedirectIfAuthed from "@/lib/RedirectIfAuthed";

// import Header from "./components/Header.jsx";
// import BottomNav from "./components/BottomNav.jsx";
// import Home from "@/pages/Home.jsx";
// import Call from "@/pages/Call.jsx";
// import Challenge from "@/pages/Challenge.jsx";
// import Ping from "@/pages/Ping.jsx";
// import Voice from "@/pages/Voice.jsx";
// import AuthPage from "@/pages/AuthPage.jsx";
// import "./App.css";
// import "./index.css";

// const App = () => {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#FEFEFE] via-[#FEFEFE] to-[#FFB4A2]/5">
//       <Routes>
//         {/* Public (but bounce authed users to /home) */}
//         <Route element={<RedirectIfAuthed />}>
//           <Route path="/auth" element={<AuthPage />} />
//         </Route>

//         {/* Private */}
//         <Route element={<ProtectedRoute />}>
//           <Route path="/" element={<Navigate to="/home" replace />} />
//           <Route path="/home" element={<Home />} />
//           <Route path="/call" element={<Call />} />
//           <Route path="/challenge" element={<Challenge />} />
//           <Route path="/ping" element={<Ping />} />
//           <Route path="/voice" element={<Voice />} />
//         </Route>

//         {/* Fallback: if logged out, this will bounce to /auth via ProtectedRoute */}
//         <Route path="*" element={<Navigate to="/home" replace />} />
//       </Routes>
//     </div>
//   );
// }

// export default App;
























// import { Routes, Route, Navigate } from "react-router-dom";
// import ProtectedRoute from "@/lib/ProtectedRoute";
// import Home from "@/pages/Home.jsx";
// import Call from "@/pages/Call.jsx";
// import Challenge from "@/pages/Challenge.jsx";
// import Ping from "@/pages/Ping.jsx";
// import Voice from "@/pages/Voice.jsx";
// import AuthPage from "@/pages/AuthPage.jsx"; // move your component into /pages/AuthPage.jsx

// export default function App() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#FEFEFE] via-[#FEFEFE] to-[#FFB4A2]/5">
//       <Routes>
//         {/* Public */}
//         <Route path="/auth" element={<AuthPage />} />

//         {/* Private (everything under this requires login) */}
//         <Route element={<ProtectedRoute />}>
//           <Route path="/" element={<Navigate to="/home" replace />} />
//           <Route path="/home" element={<Home />} />
//           <Route path="/call" element={<Call />} />
//           <Route path="/challenge" element={<Challenge />} />
//           <Route path="/ping" element={<Ping />} />
//           <Route path="/voice" element={<Voice />} />
//         </Route>

//         {/* Fallback */}
//         <Route path="*" element={<Navigate to="/home" replace />} />
//       </Routes>
//     </div>
//   );
// }












// import { Routes, Route } from "react-router-dom";
// import Header from "./components/Header.jsx";
// import BottomNav from "./components/BottomNav.jsx";
// import Home from "./pages/Home.jsx";
// import Ping from "./pages/Ping.jsx";
// import Voice from "./pages/Voice.jsx";
// import Challenge from "./pages/Challenge.jsx";
// import Call from "./pages/Call.jsx";
// import './index.css';
// import './App.css';
// import TestSupabase from "./dev/TestSupabase.jsx";

// const App = () => {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#FEFEFE] via-[#FEFEFE] to-[#FFB4A2]/5">
//       <div className="max-w-md mx-auto bg-[#FEFEFE] min-h-screen">
//         <Header />
//         <div className="p-4 pb-20">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/ping" element={<Ping />} />
//             <Route path="/voice" element={<Voice />} />
//             <Route path="/challenge" element={<Challenge />} />
//             <Route path="/call" element={<Call />} />
//           </Routes>
//         </div>
//         <BottomNav />
//       </div>
//     </div>
//   );
// };

// export default App;