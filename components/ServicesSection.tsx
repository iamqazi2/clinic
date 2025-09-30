"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Smile,
  Sparkles,
  Shield,
  Stethoscope,
  Zap,
  ArrowRight,
  Star,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate header
      gsap.from(headerRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        y: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      // Animate cards
      const cards = cardsRef.current?.children;
      if (cards) {
        gsap.set(cards, { opacity: 0, y: 100, rotateX: -15 });
        gsap.to(cards, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const services = [
    {
      icon: Smile,
      title: "Cosmetic Dentistry",
      description:
        "Transform your smile with teeth whitening, veneers, and bonding. We create stunning, natural-looking results.",
      color: "from-[#D4AF37] to-[#B8941F]",
      badge: "Popular",
      features: ["Veneers", "Bonding", "Contouring"],
    },
    {
      icon: Shield,
      title: "Preventive Care",
      description:
        "Regular checkups, cleanings, and fluoride treatments to keep your teeth healthy and prevent future issues.",
      color: "from-[#8B7355] to-[#6B5544]",
      badge: "Essential",
      features: ["Checkups", "Cleanings", "X-Rays"],
    },
    {
      icon: Sparkles,
      title: "Teeth Whitening",
      description:
        "Professional whitening treatments for a brighter, more confident smile. Safe and effective results.",
      color: "from-[#A68B5B] to-[#8B7355]",
      badge: "Quick Results",
      features: ["In-Office", "Take-Home", "Laser"],
    },
    {
      icon: Stethoscope,
      title: "Root Canal Therapy",
      description:
        "Gentle, pain-free root canal treatments using modern techniques and anesthesia for your comfort.",
      color: "from-[#7A6450] to-[#5A4A3A]",
      badge: "Advanced",
      features: ["Painless", "Modern Tech", "Fast Recovery"],
    },
    {
      icon: Zap,
      title: "Emergency Dental Care",
      description:
        "24/7 emergency services for urgent dental issues. We're here when you need us most.",
      color: "from-[#C9A961] to-[#A68B5B]",
      badge: "24/7 Available",
      features: ["Same Day", "After Hours", "Weekend"],
    },
  ];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAF8] via-[#F5F1E8] to-[#F0E8D8]"></div>

      {/* Floating Elements */}
      <div className="absolute top-40 left-20 w-72 h-72 bg-[#D4AF37]/10 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-40 right-20 w-96 h-96 bg-[#5A4A3A]/5 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "2s" }}
      ></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#8B7355]/5 rounded-full blur-3xl"></div>

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle, #5A4A3A 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      ></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/40 backdrop-blur-md border border-white/60 shadow-lg mb-6">
            <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
            <span className="text-sm font-semibold text-[#5A4A3A]">
              Premium Services
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#5A4A3A] mb-6 leading-tight">
            Comprehensive Care for
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#8B7355]">
              Your Perfect Smile
            </span>
          </h2>

          <p className="text-lg md:text-xl text-[#6B5A4A] max-w-3xl mx-auto leading-relaxed">
            Experience world-class dental care tailored to your unique needs,
            delivered with expertise, compassion, and cutting-edge technology.
          </p>
        </div>

        {/* Services Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            const isCenter = index === 2;

            return (
              <Card
                key={index}
                className={`relative group border-none overflow-hidden ${
                  isCenter ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                {/* Glow Effect */}
                <div
                  className={`absolute -inset-[1px] bg-gradient-to-br ${service.color} rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500`}
                ></div>

                {/* Glass Card */}
                <div className="relative bg-white/40 backdrop-blur-xl rounded-2xl border border-white/60 shadow-xl hover:shadow-2xl transition-all duration-500 h-full overflow-hidden group-hover:scale-[1.02]">
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

                  {/* Badge */}
                  <div className="absolute top-4 right-4">
                    <div className="px-3 py-1 rounded-full bg-white/60 backdrop-blur-md border border-white/80 shadow-lg">
                      <span className="text-xs font-semibold text-[#5A4A3A]">
                        {service.badge}
                      </span>
                    </div>
                  </div>

                  <CardHeader className="pb-4">
                    {/* Icon Container */}
                    <div className="relative mb-6">
                      {/* <div
                        className={`absolute inset-0 bg-gradient-to-br ${service.color} rounded-2xl blur-lg opacity-50 group-hover:opacity-80 transition-opacity duration-300`}
                      ></div> */}
                      <div
                        className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                    </div>

                    <CardTitle className="text-2xl font-bold text-[#5A4A3A] group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#D4AF37] group-hover:to-[#8B7355] transition-all duration-300 mb-3">
                      {service.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    <CardDescription className="text-[#6B5A4A] text-base leading-relaxed">
                      {service.description}
                    </CardDescription>

                    {/* Features List */}
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature, i) => (
                        <div
                          key={i}
                          className="px-3 py-1.5 rounded-lg bg-white/50 backdrop-blur-sm border border-white/60 text-xs font-medium text-[#5A4A3A] hover:bg-white/70 transition-colors duration-300"
                        >
                          {feature}
                        </div>
                      ))}
                    </div>

                    {/* Learn More Link */}
                    <div className="pt-4 border-t border-[#5A4A3A]/10">
                      <button className="group/btn flex items-center gap-2 text-[#5A4A3A] font-semibold hover:gap-3 transition-all duration-300">
                        <span className="text-sm">Learn More</span>
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                      </button>
                    </div>
                  </CardContent>

                  {/* Corner Accent */}
                  <div
                    className={`absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl ${service.color} opacity-10 rounded-tl-[3rem]`}
                  ></div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="inline-block relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#D4AF37]/30 to-[#8B7355]/30 rounded-full blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
            <button className="relative px-8 py-4 bg-white/50 backdrop-blur-xl rounded-full border border-white/60 shadow-xl hover:shadow-2xl transition-all duration-300 group-hover:scale-105">
              <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#8B7355]">
                Schedule Your Consultation
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
