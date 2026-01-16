import Image from "next/image";
import AboutUsFooterLayout from "../(layoutcomponents)/AboutUsFooterLayout";

const AboutUsTeamLayout = ({ name, slogan, socialIcon, image, content1, content2, content3, claimToFame, quote, hobbies }) => {
  return (
    <main>
      <div className="min-w-xl max-w-7xl mx-auto px-6 py-10 lg:px-20">
        <section className="flex flex-col md:flex-row justify-between items-center gap-10 p-8 bg-[#F2F2F2] rounded-xl shadow-xl">
          <div className="flex-1">
            <h1 className="text-6xl font-bold text-[#1C43B9]">
              {name}
              <span className="text-[#CE1010]">.</span>
            </h1>
            <p className="text-[#CE1010] font-semibol mt-2">{slogan}</p>
            {socialIcon && (
              <div className="mt-4">
                <Image src={socialIcon} alt="LinkedIn" width={25} height={25} className="cursor-pointer hover:opacity-80 transition" />
              </div>
            )}
          </div>
          <div className="bg-white p-5 md:w-[40%] flex justify-center rounded-xl shadow-sm">
            <Image src={image} alt={name} width={250} height={250} style={{ height: "auto" }} className="rounded-lg object-cover object-center" />
          </div>
        </section>


        <div className="flex flex-col items-center gap-5 mt-10">
          <p className="text-[#343434] text-lg leading-relaxed whitespace-pre-line">{content1}</p>
          <p className="text-[#343434] text-lg leading-relaxed whitespace-pre-line">{content2}</p>
          <p className="text-[#343434] text-lg leading-relaxed whitespace-pre-line">{content3}</p>
        </div>

        <div className="mt-8 flex flex-row gap-5 items-center">
          <h2 className="text-xl text-[#CE1010] font-semibold">Claim to Fame</h2>
          <p className="text-2xl font-semibold text-black mt-1 md:w-[90%] lg:w-[63%] 2xl:w-[50%]">{claimToFame}</p>
        </div>


        {quote?.text && (
          <section className="mt-10 flex flex-row justify-between items-center border border-gray-200 rounded-2xl p-10 gap-5">
            {quote.leftLogo && <Image src={quote.leftLogo} alt="Logo" width={100} height={100} className="md:ml-20 md:mb-15" />}
            <div className="text-center">
              <span className="text-xs text-gray-400 font-bold tracking-widest">He belives in...</span>
              <h1 className="text-4xl font-light mt-2">{quote.text}</h1>
            </div>
            {quote.rightLogo && <Image src={quote.rightLogo} alt="Logo" width={100} height={100} className="md:mr-20 md:mt-15" />}
          </section>
        )}


        <section className="mt-10 border border-gray-200 rounded-xl p-3">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-6 bg-[#CE1010] rounded-full" />
            <p className="font-bold text-gray-800 text-lg">Hobbies & Personal Interests</p>
          </div>
          <p className="mt-2 px-5 text-gray-600 font-medium">{hobbies}</p>
        </section>
      </div>
      <AboutUsFooterLayout/>
    </main>

  );
}

export default AboutUsTeamLayout;