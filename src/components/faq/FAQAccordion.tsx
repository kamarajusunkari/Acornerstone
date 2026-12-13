'use client';

import React, { useState } from 'react';
import { FAQ_DATA } from '@/lib/data';
import { HelpCircle, ChevronDown, Search } from 'lucide-react';

export default function FAQAccordion() {
  const [openId, setOpenId] = useState<string>('faq-1');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? '' : id);
  };

  const filteredFaqs = FAQ_DATA.filter(
    (item) =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq" className="py-12 sm:py-14 bg-white relative">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Header + Search */}
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-2 bg-[#F5F3EE] border border-[#E2DFD7] text-[#171717] text-xs font-semibold uppercase tracking-[0.16em] px-4 py-1.5 rounded-[8px] mb-4">
              <HelpCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="text-3xl sm:text-[38px] font-semibold text-[#171717] mb-4 leading-[1.15]">
              Got Questions? We Have Answers.
            </h2>
            <p className="text-base text-[#555555] leading-relaxed mb-6">
              Everything you need to know about our waterproofing, structural repair, and construction chemical practices.
            </p>

            {/* Search Input */}
            <div className="relative mb-6">
              <input
                type="text"
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 rounded-[8px] border border-[#E2DFD7] bg-[#F5F3EE] text-sm text-[#171717] focus:bg-white focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
              <Search className="w-4 h-4 text-[#555555] absolute left-4 top-1/2 -translate-y-1/2" />
            </div>

            {/* Real Shop & Audit Visual Card */}
            <div className="rounded-[12px] overflow-hidden border border-[#E2DFD7] bg-[#F5F3EE]">
              <div className="h-40 overflow-hidden relative">
                <img
                  src="/images/waterproofing/shop-showroom.jpg"
                  alt="Cornerstone Waterproofing Supply & Technical Desk"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3.5 text-[11px] font-semibold text-white">
                  Technical Desk &amp; Chemical Supply · Guntur
                </span>
              </div>
            </div>
          </div>

          {/* Right Accordion List */}
          <div className="lg:col-span-8 flex flex-col gap-3.5">
            {filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-[12px] border transition-colors overflow-hidden ${
                    isOpen
                      ? 'bg-[#F5F3EE] border-[#D4AF37]'
                      : 'bg-white border-[#E2DFD7] hover:border-[#D4AF37]'
                  }`}
                >
                  <button
                    onClick={() => toggleItem(faq.id)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4"
                  >
                    <span className="font-heading font-medium text-base sm:text-lg text-[#171717]">
                      {faq.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen ? 'bg-gradient-to-br from-[#E8C962] to-[#C89F2B] text-[#171717] rotate-180' : 'bg-[#F5F3EE] text-[#171717]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 sm:px-6 text-sm sm:text-base text-[#555555] leading-relaxed">
                      <p className="pt-2 border-t border-[#E2DFD7]">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}

            {filteredFaqs.length === 0 && (
              <div className="text-center py-12 text-[#555555] text-sm border border-[#E2DFD7] rounded-[12px] bg-[#F5F3EE]">
                No matching questions found. Feel free to contact our expert team directly!
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
