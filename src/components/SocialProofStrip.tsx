import React from 'react';
import { SOCIAL_PROOF_CONTENT } from '../config';

export function SocialProofStrip() {
  return (
    <div className="bg-[#EFEAE0] border-y border-[#DED8CD] py-3 md:py-3.5 mb-6 md:mb-8">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10">
        <p className="text-[14px] md:text-[14.5px] font-medium text-[#24231F] tracking-[0.01em] text-center sm:text-left">
          {SOCIAL_PROOF_CONTENT.text}
        </p>
      </div>
    </div>
  );
}
