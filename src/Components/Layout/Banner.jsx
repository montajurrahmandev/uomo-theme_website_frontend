
import Container from "../Container";
import Flex from "../Flex";
import Image from "../Image";
import One from "/src/assets/bannerOne.png";
import Two from "/src/assets/bannerTwo.png";
import Three from "/src/assets/bannerThree.png";
import Four from "/src/assets/bannerFour.png";
import { Swiper, SwiperSlide } from "swiper/react";
import {  Pagination, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";


const Banner = () => {
 

  return (
    <>
      <Swiper
        modules={[ Pagination, A11y]}
        spaceBetween={10}
        slidesPerView={1}
      
        pagination={{ clickable: true }}
      
        onSlideChange={() => console.log("slide change")}
        onSwiper={(swiper) => console.log(swiper)}
      >
        <SwiperSlide>
          <div
            className={`bg-[url(/src/assets/bannerSliderOne.png)] h-[200px] md:h-[400px] lg:h-[800px] w-full bg-center bg-cover bg-no-repeat`}
          ></div>
        </SwiperSlide>
        <SwiperSlide>
          <div
            className={`bg-[url(/src/assets/bannerSliderOne.png)] h-[200px] md:h-[400px] lg:h-[800px] w-full bg-center bg-cover bg-no-repeat`}
          ></div>
        </SwiperSlide>
        <SwiperSlide>
          <div
            className={`bg-[url(/src/assets/bannerSliderTwo.webp)] h-[200px] md:h-[400px] lg:h-[800px] w-full bg-center bg-cover bg-no-repeat`}
          ></div>
        </SwiperSlide>
        <SwiperSlide>
          <div
            className={`bg-[url(/src/assets/bannerSliderOne.png)] h-[200px] md:h-[400px] lg:h-[800px] w-full bg-center bg-cover bg-no-repeat`}
          ></div>
        </SwiperSlide>
      </Swiper>
      <Container>
        <Flex
          className={
            "md:gap-x-5 md:items-start lg:h-[560px] my-16 md:my-20 lg:my-24 flex-col gap-y-3 md:flex-row"
          }
        >
          <div className="w-full md:w-1/2 h-full">
            <Image className={"h-full"} imgSrc={One} />
          </div>
          <div className="w-full md:w-1/2 h-full grid gap-y-5">
            <div>
              <Image imgSrc={Two} />
            </div>
            <Flex className={"gap-x-5"}>
              <div>
                <Image imgSrc={Three} />
              </div>
              <div>
                <Image imgSrc={Four} />
              </div>
            </Flex>
          </div>
        </Flex>
      </Container>
    </>
  );
};

export default Banner;
