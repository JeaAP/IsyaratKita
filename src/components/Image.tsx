import { Loader2, ImageOff } from "lucide-react";
import { Img } from "react-image";

interface ImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
}

export default function Image({
  src,
  alt,
  className = "",
  containerClassName = "w-full h-full",
}: ImageProps) {
  return (
    <div className={`relative ${containerClassName}`}>
      <Img
        src={"public/" + src}
        alt={alt}
        className={`w-full h-full object-cover ${className}`}
        loader={
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
            <span className="text-xs text-emerald-500 mt-2 font-medium">
              Memuat...
            </span>
          </div>
        }
        unloader={
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-linear-to-br from-red-50 to-orange-50">
            <ImageOff className="w-8 h-8 text-red-400" />
            <span className="text-xs text-red-400 mt-2 font-medium">
              Tidak ditemukan
            </span>
          </div>
        }
      />
    </div>
  );
}
