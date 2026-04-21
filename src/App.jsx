import { Routes , Route , useLocation} from 'react-router-dom';
import AboutUs from './Components/AboutUs/AboutUs';
import Contact from './Components/Contact/Contact';
import Footer from './Components/Nav/Footer/Footer';
import Navbar from './Components/Nav/Navbar';
import Home from './pages/Home/Home';
import OurTeam from './Components/OurTeam/OurTeam';
import About from './Components/AboutPage/About';
import Working from './Components/Working/Working';
import Book from './Components/Book/Book';
import Booking from './Components/Booking/Booking';
import Faq from './Components/Faq/Faq';
import Error from './Components/Error/Error';
import Login from './Components/Login/Login';
import Services from './Components/Services/Service';





function App() {
  const location = useLocation();
  const hideNavbar = location.pathname === '/login';
  const hideFooter = location.pathname === '/login';


  return (
    <>
    {!hideNavbar && <Navbar/>}
    
      <Routes>

        <Route path='/' element={<Home/>}/>
        <Route path='/working' element={<Working/>}/>
        <Route path='/book' element={<Book/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/about us' element={<AboutUs/>}/>
        <Route path='/ourTeam' element={<OurTeam/>}/>
        <Route path='/booking' element={<Booking/>}/>
        <Route path='/faq' element={<Faq/>}/>
        <Route path='/error' element={<Error/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/services' element={<Services/>}/>
        

    </Routes>
    
    
    
    
    {!hideFooter&& <Footer/>}
    </>
  
  );
}

export default App;
