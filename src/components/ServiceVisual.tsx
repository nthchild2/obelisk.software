/**
 * ServiceVisual — image + dark overlay per service category.
 * Uses Unsplash images with a gradient overlay to match the dark aesthetic.
 * Swap image URLs as needed — the overlay treatment keeps anything on-brand.
 */

import Image from "next/image";

type ServiceTheme = "ai" | "product" | "advisory";

interface ServiceVisualProps {
  theme: ServiceTheme;
  className?: string;
}

const images: Record<ServiceTheme, { src: string; alt: string }> = {
  ai: {
    // Woman working with data/screens — dark, blue-tinted
    src: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=1200&q=80",
    alt: "Professional working with AI and data on multiple screens",
  },
  product: {
    // Team collaborating around laptops
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    alt: "Team collaborating on a software project",
  },
  advisory: {
    // Strategy meeting / whiteboard discussion
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    alt: "Team strategy session at a whiteboard",
  },
};

export default function ServiceVisual({
  theme,
  className = "",
}: ServiceVisualProps) {
  const { src, alt } = images[theme];

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 33vw"
      />
      {/* Dark gradient overlay — enough to keep text legible but images visible */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#08080C]/40 via-[#08080C]/20 to-[#08080C]/70" />
      {/* Blue tint to unify images with the color scheme */}
      <div className="absolute inset-0 bg-signal/[0.06] mix-blend-overlay" />
      {/* Bottom edge blend into card surface */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-surface to-transparent" />
    </div>
  );
}
