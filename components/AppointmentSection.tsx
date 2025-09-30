"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar, Clock, MapPin, Phone, Sparkles } from "lucide-react";
import { InlineWidget } from "react-calendly";

gsap.registerPlugin(ScrollTrigger);

export default function AppointmentSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const calendlyRef = useRef<HTMLDivElement>(null);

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

      // Animate feature cards
      gsap.from(".feature-card", {
        scrollTrigger: {
          trigger: featuresRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      });

      // Animate calendly widget
      gsap.from(calendlyRef.current, {
        scrollTrigger: {
          trigger: calendlyRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        scale: 0.95,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      icon: Calendar,
      title: "Flexible Scheduling",
      description: "Choose from available time slots that fit your schedule",
      color: "from-[#D4AF37] to-[#B8941F]",
    },
    {
      icon: Clock,
      title: "Quick Confirmation",
      description: "Instant booking confirmation via email and SMS",
      color: "from-[#8B7355] to-[#6B5544]",
    },
    {
      icon: MapPin,
      title: "Easy Location",
      description: "Conveniently located with ample parking",
      color: "from-[#A68B5B] to-[#8B7355]",
    },
  ];

  return (
    <section
      id="appointment"
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F5F1E8] via-[#E8DCC8] to-[#F0E8D8]"></div>

      {/* Floating Orbs */}
      <div className="absolute top-40 left-20 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-40 right-20 w-96 h-96 bg-[#5A4A3A]/5 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1.5s" }}
      ></div>

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle, #5A4A3A 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      ></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/40 backdrop-blur-md border border-white/60 shadow-lg mb-6">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-sm font-semibold text-[#5A4A3A]">
              Easy Booking
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#5A4A3A] mb-6 leading-tight">
            Book Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#8B7355]">
              Appointment
            </span>
          </h2>

          <p className="text-lg md:text-xl text-[#6B5A4A] max-w-3xl mx-auto leading-relaxed">
            Schedule your visit at a time that works best for you. We offer
            flexible scheduling and same-day appointments for emergencies.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Feature Cards */}
          <div
            ref={featuresRef}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="feature-card group relative">
                  {/* Glow Effect */}
                  <div
                    className={`absolute -inset-[1px] bg-gradient-to-br ${feature.color} rounded-2xl opacity-0 group-hover:opacity-30 blur-xl transition-all duration-500`}
                  ></div>

                  <div className="relative bg-white/40 backdrop-blur-xl rounded-2xl p-6 border border-white/60 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 text-center h-full">
                    {/* Shimmer Effect */}
                    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-2xl"></div>

                    <div className="relative">
                      {/* Icon with Glow */}
                      <div className="relative inline-block mb-4">
                        <div
                          className={`absolute inset-0 bg-gradient-to-br ${feature.color} rounded-xl blur-lg opacity-50 group-hover:opacity-80 transition-opacity duration-300`}
                        ></div>
                        <div
                          className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
                        >
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-[#5A4A3A] mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#D4AF37] group-hover:to-[#8B7355] transition-all duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-[#6B5A4A] leading-relaxed">
                        {feature.description}
                      </p>
                    </div>

                    {/* Corner Accent */}
                    <div
                      className={`absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl ${feature.color} opacity-5 rounded-tl-[2rem]`}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Calendly Widget */}
          <div ref={calendlyRef} className="relative group">
            {/* Outer Glow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[#D4AF37]/20 via-[#8B7355]/20 to-[#D4AF37]/20 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

            {/* Glass Container */}
            <div className="relative bg-white/50 backdrop-blur-xl rounded-3xl p-3 border border-white/60 shadow-2xl hover:shadow-3xl transition-all duration-500">
              {/* Inner Frame */}
              <div className="bg-white/80 backdrop-blur-sm rounded-[1.5rem] overflow-hidden shadow-inner border border-white/40 h-[100vh]">
                <InlineWidget
                  url="https://calendly.com/qaziobaid7897/30min"
                  styles={{
                    height: "100%",
                    width: "100%",
                  }}
                  pageSettings={{
                    backgroundColor: "FAFAF8",
                    textColor: "5A4A3A",
                    primaryColor: "D4AF37",
                    hideEventTypeDetails: false,
                    hideLandingPageDetails: false,
                    hideGdprBanner: true,
                  }}
                />
              </div>
            </div>

            {/* Decorative Corners */}
            <div className="absolute -top-2 -left-2 w-20 h-20 border-t-4 border-l-4 border-[#D4AF37]/30 rounded-tl-3xl pointer-events-none"></div>
            <div className="absolute -bottom-2 -right-2 w-20 h-20 border-b-4 border-r-4 border-[#D4AF37]/30 rounded-br-3xl pointer-events-none"></div>
          </div>

          {/* Contact Info */}
          <div className="mt-10 text-center">
            <div className="inline-block relative group">
              <div className="absolute -inset-3 bg-gradient-to-r from-[#D4AF37]/30 to-[#8B7355]/30 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>

              <div className="relative bg-white/40 backdrop-blur-xl rounded-2xl px-8 py-5 border border-white/60 shadow-lg hover:shadow-xl transition-all duration-300">
                <p className="text-[#6B5A4A] mb-2">
                  <span className="font-semibold text-[#5A4A3A]">
                    Need help booking?
                  </span>{" "}
                  Call us at
                </p>
                <a
                  href="tel:+15551234567"
                  className="inline-flex items-center gap-2 text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#8B7355] hover:scale-105 transition-transform duration-300"
                >
                  <Phone className="w-5 h-5 text-[#D4AF37]" />
                  +1 (555) 123-4567
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
