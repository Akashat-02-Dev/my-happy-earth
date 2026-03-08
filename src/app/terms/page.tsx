import Link from "next/link";

export const metadata = {
  title: "Terms of Service | My Happy Earth",
  description: "Read the terms and conditions that govern your use of My Happy Earth’s website and services.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen pt-24 pb-20 bg-background">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="mb-12">
          <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">
            Terms of Service
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-text-main mb-4 tracking-tight">
            Terms and conditions of use
          </h1>
          <p className="text-text-muted text-lg leading-relaxed">
            These Terms of Service set out the rules and conditions that apply when you access or use
            the My Happy Earth website, place enquiries, or interact with our products and services.
          </p>
        </div>

        <div className="space-y-8 md:space-y-10 bg-white rounded-[2.5rem] p-6 md:p-10 shadow-xl shadow-gray-200/60 border border-gray-100">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-gray-100">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-primary">
                Terms Overview
              </p>
              <p className="text-sm text-text-muted">
                Please read these terms carefully before using our website or services.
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
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">Acceptance of terms</h2>
                <p className="text-text-muted text-sm md:text-base">
                  By accessing or using the My Happy Earth website, you acknowledge that you have read,
                  understood, and agree to be bound by these Terms of Service and any additional policies
                  referenced here, including our Privacy Policy.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 md:p-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-secondary/10 text-xs font-semibold text-secondary">
                2
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">Eligibility and account use</h2>
                <p className="text-text-muted mb-4 text-sm md:text-base">
                  You may use our website and services only if you are at least the age of majority in
                  your jurisdiction, or you have the consent of a parent or legal guardian. You agree that
                  any information you provide to us is accurate, complete, and kept up to date.
                </p>
                <ul className="list-disc list-inside space-y-1.5 text-text-muted text-sm md:text-base">
                  <li>You are responsible for maintaining the confidentiality of any account details.</li>
                  <li>You are responsible for all activities that occur under your account or identity.</li>
                  <li>You must notify us promptly of any unauthorised use of your information or account.</li>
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
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">Use of our website and services</h2>
                <p className="text-text-muted mb-4 text-sm md:text-base">
                  You agree to use our website and services only for lawful purposes and in accordance
                  with these terms. You also agree not to engage in any conduct that could harm My Happy
                  Earth, our users, or our partners.
                </p>
                <ul className="list-disc list-inside space-y-1.5 text-text-muted text-sm md:text-base">
                  <li>You must not attempt to interfere with or disrupt the operation of the website.</li>
                  <li>You must not use our services to transmit malicious code or unsolicited messages.</li>
                  <li>You must not attempt to gain unauthorised access to our systems or data.</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 md:p-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                4
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">Enquiries, orders, and pricing</h2>
                <p className="text-text-muted mb-4 text-sm md:text-base">
                  Product details, pricing, and availability displayed on our website are provided for
                  informational purposes and may change without prior notice. Submitting an enquiry does
                  not create a binding contract until we confirm acceptance in writing.
                </p>
                <ul className="list-disc list-inside space-y-1.5 text-text-muted text-sm md:text-base">
                  <li>We reserve the right to refuse or cancel enquiries where information is inaccurate.</li>
                  <li>Any timelines or delivery estimates are indicative and not guaranteed.</li>
                  <li>Taxes, duties, and shipping costs may apply as communicated in our quotations.</li>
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
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">Intellectual property</h2>
                <p className="text-text-muted mb-4 text-sm md:text-base">
                  All content on the My Happy Earth website, including logos, product imagery, copy,
                  graphics, and layouts, is owned by or licensed to My Happy Earth and is protected by
                  applicable intellectual property laws.
                </p>
                <ul className="list-disc list-inside space-y-1.5 text-text-muted text-sm md:text-base">
                  <li>You may not copy, reproduce, or distribute our content without prior written consent.</li>
                  <li>You may not use our trademarks or branding in a way that suggests endorsement.</li>
                  <li>Limited, non-exclusive access is granted solely for personal or internal business use.</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 md:p-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-highlight/10 text-xs font-semibold text-highlight">
                6
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">User content and feedback</h2>
                <p className="text-text-muted mb-4 text-sm md:text-base">
                  If you choose to provide feedback, suggestions, or other content to My Happy Earth, you
                  grant us a non-exclusive, worldwide, royalty-free licence to use that content for the
                  purpose of improving our products and services.
                </p>
                <ul className="list-disc list-inside space-y-1.5 text-text-muted text-sm md:text-base">
                  <li>You confirm that any content you submit does not infringe the rights of any third party.</li>
                  <li>You remain responsible for the legality and accuracy of the content you share.</li>
                  <li>We may, but are not obligated to, review or remove content at our discretion.</li>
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
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">Third-party links and services</h2>
                <p className="text-text-muted text-sm md:text-base">
                  Our website may include links to third-party websites or services that are not controlled
                  by My Happy Earth. We are not responsible for the content, policies, or practices of any
                  third-party websites or services.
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
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">Disclaimers</h2>
                <p className="text-text-muted text-sm md:text-base">
                  We aim to provide accurate and up-to-date information, but we do not warrant that the
                  website or its content will be error-free, uninterrupted, or free of harmful components.
                  To the fullest extent permitted by law, our services are provided on an “as is” and “as
                  available” basis.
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
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">Limitation of liability</h2>
                <p className="text-text-muted text-sm md:text-base">
                  To the fullest extent permitted by law, My Happy Earth and its directors, employees, and
                  partners shall not be liable for any indirect, incidental, special, consequential, or
                  punitive damages arising out of or related to your use of our website or services.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 md:p-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                10
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">Indemnification</h2>
                <p className="text-text-muted text-sm md:text-base">
                  You agree to indemnify and hold harmless My Happy Earth and its affiliates from and
                  against any claims, liabilities, damages, losses, and expenses arising out of or related
                  to your use of the website or services, or your violation of these Terms of Service.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 md:p-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-secondary/10 text-xs font-semibold text-secondary">
                11
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">Termination and suspension</h2>
                <p className="text-text-muted text-sm md:text-base">
                  We may suspend or terminate your access to all or part of the website or services at any
                  time, with or without notice, if we reasonably believe that you have breached these
                  terms or are otherwise using the services in a manner that could cause harm.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 md:p-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-highlight/10 text-xs font-semibold text-highlight">
                12
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">Governing law</h2>
                <p className="text-text-muted text-sm md:text-base">
                  These Terms of Service are governed by and construed in accordance with the laws of the
                  jurisdiction in which My Happy Earth is established, without regard to its conflict of
                  law principles.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 md:p-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                13
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">Changes to these terms</h2>
                <p className="text-text-muted text-sm md:text-base">
                  We may update these Terms of Service from time to time. When we do, we will revise the
                  “last updated” date at the bottom of this page. Your continued use of the website or
                  services after changes are published constitutes acceptance of the updated terms.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 md:p-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-secondary/10 text-xs font-semibold text-secondary">
                14
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-text-main mb-2">Contact us</h2>
                <p className="text-text-muted mb-3 text-sm md:text-base">
                  If you have any questions about these Terms of Service or wish to raise a concern, please
                  contact us using the details below:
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

