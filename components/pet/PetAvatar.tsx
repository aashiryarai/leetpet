"use client";

import { Pet } from "@/types";

interface PetAvatarProps {
  pet: Pet;
  size?: number;
}

export default function PetAvatar({ pet, size = 160 }: PetAvatarProps) {
  const hasHat = pet.unlockedAddons.includes("🎩 Wizard hat");
  const hasBow = pet.unlockedAddons.includes("🎀 Pink bow");
  const hasStar = pet.unlockedAddons.includes("⭐ Star trail");
  const hasDiamond = pet.unlockedAddons.includes("💎 Diamond badge");

  const sadFace = pet.hp < 30;
  const mouth = sadFace
    ? "M72 90 Q80 84 88 90"
    : "M72 86 Q80 93 88 86";

  const bodyColor = pet.happiness > 60 ? "#AFA9EC" : pet.happiness > 30 ? "#B4B2A9" : "#F09595";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={`${pet.name} the pet, level ${pet.level}`}
    >
      {hasStar && (
        <>
          <circle cx="30" cy="40" r="3" fill="#EF9F27" opacity="0.6" />
          <circle cx="20" cy="70" r="2" fill="#EF9F27" opacity="0.5" />
          <circle cx="130" cy="50" r="3" fill="#EF9F27" opacity="0.6" />
          <circle cx="140" cy="80" r="2" fill="#EF9F27" opacity="0.4" />
        </>
      )}

      <ellipse cx="80" cy="148" rx="30" ry="6" fill="rgba(0,0,0,0.08)" />

      {hasHat && (
        <>
          <rect x="54" y="26" width="52" height="8" rx="3" fill="#534AB7" />
          <rect x="60" y="14" width="40" height="16" rx="4" fill="#7F77DD" />
          <circle cx="80" cy="14" r="4" fill="#FAC775" />
        </>
      )}

      <ellipse cx="80" cy="110" rx="34" ry="28" fill={bodyColor} />
      <ellipse cx="80" cy="112" rx="20" ry="16" fill="#EEEDFE" />
      <circle cx="80" cy="72" r="32" fill={bodyColor} />

      <ellipse cx="55" cy="50" rx="10" ry="14" fill={bodyColor} />
      <ellipse cx="55" cy="50" rx="5" ry="8" fill="#EEEDFE" />
      <ellipse cx="105" cy="50" rx="10" ry="14" fill={bodyColor} />
      <ellipse cx="105" cy="50" rx="5" ry="8" fill="#EEEDFE" />

      <circle cx="69" cy="70" r="7" fill="white" />
      <circle cx="91" cy="70" r="7" fill="white" />
      <circle cx="71" cy="71" r="4" fill="#3C3489" />
      <circle cx="93" cy="71" r="4" fill="#3C3489" />
      <circle cx="72" cy="70" r="1.5" fill="white" />
      <circle cx="94" cy="70" r="1.5" fill="white" />

      {sadFace && (
        <>
          <line x1="65" y1="62" x2="71" y2="65" stroke="#3C3489" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="95" y1="62" x2="89" y2="65" stroke="#3C3489" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}

      <ellipse cx="80" cy="80" rx="4" ry="3" fill="#534AB7" />
      <path d={mouth} stroke="#534AB7" strokeWidth="2" fill="none" strokeLinecap="round" />

      <ellipse cx="62" cy="82" rx="6" ry="4" fill="rgba(212,83,126,0.25)" />
      <ellipse cx="98" cy="82" rx="6" ry="4" fill="rgba(212,83,126,0.25)" />

      <ellipse cx="52" cy="130" rx="12" ry="9" fill={bodyColor} />
      <ellipse cx="108" cy="130" rx="12" ry="9" fill={bodyColor} />

      {hasBow && (
        <>
          <path d="M88 98 L96 93 L88 105 L96 110 L88 105 Z" fill="#D4537E" opacity="0.85" />
          <path d="M72 98 L64 93 L72 105 L64 110 L72 105 Z" fill="#D4537E" opacity="0.85" />
          <circle cx="80" cy="101" r="4" fill="#D4537E" />
        </>
      )}

      {hasDiamond && (
        <polygon points="80,118 86,124 80,130 74,124" fill="#85B7EB" opacity="0.9" />
      )}
    </svg>
  );
}
