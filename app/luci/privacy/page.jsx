import React from 'react';
import '../luci.css';
import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy - Luci',
  description: 'Privacy Policy for the Luci app',
};

export default function PrivacyPolicy() {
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
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-4">Privacy Policy</h1>
            <p className="text-gray-500 font-medium">Last Updated: April 2026</p>
          </div>
          
          <div className="prose prose-pink prose-lg max-w-none text-gray-600">
            <p className="lead text-xl text-gray-800 mb-8">
              At Luci, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application.
            </p>

            <div className="space-y-10">
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="bg-pink-100 text-brand-pink w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                  Information We Collect
                </h2>
                <p className="mb-4">We collect information that you provide directly to us when you create an account, build your profile, or communicate with other users:</p>
                <ul className="list-disc pl-6 space-y-3 marker:text-pink-300">
                    <li><strong className="text-gray-900">Personal Data:</strong> Name, email address, phone number, and profile picture.</li>
                    <li><strong className="text-gray-900">Location Information:</strong> We collect your geolocation data to show you nearby massage salons or therapists. You can disable this in your device settings.</li>
                    <li><strong className="text-gray-900">Service Data:</strong> Details about the services you book or provide, including dates, times, and locations.</li>
                    <li><strong className="text-gray-900">Communication Data:</strong> Messages sent through our in-app chat system to facilitate bookings and safety.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="bg-pink-100 text-brand-pink w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                  How We Use Your Information
                </h2>
                <p className="mb-4">We use the information we collect for various purposes, including to:</p>
                <ul className="list-disc pl-6 space-y-3 marker:text-pink-300">
                    <li>Provide, maintain, and improve our services.</li>
                    <li>Process bookings and facilitate communication between clients and therapists.</li>
                    <li>Verify identity and ensure the safety of our community.</li>
                    <li>Send you technical notices, updates, and support messages.</li>
                    <li>Monitor and analyze usage trends and activities.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="bg-pink-100 text-brand-pink w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
                  Data Sharing and Disclosure
                </h2>
                <p className="mb-4">We may share your information in the following situations:</p>
                <ul className="list-disc pl-6 space-y-3 marker:text-pink-300">
                    <li><strong className="text-gray-900">With Other Users:</strong> We share necessary profile information between clients and therapists to facilitate appointments.</li>
                    <li><strong className="text-gray-900">Legal Requirements:</strong> We may disclose information if required to do so by law or in response to valid requests by public authorities (e.g., a court or government agency).</li>
                    <li><strong className="text-gray-900">Safety:</strong> We may share information if we believe disclosure is necessary to prevent physical harm or financial loss, or in connection with an investigation of suspected illegal activity.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="bg-pink-100 text-brand-pink w-8 h-8 rounded-full flex items-center justify-center text-sm">4</span>
                  Data Security
                </h2>
                <p>We implement appropriate technical and organizational security measures to protect your personal data. However, please remember that no method of transmission over the internet or method of electronic storage is 100% secure.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="bg-pink-100 text-brand-pink w-8 h-8 rounded-full flex items-center justify-center text-sm">5</span>
                  Your Data Protection Rights
                </h2>
                <p className="mb-4">Depending on your location, you may have the following rights regarding your personal data:</p>
                <ul className="list-disc pl-6 space-y-3 marker:text-pink-300">
                    <li>The right to access, update, or delete the information we have on you.</li>
                    <li>The right of rectification.</li>
                    <li>The right to object to our processing of your data.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="bg-pink-100 text-brand-pink w-8 h-8 rounded-full flex items-center justify-center text-sm">6</span>
                  Account Deletion
                </h2>
                <p>You can delete your account and all associated data at any time through the Settings menu in the Luci app. This process is permanent and cannot be undone.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="bg-pink-100 text-brand-pink w-8 h-8 rounded-full flex items-center justify-center text-sm">7</span>
                  Contact Us
                </h2>
                <p>If you have any questions about this Privacy Policy, please contact us through the support section in the app.</p>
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
