import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Books from "./pages/Books";
import BookDetails from "./pages/BookDetails";
import './App.css'
 
function App() {
 
  return (
    <>
      <Router>
 
        {/* header */}
        <Navbar />
 
        {/* main */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/books" element={<Books />} />
            <Route path="/books/:id" element={<BookDetails />} />
          </Routes>
        </main>
 
        {/* footer */}
        <Footer />
 
      </Router>
    </>
  )
}
 
export default App;
