import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import FAQ from "@/components/contact/FAQ";

export const metadata = {
  title: "Contact Us | My Happy Earth",
  description: "Get in touch with us. We'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-24 pb-20 bg-background">
      {/* Background Decorative Blobs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="mb-20 text-center relative">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm">
             <span className="text-sm font-semibold text-secondary tracking-wide uppercase">We're here to help</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-text-main mb-6 tracking-tight">
            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Touch</span>
          </h1>
          <p className="text-xl text-text-muted max-w-2xl mx-auto leading-relaxed">
            Have questions about our products, sustainability efforts, or just want to say hello? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-20 items-start">
          {/* Left Side: Contact Info & FAQ - Spans 5 columns */}
          <div className="lg:col-span-5 space-y-12">
            <ContactInfo />
            <FAQ />
          </div>

          {/* Right Side: Contact Form - Spans 7 columns */}
          <div className="lg:col-span-7 sticky top-24">
             <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl shadow-gray-200/50 border border-gray-100">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-text-main mb-2">Send us a Message</h2>
                  <p className="text-text-muted">Fill out the form below and we'll get back to you within 24 hours.</p>
                </div>
                <ContactForm />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
