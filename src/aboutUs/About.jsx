import Btn2 from '../Btn2';
import'./about.css'
import Img1 from '../assets/aboutPhoto/1.jpg'
import Img2 from '../assets/aboutPhoto/2.jpg'
import Img3 from '../assets/aboutPhoto/3.jpg'
export default function About() {
  return (
    <section className="HomeSections">
      <div className="imgAbout">
        <div className="top-image">
        <img src={Img1} alt="img1" />
        <img src={Img2} alt="img2" />
        </div>
        <div className="bottom-image">
        <img src={Img3} alt="img3" />
        <p className='experience'> <span>20</span>  <br />
        year experience</p>
        </div>
      </div>
      <div className="About">
        <div className="about-us">
        <h3>about us</h3>
        <h2>The Great Place Of Medical  Hospital Center</h2>
        <p>We provide the special tips and advice’s <br />
          of heath care treatment and high level of <br />
           best technology involve in the our hospital.</p>
          </div>
          <div className="icon">
            <i className="fa-solid fa-truck-medical"><span className="icons">Emergency Help</span></i>
            <i className="fa-solid fa-bed-pulse"><span  className="icons">qualified doctors</span></i>
             <i className="fa-solid fa-handshake-angle"><span className="icons">best professionals</span></i>
            <i className="fa-solid fa-syringe"><span  className="icons" >medical treatment</span></i>
          </div>
          <Btn2 Color={'#172554'}>Read More</Btn2>
      </div>


    </section>
  );
}