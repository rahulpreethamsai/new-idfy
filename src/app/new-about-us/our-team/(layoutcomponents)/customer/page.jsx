"use client";
import Image from "next/image";
import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";

const testimonials = [
  {
    id: 1,
    text: "The checks and verifications built in IDfy’s help us identify and prevent fraud at source to a large extent.",
    name: "Abhinav Puneeth Polishetty",
    role: "Director",
    profilePic: "/new-assets/profile-1.png",
    logo: "/new-assets/yubi.png",
  },
  {
    id: 2,
    text: "The checks and verifications built in IDfy’s help us identify and prevent fraud at source to a large extent.",
    name: "Kriti Patil",
    role: "CTO",
    profilePic: "/new-assets/profile-3.png",
    logo: "/new-assets/kotak.png",
    isFeatured: true,
  },
  {
    id: 3,
    text: "The checks and verifications built in IDfy’s help us identify and prevent fraud at source to a large extent.",
    name: "Sameer Jadhav",
    role: "Vice President",
    profilePic: "/new-assets/profile-2.png",
    logo: "/new-assets/birla.png",
  },
];

function AboutUsCustomerLayout({ className = "", style = {} }) {
  const swiperRef = useRef(null);

  return (
    <main  style={style} className={`customer-testimonial-container min-w-xl bg-[#1C43B9] relative overflow-hidden min-h-[600px] flex flex-col justify-center ${className}`}>

      <div className="testimonial-bg-design absolute inset-0 pointer-events-none z-0">
        <div className="relative w-full h-full opacity-40 mix-blend-screen">
          <Image src="/new-assets/bgbluedesign.png" alt="background-pattern" fill className="object-cover object-center" priority/>
        </div>
      </div>

      <section className="testimonial-content-wrapper relative z-10 px-6 lg:px-20 max-w-7xl mx-auto w-full py-16">
      
        <div className="testimonial-header flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <h2 className="testimonial-title text-4xl md:text-6xl font-bold text-white leading-tight">
            Voice Of the <br /> Customers & Awards
          </h2>
          <div className="testimonial-nav-buttons flex gap-4 pb-2">
            <button 
              onClick={() => swiperRef.current?.slidePrev()}
              className="nav-btn-prev transition-transform hover:scale-105 active:scale-95">
              <Image src="/new-assets/PreviousButtonContainer.png" alt="Prev" width={56} height={56} />
            </button>
            <button 
              onClick={() => swiperRef.current?.slideNext()}
              className="nav-btn-next transition-transform hover:scale-105 active:scale-95">
              <Image src="/new-assets/NextButtonContainer.png" alt="Next" width={56} height={56} />
            </button>
          </div>
        </div>
      
        <div className="testimonial-slider-area overflow-visible">
          <Swiper
            modules={[Navigation]}
            onBeforeInit={(swiper) => { swiperRef.current = swiper; }}
            spaceBetween={30}
            slidesPerView={1.2}
            centeredSlides={true}
            loop={true}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 2.5 },
            }}
            className="testimonial-swiper !overflow-visible">
            {testimonials.map((item) => (
              <SwiperSlide key={item.id} className="testimonial-slide py-4">
                {({ isActive }) => (
                  <div className={`testimonial-card h-full flex flex-col justify-between p-8 rounded-2xl transition-all duration-500 ${isActive 
                      ? "bg-white scale-105 shadow-2xl z-20" 
                      : "bg-white/20 backdrop-blur-sm scale-95 opacity-60"}`}>
                    <p className={`testimonial-text leading-relaxed mb-8 ${isActive ? "text-[#5D5D5D] text-lg md:text-xl" : "text-white text-base"}`}>
                      {item.text}
                    </p>

                    <div className="testimonial-footer flex justify-between items-center gap-4">
                      <div className="user-info flex items-center gap-3">
                        <div className={`relative rounded-full border-2 ${isActive ? "border-[#1C43B9]" : "border-white"}`}>
                          <Image 
                            src={item.profilePic} 
                            alt={item.name} 
                            width={50} height={50} 
                            className="rounded-full"
                          />
                        </div>
                        <div>
                          <h4 className={`font-bold leading-tight ${isActive ? "text-black" : "text-white"}`}>
                            {item.name}
                          </h4>
                          <span className={`${isActive ? "text-gray-500" : "text-white/70"} text-sm`}>
                            {item.role}
                          </span>
                        </div>
                      </div>
                      
                      <div className="company-logo flex items-center">
                        {isActive && <span className="h-8 w-[1px] bg-black/10 mr-4 hidden sm:block"></span>}
                        <Image 
                          src={item.logo} 
                          alt="brand" 
                          width={isActive ? 100 : 60} 
                          height={40} 
                          className="object-contain"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </main>
  );
}

export default AboutUsCustomerLayout;