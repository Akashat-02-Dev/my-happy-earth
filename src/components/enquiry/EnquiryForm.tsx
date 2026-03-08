"use client";

import { useForm, Controller } from "react-hook-form";
import { motion } from "framer-motion";
import { useState } from "react";
import { Send, CheckCircle, Package, Loader2, ArrowRight } from "lucide-react";
import confetti from "canvas-confetti";
import { useSearchParams } from "next/navigation";
import { mockProducts } from "@/data/products";

interface EnquiryFormData {
  name: string;
  company?: string;
  email: string;
  phone: string;
  materials: string[];
  message: string;
  productId?: string;
}

const materialTypes = [
  "Jute",
  "Juco",
  "Cotton",
  "Canvas",
  "Hemp",
  "Hessian",
  "Calico",
  "Burlap"
];

function triggerConfetti() {
  const duration = 3 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

  const random = (min: number, max: number) => Math.random() * (max - min) + min;

  const interval = setInterval(function() {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    confetti({ ...defaults, particleCount, origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 } });
    confetti({ ...defaults, particleCount, origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 } });
  }, 250);
}

export default function EnquiryForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const searchParams = useSearchParams();
  const productId = searchParams.get("product");
  const product = productId ? mockProducts.find(p => p.id === productId) : null;

  const { register, handleSubmit, control, formState: { errors }, reset } = useForm<EnquiryFormData>({
    defaultValues: {
      materials: [],
      productId: productId || undefined
    }
  });
  const onSubmit = async (data: EnquiryFormData) => {
    setIsSubmitting(true);
    // Simulate API call / Firebase save
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Enquiry Data:", data);
    
    setIsSubmitting(false);
    setIsSuccess(true);
    triggerConfetti();
    reset();
  };

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-12 md:p-16 text-center h-full flex flex-col items-center justify-center min-h-[600px]"
      >
        <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-8 shadow-sm ring-8 ring-green-50/50">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>
        <h3 className="text-3xl font-bold text-text-main mb-4">Request Received!</h3>
        <p className="text-text-muted text-lg max-w-md mx-auto mb-8 leading-relaxed">
          Thank you for your interest in My Happy Earth. Our team will review your inquiry and get back to you within 24 hours.
        </p>
        <button 
          onClick={() => setIsSuccess(false)}
          className="inline-flex items-center text-primary font-bold hover:gap-2 transition-all text-lg"
        >
          Submit another inquiry <ArrowRight className="w-5 h-5 ml-2" />
        </button>
      </motion.div>
    );
  }

  return (
    <div className="p-8 md:p-12">
      <div className="mb-10">
        <h3 className="text-3xl font-bold text-text-main mb-3">Start your journey</h3>
        <p className="text-text-muted text-lg">Tell us about your needs and we’ll create a custom solution for you.</p>
      </div>

      {product && (
        <div className="mb-10 p-6 bg-primary/5 rounded-3xl flex items-center gap-6 border border-primary/10">
           <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm shrink-0">
             <Package className="w-10 h-10 text-primary" />
           </div>
           <div>
             <p className="text-xs font-bold text-primary uppercase tracking-wider mb-1">Inquiring About Product</p>
             <h4 className="text-xl font-bold text-text-main">{product.name}</h4>
             <p className="text-sm text-text-muted mt-1">Ref: {product.id}</p>
           </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Name */}
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-bold text-text-main ml-1">Full Name</label>
            <input
              id="name"
              type="text"
              suppressHydrationWarning
              {...register("name", { required: "Name is required" })}
              className={`w-full px-5 py-4 rounded-2xl bg-gray-50 border ${
                errors.name ? "border-red-300 focus:ring-red-200" : "border-transparent hover:border-gray-200 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10"
              } outline-none transition-all duration-300 font-medium`}
              placeholder="John Doe"
            />
            {errors.name && <p className="text-sm text-red-500 ml-1">{errors.name.message}</p>}
          </div>

          {/* Company */}
          <div className="space-y-2">
            <label htmlFor="company" className="text-sm font-bold text-text-main ml-1">Company (Optional)</label>
            <input
              id="company"
              type="text"
              suppressHydrationWarning
              {...register("company")}
              className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-transparent hover:border-gray-200 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-300 font-medium"
              placeholder="Eco Corp Ltd."
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-bold text-text-main ml-1">Email Address</label>
            <input
              id="email"
              type="email"
              suppressHydrationWarning
              {...register("email", { 
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address"
                }
              })}
              className={`w-full px-5 py-4 rounded-2xl bg-gray-50 border ${
                errors.email ? "border-red-300 focus:ring-red-200" : "border-transparent hover:border-gray-200 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10"
              } outline-none transition-all duration-300 font-medium`}
              placeholder="john@example.com"
            />
            {errors.email && <p className="text-sm text-red-500 ml-1">{errors.email.message}</p>}
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <label htmlFor="phone" className="text-sm font-bold text-text-main ml-1">Phone Number</label>
            <input
              id="phone"
              type="tel"
              suppressHydrationWarning
              {...register("phone", { required: "Phone is required" })}
              className={`w-full px-5 py-4 rounded-2xl bg-gray-50 border ${
                errors.phone ? "border-red-300 focus:ring-red-200" : "border-transparent hover:border-gray-200 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10"
              } outline-none transition-all duration-300 font-medium`}
              placeholder="+1 (555) 123-4567"
            />
            {errors.phone && <p className="text-sm text-red-500 ml-1">{errors.phone.message}</p>}
          </div>
        </div>

        {/* Material Type */}
        <div className="space-y-4">
          <label className="text-sm font-bold text-text-main ml-1">Material Type (Select multiple)</label>
          <Controller
            name="materials"
            control={control}
            render={({ field }) => {
              const value = (field.value || []) as string[];

              const toggleMaterial = (type: string) => {
                if (value.includes(type)) {
                  field.onChange(value.filter((item) => item !== type));
                } else {
                  field.onChange([...value, type]);
                }
              };

              return (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {materialTypes.map((type) => {
                    const isSelected = value.includes(type);
                    return (
                      <label
                        key={type}
                        className={`relative flex items-center justify-center px-4 py-3 rounded-xl border cursor-pointer transition-all duration-200 ${
                          isSelected
                            ? "bg-primary text-white border-primary shadow-lg shadow-primary/30 transform scale-105 font-bold"
                            : "bg-white border-gray-200 text-text-muted hover:border-primary/50 hover:bg-primary/5"
                        }`}
                      >
                        <input
                          type="checkbox"
                          value={type}
                          checked={isSelected}
                          onChange={() => toggleMaterial(type)}
                          className="sr-only"
                        />
                        <span className="text-sm text-center">{type}</span>
                      </label>
                    );
                  })}
                </div>
              );
            }}
          />
        </div>

        {/* Message */}
        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-bold text-text-main ml-1">Project Details</label>
          <textarea
            id="message"
            rows={5}
            {...register("message", { required: "Please tell us about your project" })}
            className={`w-full px-5 py-4 rounded-2xl bg-gray-50 border ${
              errors.message ? "border-red-300 focus:ring-red-200" : "border-transparent hover:border-gray-200 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10"
            } outline-none transition-all duration-300 font-medium resize-none`}
            placeholder="Describe your requirements, timeline, and any specific goals..."
          />
          {errors.message && <p className="text-sm text-red-500 ml-1">{errors.message.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-5 rounded-2xl shadow-xl shadow-primary/30 hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 text-lg disabled:opacity-70 disabled:hover:translate-y-0 disabled:cursor-not-allowed mt-4"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin" />
              <span>Processing Request...</span>
            </>
          ) : (
            <>
              <Send className="w-6 h-6" />
              <span>Submit Inquiry</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
