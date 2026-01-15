"use client"
import Image from "next/image";
import React, { useState } from "react";


function FooterCol({ title, items }) {
    return (
        <div className="footer-link-column">
            <h4 className="font-semibold mb-4 text-white">{title}</h4>
            <ul className="footer-links-list space-y-3 text-sm text-[#7C7C7C]">
                {items.map((item) => (
                    <li key={item} className="hover:text-white transition-colors cursor-pointer">
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function FooterLayout() {
    const [email, setEmail] = useState("");

    const handleSignup = (e) => {
        if (e) e.preventDefault();
        if (!email.trim().endsWith("@gmail.com")) {
            alert("Email must end with @gmail.com");
            return;
        }
        alert("Successful SignUp!!");
        setEmail("");
    };

    return (
        <div className="footer-root min-w-xl relative w-full">

            <section className="footer-cta-section relative z-20 flex justify-center translate-y-[35%] md:translate-y-[30%] lg:translate-y-[55%]">
                <div className="relative w-full max-w-7xl px-6 md:px-10">


                    <div className="footer-cta-card relative z-10 bg-[#1C43B9] rounded-2xl shadow-2xl text-white text-center px-6 py-10 md:px-12 md:py-16 lg:px-20 lg:py-20 flex flex-col gap-6 overflow-hidden">


                        <div className="absolute inset-0 opacity-40 mix-blend-screen pointer-events-none">
                            <Image
                                src="/new-assets/bgbluedesign.png"
                                alt="Background Design"
                                fill
                                className="object-cover object-left md:object-center"
                                priority
                            />
                        </div>


                        <div className="relative z-10 space-y-6">
                            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                                Don’t Wait for DPDPA to Bite
                            </h1>
                            <p className="text-sm md:text-lg font-light max-w-3xl mx-auto opacity-90">
                                The clock is ticking. Penalties are coming. Your competitors are preparing.
                                <br className="hidden md:block" />
                                <span className="italic">(Your legal team will sleep better. So will you.)</span>
                            </p>

                            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-4">
                                <button className="rounded-full bg-white text-black px-10 py-3 font-semibold hover:bg-gray-100 transition-all shadow-md">
                                    Get Compliance Audit
                                </button>
                                <button className="rounded-full border border-white/80 px-10 py-3 hover:bg-white/10 transition-all">
                                    Explore Privy APIs
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <footer className="footer-container relative bg-[#1A1A1A] px-6 md:px-10 z-10 overflow-hidden pt-48 md:pt-40 lg:pt-20 pb-32 md:pb-40 lg:pb-40">

                <div className="footer-content-wrapper w-full text-white pt-[35vh] md:pt-[25vh] lg:pt-[30vh] pb-10">

                    <div className="footer-grid max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">


                        <div className="footer-brand-col space-y-6 col-span-2 md:col-span-1">
                            <Image
                                src="/new-assets/IDfylogo.png"
                                alt="IDfy Logo"
                                width={120} height={40}
                                className="logo"
                            />
                            <div className="social-icons flex gap-4">
                                {['insta', 'utube', 'linkedin'].map(social => (
                                    <Image
                                        key={social}
                                        src={`/new-assets/${social}.png`}
                                        alt={social}
                                        width={24} height={24}
                                        className="opacity-70 hover:opacity-100 cursor-pointer transition-opacity"
                                    />
                                ))}
                            </div>
                        </div>

                        <FooterCol title="Menu" items={["Industries", "Usecases", "Platforms", "About Us"]} />
                        <FooterCol title="Features" items={["Dashboard Analytics", "Account Connection", "Billing & Invoice", "Transactions"]} />
                        <FooterCol title="Resources" items={["Blogs", "Business Insights", "Podcasts", "Webinars"]} />


                        <div className="footer-newsletter-col col-span-2 lg:col-span-1">
                            <h4 className="font-semibold mb-4">Signup for Our Newsletter</h4>
                            <div className="newsletter-options space-y-3 text-[#7C7C7C] text-sm mb-6">
                                {["Trust Issues (HR)", "Trust Issues (FS)", "Trust Issues (International)"].map(label => (
                                    <label key={label} className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors">
                                        <input type="checkbox" className="accent-[#CE1010]" /> {label}
                                    </label>
                                ))}
                            </div>

                            <form onSubmit={handleSignup} className="newsletter-input-group relative flex items-center">
                                <input
                                    type="email"
                                    className="w-full rounded-full pl-4 pr-24 py-3 bg-transparent border border-white/20 focus:border-white/50 outline-none transition-all text-sm"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <button
                                    type="submit"
                                    className="absolute right-1 bg-[#CE1010] rounded-full px-5 py-2 text-xs font-bold hover:bg-[#b00e0e] transition-colors"
                                >
                                    Signup
                                </button>
                            </form>
                        </div>
                    </div>

                    <hr className="border-white/10 mb-8" />

                    <div className="footer-bottom-bar flex flex-col md:flex-row justify-between items-center gap-4 text-[#707070] text-[10px] md:text-xs">
                        <p>© Baldor Technologies Pvt Ltd, CIN: U74900MH2011PTC291275</p>
                        <p className="space-x-4">
                            <span className="hover:text-white cursor-pointer transition-colors">Terms & Conditions</span>
                            <span>|</span>
                            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
                        </p>
                    </div>
                </div>

                <div className="footer-background-text absolute inset-0 flex items-end justify-center pointer-events-none select-none overflow-hidden">
                    <h1 className="text-[#252525] text-[11vw] font-black leading-none translate-y-[25%] md:translate-y-[20%]">
                        Trust Matters<span className="text-[#CE1010]">.</span>
                    </h1>
                </div>
            </footer>
        </div>
    );
}