import './App.css'
import Btn2 from './Btn2'
import { MdDateRange } from "react-icons/md";
import { FaArrowAltCircleRight } from "react-icons/fa";


let today = new Date().toLocaleDateString()
export default function Card2({Photo,User,Name , Date = today,children}){
    return(
        <div className='card2'> 
            <img src={Photo} alt="one" className='one' />
            <div className="user">
                <div className="her">
                    <img src={User} className='two' alt="john" />
                    <h4>{Name}</h4>
                </div>
                <div className="date">
                    <MdDateRange className='icon2' />
                    <span>{Date}</span>
                </div>
            </div>
            <h3>
                {children}
            </h3>
            <div className="btn2">
            <Btn2 Color={'blue'}>
                Read More <FaArrowAltCircleRight />
            </Btn2>
            </div>
        </div>
    )
}