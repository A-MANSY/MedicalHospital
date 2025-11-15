import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Pagination, Mousewheel } from 'swiper/modules';

import { TbVaccine, TbMedicineSyrup } from "react-icons/tb";
import { FaTruckMedical, FaStethoscope, FaHireAHelper } from "react-icons/fa6";
import Btn2 from '../Btn2';
import './swiper.css';
import ServiceCard from '../Card3';

export default function CardsSwiper() {
  return (
    <div>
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
          slidesPerView: 1.4,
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
        <ServiceCard
        icon={<TbVaccine className='icon'  />}
        title={'vaccine'}
        text={'We provide the special tips and advice’s of heath care treatment and high level of best.'}
         Color={'#4a00ac'}
        >
          View More
        </ServiceCard>
        
      </SwiperSlide>

      <SwiperSlide>
      <ServiceCard
        icon={<FaTruckMedical  className='icon'  />}
        title={'emergency'}
        text={'We provide the special tips and advice’s of heath care treatment and high level of best.'}
         Color={'#008caf'}
        >
          View More
        </ServiceCard>
      </SwiperSlide>

      <SwiperSlide>
        <ServiceCard
        icon={<FaStethoscope className='icon'  />}
        title={'diagnostics'}
        text={'We provide the special tips and advice’s of heath care treatment and high level of best.'}
         Color={'#862f2f'}

        >
          View More
        </ServiceCard>
      </SwiperSlide>

      <SwiperSlide>
           <ServiceCard
        icon={<TbMedicineSyrup className='icon'  />}
        title={'treatment'}
        text={'We provide the special tips and advice’s of heath care treatment and high level of best.'}
         Color={'#ff9900'}
        >
          View More
        </ServiceCard>
      </SwiperSlide>

      <SwiperSlide>
         <ServiceCard
        icon={<FaHireAHelper className='icon'  />}
        title={'surgery'}
        text={'We provide the special tips and advice’s of heath care treatment and high level of best.'}
         Color={'#222'}
         >
          View More
        </ServiceCard>
      </SwiperSlide>
    </Swiper>
    </div>
  );
}