import Image from "next/image";

interface ProductImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

/** Fills its (relatively positioned, fixed aspect-ratio) parent. */
export default function ProductImage({
  src,
  alt,
  priority = false,
  sizes = "(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw",
  className = "object-cover",
}: ProductImageProps) {
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={className} />;
}
