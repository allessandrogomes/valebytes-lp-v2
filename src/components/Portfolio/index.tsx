import { HeaderSection } from '../HeaderSection';
import { SectionLayout } from '../SectionLayout';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/effect-fade';

export function Portfolio() {
  return (
    <SectionLayout>
      <HeaderSection
        title="Portfólio"
        subtitle="Uma seleção dos sites que desenvolvemos do zero — cada um com identidade própria, criado para destacar o que torna cada negócio único"
      />

      <div className="-mx-40">
        <Swiper
          modules={[Autoplay, EffectFade]}
          allowTouchMove={false}
          centeredSlides
          autoplay={{ delay: 3000 }}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          slidesPerView={1}
        >
          <SwiperSlide>
            <div className="w-max h-[500px] mx-auto scale-120 pt-10">
              <img
                className="w-full h-full object-contain"
                src="/portfolio/1.png"
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="w-max h-[500px] mx-auto scale-120">
              <img
                className="w-full h-full object-contain"
                src="/portfolio/2.png"
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="w-max h-[500px] mx-auto scale-120">
              <img
                className="w-full h-full object-contain"
                src="/portfolio/3.png"
              />
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </SectionLayout>
  );
}
