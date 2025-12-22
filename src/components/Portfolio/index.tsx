import { HeaderSection } from '../HeaderSection';
import { SectionLayout } from '../SectionLayout';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/effect-fade';

export function Portfolio() {
  return (
    <SectionLayout id="portfolio">
      <HeaderSection
        title="Portfólio"
        subtitle="Uma seleção dos sites que desenvolvemos do zero — cada um com identidade própria, criado para destacar o que torna cada negócio único"
      />

      <div className="-mx-4 sm:-mx-6 md:-mx-8 lg:-mx-20 xl:-mx-40">
        <Swiper
          modules={[Autoplay, EffectFade]}
          allowTouchMove={false}
          centeredSlides
          autoplay={{ delay: 2500 }}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          slidesPerView={1}
        >
          <SwiperSlide>
            <div className="w-full max-w-full h-[300px] sm:h-[400px] md:h-[500px] mx-auto pt-4 md:pt-10 px-4">
              <img
                className="w-full h-full object-contain"
                src="/portfolio/1.png"
                alt="Portfolio 1"
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="w-full max-w-full h-[300px] sm:h-[400px] md:h-[500px] mx-auto px-4">
              <img
                className="w-full h-full object-contain"
                src="/portfolio/2.png"
                alt="Portfolio 2"
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="w-full max-w-full h-[300px] sm:h-[400px] md:h-[500px] mx-auto px-4">
              <img
                className="w-full h-full object-contain"
                src="/portfolio/3.png"
                alt="Portfolio 3"
              />
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </SectionLayout>
  );
}
