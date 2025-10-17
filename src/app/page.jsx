"use client";

import { useState } from "react";
import { Mail, User, MessageSquare, Send } from "lucide-react";

export default function HomePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setStatus({ type: "success", message: "Message sent successfully! We'll get back to you soon." });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({ type: "error", message: "Failed to send message. Please try again." });
      }
    } catch (error) {
      setStatus({ type: "error", message: "Failed to send message. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-gray-800 font-light text-sm tracking-wider">
              {/* Logo space */}
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="/"
                className="text-gray-600 hover:text-gray-800 transition-colors text-sm font-light tracking-wide"
              >
                Home
              </a>
              <a
                href="/directory"
                className="text-gray-600 hover:text-gray-800 transition-colors text-sm font-light tracking-wide"
              >
                Directory
              </a>
              <a
                href="#contact"
                className="text-gray-600 hover:text-gray-800 transition-colors text-sm font-light tracking-wide"
              >
                Contact
              </a>
            </div>
            <a
              href="/directory"
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-full text-sm font-light transition-all duration-300 backdrop-blur-sm border border-gray-300"
            >
              Browse Services
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex items-center justify-center px-6 pt-32 pb-16">
        {/* Background with subtle gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100"></div>

        {/* Animated curved container with shadow */}
        <div className="relative z-10 w-full max-w-5xl mx-auto">
          <div
            className="relative bg-gradient-to-br from-white/80 to-gray-50/90 backdrop-blur-xl border border-gray-200 overflow-hidden shadow-2xl"
            style={{
              borderRadius: "32px",
              animation:
                "heroFloat 6s ease-in-out infinite, heroFadeIn 1.5s ease-out",
              boxShadow:
                "0 40px 80px -15px rgba(0, 0, 0, 0.4), 0 25px 50px -12px rgba(0, 0, 0, 0.3), 0 15px 30px -8px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.3)",
            }}
          >
            {/* Hero image container */}
            <div className="relative flex items-center justify-center overflow-hidden">
              <img
                src="https://ucarecdn.com/4b0343a1-76f6-4ae5-882a-edb389d39860/-/format/auto/"
                alt="Hyam Movement"
                className="w-full h-auto"
                style={{
                  animation: "imageZoom 8s ease-in-out infinite",
                  display: "block",
                  maxHeight: "600px",
                  objectFit: "contain",
                }}
              />

              {/* Glassy shine effect */}
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0"
                style={{
                  animation: "glassyShine 4s ease-in-out infinite",
                  transform: "skewX(-20deg)",
                  width: "50%",
                }}
              ></div>

              {/* Subtle overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent"></div>

              {/* Animated accent elements */}
              <div
                className="absolute top-8 right-8 w-2 h-2 bg-gray-800/60 rounded-full"
                style={{
                  animation: "pulse 2s ease-in-out infinite",
                }}
              ></div>
              <div
                className="absolute bottom-12 left-12 w-1 h-1 bg-gray-600/40 rounded-full"
                style={{
                  animation: "pulse 3s ease-in-out infinite 1s",
                }}
              ></div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
            <div
              className="w-px h-8 bg-gradient-to-b from-gray-500 to-transparent"
              style={{
                animation: "scrollIndicator 2s ease-in-out infinite",
              }}
            ></div>
          </div>
        </div>

        {/* Animated background elements */}
        <div
          className="absolute top-1/4 left-1/4 w-32 h-32 border border-gray-200 rounded-full"
          style={{
            animation: "rotate 20s linear infinite",
          }}
        ></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-24 h-24 border border-gray-200 rounded-full"
          style={{
            animation: "rotate 15s linear infinite reverse",
          }}
        ></div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-24 px-6">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100"></div>

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="londrina-shadow-regular text-4xl md:text-5xl text-black mb-4">
              Get In Touch
            </h2>
            <p className="text-xl text-gray-600 font-light leading-relaxed">
              Have a question? We'd love to hear from you.
            </p>
          </div>

          {/* Contact Form */}
          <div
            className="relative bg-gradient-to-br from-white/80 to-gray-50/90 backdrop-blur-xl border border-gray-200 p-8 md:p-12"
            style={{
              borderRadius: "32px",
              boxShadow:
                "0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 15px 30px -8px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.3)",
              animation: "heroFadeIn 1.5s ease-out",
            }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label className="block text-gray-700 font-light mb-2 text-sm">
                  Your Name
                </label>
                <div className="relative">
                  <User
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full pl-12 pr-4 py-3 bg-white/70 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent text-gray-700 placeholder-gray-500 font-light"
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-gray-700 font-light mb-2 text-sm">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full pl-12 pr-4 py-3 bg-white/70 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent text-gray-700 placeholder-gray-500 font-light"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              {/* Message Field */}
              <div>
                <label className="block text-gray-700 font-light mb-2 text-sm">
                  Your Message
                </label>
                <div className="relative">
                  <MessageSquare
                    className="absolute left-4 top-4 text-gray-400"
                    size={20}
                  />
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    rows="6"
                    className="w-full pl-12 pr-4 py-3 bg-white/70 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent text-gray-700 placeholder-gray-500 font-light resize-none"
                    placeholder="Tell us about your inquiry..."
                  ></textarea>
                </div>
              </div>

              {/* Status Message */}
              {status && (
                <div
                  className={`p-4 rounded-2xl font-light text-sm ${
                    status.type === "success"
                      ? "bg-green-50 text-green-800 border border-green-200"
                      : "bg-red-50 text-red-800 border border-red-200"
                  }`}
                >
                  {status.message}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gray-800 hover:bg-gray-900 text-white py-4 rounded-2xl font-light transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Send size={20} />
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Animations */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Londrina+Shadow&family=Doto:wght@100..900&display=swap');
        
        .londrina-shadow-regular {
          font-family: "Londrina Shadow", sans-serif;
          font-weight: 400;
          font-style: normal;
        }
        
        .doto-hero {
          font-family: "Doto", sans-serif;
          font-optical-sizing: auto;
          font-weight: 300;
          font-style: normal;
          font-variation-settings: "ROND" 0;
        }

        @keyframes heroFadeIn {
          0% {
            opacity: 0;
            transform: translateY(30px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes heroFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        @keyframes imageZoom {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.02);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.4;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }

        @keyframes scrollIndicator {
          0%, 100% {
            opacity: 0.6;
            transform: translateY(0);
          }
          50% {
            opacity: 1;
            transform: translateY(8px);
          }
        }

        @keyframes rotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @keyframes glassyShine {
          0% {
            opacity: 0;
            transform: translateX(-150%) skewX(-20deg);
          }
          50% {
            opacity: 1;
            transform: translateX(50%) skewX(-20deg);
          }
          100% {
            opacity: 0;
            transform: translateX(250%) skewX(-20deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
