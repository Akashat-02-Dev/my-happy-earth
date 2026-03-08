"use client";

import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ContactInfo() {
  return (
    <div className="space-y-12">
      <div className="grid gap-6">
        {/* Email Card */}
        <div className="group bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary/20 transition-all duration-300">
          <div className="flex items-start gap-6">
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
              <Mail className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-text-main mb-2">Email Us</h3>
              <p className="text-text-muted mb-4">Our friendly team is here to help.</p>
              <Link 
                href="mailto:hello@myhappyearth.com" 
                className="inline-flex items-center text-primary font-bold hover:gap-2 transition-all"
              >
                hello@myhappyearth.com
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Visit Card */}
        <div className="group bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-secondary/20 transition-all duration-300">
          <div className="flex items-start gap-6">
            <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary group-hover:scale-110 transition-transform duration-300">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-text-main mb-2">Visit Us</h3>
              <p className="text-text-muted mb-4">Come say hello at our office HQ.</p>
              <address className="text-text-main not-italic font-medium leading-relaxed flex flex-col gap-2">
                <a 
                  href="https://www.google.com/maps/dir/?api=1&destination=Thornleigh,+Sydney,+NSW-2120"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary transition-colors"
                >
                  Thornleigh, Sydney, NSW-2120
                </a>
                <a 
                  href="https://www.google.com/maps/dir/?api=1&destination=Holmview,+Brisbane,+QLD-4207"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary transition-colors"
                >
                  Holmview, Brisbane, QLD-4207
                </a>
              </address>
            </div>
          </div>
        </div>

        {/* Call Card */}
        <div className="group bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-highlight/20 transition-all duration-300">
          <div className="flex items-start gap-6">
            <div className="w-14 h-14 bg-highlight/10 rounded-2xl flex items-center justify-center text-highlight group-hover:scale-110 transition-transform duration-300">
              <Phone className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-text-main mb-2">Call Us</h3>
              <p className="text-text-muted mb-2">Mon-Fri from 8am to 5pm.</p>
              <div className="flex flex-col gap-1">
                <Link 
                  href="tel:+61469746076" 
                  className="inline-flex items-center text-text-main font-bold hover:text-highlight transition-colors"
                >
                  +61 46 974 6076
                </Link>
                <Link 
                  href="tel:+61481357909" 
                  className="inline-flex items-center text-text-main font-bold hover:text-highlight transition-colors"
                >
                  +61 48 135 7909
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Map Placeholder */}
      <Link 
        href="https://www.google.com/maps/dir/?api=1&destination=Thornleigh,+Sydney,+NSW-2120"
        target="_blank"
        className="block w-full h-80 bg-gray-100 rounded-3xl overflow-hidden relative group cursor-pointer"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-60 grayscale group-hover:grayscale-0 transition-all duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-8 left-8 text-white">
          <p className="font-bold text-lg mb-1">Find us on Google Maps</p>
          <div className="flex items-center gap-2 text-sm opacity-90">
             <MapPin className="w-4 h-4" />
             <span>Get Directions</span>
          </div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
           <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg animate-bounce">
              <MapPin className="w-8 h-8 text-primary" />
           </div>
        </div>
      </Link>
    </div>
  );
}
