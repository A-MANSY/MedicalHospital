import NavBar from "./Navbar/NavBars";
import Home from "./Home/Home";
import About from "./aboutUs/About";
import Work from "./Work/Work";
import Form from "./Form/Form";
import Service from "./service/Service";
import CardsSwiper from "./ourLatest/News";
import Footer from "./footer/Footer";
// import
function App() {
  return (
  <div className="App">
    <NavBar/>
    <Home/>
    <About/>
    <Work/>
    <Form/>
    <Service/>
    <CardsSwiper/>
    <Footer/>
  </div>
  );
}

export default App;
