import Image from "next/image";
import React from "react";

function AboutUsAwardsLayout() {
  
  const topAwards = [
    { imgSrc: "/new-assets/pic1.png", desc: "Technologies Fast 50 2023 India", width: 180 },
    { imgSrc: "/new-assets/pic2.png", desc: "Forbes Action 100 To Watch", width: 120 },
  ];

  const bottomCertifications = [
    { imgSrc: "/new-assets/pic3.png", desc: "Capterra", width: 120 },
    { imgSrc: "/new-assets/pic4.png", desc: "AICPA SOC 2", width: 80 },
    { imgSrc: "/new-assets/pic5.png", desc: "Nasscom Gold", width: 60 },
    { imgSrc: "/new-assets/pic6.png", desc: "iBeta Compliant", width: 130 },
    { imgSrc: "/new-assets/pic7.png", desc: "ISO 27001:2013", width: 80 },
  ];

  return (
    <section className="awards-section max-w-7xl min-w-xl mx-auto px-6 py-10">
  
      <div className="awards-section-row-1 flex flex-wrap justify-center items-center gap-12 mb-8">
        {topAwards.map((award, idx) => (
          <div key={idx} className="relative">
            <Image 
              src={award.imgSrc} 
              alt={award.desc} 
              width={award.width} 
              height={80}
              style={{ height: "auto" }} 
              className="object-contain" 
            />
          </div>
        ))}
      </div>


      <hr className="border-t border-gray-200 mb-10 w-full" />

      <div className="awards-section-row-2 flex flex-wrap justify-center md:justify-between items-center gap-8 px-4">
        {bottomCertifications.map((cert, idx) => (
          <div key={idx}>
            <Image 
              src={cert.imgSrc} 
              alt={cert.desc} 
              width={cert.width} 
              height={60}
              style={{ height: "auto" }} 
              className="object-contain" 
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default AboutUsAwardsLayout;