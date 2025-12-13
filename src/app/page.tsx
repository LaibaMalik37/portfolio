"use client";
import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";

export default function Portfolio() {
  const aboutRef = useRef<HTMLDivElement>(null!);
  const projectsRef = useRef<HTMLDivElement>(null!);
  const galleryRef = useRef<HTMLDivElement>(null!);
  const contactRef = useRef<HTMLDivElement>(null!);

  const [isClient, setIsClient] = useState(false);
  const [stars, setStars] = useState<
    { id: number; top: number; left: number; size: number; color: string; duration: number }[]
  >([]);

  useEffect(() => setIsClient(true), []);

  useEffect(() => {
    if (!isClient) return;
    const colors = ["#FF3CAC", "#784BA0", "#2B86C5", "#FF6B6B", "#FFD93D", "#00F5D4", "#FF69B4", "#FF4500"];
    const generatedStars = Array.from({ length: 100 }).map((_, i) => ({
      id: i,
      top: Math.random() * window.innerHeight,
      left: Math.random() * window.innerWidth,
      size: 1 + Math.random() * 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: 1 + Math.random() * 2,
    }));
    setStars(generatedStars);
  }, [isClient]);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen text-white overflow-hidden">
      {/* Background */}
      <Image src="/bg-light.jpg" alt="Background" fill className="object-cover -z-10" />
      <div className="absolute inset-0 bg-black/75 -z-10"></div>

      {/* Animated Stars */}
      {isClient &&
        stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full -z-10 animate-star"
            style={{
              top: star.top + "px",
              left: star.left + "px",
              width: star.size + "px",
              height: star.size + "px",
              backgroundColor: star.color,
              animationDuration: star.duration + "s",
            }}
          />
        ))}

      {/* Corner Glow */}
      {["top-left", "top-right", "bottom-left", "bottom-right"].map((pos, i) => (
        <div
          key={i}
          className="absolute w-32 h-32 rounded-full opacity-50 blur-3xl animate-pulse"
          style={{
            background:
              "linear-gradient(45deg, #00F5D4, #00D9F5, #3B82F6, #784BA0, #FF3CAC)",
            top: pos.includes("top") ? 0 : "auto",
            bottom: pos.includes("bottom") ? 0 : "auto",
            left: pos.includes("left") ? 0 : "auto",
            right: pos.includes("right") ? 0 : "auto",
          }}
        ></div>
      ))}

      <div className="relative z-10">
        {/* Navbar */}
        <nav className="flex justify-center space-x-6 py-6 text-lg font-semibold bg-gray-950/90 shadow-lg sticky top-0 z-50 backdrop-blur-md">
          {[
            { name: "About", ref: aboutRef },
            { name: "Projects", ref: projectsRef },
            { name: "Gallery", ref: galleryRef },
            { name: "Contact", ref: contactRef },
          ].map((item, i) => (
            <button
              key={i}
              onClick={() => scrollToSection(item.ref)}
              className="relative text-gray-300 hover:text-blue-400 transition duration-300 group"
            >
              {item.name}
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-500 group-hover:w-full transition-all duration-300 rounded-full shadow-[0_0_15px_#3b82f6]"></span>
            </button>
          ))}
        </nav>

        {/* About */}
        <section ref={aboutRef} className="text-center py-20">
          <div className="flex justify-center mb-6">
            <Image
              src="/laiba.jpg"
              alt="Laiba Malik"
              width={150}
              height={150}
              className="rounded-full border-4 border-blue-400 shadow-lg transition duration-300 hover:shadow-blue-500 hover:shadow-xl"
            />
          </div>
          <h1 className="text-4xl font-bold mb-2">Laiba Malik</h1>
          <p className="text-gray-300 text-lg">
            Front-End Developer | Next.js | Tailwind CSS
          </p>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Developing interactive, responsive, and modern web experiences.
            <br />
            Turning ideas into beautiful, functional websites with Next.js & Tailwind.
          </p>
          <p className="mt-2 text-gray-400">📧 laibamalik38901@gmail.com</p>
        </section>

        {/* Projects */}
        <section ref={projectsRef} className="py-20 text-center">
          <h2 className="text-3xl font-semibold mb-8">My Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
            {["Portfolio", "AI App", "Game App"].map((title, i) => (
              <div
                key={i}
                className="bg-gray-800/80 rounded-2xl p-6 shadow-lg transition duration-300 hover:scale-105 hover:shadow-[0_0_35px_#3b82f6] hover:border hover:border-blue-500"
              >
                <h3 className="text-xl font-bold mb-2">{title}</h3>
                <p className="text-gray-400 text-sm">
                  A modern project built using Next.js & Tailwind CSS.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Gallery */}
        <section ref={galleryRef} className="py-20 text-center">
          <h2 className="text-3xl font-semibold mb-10">Gallery</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 px-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <Image
                key={n}
                src={`/gallery${n}.jpg`}
                alt={`Gallery ${n}`}
                width={400}
                height={250}
                className="rounded-xl shadow-md transition duration-300 hover:shadow-blue-500 hover:shadow-xl hover:scale-105"
              />
            ))}
          </div>
        </section>

        {/* Contact */}
        <section ref={contactRef} className="py-20 text-center bg-gray-950/90">
          <h2 className="text-3xl font-semibold mb-10">Contact Me</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 px-6 max-w-5xl mx-auto">
            <div className="bg-gray-800/80 rounded-2xl p-6 shadow-lg transition duration-300 hover:scale-105 hover:shadow-[0_0_35px_#3b82f6] hover:border hover:border-blue-500">
              <h3 className="text-xl font-bold mb-2 text-blue-400">Email</h3>
              <p className="text-gray-300 break-all">laibamalik38901@gmail.com</p>
            </div>
            <div className="bg-gray-800/80 rounded-2xl p-6 shadow-lg transition duration-300 hover:scale-105 hover:shadow-[0_0_35px_#3b82f6] hover:border hover:border-blue-500">
              <h3 className="text-xl font-bold mb-2 text-blue-400">Phone</h3>
              <p className="text-gray-300">0331-8896174</p>
            </div>
            <div className="bg-gray-800/80 rounded-2xl p-6 shadow-lg transition duration-300 hover:scale-105 hover:shadow-[0_0_35px_#3b82f6] hover:border hover:border-blue-500">
              <h3 className="text-xl font-bold mb-2 text-blue-400">Website</h3>
              <p className="text-gray-300">chrome://laibacodes</p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-500 py-6 border-t border-gray-800 text-sm">
          © {new Date().getFullYear()} Laiba Malik — All Rights Reserved.
        </footer>
      </div>

      <style jsx>{`
        @keyframes star-blink {
          0%, 100% { opacity: 0.2; transform: rotate(0deg); }
          50% { opacity: 1; transform: rotate(180deg); }
        }
        .animate-star {
          animation-name: star-blink;
          animation-iteration-count: infinite;
          animation-timing-function: ease-in-out;
        }
      `}</style>
    </div>
  );
}
