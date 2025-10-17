"use client";

import { useState } from "react";
import { Search, Download, Upload, Globe, AlertCircle, CheckCircle } from "lucide-react";

export default function AdminScraperPage() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [scrapedServices, setScrapedServices] = useState([]);
  const [message, setMessage] = useState(null);
  const [selectedServices, setSelectedServices] = useState([]);

  const handleScrape = async () => {
    if (!url) {
      setMessage({ type: "error", text: "Please enter a URL" });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch("/api/scraper", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (data.success) {
        setScrapedServices(data.services);
        setSelectedServices(data.services.map((_, i) => i)); // Select all by default
        setMessage({
          type: "success",
          text: `Found ${data.servicesFound} services! Review and import below.`,
        });
      } else {
        setMessage({ type: "error", text: data.error || "Scraping failed" });
      }
    } catch (error) {
      setMessage({ type: "error", text: "Failed to scrape URL" });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleImport = async () => {
    const servicesToImport = scrapedServices.filter((_, i) =>
      selectedServices.includes(i)
    );

    if (servicesToImport.length === 0) {
      setMessage({ type: "error", text: "Please select services to import" });
      return;
    }

    setLoading(true);

    try {
      // Import each service individually
      for (const service of servicesToImport) {
        await fetch("/api/disability-services", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(service),
        });
      }

      setMessage({
        type: "success",
        text: `Successfully imported ${servicesToImport.length} services!`,
      });
      setScrapedServices([]);
      setSelectedServices([]);
      setUrl("");
    } catch (error) {
      setMessage({ type: "error", text: "Failed to import services" });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const toggleService = (index) => {
    setSelectedServices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="min-h-screen bg-white relative">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <a
              href="/"
              className="text-gray-800 font-light text-sm tracking-wider hover:text-gray-600 transition-colors"
            >
              HYAM MOVEMENT
            </a>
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
                href="/admin"
                className="text-gray-800 font-medium text-sm tracking-wide"
              >
                Admin
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-20 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center py-16">
            <h1 className="doto-hero text-5xl text-gray-800 mb-6 tracking-tight">
              Service Scraper
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light leading-relaxed">
              Import disability services from websites into the directory
            </p>
          </div>

          {/* Scraper Form */}
          <div
            className="relative bg-gradient-to-br from-white/80 to-gray-50/90 backdrop-blur-xl border border-gray-200 p-8 mb-8"
            style={{
              borderRadius: "24px",
              boxShadow:
                "0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 15px 30px -8px rgba(0, 0, 0, 0.1)",
            }}
          >
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Globe
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="url"
                  placeholder="Enter website URL to scrape..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white/70 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-gray-300 text-gray-700 placeholder-gray-500 font-light"
                />
              </div>
              <button
                onClick={handleScrape}
                disabled={loading}
                className="bg-gray-800 hover:bg-gray-900 text-white px-8 py-3 rounded-2xl font-light transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Search size={20} />
                {loading ? "Scraping..." : "Scrape"}
              </button>
            </div>

            {/* Message */}
            {message && (
              <div
                className={`mt-4 p-4 rounded-xl flex items-start gap-3 ${
                  message.type === "success"
                    ? "bg-green-50 border border-green-200"
                    : "bg-red-50 border border-red-200"
                }`}
              >
                {message.type === "success" ? (
                  <CheckCircle size={20} className="text-green-600 mt-0.5" />
                ) : (
                  <AlertCircle size={20} className="text-red-600 mt-0.5" />
                )}
                <p
                  className={`font-light ${
                    message.type === "success"
                      ? "text-green-800"
                      : "text-red-800"
                  }`}
                >
                  {message.text}
                </p>
              </div>
            )}
          </div>

          {/* Scraped Services */}
          {scrapedServices.length > 0 && (
            <div
              className="relative bg-gradient-to-br from-white/80 to-gray-50/90 backdrop-blur-xl border border-gray-200 p-8"
              style={{
                borderRadius: "24px",
                boxShadow:
                  "0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 15px 30px -8px rgba(0, 0, 0, 0.1)",
              }}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="doto-hero text-2xl text-gray-800">
                  Review Services ({scrapedServices.length} found)
                </h2>
                <button
                  onClick={handleImport}
                  disabled={loading || selectedServices.length === 0}
                  className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-2 rounded-xl font-light transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <Upload size={18} />
                  Import Selected ({selectedServices.length})
                </button>
              </div>

              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                {scrapedServices.map((service, index) => (
                  <div
                    key={index}
                    className={`p-6 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                      selectedServices.includes(index)
                        ? "border-gray-800 bg-gray-50/50"
                        : "border-gray-200 bg-white/50 hover:border-gray-300"
                    }`}
                    onClick={() => toggleService(index)}
                  >
                    <div className="flex items-start gap-4">
                      <input
                        type="checkbox"
                        checked={selectedServices.includes(index)}
                        onChange={() => toggleService(index)}
                        className="mt-1 w-5 h-5 rounded border-gray-300 text-gray-800 focus:ring-gray-300"
                      />
                      <div className="flex-1">
                        <h3 className="doto-hero text-lg text-gray-800 mb-2">
                          {service.company_name}
                        </h3>
                        <p className="text-gray-600 font-light text-sm mb-3">
                          {service.service_description}
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 font-light">
                          {service.email && <span>📧 {service.email}</span>}
                          {service.contact_number && (
                            <span>📞 {service.contact_number}</span>
                          )}
                          <span>📍 {service.location_type}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Instructions */}
          <div className="mt-8 p-6 bg-gray-50 rounded-2xl border border-gray-200">
            <h3 className="doto-hero text-lg text-gray-800 mb-3">
              How to use:
            </h3>
            <ol className="space-y-2 text-gray-600 font-light">
              <li>1. Enter the URL of a disability services directory or provider website</li>
              <li>2. Click "Scrape" to extract service information</li>
              <li>3. Review the found services and uncheck any you don't want to import</li>
              <li>4. Click "Import Selected" to add them to the directory</li>
              <li>5. Visit the <a href="/directory" className="text-gray-800 hover:underline">directory page</a> to see the imported services</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Doto:wght@100..900&display=swap');
        
        .doto-hero {
          font-family: "Doto", sans-serif;
          font-optical-sizing: auto;
          font-weight: 300;
          font-style: normal;
          font-variation-settings: "ROND" 0;
        }
      `}</style>
    </div>
  );
}
