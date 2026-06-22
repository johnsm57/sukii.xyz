import React from 'react';
import '../luci.css';
import Link from 'next/link';

export const metadata = {
  title: 'Terms and Conditions - Luci',
  description: 'Terms and Conditions for the Luci app',
};

export default function TermsAndConditions() {
  return (
    <div className="bg-[#FAFAFA] text-gray-900 font-sans min-h-screen">
      {/* Header/Nav */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/luci" className="flex items-center gap-2 text-gray-600 hover:text-brand-pink transition-colors group">
              <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span className="font-medium">Back to Luci</span>
            </Link>
            <div className="flex items-center gap-2">
              <img src="/luci/luci-logo.png" alt="Luci Logo" className="w-8 h-8 object-contain" />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
          <div className="mb-10 text-center">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-4">Terms & Conditions</h1>
            <p className="text-gray-500 font-medium">Last Updated: April 2026</p>
          </div>

          <div className="prose prose-pink prose-lg max-w-none text-gray-600">
            <div className="space-y-10">
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="bg-pink-100 text-brand-pink w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                  Zero-Tolerance Policy for Illegal Activities
                </h2>
                <p className="mb-4">Luci is a wellness and professional massage booking platform. Any illegal activity—whether committed on, through, or connected to the platform—is strictly prohibited.</p>
                <p className="mb-4">Illegal activities include, but are not limited to:</p>
                <ul className="list-disc pl-6 space-y-3 marker:text-pink-300">
                    <li>Human trafficking or sex trafficking</li>
                    <li>Prostitution, solicitation, or any form of commercial sexual activity</li>
                    <li>Child exploitation, abuse, or endangerment</li>
                    <li>Harassment, stalking, or threats</li>
                    <li>Fraud, identity theft, or impersonation</li>
                    <li>Money laundering</li>
                    <li>Distribution of illegal drugs or controlled substances</li>
                    <li>Violations of local or national labor laws</li>
                    <li>Any conduct that violates Thai, U.S., or international law</li>
                </ul>
                <div className="bg-red-50 border-l-4 border-red-500 p-5 mt-6 text-red-700 rounded-r-xl flex items-start gap-3">
                  <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <p className="font-semibold text-sm">Any user found engaging in or attempting to engage in illegal activities will be permanently banned, reported to relevant authorities, and may face legal consequences.</p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="bg-pink-100 text-brand-pink w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                  No Adult Services Clause
                </h2>
                <p className="mb-4">Luci is a professional wellness and massage service platform, not an adult, escort, or sexual-service marketplace.</p>
                <p className="mb-4">The following are strictly prohibited:</p>
                <ul className="list-disc pl-6 space-y-3 marker:text-pink-300">
                    <li>Requests for sexual favors</li>
                    <li>Offering sexual services</li>
                    <li>Inappropriate touching or sexual misconduct</li>
                    <li>Sending sexual messages or photos</li>
                    <li>Suggestive or sexual communication with therapists or clients</li>
                    <li>Attempting to meet for sexual purposes using the platform</li>
                </ul>
                <div className="bg-red-50 border-l-4 border-red-500 p-5 mt-6 text-red-700 rounded-r-xl flex items-start gap-3">
                  <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <p className="font-semibold text-sm">Any violation will result in immediate and permanent account termination and notification to appropriate legal authorities.</p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="bg-pink-100 text-brand-pink w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
                  Mandatory User Compliance
                </h2>
                <p className="mb-4">By using Luci, users agree to:</p>
                <ul className="list-disc pl-6 space-y-3 marker:text-pink-300">
                    <li>Act respectfully and professionally toward all therapists, clients, and staff</li>
                    <li>Follow all safety guidelines and instructions provided</li>
                    <li>Use the platform only for legal wellness and massage-related purposes</li>
                    <li>Provide accurate information during registration</li>
                    <li>Not create multiple accounts to evade bans or restrictions</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="bg-pink-100 text-brand-pink w-8 h-8 rounded-full flex items-center justify-center text-sm">4</span>
                  Therapist Safety Protection Clause
                </h2>
                <p className="mb-4">Luci places a high priority on the safety of all therapists and service providers. Users are prohibited from:</p>
                <ul className="list-disc pl-6 space-y-3 marker:text-pink-300">
                    <li>Inviting therapists into unsafe environments</li>
                    <li>Blocking exits, locking rooms, or restricting movement</li>
                    <li>Filming or recording therapists without permission</li>
                    <li>Making any physical advances</li>
                    <li>Attempting to contact therapists outside the app for inappropriate reasons</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="bg-pink-100 text-brand-pink w-8 h-8 rounded-full flex items-center justify-center text-sm">5</span>
                  Client Safety Protection Clause
                </h2>
                <p className="mb-4">Therapists and wellness providers on Luci must:</p>
                <ul className="list-disc pl-6 space-y-3 marker:text-pink-300">
                    <li>Maintain professionalism</li>
                    <li>Provide services within their certified skill areas</li>
                    <li>Follow local wellness and massage regulations</li>
                    <li>Avoid inappropriate touching, communication, or requests</li>
                    <li>Not contact clients outside the platform without permission</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="bg-pink-100 text-brand-pink w-8 h-8 rounded-full flex items-center justify-center text-sm">6</span>
                  Disclaimer of Liability
                </h2>
                <p>Luci is a platform, not the employer of therapists or service providers. We are not responsible for misconduct by users or service providers, injuries arising from misuse of services, or loss/theft of property.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="bg-pink-100 text-brand-pink w-8 h-8 rounded-full flex items-center justify-center text-sm">7</span>
                  User-Generated Content & Objectionable Content Policy
                </h2>
                <p className="mb-4">Luci maintains a zero-tolerance policy for objectionable content. Users may not post, send, or share content that is offensive, abusive, sexually explicit, discriminatory, or threatening.</p>
                <p>Users can report objectionable content using the in-app tools. Reports are reviewed within 24 hours.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="bg-pink-100 text-brand-pink w-8 h-8 rounded-full flex items-center justify-center text-sm">8</span>
                  Agreement
                </h2>
                <p>By creating an account, accessing the platform, or using any feature of Luci, users confirm they fully agree to all the above terms. Continued use of the platform signifies full acceptance.</p>
              </section>
            </div>
          </div>
        </div>

        <div className="mt-12 text-sm text-gray-400 text-center font-medium">
            &copy; 2026 Luci Wellness App. All rights reserved.
        </div>
      </main>
    </div>
  );
}
