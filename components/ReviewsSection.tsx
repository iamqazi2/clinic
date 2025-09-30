"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, Quote, TrendingUp, Award, ThumbsUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

gsap.registerPlugin(ScrollTrigger);

export default function ReviewsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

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

      // Animate stats
      gsap.from(".stat-card", {
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(1.7)",
      });

      // Animate review cards
      const cards = cardsRef.current?.children;
      if (cards) {
        gsap.set(cards, { opacity: 0, y: 80, rotateX: -10 });
        gsap.to(cards, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const reviews = [
    {
      name: "Emily Rodriguez",
      avatar:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 5,
      date: "2 weeks ago",
      review:
        "Dr. Johnson and her team are absolutely wonderful! I was nervous about getting veneers, but they made the entire process comfortable and stress-free. My smile has never looked better!",
      verified: true,
    },
    {
      name: "Michael Chen",
      avatar:
        "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 5,
      date: "1 month ago",
      review:
        "Best dental experience I've ever had. The office is modern and clean, the staff is friendly, and Dr. Johnson is incredibly skilled. Highly recommend for anyone looking for quality dental care.",
      verified: true,
    },
    {
      name: "Sarah Thompson",
      avatar:
        "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 5,
      date: "1 month ago",
      review:
        "I had an emergency dental situation and they got me in the same day. The care was exceptional and they really took the time to explain everything. Forever grateful!",
      verified: true,
    },
    {
      name: "David Martinez",
      avatar:
        "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 5,
      date: "2 months ago",
      review:
        "After years of dental anxiety, I finally found a dentist who understands. The team is patient, gentle, and truly cares about making you comfortable. Game changer!",
      verified: true,
    },
    {
      name: "Jennifer Lee",
      avatar:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 5,
      date: "3 months ago",
      review:
        "Professional, caring, and incredibly thorough. My kids actually look forward to their dental appointments now! The office environment is warm and welcoming.",
      verified: true,
    },
    {
      name: "Robert Williams",
      avatar:
        "https://images.pexels.com/photos/1024311/pexels-photo-1024311.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 5,
      date: "3 months ago",
      review:
        "Outstanding service from start to finish. The teeth whitening results exceeded my expectations. Dr. Johnson is an artist when it comes to cosmetic dentistry!",
      verified: true,
    },
  ];

  const stats = [
    {
      icon: Star,
      value: "4.9",
      label: "Average Rating",
      color: "from-[#D4AF37] to-[#B8941F]",
    },
    {
      icon: ThumbsUp,
      value: "150+",
      label: "Happy Patients",
      color: "from-[#8B7355] to-[#6B5544]",
    },
    {
      icon: Award,
      value: "100%",
      label: "Satisfaction Rate",
      color: "from-[#A68B5B] to-[#8B7355]",
    },
  ];

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FAFAF8] via-[#F5F1E8] to-[#F0E8D8]"></div>

      {/* Floating Orbs */}
      <div className="absolute top-20 right-20 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-20 left-20 w-96 h-96 bg-[#5A4A3A]/5 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1.5s" }}
      ></div>

      {/* Sparkle Elements */}
      <div className="absolute top-40 left-1/4 w-2 h-2 bg-[#D4AF37] rounded-full animate-ping"></div>
      <div
        className="absolute bottom-60 right-1/3 w-2 h-2 bg-[#D4AF37] rounded-full animate-ping"
        style={{ animationDelay: "1s" }}
      ></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/40 backdrop-blur-md border border-white/60 shadow-lg mb-6">
            <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-sm font-semibold text-[#5A4A3A]">
              Trusted by Thousands
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#5A4A3A] mb-6 leading-tight">
            What Our Patients
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#8B7355]">
              Say About Us
            </span>
          </h2>

          <p className="text-lg md:text-xl text-[#6B5A4A] max-w-3xl mx-auto leading-relaxed mb-10">
            Real stories from real people who trusted us with their smiles. Your
            satisfaction is our greatest achievement.
          </p>

          {/* Stats Cards */}
          <div
            ref={statsRef}
            className="flex flex-wrap justify-center gap-4 mb-8"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="stat-card group">
                  <div
                    className={`absolute -inset-[1px] bg-gradient-to-br ${stat.color} rounded-2xl opacity-0 group-hover:opacity-30 blur-lg transition-all duration-500`}
                  ></div>
                  <div className="relative bg-white/50 backdrop-blur-xl rounded-2xl px-6 py-4 border border-white/60 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-md`}
                      >
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="text-left">
                        <div className="text-2xl font-bold text-[#5A4A3A]">
                          {stat.value}
                        </div>
                        <div className="text-xs text-[#8B7355] font-medium">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Google Rating Badge */}
          <div className="inline-flex items-center gap-3 bg-white/50 backdrop-blur-xl rounded-full px-6 py-3 border border-white/60 shadow-lg">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]"
                />
              ))}
            </div>
            <div className="h-6 w-px bg-[#5A4A3A]/20"></div>
            <span className="text-sm text-[#8B7355] font-medium">
              150+ Google Reviews
            </span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        >
          {reviews.map((review, index) => (
            <Card
              key={index}
              className="relative group border-none overflow-hidden"
            >
              {/* Glow Effect */}
              <div className="absolute -inset-[1px] bg-gradient-to-br from-[#D4AF37]/20 to-[#8B7355]/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500"></div>

              {/* Glass Card */}
              <div className="relative bg-white/40 backdrop-blur-xl rounded-2xl border border-white/60 shadow-xl hover:shadow-2xl transition-all duration-500 h-full group-hover:scale-[1.02]">
                {/* Shimmer Effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>

                <CardContent className="p-6 relative">
                  {/* Quote Icon with Glow */}
                  <div className="relative mb-4">
                    <div className="absolute inset-0 bg-[#D4AF37]/30 blur-xl rounded-full"></div>
                    <Quote className="relative w-10 h-10 text-[#D4AF37] opacity-60" />
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]"
                      />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-[#6B5A4A] mb-6 leading-relaxed text-base">
                    {review.review}
                  </p>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-[#5A4A3A]/20 to-transparent mb-4"></div>

                  {/* Author Info */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="absolute -inset-1 bg-gradient-to-br from-[#D4AF37] to-[#8B7355] rounded-full blur-sm opacity-75"></div>
                        <Avatar className="relative w-12 h-12 border-2 border-white shadow-lg">
                          <AvatarImage src={review.avatar} alt={review.name} />
                          <AvatarFallback className="bg-gradient-to-br from-[#D4AF37] to-[#8B7355] text-white text-sm font-semibold">
                            {review.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                      <div>
                        <div className="font-semibold text-[#5A4A3A] flex items-center gap-2">
                          {review.name}
                          {review.verified && (
                            <div
                              className="w-4 h-4 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8B7355] flex items-center justify-center"
                              title="Verified Patient"
                            >
                              <svg
                                className="w-2.5 h-2.5 text-white"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            </div>
                          )}
                        </div>
                        <div className="text-xs text-[#8B7355]">
                          {review.date}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>

                {/* Corner Accent */}
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-[#D4AF37]/10 to-transparent rounded-tl-[2rem]"></div>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="inline-block relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#D4AF37]/30 to-[#8B7355]/30 rounded-full blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
            <a
              href="https://www.google.com/search?q=your+business+name+reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center gap-3 px-8 py-4 bg-white/50 backdrop-blur-xl rounded-full border border-white/60 shadow-xl hover:shadow-2xl transition-all duration-300 group-hover:scale-105"
            >
              <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#8B7355]">
                View All Reviews on Google
              </span>
              <svg
                className="w-5 h-5 text-[#D4AF37] group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
