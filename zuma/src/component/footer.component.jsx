import React from "react";
import { Container } from "./container";

export const Footer = () => {
  return (
    <div className="w-[100%] bg-gray-900 py-9">
      <Container>
        <div className="px-3 lg:px-0">
          <div className="flex flex-col lg:flex-row justify-between text-[#d3d0d0]">
            <div className="px-2 py-3 space-y-1.5">
              <div className="flex gap-2 items-center ">
                <i className="font-bold" class="fa-solid fa-fan"></i>
                <p className="text-3xl font-bold">zuma</p>
              </div>

              <p className="text-[13px] font-semibold text-gray-400">
                Zuma-Studio with incredible design and <br />
                developement experties
              </p>
            </div>

            <div className=" text-[17px] font-semibold px-2 py-3 space-y-1.5 list-none ">
              <li className="hover:cursor-pointer hover:text-blue-300">
                SERVICES
              </li>
              <li className="hover:cursor-pointer text-gray-400 hover:text-blue-300">
                CASES
              </li>
              <li className="hover:cursor-pointer text-gray-400 hover:text-blue-300">
                BLOG
              </li>
            </div>

            <div className=" text-[17px] font-semibold px-2 py-3 space-y-1.5 list-none">
              <li className="hover:cursor-pointer text-gray-400 hover:text-blue-300">
                ABOUT
              </li>
              <li className="hover:cursor-pointer text-gray-400 hover:text-blue-300">
                CONTACT
              </li>
            </div>

            <div className=" px-2 py-3 space-y-1.5">
              <p className="text-[17px] font-semibold ">
                SUBSCRIBE OUR NEWSLETTER
              </p>
              <div className="flex lg:justify-between items-center border-b">
                <i className="fa-solid fa-envelope text-gray-400 mr-1 pt-0.5"></i>
                <input
                  className="text-[18px] placeholder:text-[14px] border-none w-full"
                  type="text"
                  placeholder="Enter your email address"
                />

                <span className="text-[14px] font-semibold cursor-pointer uppercase">
                  subscribe
                </span>
              </div>
              <p className="text-[13px] font-semibold text-gray-400">
                By subscribing, you're accepted the our{" "}
                <span className="font-extrabold underline text-[#d3d0d0] cursor-pointer">
                  Policy
                </span>
              </p>
            </div>
          </div>
          <div className="mx-2 mt-9 border-t border-[#d3d0d0]">
            <div className="space-y-2.5 lg:space-y-0 flex flex-col lg:flex-row justify-between lg:items-center mt-5">
              <p className="text-[13px] font-semibold text-gray-400 ">
                2023 by{" "}
                <span className="text-[#d3d0d0] font-extrabold">
                  Zuma Studio
                </span>
                . All Rights Reserved
              </p>
              <div className=" flex  flex-wrap gap-2 list-none text-[15px] font-semibold text-gray-400">
                <li className="cursor-pointer hover:text-blue-300">Twitter</li>
                <li className="cursor-pointer hover:text-blue-300">Facebook</li>
                <li className="cursor-pointer hover:text-blue-300">
                  Instagram
                </li>
                <li className="cursor-pointer hover:text-blue-300">Github</li>
                <li className="cursor-pointer hover:text-blue-300">Youtube</li>
              </div>
              <div className="text-[#c2c0c0] flex gap-2 items-center">
                <i className="fa-solid fa-globe cursor-pointer  text-gray-400"></i>
                <p className=" text-gray-400">En</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};
