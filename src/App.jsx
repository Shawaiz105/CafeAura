
import './App.css'
import Navbar from './Components/Navbar.jsx'
import HeroSection from './Components/HeroSection.jsx'
import Section1 from './Components/Section1.jsx'
import AboutUs from './Components/AboutUs.jsx'
import Services from './Components/Services.jsx'
import ContactUs from './Components/ContactUs.jsx'
import Products from './Components/Products.jsx'
import Reservation from './Components/Reservation.jsx'
import Footer from './Components/Footer.jsx'
import SocialIcons from './Components/SocialIcons.jsx'
import SignIn from './Components/SignIn.jsx'
import CartSection from './Components/CartSection.jsx'
import SignUp from './Components/SignUp.jsx'
import { Route, Routes } from 'react-router-dom'

function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={
        <>
         <Navbar/>
         <CartSection/>
         <HeroSection/>
         <Section1/>
         <AboutUs/>
         <Services/>
         <ContactUs/>
         <Products/>
         <Reservation/>
         <SocialIcons/>
         <Footer/>       
         </> 
      }/>
        <Route path="/index.html" element={
        <>
         <Navbar/>
         <CartSection/>
         <HeroSection/>
         <Section1/>
         <AboutUs/>
         <Services/>
         <ContactUs/>
         <Products/>
         <Reservation/>
         <SocialIcons/>
         <Footer/>       
         </> 
      }/>
      <Route path="/sign-in" element={
         <SignIn/>
      }/>
      <Route path="/sign-up" element={
         <SignUp/>
      }/>
    </Routes>


    </>
  )
}

export default App
