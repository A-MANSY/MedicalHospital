import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import MySwiper from "./MySwiper";
import Btn2 from '../Btn2'
import './swiper.css'
export default function Service(){
    return(
      <div className="container">
        <div className="services">
            <h3>services</h3>
            <h2>
                we cover a big variety of medical services
            </h2>
            <p>we provide the special tips and advices's
                of health care treatment and high level of best
            </p>
            <Btn2 Color={"#ff9900"}>All Services</Btn2>

        </div>
        <div className="swiper">
            <MySwiper/>
        </div>
      </div>
    )
}