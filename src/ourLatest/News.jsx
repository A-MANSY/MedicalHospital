import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import './News.css'
import { Pagination, Mousewheel } from 'swiper/modules';
import Photo1 from '../assets/ourlates/1.jpg'
import Photo2 from '../assets/ourlates/2.jpg'
import Photo3 from '../assets/ourlates/3.jpg'
import Photo4 from '../assets/ourlates/4.jpg'
import Photo5 from '../assets/ourlates/5.jpg'
import user1 from '../assets/ourlates/1...jpg'
import user2 from '../assets/ourlates/2...jpg'
import user3 from '../assets/ourlates/3...jpg'
import user4 from '../assets/ourlates/4...jpg'
import user5 from '../assets/ourlates/5...jpg'
import Card2 from "../Card2";

export default function CardsSwiper() {
  return (
    <div>
      <h1 style={{textAlign:'center', color:'blue',fontSize:'50px'}}>our latest news</h1>
    <Swiper
        modules={[Pagination, Mousewheel]}
      spaceBetween={25}
      pagination={{ clickable: true }}
      mousewheel={true}
      loop={true}

      breakpoints={{
        0: {      // موبايل صغير
          slidesPerView: 1,
        },
        480: {    // موبايل كبير
          slidesPerView: 1,
        },
        768: {    // تابلت
          slidesPerView: 2,
        },
        992: {    // لابتوب صغير
          slidesPerView: 2,
        },
        1400: {   // شاشات كبيرة
          slidesPerView: 3,
        },
      }}
    >
      <SwiperSlide>
        <Card2 
        Photo={Photo1} 
        User={user1}
        Name={'john deo'}
        Date="21 july 2024"
        > 
        in this hospital there 
        are special surgoen
        </Card2>
      </SwiperSlide>

      <SwiperSlide>
            <Card2 
        Photo={Photo2} 
        User={user2}
        Name={'peter packer'}
        Date="23 july 2022"
        > 
        can you get a diflucan 
        perscription online
        </Card2>
      </SwiperSlide>

      <SwiperSlide>
            <Card2 
        Photo={Photo3} 
        User={user3}
        Name={'sonar moyna'}
        Date="23 marc 2025"
        > 
        why is skin surgeon considered un derrated
        </Card2>
      </SwiperSlide>

      <SwiperSlide>
            <Card2 
        Photo={Photo4} 
        User={user4}
        Name={'kalina mollika'}
        Date="20 nov 2024"
        > 
       dental care for women is very important
        </Card2>
      </SwiperSlide>

      <SwiperSlide>
            <Card2 
        Photo={Photo5} 
        User={user5}
        Name={'michel'}
        Date="25 dec 2021"
        > 
        health will be a thing of
        the past and here's why
        </Card2>
      </SwiperSlide>
    </Swiper>
    </div>
  );
}
