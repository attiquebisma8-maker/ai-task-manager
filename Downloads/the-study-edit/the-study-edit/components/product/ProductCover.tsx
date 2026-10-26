import Image from "next/image";
import type { ResolvedImage } from "@/lib/images";

type Props = {
  image: ResolvedImage | null;
  title: string;
  sizes: string;
  preload?: boolean;
  className?: string;
};

/** A product image on a blush backdrop. If the file is missing, shows the title instead of a broken image. */
export function ProductCover({ image, title, sizes, preload = false, className = "" }: Props) {
  return (
    <div className={`relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface ${className}`}>
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          preload={preload}
          fetchPriority={preload ? "high" : undefined}
          placeholder="blur"
          blurDataURL={image.blurDataURL}
          className="object-contain p-[6%]"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center p-8 text-center">
          <span className="font-serif text-3xl tracking-[0.08em] text-display">{title}</span>
        </div>
      )}
    </div>
  );
}
