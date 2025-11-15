import Btn2 from'../Btn2'
import './Form.css'
import mainphoto from '../assets/FormPhoto/main.png'
import photo1 from '../assets/FormPhoto/1.png'
import photo2 from '../assets/FormPhoto/2.png'
import photo3 from '../assets/FormPhoto/3.png'
import photo4 from '../assets/FormPhoto/4.png'
import photo5 from '../assets/FormPhoto/5.png'
import photo6 from '../assets/FormPhoto/6.png'
import { useState } from 'react'
export default function Form(){
    const [department,setdepartment]= useState("")
    const [doctor,setdoctor]= useState("")
    const [name,setname]= useState("")
    const [phone,setphone]= useState("")    
    const today =new Date().toLocaleDateString()
    const [date,setdate]= useState(today)
    return(
        <div className='form'>
            <div className="bookform">
                <form>
                    <h1 className='book'>book appointment</h1>
                    <select name="department"id="department" value={department}
                    onChange={(e)=>setdepartment(e.target.value)}
                    required>
                        <option value="select">select department</option>
                        <option value="one">one</option>
                        <option value="two">two</option>
                        <option value="three">three</option>
                    </select>
                    <select name="doctor"id="doctor" value={doctor}
                    onChange={(e)=>setdoctor(e.target.value)}
                    required
                    >
                        <option value="select">select doctor</option>
                        <option value="one">one</option>
                        <option value="two">two</option>
                        <option value="three">three</option>
                    </select>
                    <input type="text" value={name}
                     onChange={(e)=>setname(e.target.value)}
                     placeholder='your name' required />
                    <input type="tel"  value={phone} placeholder='phone number'  
                     onChange={(e)=>setphone(e.target.value)} 
                    />
                    <input type="date" 
                    value={date}
                     onChange={(e)=>setdate(e.target.value)} 
                    />
                    <Btn2 Color={'#810047'}>Appointment Now</Btn2>
                </form>

            </div>
            <div className="imgForm">
                <img src={mainphoto} alt="mainphoto" className='mainimg' />
                <img src={photo1} alt="" className="design" />
                <img src={photo2} alt="" className="design" />
                <img src={photo3} alt="" className="design" />
                <img src={photo4} alt="" className="design" />
                <img src={photo5} alt="" className="design" />
                <img src={photo6} alt="" className="design" />
            </div>

        </div>
    )
}