"use client";
import React, { useState } from "react";
import { FloatingNav } from "../components/navbar";
import { IconHome, IconMessage, IconUser } from "@tabler/icons-react";
import { FocusCards } from "../components/blurcard";
import { HoverBorderGradient } from "../components/button";
export function FloatingNavDemo() {
  const navItems = [
    {
      name: "Home",
      link: "/",
      icon: <IconHome className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
      name: "About",
      link: "/about",
      icon: <IconUser className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
      name: "Contact",
      link: "/contact",
      icon: (
        <IconMessage className="h-4 w-4 text-neutral-500 dark:text-white " />
      ),
    },
  ];
  return (
    <div className="relative  w-full">
      <FloatingNav navItems={navItems} />
      <DummyContent />
    </div>
  );
}
const DummyContent = () => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div
      className="grid grid-cols-1 h-[30rem] sm:h-[40rem] md:h-[40rem] lg:h-[40rem] w-full bg-white dark:bg-black relative border border-neutral-200 dark:border-white/[0.2] rounded-md overflow-hidden">
      <img
        src="https://media.gettyimages.com/id/2149733072/photo/boho-style-living-room-with-armchairs-coffee-table-mirror-potted-plant-and-beige-wall.jpg?s=612x612&w=0&k=20&c=zrdt-LmUWfveaUr4GAtEHc57q8R1oLyL3guuMQQFfpA="
        alt="home decor"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="absolute top-0 left-0 w-full h-full object-cover rounded-md border border-neutral-200 dark:border-white/[0.2] transition-all duration-300 ease-out"
        style={{ 
          zIndex: 1,
          transform: isHovered ? "scale(1.05)" : "scale(1)",
          filter: isHovered ? "brightness(1.2)" : "brightness(1)",
          boxShadow: isHovered ? "0 20px 40px rgba(0,0,0,0.3)" : "0 0px 0px rgba(0,0,0,0)"
        }}
      />

      <span className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-black/50 px-4 sm:px-6" style={{ zIndex: 2 }}>
        <div className="text-center w-full">
          <span className="dark:text-white text-neutral-100 text-center text-2xl sm:text-3xl md:text-4xl font-bold w-full font-Michroma block">
            Pixel Decors 
          </span>
          <p className="text-white font-Michroma max-w-lg mx-auto my-2 text-xs sm:text-sm text-center relative z-10">
            From luxury to morden home decors, we have it all! 
          </p>
          <p className="text-white font-Michroma max-w-lg mx-auto my-2 text-xs sm:text-sm text-center relative z-10">
            New Era of Home Decor! 
          </p>
        </div>
       
        <div className="mt-6 sm:mt-8 flex justify-center">
          <HoverBorderGradient
            containerClassName="rounded-full"
            as="button"
            className="dark:bg-black  bg-white text-black dark:text-white flex items-center space-x-2 text-sm sm:text-base"
          >
            <span className="font-Michroma">Explore More</span>
          </HoverBorderGradient>
        </div>
        
      </span>
      <div className="inset-0 absolute bg-grid-black/[0.1] dark:bg-grid-white/[0.2]" style={{ zIndex: 3 }} />
    </div>
  );
};
