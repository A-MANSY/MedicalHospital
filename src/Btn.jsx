import './App.css'

export default function Btn({children,Color}){
    return(
        <div className='btn'>
            <button style={{backgroundColor:Color}}>{children} </button>
        </div>
    )
}