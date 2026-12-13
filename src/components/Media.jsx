import { ImageIcon } from "lucide-react";

// Shows the image if a path is given, otherwise a neutral placeholder.
export default function Media({ src, alt = "", label = "Image placeholder" }) {
  if (src) return <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />;
  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F0EFEC] text-mute"
      style={{ backgroundImage: "radial-gradient(#D6D3D1 1px, transparent 1px)", backgroundSize: "16px 16px" }}
    >
      <ImageIcon size={20} strokeWidth={1.5} aria-hidden="true" />
      <span className="text-xs">{label}</span>
    </div>
  );
}
