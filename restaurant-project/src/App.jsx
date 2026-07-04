import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Specials from "./components/Specials";
import Menu from "./components/Menu";
import BookingForm from "./components/BookingForm";

import Footer from "./components/Footer";

function App() {
  return (
    <>
    
      <Navbar />
      <Hero/>
      <Specials/>
      <Menu/>
      <BookingForm/>
      <Footer/>
     
    </>
  );
}

export default App;