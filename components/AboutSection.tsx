"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, BookOpen, Users, Heart, Sparkles, Star } from "lucide-react";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const milestonesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(imageRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        x: -100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      });

      gsap.from(contentRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        x: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      });

      gsap.from(".milestone-card", {
        scrollTrigger: {
          trigger: milestonesRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const milestones = [
    {
      icon: Award,
      title: "Board Certified",
      description: "American Board of Dentistry",
      color: "from-[#D4AF37]/20 to-[#F5E6C8]/20",
    },
    {
      icon: BookOpen,
      title: "Continuous Learning",
      description: "Regular training in latest techniques",
      color: "from-[#5A4A3A]/15 to-[#8B7355]/15",
    },
    {
      icon: Users,
      title: "Patient-Centered",
      description: "Your comfort is our priority",
      color: "from-[#D4AF37]/20 to-[#F5E6C8]/20",
    },
    {
      icon: Heart,
      title: "Community Care",
      description: "Giving back through free clinics",
      color: "from-[#5A4A3A]/15 to-[#8B7355]/15",
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FAFAF8] via-[#F5F1E8] to-[#F0E8D8]"></div>

      {/* Floating Orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-20 right-10 w-80 h-80 bg-[#5A4A3A]/5 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/40 backdrop-blur-md border border-white/60 shadow-lg mb-4">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-sm font-semibold text-[#5A4A3A]">
              About Us
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Section */}
          <div ref={imageRef} className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#D4AF37]/30 to-[#5A4A3A]/30 rounded-[2rem] blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>

            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl bg-white/30 backdrop-blur-sm border border-white/60 p-2">
              <div className="relative rounded-[1.5rem] overflow-hidden">
                <Image
                  width={800}
                  height={600}
                  src="https://images.pexels.com/photos/6627374/pexels-photo-6627374.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Dr. Professional"
                  className="w-full h-[600px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#5A4A3A]/70 via-[#5A4A3A]/20 to-transparent"></div>

                {/* Floating Stats */}
                <div className="absolute top-6 right-6">
                  <div className="bg-white/20 backdrop-blur-md rounded-2xl px-4 py-3 border border-white/40 shadow-xl">
                    <div className="flex items-center gap-2">
                      <Star className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
                      <div>
                        <p className="text-2xl font-bold text-white">15+</p>
                        <p className="text-xs text-white/90">
                          Years Experience
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Doctor Info Card */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-6 border border-white/40 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-1">
                      Dr. Sarah Johnson
                    </h3>
                    <p className="text-white/90 text-sm mb-3">
                      DDS, Cosmetic Dentistry Specialist
                    </p>
                    <div className="flex gap-2">
                      <div className="h-1 w-12 bg-[#D4AF37] rounded-full"></div>
                      <div className="h-1 w-8 bg-white/60 rounded-full"></div>
                      <div className="h-1 w-4 bg-white/40 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div ref={contentRef}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#5A4A3A] mb-6 leading-tight">
              Crafting Smiles,
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#8B7355]">
                Building Trust
              </span>
            </h2>

            <div className="space-y-5 mb-10">
              <div className="relative pl-6 border-l-4 border-[#D4AF37]/40">
                <p className="text-lg text-[#6B5A4A] leading-relaxed">
                  With over 15 years of dedicated service, I have been
                  privileged to transform thousands of smiles and build lasting
                  relationships with my patients. My journey in dentistry began
                  at Columbia University College of Dental Medicine, where I
                  discovered my passion for combining artistry with science.
                </p>
              </div>

              <div className="bg-white/40 backdrop-blur-md rounded-2xl p-6 border border-white/60 shadow-lg">
                <p className="text-lg text-[#6B5A4A] leading-relaxed italic">
                  &quot;I believe that exceptional dental care goes beyond
                  technical expertise—it requires empathy, patience, and a
                  genuine commitment to each patient&apos;s wellbeing. Every
                  smile tells a story, and I&apos;m honored to be part of
                  yours.&quot;
                </p>
              </div>
            </div>

            {/* Milestones Grid */}
            <div
              ref={milestonesRef}
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              {milestones.map((milestone, index) => {
                const Icon = milestone.icon;
                return (
                  <div key={index} className="milestone-card group relative">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${milestone.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    ></div>

                    <div className="relative bg-white/40 backdrop-blur-md rounded-2xl p-6 border border-white/60 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8B7355] flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform duration-300">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-[#5A4A3A] mb-1">
                            {milestone.title}
                          </h4>
                          <p className="text-sm text-[#8B7355] leading-snug">
                            {milestone.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
