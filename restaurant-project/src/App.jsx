import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BookingForm from "./components/BookingForm";
import Waitlist from "./components/Waitlist";
import Menu from "./components/Menu";
import Footer from "./components/Footer";


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <BookingForm />
      <Waitlist />
      <Menu/>
      <Footer />
    </>
  );
}

export default App;