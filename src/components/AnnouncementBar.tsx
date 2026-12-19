'use client';

import React from 'react';
import { Globe, Phone, Mail, Award, Building2, ShieldCheck } from 'lucide-react';
import { BusinessSettings } from '@/types';

interface AnnouncementBarProps {
  settings: BusinessSettings;
}

export default function AnnouncementBar({ settings }: AnnouncementBarProps) {
  return (
    <div className="bg-brand-dark text-amber-100 text-xs py-2 px-4 border-b border-brand-primary/40 no-print">
      <div className="max-w-7xl mx-auto flex flex-row justify-between items-center gap-2">
        <div className="flex items-center gap-3 flex-wrap justify-center md:justify-start">
          <span className="flex items-center gap-1.5 font-bold text-brand-gold">
            <Award className="w-3.5 h-3.5 text-brand-gold" /> Noon
          </span>
          <span className="hidden sm:inline text-amber-200/50">•</span>
          <span className="hidden sm:flex items-center gap-1 text-amber-100 font-medium">
            <Building2 className="w-3.5 h-3.5 text-brand-gold" /> A Brand of Bharat Traders
          </span>
          <span className="hidden md:inline text-amber-200/50">•</span>
          <span className="hidden md:flex items-center gap-1 text-emerald-300 font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> FSSAI Reg. No: 23326009004231
          </span>
          <span className="hidden lg:inline text-amber-200/40">|</span>
          <span className="hidden lg:flex items-center gap-1 text-[11px] text-amber-200/80">
            <Globe className="w-3.5 h-3.5 text-amber-200/60" /> Direct Exporters from Mithila, India
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs font-medium">
          <a
            href={`tel:${settings.contactPhone}`}
            className="flex items-center gap-1 hover:text-white transition-colors"
          >
            <Phone className="w-3 h-3 text-brand-gold" />
            <span>{settings.contactPhone}</span>
          </a>
          <a
            href={`mailto:${settings.contactEmail}`}
            className="flex items-center gap-1 hover:text-white transition-colors hidden sm:flex"
          >
            <Mail className="w-3 h-3 text-brand-gold" />
            <span>{settings.contactEmail}</span>
          </a>
          <span className="hidden sm:inline bg-brand-gold/20 text-brand-gold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-semibold border border-brand-gold/30">
            B2B Export Only
          </span>
        </div>
      </div>
    </div>
  );
}
