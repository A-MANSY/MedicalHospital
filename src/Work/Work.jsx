import './Work.css'
import Card from '../card'
export default function Work(){
  return(
    <div className='cards'>
        <Card Number={"01"}
         Paragraph={`It is a long established fact that a reader 
            will be distracted by the readable content of.`} 
         Title={'Make Appointmnet'} 
         Color={'#222'}
         BgColor={"#FFF"}
         >
            View More
        </Card>
        <Card Number={"02"} 
         Paragraph={`It is a long established fact that a reader 
            will be distracted by the readable content of.`} 
         Title={'take treatment'} 
         Color={'blue'}
         BgColor={'#fc8805'}
         >
            View More
        </Card>
        <Card Number={"03"}
         Paragraph={`It is a long established fact that a reader 
            will be distracted by the readable content of.`} 
         Title={'registration'}
          Color={'#222'}>
            View More
        </Card>
    </div>
  )  
}