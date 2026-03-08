"use client";

import { Suspense } from "react";
import EnquiryForm from "@/components/enquiry/EnquiryForm";
import { Zap, Truck, Leaf, ShieldCheck, ArrowRight } from "lucide-react";

export default function EnquiryPage() {
  return (
    <div className="min-h-screen pt-24 pb-20 bg-background relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm">
             <span className="text-sm font-semibold text-primary tracking-wide uppercase">Partner With Us</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-text-main mb-6 tracking-tight leading-tight">
            Let’s Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-600">Green</span> Together
          </h1>
          <p className="text-xl text-text-muted max-w-2xl mx-auto leading-relaxed">
            Ready to make a difference? Whether you need a bulk order or a custom sustainable solution, we’re here to help you succeed responsibly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Side: Value Props */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-32">
            <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 border border-white/50 shadow-sm">
              <h3 className="text-3xl font-bold text-text-main mb-8">Why Choose My Happy Earth?</h3>
              
              <div className="space-y-6">
                <div className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-primary/20 transition-all duration-300">
                  <div className="flex gap-5">
                    <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600 shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Leaf className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-text-main mb-2 group-hover:text-primary transition-colors">Eco-Friendly Materials</h4>
                      <p className="text-text-muted leading-relaxed">100% sustainable, recycled, and biodegradable materials sourced responsibly.</p>
                    </div>
                  </div>
                </div>

                <div className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-500/20 transition-all duration-300">
                  <div className="flex gap-5">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Truck className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-text-main mb-2 group-hover:text-blue-600 transition-colors">Carbon Neutral Shipping</h4>
                      <p className="text-text-muted leading-relaxed">We offset 100% of carbon emissions for every delivery we make worldwide.</p>
                    </div>
                  </div>
                </div>

                <div className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-orange-500/20 transition-all duration-300">
                  <div className="flex gap-5">
                    <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Zap className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-text-main mb-2 group-hover:text-orange-600 transition-colors">Fast Turnaround</h4>
                      <p className="text-text-muted leading-relaxed">Get your sustainable products delivered quickly without compromising quality.</p>
                    </div>
                  </div>
                </div>

                <div className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-purple-500/20 transition-all duration-300">
                  <div className="flex gap-5">
                    <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600 shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-text-main mb-2 group-hover:text-purple-600 transition-colors">Quality Guaranteed</h4>
                      <p className="text-text-muted leading-relaxed">Rigorous quality checks ensure our products last longer and reduce waste.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-primary/5 rounded-3xl p-8 border border-primary/10">
               <h4 className="font-bold text-xl text-text-main mb-3">Need Immediate Assistance?</h4>
               <p className="text-text-muted mb-6">Our support team is available 24/7 to answer your questions.</p>
               <a href="mailto:support@myhappyearth.com" className="inline-flex items-center font-bold text-primary hover:gap-2 transition-all">
                  Contact Support <ArrowRight className="w-4 h-4 ml-2" />
               </a>
            </div>
          </div>

          {/* Right Side: Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
               <div className="h-2 bg-gradient-to-r from-primary via-secondary to-highlight" />
               <Suspense fallback={
                 <div className="p-12 space-y-8 animate-pulse">
                    <div className="h-8 bg-gray-100 rounded-lg w-1/3" />
                    <div className="h-4 bg-gray-100 rounded-lg w-2/3" />
                    <div className="grid grid-cols-2 gap-6">
                       <div className="h-12 bg-gray-100 rounded-xl" />
                       <div className="h-12 bg-gray-100 rounded-xl" />
                    </div>
                    <div className="h-32 bg-gray-100 rounded-xl" />
                 </div>
               }>
                  <EnquiryForm />
               </Suspense>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
