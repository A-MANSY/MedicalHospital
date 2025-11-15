import './Footer.css'
import Logo from '../assets/Logo.png'
import { FaPhoneAlt } from "react-icons/fa";
import Btn2 from '../Btn2';
export default function Footer(){
    return(
        <footer>
            <div className="footer">
            <div className="Us">
                <img src={Logo} alt="" />
                <p>Lorem, ipsum dolor sit  elit.
                     Dignissimos quas neque odio, 
                     officia sit odit aut iusto nam perspiciatis quaerat?
                     </p>
                     <div className="icontel">
                        <FaPhoneAlt className='telephone' />
                        <div > 
                            <span>contact us</span> 
                         <a href="#tel">+20100230203</a>
                        </div>
                     </div>
            </div>
            <div className="ourLinks">
                <div className="ourservice">
                    <h1>Quick Links </h1>
                    <ul>
                        <li><a href="#">about us</a></li>
                        <li><a href="#">services</a></li>
                        <li><a href="#">booking</a></li>
                        <li><a href="#">faq's</a></li>
                        <li><a href="#">blogs</a></li>
                        <li><a href="#">our team</a></li>
                    </ul>
                </div>
                  <div className="ourservice">
                       <h1>our services  </h1>
                  
                    <ul style={{listStyle:'none'}}>
                        <li><a href="#">dental care</a></li>
                        <li><a href="#">cardiac clinic</a></li>
                        <li><a href="#">massege therapy</a></li>
                        <li><a href="#">cardiology</a></li>
                        <li><a href="#">precise diagnosis</a></li>
                        <li><a href="#">abmbulance services</a></li>
                    </ul>
                </div>
            </div>
            <div className="Subcribe">
                <h1>subcribe</h1>
                <form>
                    <input type="text" placeholder='email address' />
                    <Btn2 Color={'#ff8800'}>subcribe now</Btn2>
                </form> 
                   <div className="socials">
                    <ul>
                        <li><a href="#"><i className="fa-brands fa-facebook"></i></a></li>
                        <li><a href="#"><i className="fa-brands fa-instagram"></i></a></li>
                        <li><a href="#"><i className="fa-brands fa-twitter"></i></a></li>
                        <li><a href="#"><i className="fa-brands fa-linkedin"></i></a></li>
                    </ul>
                </div>
                               
            </div>
            </div>
            <hr style={{width:"80%" ,margin:'20px auto'}}/>
            <div className="copryright">
              <h5> Copyright © 2023 Design & Developed by 
                <br />
                <a href="#"style={{color:"#ff9900",textDecoration:"none"}}>ThemeTrades</a></h5> 
            </div>
        </footer>

    )
}