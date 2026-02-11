import  { useEffect, useState } from "react";
import Container from "../Container";
import Product from "../Product";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

const LimitedEdition = () => {
    const [apiData,setApiData] = useState([])
    useEffect(()=>{
        async function allData() {
            const allApiData = await axios.get('https://dummyjson.com/products')
            setApiData(allApiData.data.products)
            
            
        }
        allData()
    },[])
    

  return (
    <>
      <Container>
        <div className="pb-5 mt-8 md:mt-24">
          <h3 className="text-[35px] text-menuColor text-center">
            LIMITED <span className="font-bold">EDITION</span>
          </h3>
        </div>
        <div className="w-full min-w-0">
          <Swiper
            modules={[Navigation, Pagination, Scrollbar, A11y]}
            spaceBetween={10}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            scrollbar={{ draggable: true }}
            onSlideChange={() => console.log("slide change")}
            onSwiper={(swiper) => console.log(swiper)}
            observer={true}
            observeParents={true}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 40,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 50,
              },
            }}
          >
            {apiData.map((item) => (
              <SwiperSlide key={item.id}>
                <Product
                  productImg={item.thumbnail}
                  productName={item.title}
                  productType={item.category}
                  productPrice={item.price}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </>
  );
};

export default LimitedEdition;