import './NavBar.css'
import Logoimg from '../assets/Logo.png'
export default function Logo(){
    return(
        <div className='img'>
            <img src={Logoimg} alt="Logo" />
        </div>
    )
}