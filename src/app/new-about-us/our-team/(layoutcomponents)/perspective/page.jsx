"use client"
import Image from "next/image";
import React from "react";

function AboutUsPerspectiveLayout() {
  function handleClick() {
    alert("Soon To Be Launched")
  }
  return (
    <main className="perspective-section px-20 min-w-xl md:px-6 lg:px-20 max-w-7xl mx-auto">
      <section className="perspective-row flex flex-col items-center md:flex-row justify-between gap-6 mt-30">

        <div className="perspective-row-1 flex flex-col gap-6 max-w-md">
          <h1 className="lg:text-5xl md:text-3xl text-5xl font-bold">IDfy <br /> Perspective</h1>
          <p className="text-black/50 text-2xl font-thin">
            Explore how we are <br />working towards<br /> establishing trust.<br />
            Fraud is everywhere —<br /> here are some stories.
          </p>
          <button className="rounded-full p-2 border bg-[#CE1010] text-white mt-14 cursor-pointer" onClick={handleClick}>
            Explore More
          </button>
        </div>

        <div className="perspective-row-2 relative">
          <div className="bottom-2 left-7 md:bottom-10 md:left-5 absolute lg:bottom-13 shadow-2xl lg:left-8 bg-white rounded-xl p-5 text-black shadow-lg max-w-[80%]">
            <h2 className="font-bold text-xl">Onboarding</h2>
            <p className="text-sm">When Maps Lie And Markets Hide</p>
            <div className="flex justify-between text-xs mt-2">
              <p>15 Oct 2025</p>
              <p>4 min read</p>
            </div>
          </div>

          <Image
            src="/new-assets/perpe1.png"
            alt="perpe1"
            width={350}
            height={1000}
            className="rounded-xl object-cover object-center w-80 h-110"
          />
        </div>
        <div className="perspective-row-3 relative">
          <div className="bottom-3 left-7 md:bottom-10 md:left-5 absolute lg:bottom-13 shadow-2xl lg:left-8 bg-white rounded-xl p-5 text-black shadow-lg max-w-[80%]">
            <h2 className="font-bold text-xl">Fraud Detection Privy</h2>
            <p className="text-sm">DPDP Act: Who Is A Data Protection Officer?</p>
            <div className="flex justify-between text-xs mt-2">
              <p>10 Oct 2023</p>
              <p>4 min read</p>
            </div>
          </div>

          <Image
            src="/new-assets/perpe2.png"
            alt="perpe2"
            width={350}
            height={1000}
            className="rounded-xl object-cover object-center w-80 h-110"
          />
        </div>

      </section>
      <div className="perspective-buttons flex flex-row justify-end mt-10 gap-10 items-center">
        <Image
          src="/new-assets/blackprevbtn.png"
          alt='left'
          width={60}
          height={60}
          className='cursor-pointer'/>
        <Image
          src="/new-assets/blacknxtbtn.png"
          alt='right'
          width={60}
          height={60}
          className='cursor-pointer'/>
      </div>
    </main>
  );
}

export default AboutUsPerspectiveLayout;