export default function Btn2({children,Color}){
    return(
        <div className='btn2'>
            <button style={{backgroundColor:Color}}>{children}</button>
        </div>
    )
}