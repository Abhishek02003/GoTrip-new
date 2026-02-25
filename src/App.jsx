import Home from "./components/Home";
import Contact from "./components/Contact";
import Login from "./components/Login";
import Trips from "./components/Trips";
import Signup from "./components/Signup";
import About from "./components/About";
import { AuthProvider } from "./context/AuthContext";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import TripResult from "./pages/TripResult";

function App() {
  return (
    <Router>
      <AuthProvider>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/trips" element={<Trips />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/trip-result" element={<TripResult />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
