"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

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
      gsap.from(".contact-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        y: 80,
        opacity: 0,
        duration: 0.9,
        stagger: 0.2,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      from_name: formData.get("name"),
      from_email: formData.get("email"),
      phone: formData.get("phone"),
      message: formData.get("message"),
    };

    try {
      await emailjs.send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        data,
        "YOUR_PUBLIC_KEY"
      );

      toast({
        title: "Message sent successfully!",
        description: "We will get back to you as soon as possible.",
      });

      formRef.current?.reset();
    } catch (error) {
      toast({
        title: "Failed to send message",
        description: "Please try again or call us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: "+1 (555) 123-4567",
      link: "tel:+15551234567",
      color: "from-[#D4AF37] to-[#B8941F]",
    },
    {
      icon: Mail,
      title: "Email",
      details: "contact@dentalcare.com",
      link: "mailto:contact@dentalcare.com",
      color: "from-[#8B7355] to-[#6B5544]",
    },
    {
      icon: MapPin,
      title: "Address",
      details: "123 Dental Street, City, State 12345",
      link: "https://maps.google.com",
      color: "from-[#A68B5B] to-[#8B7355]",
    },
    {
      icon: Clock,
      title: "Hours",
      details: "Mon-Fri: 9AM-6PM, Sat: 9AM-2PM",
      link: null,
      color: "from-[#C9A961] to-[#A68B5B]",
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F5F1E8] via-[#FAFAF8] to-[#F0E8D8]"></div>

      {/* Floating Orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-20 right-10 w-80 h-80 bg-[#5A4A3A]/5 rounded-full blur-3xl animate-pulse"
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
            <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-sm font-semibold text-[#5A4A3A]">
              Let&apos;s Connect
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#5A4A3A] mb-6 leading-tight">
            Get in Touch
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#8B7355]">
              We&apos;re Here to Help
            </span>
          </h2>

          <p className="text-lg md:text-xl text-[#6B5A4A] max-w-3xl mx-auto leading-relaxed">
            Have questions or ready to schedule your appointment? We&apos;d love
            to hear from you and help you achieve the smile of your dreams.
          </p>
        </div>

        <div className="flex flex-col gap-12 max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Contact Form */}
            <div className="contact-card group">
              <div className="relative w-full">
              {/* Glow Effect */}
              <div className="absolute -inset-[1px] bg-gradient-to-br from-[#D4AF37]/20 to-[#8B7355]/20 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500"></div>

              <div className="relative bg-white/40 backdrop-blur-xl rounded-3xl p-8 lg:p-10 border border-white/60 shadow-xl hover:shadow-2xl transition-all duration-500">
                {/* Shimmer Effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-3xl"></div>

                <div className="relative">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8B7355] flex items-center justify-center shadow-lg">
                      <Send className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#5A4A3A]">
                      Send us a Message
                    </h3>
                  </div>

                  <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="relative group/input">
                      <Input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        required
                        className="bg-white/60 backdrop-blur-sm border-black/10 border-[1px]  focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 rounded-xl h-12 transition-all duration-300"
                      />
                    </div>
                    <div className="relative group/input">
                      <Input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        required
                        className="bg-white/60 backdrop-blur-sm border-black/10 border-[1px]  focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 rounded-xl h-12 transition-all duration-300"
                      />
                    </div>
                    <div className="relative group/input">
                      <Input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        className="bg-white/60 backdrop-blur-sm border-black/10 border-[1px]  focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 rounded-xl h-12 transition-all duration-300"
                      />
                    </div>
                    <div className="relative group/input">
                      <Textarea
                        name="message"
                        placeholder="Your Message"
                        required
                        rows={5}
                        className="bg-white/60 backdrop-blur-sm border-black/10 border-[1px]  focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 rounded-xl resize-none transition-all duration-300"
                      />
                    </div>
                    <div className="relative group/button">
                      <div className="absolute -inset-[1px] bg-gradient-to-r from-[#D4AF37] to-[#8B7355] rounded-xl opacity-0 group-hover/button:opacity-100 blur transition-all duration-300"></div>
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="relative w-full bg-gradient-to-r from-[#D4AF37] to-[#8B7355] hover:from-[#B8941F] hover:to-[#6B5544] h-12 rounded-xl text-base font-semibold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5 mr-2" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </div>

                {/* Corner Accent */}
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-[#D4AF37]/10 to-transparent rounded-tl-[3rem]"></div>
              </div>
            </div>
          </div>

            {/* Contact Information */}
            <div className="contact-card group">
              <div className="relative w-full">
              <div className="absolute -inset-[1px] bg-gradient-to-br from-[#D4AF37]/20 to-[#8B7355]/20 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500"></div>

              <div className="relative bg-white/40 backdrop-blur-xl rounded-3xl p-8 border border-white/60 shadow-xl hover:shadow-2xl transition-all duration-500">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B7355] to-[#6B5544] flex items-center justify-center shadow-lg">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#5A4A3A]">
                    Contact Information
                  </h3>
                </div>

                <div className="space-y-5">
                  {contactInfo.map((info, index) => {
                    const Icon = info.icon;
                    return (
                      <div key={index} className="group/item relative">
                        <div className="flex items-start gap-4 p-4 rounded-xl bg-white/40  backdrop-blur-sm border border-black/10 hover:bg-white/60 hover:border-white/60 hover:shadow-md transition-all duration-300">
                          <div className="relative">
                            <div
                              className={`absolute inset-0 bg-gradient-to-br ${info.color} rounded-xl blur-md opacity-50 group-hover/item:opacity-80 transition-opacity duration-300`}
                            ></div>
                            <div
                              className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover/item:scale-110 group-hover/item:rotate-6 transition-all duration-300`}
                            >
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-[#5A4A3A] mb-1">
                              {info.title}
                            </h4>
                            {info.link ? (
                              <a
                                href={info.link}
                                className="text-[#6B5A4A] hover:text-[#D4AF37] transition-colors text-sm leading-relaxed block"
                                target={
                                  info.title === "Address"
                                    ? "_blank"
                                    : undefined
                                }
                                rel={
                                  info.title === "Address"
                                    ? "noopener noreferrer"
                                    : undefined
                                }
                              >
                                {info.details}
                              </a>
                            ) : (
                              <p className="text-[#6B5A4A] text-sm leading-relaxed">
                                {info.details}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Corner Accent */}
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-[#8B7355]/10 to-transparent rounded-tl-[3rem]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Google Map */}
        <div className="contact-card group w-full">
            <div className="relative w-full">
              <div className="absolute -inset-[1px] bg-gradient-to-br from-[#D4AF37]/20 to-[#8B7355]/20 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500"></div>

              <div className="relative bg-white/40 backdrop-blur-xl rounded-3xl p-3 border border-white/60 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden h-[500px]">
                <div className="relative h-full rounded-2xl overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1841434716815!2d-73.98784968459425!3d40.74844097932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Clinic Location"
                    className="rounded-2xl"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
