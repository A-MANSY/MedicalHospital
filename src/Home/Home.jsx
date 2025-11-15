import './Home.css';
import Btn2 from '../Btn2';
import HomePhoto from '../assets/HomePhoto.png';

export default function Home() {
  return (
    <section className="HomeSection">
      <div className="text">
        <h2>We Provide All Health Care Solution</h2>
        <h1>Protect Your Health And Take Care To Of Your Health</h1>
        <Btn2 Color={'#dd810a'} className="Btn">
          Read more
        </Btn2>
      </div>
      <div className="img-section">
        <img src={HomePhoto} alt="Healthcare Solution" />
      </div>
    </section>
  );
}