"use client";

import { useState, useEffect } from "react";
import { Search, Phone, Mail, MapPin, Globe, ExternalLink } from "lucide-react";
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabase = createClient(
  'https://zjzqmjgjtzoepgpirdcq.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpqenFtamdqdHpvZXBncGlyZGNxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAxODcyMjAsImV4cCI6MjA3NTc2MzIyMH0.sE0x3iLvar9k8E5j7CPqtCNKOztNnEMJm9jOWjlUvPQ'
);

// Australian states and territories
const LOCATIONS = [
  { value: "", label: "All Locations" },
  { value: "south_australia", label: "South Australia" },
  { value: "victoria", label: "Victoria" },
  { value: "new_south_wales", label: "New South Wales" },
  { value: "queensland", label: "Queensland" },
  { value: "western_australia", label: "Western Australia" },
  { value: "tasmania", label: "Tasmania" },
  { value: "northern_territory", label: "Northern Territory" },
  { value: "act", label: "Australian Capital Territory" },
  { value: "remote", label: "Remote/Online Services" },
];

export default function DisabilityDirectoryPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Fetch services when search or location changes
  useEffect(() => {
    fetchServices();
  }, [debouncedSearch, locationFilter]);

  const fetchServices = async () => {
    try {
      setLoading(true);
      
      let query = supabase.from('disability_services').select('*');

      // Apply search filter
      if (debouncedSearch) {
        query = query.or(`company_name.ilike.%${debouncedSearch}%,email.ilike.%${debouncedSearch}%,service_description.ilike.%${debouncedSearch}%`);
      }

      // Apply location filter
      if (locationFilter) {
        query = query.eq('location_type', locationFilter);
      }

      // Order by company name
      query = query.order('company_name', { ascending: true });

      const { data, error: supabaseError } = await query;

      if (supabaseError) {
        throw supabaseError;
      }

      setServices(data || []);
      setError(null);
    } catch (error) {
      console.error("Error fetching services:", error);
      setError("Could not load services. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getLocationDisplay = (locationType) => {
    const location = LOCATIONS.find(loc => loc.value === locationType);
    return location ? location.label : locationType;
  };

  const formatPhoneNumber = (phone) => {
    if (!phone) return null;
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 10) {
      return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 6)} ${cleaned.slice(6)}`;
    }
    return phone;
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
                className="text-gray-800 font-medium text-sm tracking-wide"
              >
                Directory
              </a>
            </div>
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-full text-sm font-light transition-all duration-300 backdrop-blur-sm border border-gray-300">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-20 px-6 pb-16">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center py-16">
            <h1 className="londrina-shadow-regular text-5xl md:text-6xl text-black mb-6 tracking-tight">
              Disability Directory
            </h1>
            <p className="text-xl text-black max-w-3xl mx-auto font-light leading-relaxed">
              Discover disability services across Australia and online platforms
            </p>
          </div>

          {/* Search and Filter Section */}
          <div className="mb-12">
            <div
              className="relative bg-gradient-to-br from-white/80 to-gray-50/90 backdrop-blur-xl border border-gray-200 p-8 overflow-hidden"
              style={{
                borderRadius: "24px",
                boxShadow:
                  "0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 15px 30px -8px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.3)",
              }}
            >
              <div className="flex flex-col md:flex-row gap-4">
                {/* Search Input */}
                <div className="relative flex-1">
                  <Search
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    placeholder="Search services, companies, or descriptions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white/70 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent text-gray-700 placeholder-gray-500 font-light"
                  />
                </div>

                {/* Location Filter Dropdown */}
                <div className="relative">
                  <select
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    className="appearance-none bg-white/70 border border-gray-200 rounded-2xl px-6 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent text-gray-700 font-light min-w-[240px] cursor-pointer"
                  >
                    {LOCATIONS.map((location) => (
                      <option key={location.value} value={location.value}>
                        {location.label}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg
                      className="w-4 h-4 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Active Filters Display */}
              {(searchTerm || locationFilter) && (
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="text-sm text-gray-600 font-light">Active filters:</span>
                  {searchTerm && (
                    <span className="bg-gray-800 text-white px-3 py-1 rounded-full text-xs font-light flex items-center gap-2">
                      Search: "{searchTerm}"
                      <button
                        onClick={() => setSearchTerm("")}
                        className="hover:bg-gray-700 rounded-full p-0.5"
                      >
                        ✕
                      </button>
                    </span>
                  )}
                  {locationFilter && (
                    <span className="bg-gray-800 text-white px-3 py-1 rounded-full text-xs font-light flex items-center gap-2">
                      Location: {getLocationDisplay(locationFilter)}
                      <button
                        onClick={() => setLocationFilter("")}
                        className="hover:bg-gray-700 rounded-full p-0.5"
                      >
                        ✕
                      </button>
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Results Count */}
          {!loading && !error && (
            <div className="mb-6">
              <p className="text-gray-600 font-light text-sm">
                {services.length} {services.length === 1 ? 'service' : 'services'} found
              </p>
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="text-center py-16">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-800"></div>
              <p className="mt-4 text-gray-600 font-light">
                Loading services...
              </p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="text-center py-16">
              <p className="text-red-600 font-light">{error}</p>
              <button
                onClick={fetchServices}
                className="mt-4 bg-gray-800 hover:bg-gray-900 text-white px-6 py-2 rounded-full font-light transition-all duration-300"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Service Cards Grid */}
          {!loading && !error && services.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="group relative bg-gradient-to-br from-white via-gray-50/30 to-white backdrop-blur-xl border border-gray-200/60 p-8 overflow-hidden transition-all duration-500 hover:border-gray-300 hover:-translate-y-3"
                  style={{
                    borderRadius: "28px",
                    boxShadow:
                      "0 1px 2px rgba(0, 0, 0, 0.05), 0 8px 16px -4px rgba(0, 0, 0, 0.08), 0 20px 40px -8px rgba(0, 0, 0, 0.06), inset 0 1px 0 0 rgba(255, 255, 255, 0.6)",
                  }}
                >
                  {/* Header with Company Name and Location Badge */}
                  <div className="flex justify-between items-start mb-5">
                    <h3 className="londrina-shadow-regular text-xl text-black font-normal leading-tight pr-2 flex-1 tracking-tight">
                      {service.company_name}
                    </h3>
                    <div className="flex items-center gap-1.5 bg-gradient-to-r from-gray-100/90 to-gray-50/90 px-3.5 py-1.5 rounded-full flex-shrink-0 border border-gray-200/40">
                      {service.location_type === "remote" ? (
                        <Globe size={13} className="text-gray-500" />
                      ) : (
                        <MapPin size={13} className="text-gray-500" />
                      )}
                      <span className="text-[10px] uppercase tracking-wider text-gray-600 font-medium whitespace-nowrap">
                        {service.location_type === "remote" 
                          ? "Online" 
                          : getLocationDisplay(service.location_type).replace(/^South Australia$/, "SA")}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 font-light leading-relaxed mb-8 text-sm line-clamp-3">
                    {service.service_description}
                  </p>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-6"></div>

                  {/* Contact Information */}
                  <div className="space-y-3.5">
                    {service.contact_number && (
                      <div className="flex items-center gap-3 group/item">
                        <div className="flex items-center justify-center w-9 h-9 bg-gradient-to-br from-gray-50 to-gray-100 rounded-full flex-shrink-0 group-hover/item:from-gray-800 group-hover/item:to-gray-900 transition-all duration-300 border border-gray-200/50 group-hover/item:border-gray-800">
                          <Phone size={14} className="text-gray-600 group-hover/item:text-white transition-colors" />
                        </div>
                        <a
                          href={`tel:${service.contact_number}`}
                          className="text-gray-700 font-light text-[13px] hover:text-gray-900 transition-colors truncate tracking-wide"
                        >
                          {formatPhoneNumber(service.contact_number)}
                        </a>
                      </div>
                    )}

                    {service.email && (
                      <div className="flex items-center gap-3 group/item">
                        <div className="flex items-center justify-center w-9 h-9 bg-gradient-to-br from-gray-50 to-gray-100 rounded-full flex-shrink-0 group-hover/item:from-gray-800 group-hover/item:to-gray-900 transition-all duration-300 border border-gray-200/50 group-hover/item:border-gray-800">
                          <Mail size={14} className="text-gray-600 group-hover/item:text-white transition-colors" />
                        </div>
                        <a
                          href={`mailto:${service.email}`}
                          className="text-gray-700 font-light text-[13px] hover:text-gray-900 transition-colors truncate tracking-wide"
                        >
                          {service.email}
                        </a>
                      </div>
                    )}

                    {service.source_url && (
                      <div className="flex items-center gap-3 group/item">
                        <div className="flex items-center justify-center w-9 h-9 bg-gradient-to-br from-gray-50 to-gray-100 rounded-full flex-shrink-0 group-hover/item:from-gray-800 group-hover/item:to-gray-900 transition-all duration-300 border border-gray-200/50 group-hover/item:border-gray-800">
                          <ExternalLink size={14} className="text-gray-600 group-hover/item:text-white transition-colors" />
                        </div>
                        <a
                          href={service.source_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-700 font-light text-[13px] hover:text-gray-900 transition-colors truncate tracking-wide"
                        >
                          Visit Website
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Hover Effects */}
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/50 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"
                    style={{
                      transform: "rotate(-45deg) scale(2)",
                    }}
                  ></div>
                  
                  {/* Glow Effect on Hover */}
                  <div
                    className="absolute -inset-px bg-gradient-to-br from-gray-200/0 via-gray-300/20 to-gray-200/0 rounded-[28px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10"
                    style={{
                      filter: "blur(8px)",
                    }}
                  ></div>
                </div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && services.length === 0 && (
            <div className="text-center py-16">
              <div className="mb-6">
                <svg
                  className="mx-auto h-16 w-16 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <p className="text-gray-600 font-light text-lg mb-2">
                No services found matching your criteria
              </p>
              <p className="text-gray-500 font-light text-sm">
                Try adjusting your search or filter options
              </p>
              {(searchTerm || locationFilter) && (
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setLocationFilter("");
                  }}
                  className="mt-6 bg-gray-800 hover:bg-gray-900 text-white px-6 py-2 rounded-full font-light transition-all duration-300"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="bg-gradient-to-br from-gray-50 via-white to-gray-100 border-t border-gray-200 py-16">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="londrina-shadow-regular text-3xl text-black mb-4">
            Can't find what you're looking for?
          </h2>
          <p className="text-gray-600 font-light mb-8">
            We're constantly updating our directory. Contact us to suggest a service.
          </p>
          <a
            href="/#contact"
            className="inline-block bg-gray-800 hover:bg-gray-900 text-white px-8 py-3 rounded-full font-light transition-all duration-300"
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Animations */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Londrina+Shadow&family=Major+Mono+Display&family=Raleway+Dots&display=swap');
        
        .major-mono-display-regular {
          font-family: "Major Mono Display", monospace;
          font-weight: 400;
          font-style: normal;
        }

        .raleway-dots-regular {
          font-family: "Raleway Dots", sans-serif;
          font-weight: 400;
          font-style: normal;
        }

        .londrina-shadow-regular {
          font-family: "Londrina Shadow", sans-serif;
          font-weight: 400;
          font-style: normal;
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}
