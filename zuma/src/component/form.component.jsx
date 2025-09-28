import React from "react";
import { Container } from "./container";

export const Form = () => {
  return (
    <div className=" mx-auto flex items-center bg-[#fff3fe]">
      <Container>
        <div className=" flex mx-auto items-center justify-between lg:flex-none">
          <div className="max-w-[] lg:mx-auto py-12">
            <div className="space-y-6 mb-6 px-2 lg:px-0">
              <h2 className="text-[24px] lg:text-2xl lg:text-center font-bold text-gray-700 ">
                HAVE ANY PROJECT? LET CONNECT WITH US
              </h2>
              <p className="text-[14px] text-center font-semibold text-red-500">
                This field is required mark as *
              </p>
            </div>

            <form className="max-w-[100%] mx-auto space-y-4">
              <div className="mx-auto items-center flex lg:flex-row flex-col justify-center gap-4">
                <input
                  className="max-w-[465px] w-full lg:w-[14rem] border-[1px] border-solid border-gray-400 hover:border-[#c84a4a] px-3 py-3 rounded-2xl placeholder:text-gray-600 placeholder:text-[15px] placeholder:font-semibold text-gray-800 font-semibold bg-white"
                  type="text"
                  placeholder="Enter Name"
                />
                <input
                  className="max-w-[465px] w-full lg:w-[14rem] border-[1px] border-solid border-gray-400 hover:border-[#c84a4a] px-3 py-3 rounded-2xl placeholder:text-gray-600 placeholder:text-[15px] placeholder:font-semibold text-gray-800 font-semibold bg-white"
                  type="email"
                  placeholder="Email Address "
                />
              </div>
              <div className="mx-auto items-center flex lg:flex-row flex-col justify-center gap-4">
                <input
                  className="max-w-[465px] w-full lg:w-[14rem] border-[1px] border-solid border-gray-400 hover:border-[#c84a4a] px-3 py-3 rounded-2xl placeholder:text-gray-600 placeholder:text-[15px] placeholder:font-semibold text-gray-800 font-semibold bg-white"
                  type="number"
                  placeholder="Phone Number ( option )"
                />
                <input
                  className="max-w-[465px] w-full lg:w-[14rem] border-[1px] border-solid border-gray-400 hover:border-[#c84a4a] px-3 py-3 rounded-2xl placeholder:text-gray-600 placeholder:text-[15px] placeholder:font-semibold text-gray-800 font-semibold bg-white"
                  type="email"
                  placeholder="Your Website ( option ) "
                />
              </div>
              <textarea
                className="mx-auto flex items-center w-[29rem] border-[1px] border-solid border-gray-400 hover:border-[#c84a4a] px-3 py-3 rounded-2xl placeholder:text-gray-600 placeholder:text-[15px] placeholder:font-semibold text-gray-800 font-semibold bg-white"
                placeholder="Enter Your Question"
              />
              <textarea
                className="mx-auto flex items-center w-[29rem] border-[1px] border-solid border-gray-400 hover:border-[#c84a4a] px-3 py-3 rounded-2xl placeholder:text-gray-600 placeholder:text-[15px] placeholder:font-semibold text-gray-800 font-semibold bg-white"
                placeholder="How can we help You?"
              />
            </form>

            <button className="group mx-auto flex items-center mt-9 border-[1px] px-8 py-5 bg-[#312f2f] hover:bg-white rounded-4xl">
              <div className="flex items-center gap-2.5">
                <p className="text-[20px] font-bold text-white group-hover:text-black">
                  SEND MESSAGE
                </p>
                <i className="fa-solid fa-arrow-up-from-bracket text-2xl text-white group-hover:text-black"></i>
              </div>
            </button>
          </div>
        </div>
      </Container>
    </div>
  );
};
