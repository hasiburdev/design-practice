import React from "react";
import { Container } from "./container";

export const Card = () => {
  return (
    <Container>
      <div className="flex flex-row flex-wrap lg:flex-row justify-center my-7 px-2 lg:px-0 space-y-3.5 lg:space-y-0">
        <div className="max-w-[25rem] max-h-[30rem] px-3.5 py-3 space-y-3">
          <div className="max-w-[24rem] h-[15rem] object-cover ">
            <img
              className="w-[100%] h-[100%] rounded-2xl"
              src="https://plus.unsplash.com/premium_photo-1672115680958-54438df0ab82?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bW91bnRhaW5zfGVufDB8fDB8fHww"
              alt=""
            />
          </div>
          <h2 className="text-2xl font-bold text-[#3e3e3e]">
            How to create wavy abstract in Cinema 4D
          </h2>
          <p className="text-[13px] font-semibold text-gray-700">
            If there's one way that wireless technology has changed the way we
            work, it's that will everyone [...]
          </p>
          <p className="text-[15px] font-semibold text-gray-900">
            3 DAYS AGO <span className="text-gray-400">POSTED BY</span> ADMIN
          </p>
        </div>
        <div className="max-w-[25rem] max-h-[30rem] px-3.5 py-3 space-y-3">
          <div className="max-w-[24rem] h-[15rem]">
            <img
              className="w-[100%] h-[100%] object-cover rounded-2xl"
              src="https://thumbs.dreamstime.com/b/sea-water-ocean-wave-surfing-surface-colorful-vibrant-sunset-barrel-shape-124362369.jpg"
              alt=""
            />
          </div>
          <h2 className="text-2xl font-bold text-[#3e3e3e]">
            Simple title for standard post with image
          </h2>
          <p className="text-[13px] font-semibold text-gray-700">
            If there's one way that wireless technology has changed the way we
            work, it's that will everyone [...]
          </p>
          <p className="text-[15px] font-semibold text-gray-900">
            12 DAYS AGO <span className="text-gray-400">POSTED BY</span> MOUSSA
          </p>
        </div>
        <div className="max-w-[25rem] max-h-[30rem] px-3.5 py-3 space-y-3">
          <div className="max-w-[24rem] h-[15rem]">
            <img
              className="w-[100%] h-[100%] object-cover rounded-2xl"
              src="https://www.shutterstock.com/image-photo/beauty-mirinja-valley-bandarban-bangladesh-600nw-2555792107.jpg"
              alt=""
            />
          </div>
          <h2 className="text-2xl font-bold text-[#3e3e3e]">
            3D Abstract Gemetric freebie
          </h2>
          <p className="text-[13px] font-semibold text-gray-700">
            If there's one way that wireless technology has changed the way we
            work, it's that will everyone [...]
          </p>
          <p className="text-[15px] font-semibold text-gray-900">
            1 MONTH AGO <span className="text-gray-400">POSTED BY</span> ADMIN
          </p>
        </div>
      </div>
    </Container>
  );
};
