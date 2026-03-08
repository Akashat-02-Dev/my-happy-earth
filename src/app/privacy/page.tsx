import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | My Happy Earth",
  description: "Learn how My Happy Earth collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen pt-24 pb-20 bg-background">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="mb-12">
          <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">
            Privacy Policy
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-text-main mb-4 tracking-tight">
            Your privacy matters to us
          </h1>
          <p className="text-text-muted text-lg leading-relaxed">
            This Privacy Policy explains how My Happy Earth (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) collects,
            uses, and protects your information when you use our website and services.
          </p>
        </div>

        <div className="space-y-8 md:space-y-10 bg-white rounded-[2.5rem] p-6 md:p-10 shadow-xl shadow-gray-200/60 border border-gray-100">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-gray-100">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-primary">
                Policy Overview
              </p>
              <p className="text-sm text-text-muted">
                Clear, simple guidelines on how we handle your data.
              </p>
            </div>
            <div className="hidden md:flex h-9 items-center rounded-full border border-gray-200 px-4 text-xs font-medium text-text-muted bg-gray-50">
              Last updated {new Date().getFullYear()}
            </div>
          </div>

          <section className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 md:p-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                1
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">Information we collect</h2>
                <p className="text-text-muted mb-4 text-sm md:text-base">
                  We collect information that you provide directly to us and information that is collected
                  automatically when you use our website.
                </p>
                <ul className="list-disc list-inside space-y-1.5 text-text-muted text-sm md:text-base">
                  <li>Contact details such as your name, email address, and phone number.</li>
                  <li>Enquiry details, including project information and material preferences.</li>
                  <li>Technical information such as IP address, browser type, and device information.</li>
                  <li>Usage data about how you interact with our pages and products.</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 md:p-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-secondary/10 text-xs font-semibold text-secondary">
                2
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">How we use your information</h2>
                <p className="text-text-muted mb-4 text-sm md:text-base">
                  We use the information we collect to provide and improve our services and to communicate
                  with you about My Happy Earth.
                </p>
                <ul className="list-disc list-inside space-y-1.5 text-text-muted text-sm md:text-base">
                  <li>To respond to your enquiries and provide customer support.</li>
                  <li>To process and manage product requests or potential orders.</li>
                  <li>To improve our website, products, and user experience.</li>
                  <li>To send important updates, such as changes to our policies or services.</li>
                  <li>To comply with legal obligations and protect our rights.</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 md:p-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-highlight/10 text-xs font-semibold text-highlight">
                3
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">Cookies and tracking technologies</h2>
                <p className="text-text-muted text-sm md:text-base">
                  We may use cookies and similar tracking technologies to understand how you use our website
                  and to improve your experience. You can adjust your browser settings to refuse cookies or
                  to alert you when cookies are being used, but some parts of the site may not function
                  properly if you disable them.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 md:p-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                4
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">How we share information</h2>
                <p className="text-text-muted mb-4 text-sm md:text-base">
                  We do not sell your personal information. We may share your information in limited
                  circumstances, including:
                </p>
                <ul className="list-disc list-inside space-y-1.5 text-text-muted text-sm md:text-base">
                  <li>With trusted service providers who assist us in operating our website or business.</li>
                  <li>When required by law, regulation, or legal process.</li>
                  <li>To protect the rights, property, or safety of My Happy Earth, our users, or others.</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 md:p-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-secondary/10 text-xs font-semibold text-secondary">
                5
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">Data retention</h2>
                <p className="text-text-muted text-sm md:text-base">
                  We retain your personal information only for as long as necessary to fulfill the purposes
                  outlined in this policy, unless a longer retention period is required or permitted by law.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 md:p-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-highlight/10 text-xs font-semibold text-highlight">
                6
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">Your rights and choices</h2>
                <p className="text-text-muted mb-4 text-sm md:text-base">
                  Depending on your location, you may have certain rights regarding your personal information,
                  such as the right to access, update, or request deletion of your data.
                </p>
                <ul className="list-disc list-inside space-y-1.5 text-text-muted text-sm md:text-base">
                  <li>Request access to the personal information we hold about you.</li>
                  <li>Request corrections if your information is inaccurate or incomplete.</li>
                  <li>Request deletion of your information where applicable.</li>
                  <li>Opt out of non-essential communications at any time.</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 md:p-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                7
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">Children&apos;s privacy</h2>
                <p className="text-text-muted text-sm md:text-base">
                  Our website and services are not directed to children under the age of 13, and we do not
                  knowingly collect personal information from children. If we become aware that we have
                  collected such information, we will take steps to delete it.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 md:p-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-secondary/10 text-xs font-semibold text-secondary">
                8
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">Changes to this policy</h2>
                <p className="text-text-muted text-sm md:text-base">
                  We may update this Privacy Policy from time to time. When we do, we will revise the
                  &quot;last updated&quot; date at the bottom of this page. We encourage you to review this
                  policy periodically.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 md:p-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-highlight/10 text-xs font-semibold text-highlight">
                9
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">Contact us</h2>
                <p className="text-text-muted mb-3 text-sm md:text-base">
                  If you have any questions about this Privacy Policy or how we handle your information,
                  please contact us:
                </p>
                <ul className="space-y-2 text-text-muted text-sm md:text-base">
                  <li>Email: <Link href="mailto:hello@myhappyearth.com" className="text-primary font-medium">hello@myhappyearth.com</Link></li>
                  <li>
                    Phone: 
                    <div className="ml-1 inline-flex flex-col align-top">
                      <span className="font-medium">+61 46 974 6076</span>
                      <span className="font-medium">+61 48 135 7909</span>
                    </div>
                  </li>
                  <li>
                    Address: 
                    <div className="ml-1 inline-flex flex-col align-top">
                      <span className="font-medium">Thornleigh, Sydney, NSW-2120</span>
                      <span className="font-medium">Holmview, Brisbane, QLD-4207</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <p className="text-xs text-text-muted/80 mt-2 md:mt-4 text-right md:hidden">
            Last updated: {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </div>
  );
}
