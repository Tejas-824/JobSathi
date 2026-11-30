"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const HeroSection = () => {
  const imageRef = useRef(null);

  useEffect(() => {
    const imageElement = imageRef.current;

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const scrollThreshold = 100;

      if (scrollPosition > scrollThreshold) {
        imageElement.classList.add("scrolled");
      } else {
        imageElement.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="w-full pt-20 md:pt-32 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 flex flex-col-reverse md:flex-row items-center md:items-start gap-12">
        
        {/* Left Text Section */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500 animate-gradient">
            Level Up Your Career with AI Support
            <br />
            <span className="text-gray-900">Your Future Awaits</span>
          </h1>
          <p className="text-gray-600 text-lg sm:text-xl max-w-md mx-auto md:mx-0">
            Advance confidently with AI-assisted career coaching, preparation resources, and expert guidance.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 mt-4">
            <Link href="/dashboard">
              <Button
                size="lg"
                className="px-6 py-3 bg-gradient-to-r from-purple-400 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:from-purple-500 hover:to-purple-700 focus:ring-4 focus:ring-purple-200 active:scale-95 transition transform duration-300"
              >
                Begin Your Journey
              </Button>
            </Link>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="flex-1 relative w-full md:w-auto">
          <div
            ref={imageRef}
            className="hero-image relative rounded-xl shadow-2xl overflow-hidden transform transition-transform duration-500"
          >
            <Image
              src="/banner.jpeg"
              width={640}
              height={360}
              alt="Dashboard Preview"
              className="rounded-xl shadow-2xl border border-gray-200 mx-auto hover:scale-105 transition-transform duration-500"
              priority
            />
          </div>

          {/* Decorative floating shapes */}
          <div className="absolute -top-10 -left-10 w-24 h-24 bg-purple-200 rounded-full mix-blend-multiply opacity-30 animate-pulse"></div>
          <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-pink-200 rounded-full mix-blend-multiply opacity-30 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
