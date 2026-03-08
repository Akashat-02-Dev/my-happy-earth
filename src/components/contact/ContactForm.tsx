"use client";

import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { useState } from "react";
import { Send, CheckCircle, Loader2, User, Mail, MessageSquare, FileText } from "lucide-react";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [focusedField, setFocusedField] = useState<keyof ContactFormData | null>(null);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log(data);
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 5000);
  };

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-green-50/50 border border-green-100 rounded-3xl p-12 text-center h-full flex flex-col items-center justify-center min-h-[400px]"
      >
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 shadow-sm">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h4 className="text-2xl font-bold text-text-main mb-3">Message Sent Successfully!</h4>
        <p className="text-text-muted text-lg max-w-xs mx-auto">
          Thanks for reaching out. We’ll get back to you within 24 hours.
        </p>
        <button 
          onClick={() => setIsSuccess(false)}
          className="mt-8 text-primary font-bold hover:underline"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  const inputClasses = (hasError: boolean, fieldName: keyof ContactFormData) => `
    w-full pl-12 pr-5 py-4 rounded-2xl border outline-none transition-all duration-300 font-medium
    ${hasError 
      ? "bg-red-50 border-red-200 text-red-900 placeholder:text-red-300 focus:ring-4 focus:ring-red-100" 
      : focusedField === fieldName
        ? "bg-white border-primary ring-4 ring-primary/10 shadow-lg shadow-primary/5"
        : "bg-gray-50 border-transparent hover:bg-white hover:border-gray-200"
    }
  `;

  const iconClasses = (hasError: boolean, fieldName: keyof ContactFormData) => `
    absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-300
    ${hasError
      ? "text-red-400"
      : focusedField === fieldName
        ? "text-primary"
        : "text-gray-400"
    }
  `;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 ml-1">
            Name
          </label>
          <div className="relative group">
            <User className={iconClasses(!!errors.name, "name")} />
            <input
              id="name"
              type="text"
              suppressHydrationWarning
              {...register("name", { required: "Name is required" })}
              onFocus={() => setFocusedField("name")}
              onBlur={() => setFocusedField(null)}
              className={inputClasses(!!errors.name, "name")}
              placeholder="John Doe"
            />
          </div>
          {errors.name && <p className="mt-2 text-sm text-red-500 font-medium ml-1 flex items-center gap-1"><span className="w-1 h-1 bg-red-500 rounded-full inline-block" />{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 ml-1">
            Email
          </label>
          <div className="relative group">
            <Mail className={iconClasses(!!errors.email, "email")} />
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
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField(null)}
              className={inputClasses(!!errors.email, "email")}
              placeholder="john@example.com"
            />
          </div>
          {errors.email && <p className="mt-2 text-sm text-red-500 font-medium ml-1 flex items-center gap-1"><span className="w-1 h-1 bg-red-500 rounded-full inline-block" />{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 ml-1">
          Subject
        </label>
        <div className="relative group">
          <FileText className={iconClasses(!!errors.subject, "subject")} />
          <input
            id="subject"
            type="text"
            suppressHydrationWarning
            {...register("subject", { required: "Subject is required" })}
            onFocus={() => setFocusedField("subject")}
            onBlur={() => setFocusedField(null)}
            className={inputClasses(!!errors.subject, "subject")}
            placeholder="How can we help?"
          />
        </div>
        {errors.subject && <p className="mt-2 text-sm text-red-500 font-medium ml-1 flex items-center gap-1"><span className="w-1 h-1 bg-red-500 rounded-full inline-block" />{errors.subject.message}</p>}
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 ml-1">
          Message
        </label>
        <div className="relative group">
          <MessageSquare className={`absolute left-4 top-5 w-5 h-5 transition-colors duration-300 ${
            errors.message 
              ? "text-red-400" 
              : focusedField === "message" 
                ? "text-primary" 
                : "text-gray-400"
          }`} />
          <textarea
            id="message"
            rows={5}
            suppressHydrationWarning
            {...register("message", { required: "Message is required" })}
            onFocus={() => setFocusedField("message")}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-12 pr-5 py-4 rounded-2xl border outline-none transition-all duration-300 font-medium resize-none
              ${errors.message 
                ? "bg-red-50 border-red-200 text-red-900 placeholder:text-red-300 focus:ring-4 focus:ring-red-100" 
                : focusedField === "message"
                  ? "bg-white border-primary ring-4 ring-primary/10 shadow-lg shadow-primary/5"
                  : "bg-gray-50 border-transparent hover:bg-white hover:border-gray-200"
              }`}
            placeholder="Tell us more about your inquiry..."
          />
        </div>
        {errors.message && <p className="mt-2 text-sm text-red-500 font-medium ml-1 flex items-center gap-1"><span className="w-1 h-1 bg-red-500 rounded-full inline-block" />{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/30 hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:translate-y-0 disabled:cursor-not-allowed mt-4 group"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <span>Send Message</span>
          </>
        )}
      </button>
    </form>
  );
}
