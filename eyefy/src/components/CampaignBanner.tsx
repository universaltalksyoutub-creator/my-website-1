import React from 'react';
import { GENERATED_ASSETS } from '../data/catalog';

interface CampaignBannerProps {
  onDiscoverCampaign?: () => void;
}

export const CampaignBanner: React.FC<CampaignBannerProps> = () => {
  return (
    <section
      aria-label="Mediterranean Summer Campaign"
      className="relative w-full overflow-hidden bg-[#2A231B]"
    >
      <div className="relative h-[400px] sm:h-[440px] lg:h-[480px] w-full">
        <img
          src={GENERATED_ASSETS.summerCampaign}
          alt="Woman wearing EYEFY eyewear on a sunlit Mediterranean coastal limestone terrace"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[75%_25%] sm:object-center"
        />

        {/* Subtle Left Gradient Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#111111]/75 via-[#111111]/40 to-transparent sm:from-[#111111]/65 sm:via-[#111111]/25 sm:to-transparent"
        />
      </div>
    </section>
  );
};
