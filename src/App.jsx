import './App.css'
import Navbar from './components/Navbar/Navbar'
import Home from './components/Home/Home';
import About from './components/About/About';
import Testimonials from './components/Testimonials/Testimonials';
import Demo from './components/Demo/Demo';
import Footer from './components/Footer/Footer';
function App() {


  return (
    <>
      <Navbar></Navbar>
      <Home></Home>
      <About/>
      <Testimonials/>
      <Demo/>
      <Footer/>
    </>
  )
}

export default App
