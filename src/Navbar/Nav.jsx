import { useState, useRef,useEffect } from 'react'
import './NavBar.css'
import Logoimg from '../assets/Logo.png'

export default function Nav(){
    const [IsOpen ,setIsOpen]= useState(false)
  const [menuOpen, setMenuOpen] = useState(false) 
      const navRef = useRef(null)

    function HandleOpen(name){
        setIsOpen(IsOpen === name ? false: name)
    }
      
    useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])


    return(
        <div className='NavBar'  ref={navRef}>
            <i className="fa-solid fa-bars open" onClick={() => setMenuOpen(true)} ></i>
            <ul className={`nav ${ menuOpen ? "active":""}`}>
                <img src={Logoimg} className="Logo" alt="" />
                <i className="fa-solid fa-xmark close"onClick={() => setMenuOpen(false)} ></i>
                <li><a href="#">home</a></li>
                <li><a href="#">pages</a>
                    <span role='button' className='Btn' onClick={()=>HandleOpen('pages')}>+</span>
                    { IsOpen ==='pages'&& (
                    <ul className='dropdown'>   
                        <li><a href="#">about us</a> </li>
                        <li><a href="#">our team</a> </li>
                        <li><a href="#">FAQ'S</a> </li>
                        <li><a href="#">booking</a> </li>
                        <li><a href="#">error 404</a> </li>
                        <li><a href="#">login /  register </a></li>
                    </ul>)
                    }
                    </li>
                <li><a href="#">service</a>
                    <span role='button' className='Btn' onClick={()=>HandleOpen('service')}>+</span>
                    {IsOpen ==='service'
                    &&(<ul className='dropdown'>
                        <li><a href="#">Service</a></li>
                        <li><a href="#">Service details</a></li>
                    </ul>
                    )}
                </li>
                <li><a href="#">Blog</a>
                 
                    <span role='button' className='Btn' onClick={()=>HandleOpen('Blog')}>+</span>
                       {IsOpen === 'Blog' &&(
                        <ul className='dropdown'>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Blog details</a></li>
                        </ul>)
                    }
                </li>
                <li><a href="#" className='about'>contact us</a> </li>
                <div className="social">
                    <ul>
                        <li><a href="#"><i className="fa-brands fa-facebook"></i></a></li>
                        <li><a href="#"><i className="fa-brands fa-instagram"></i></a></li>
                        <li><a href="#"><i className="fa-brands fa-twitter"></i></a></li>
                        <li><a href="#"><i className="fa-brands fa-linkedin"></i></a></li>
                    </ul>
                </div>
            </ul>
        </div>
    )
}