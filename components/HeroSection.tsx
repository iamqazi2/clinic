"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Button } from "@/components/ui/button";
import { Star, Award, Users, Clock } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      })
        .from(
          subtitleRef.current,
          {
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.5"
        )
        .from(
          buttonsRef.current?.children || [],
          {
            y: 30,
            opacity: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .from(
          statsRef.current?.children || [],
          {
            scale: 0.8,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "back.out(1.7)",
          },
          "-=0.3"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const stats = [
    { icon: Users, value: "5000+", label: "Happy Patients" },
    { icon: Award, value: "15+", label: "Years Experience" },
    { icon: Star, value: "4.9", label: "Rating" },
    { icon: Clock, value: "24/7", label: "Emergency Care" },
  ];

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center pt-20 pb-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#FAFAF8] via-[#F5F1E8] to-[#E8DCC8] opacity-60"></div>

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#D4AF37] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#8B7355] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#5A4A3A] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto pt-12
       px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left Content */}
          <div className="text-left">
            <h1
              ref={titleRef}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#5A4A3A] mb-6 leading-tight"
            >
              Your Smile, Our <span className="text-gradient">Passion</span>
            </h1>

            <p
              ref={subtitleRef}
              className="text-lg sm:text-xl text-[#6B5A4A] mb-10 leading-relaxed"
            >
              Experience world-class dental care in a warm, welcoming
              environment. We combine advanced technology with gentle,
              personalized treatment to create beautiful, healthy smiles.
            </p>

            <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => handleNavClick("#appointment")}
                size="lg"
                className="bg-gradient-to-r from-[#8B7355] to-[#5A4A3A] hover:from-[#5A4A3A] hover:to-[#8B7355] text-white px-8 py-6 text-lg rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                Book an Appointment
              </Button>
              <Button
                onClick={() => handleNavClick("#services")}
                size="lg"
                variant="outline"
                className="border-2 border-[#8B7355] text-[#5A4A3A] hover:bg-[#8B7355] hover:text-white px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Our Services
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/20 to-[#8B7355]/20 z-10"></div>
              <Image
                width={600}
                height={800}
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&h=1000&fit=crop"
                alt="Modern dental clinic"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#5A4A3A]/80 to-transparent p-8 z-20">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    <div className="w-12 h-12 rounded-full bg-[#D4AF37] border-2 border-white"></div>
                    <div className="w-12 h-12 rounded-full bg-[#8B7355] border-2 border-white"></div>
                    <div className="w-12 h-12 rounded-full bg-[#5A4A3A] border-2 border-white"></div>
                  </div>
                  <div className="text-white">
                    <p className="font-semibold text-lg">Expert Team</p>
                    <p className="text-sm opacity-90">
                      15+ Years of Excellence
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating decorative elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#D4AF37] rounded-full opacity-20 animate-float"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#8B7355] rounded-full opacity-20 animate-float animation-delay-2000"></div>
          </div>
        </div>

        {/* Stats Cards - Centered at Bottom */}
        <div ref={statsRef} className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.slice(0, 3).map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="glass-card rounded-2xl p-8 hover:scale-105 transition-all duration-300 group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/0 to-[#D4AF37]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10">
                    <Icon className="w-10 h-10 text-[#D4AF37] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                    <div className="text-4xl font-bold text-[#5A4A3A] mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-[#8B7355] font-medium">
                      {stat.label}
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 w-20 h-20 bg-[#D4AF37] rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 -translate-y-1/2 translate-x-1/2"></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
