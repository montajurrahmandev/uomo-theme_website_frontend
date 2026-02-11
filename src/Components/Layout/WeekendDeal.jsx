
import Image from "../Image";
import Deal from "/src/assets/weekendDeal.jpg";
import { Link } from "react-router-dom";
import Heading from "../Heading";
import Flex from "../Flex";
import Container from "../Container";
import WeekOne from '/src/assets/weekOne.png'
import WeekTwo from '/src/assets/weekTwo.png'

const WeekendDeal = () => {
  return (
    <>
      <div className="relative mt-16 md:mt-25">
        <Link>
          <Image imgSrc={Deal} />
        </Link>
        <Flex className="gap-x-1 md:gap-x-5 absolute bottom-0 md:bottom-[10%] left-1/2 md:left-[11%] -translate-x-1/2">
          <div className="">
            <p className="text-[18px] md:text-[30px] text-menuColor items-center">
              05 <span className="ml-1 md:ml-4"> : </span>
            </p>
            <Heading
              className="text-[12px] md:text-[16px] text-[#767676] font-bold hidden md:flex"
              text="DAYS"
              as="h4"
            />
          </div>
          <div className="">
            <p className="text-[18px] md:text-[30px] text-menuColor items-center">
              09 <span className="ml-1 md:ml-6"> : </span>
            </p>
            <Heading
              className="text-[12px] md:text-[16px] text-[#767676] font-bold hidden md:flex"
              text="HOURS"
              as="h4"
            />
          </div>
          <div className="">
            <p className="text-[18px] md:text-[30px] text-menuColor items-center">
              40 <span className="ml-1 md:ml-4"> : </span>
            </p>
            <Heading
              className="text-[12px] md:text-[16px] text-[#767676] font-bold hidden md:flex"
              text="MINS"
              as="h4"
            />
          </div>
          <div className="">
            <p className="text-[18px] md:text-[30px] text-menuColor items-center">
              28
            </p>
            <Heading
              className="text-[12px] md:text-[16px] text-[#767676] font-bold hidden md:flex"
              text="SEC"
              as="h4"
            />
          </div>
        </Flex>
      </div>
      <Container>
        <Flex className={"flex-col md:flex-row gap-y-5 md:gap-x-5 py-8 md:py-24"}>
          <div className="">
            <Link>
              <Image imgSrc={WeekOne} />
            </Link>
          </div>
          <div className="">
            <Link>
              <Image imgSrc={WeekTwo} />
            </Link>
          </div>
        </Flex>
      </Container>
    </>
  );
};

export default WeekendDeal;
