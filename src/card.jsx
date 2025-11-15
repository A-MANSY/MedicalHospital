import './App.css'
import Btn2 from './Btn2'
export default function Card({children,Number,Paragraph,Title,Color,BgColor}){
    return(
        <div className='card' style={{
            backgroundColor:BgColor,
            borderRadius:"60px"
        }}>
            <h1>{Number}</h1>
            <div className="cardabout">
                <h2>{Title}</h2>
                <p>{Paragraph}</p>
            </div>
            <Btn2 Color={Color}> {children} </Btn2>
        </div>
    )
}