import React, { useState } from "react";
import Container from "../Container";
import Flex from "../Flex";
import Image from "../Image";
import Logo from "/src/assets/logo.png";
import { IoSearchOutline } from "react-icons/io5";
import { FaRegHeart, FaRegUser } from "react-icons/fa";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { RiMenu2Line } from "react-icons/ri";
import { Link } from "react-router-dom";
import { FaBarsStaggered } from "react-icons/fa6";


const Header = () => {
   const [showMenu, setShowMenu] = useState(false);



     const handleShowMenu = () => {
       setShowMenu(!showMenu);
     };
  return (
    <>
      <header className="">
        <Container>
          <Flex className={"gap-x-14 py-7 justify-between "}>
            <div>
              <Link>
                <Image imgSrc={Logo} />
              </Link>
            </div>
            <Flex className="justify-between w-full  hidden md:flex">
              <div className="">
                <ul className="md:hidden lg:flex items-center gap-x-9 text-[14px] font-medium text-menuColor">
                  <Link to={"/"}>
                    <li>HOME</li>
                  </Link>
                  <Link to={"shop"}>
                    <li>SHOP</li>
                  </Link>
                  <Link to={"collection"}>
                    <li>COLLECTION</li>
                  </Link>
                  <Link to={"journal"}>
                    <li>JOURNAL</li>
                  </Link>
                  <Link to={"lookbook"}>
                    <li>LOOKBOOK</li>
                  </Link>
                  <Link to={"pages"}>
                    <li>PAGES</li>
                  </Link>
                </ul>
              </div>
              <div>
                <Flex
                  className={"gap-x-7 text-menuColor text-[24px] font-medium"}
                >
                  <div className="relative">
                    <input type="search" name="" id="" className="bg-gray-200 rounded-[10px] border-0 outline-0 p-2 text-[16px]"/>
                    <IoSearchOutline className="absolute right-[5%] top-1/2 -translate-y-1/2"/>
                  </div>
                  <Link to={"signup"}>
                    <FaRegUser />{" "}
                  </Link>
                  <FaRegHeart />
                  <HiOutlineShoppingBag />
                </Flex>
              </div>
            </Flex>
            <div className="lg:hidden ml-6">
              <button onClick={handleShowMenu} className="px-3 py-1 border ">
                <FaBarsStaggered className="text-[16px]" />
              </button>
            </div>
          </Flex>

          <div id="for-Mobile">
            {showMenu && (
              <div className="bg-white w-full">
                <div className="flex justify-center">
                  <ul className="flex flex-col justify-center gap-y-3 p-5  text-[12px] text-[#767676]">
                    <li className="py-2 cursor-pointer">
                      <Link
                        to={"/"}
                        className="block active:text-[#262626] active:font-bold "
                      >
                        Home
                      </Link>
                    </li>
                    <li className="py-2 cursor-pointer">
                      <Link
                        to={"/shop"}
                        className="block active:text-[#262626] active:font-bold "
                      >
                        Shop
                      </Link>
                    </li>
                    <li className="py-2 cursor-pointer">
                      <Link
                        to={"/about"}
                        className="block active:text-[#262626] active:font-bold "
                      >
                        About
                      </Link>
                    </li>
                    <li className="py-2 cursor-pointer">
                      <Link
                        to={"/contact"}
                        className="block active:text-[#262626] active:font-bold "
                      >
                        Contacts
                      </Link>
                    </li>
                    <li className="py-2 cursor-pointer">
                      <Link
                        to={"/journal"}
                        className="block active:text-[#262626] active:font-bold "
                      >
                        Journal
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>

        </Container>
      </header>
    </>
  );
};

export default Header;
