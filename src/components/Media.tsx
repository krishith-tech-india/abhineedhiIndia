import { mediaFor } from "@/data/site";

type Props = {
  id: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function Media({ id, alt, className, priority = false, sizes }: Props) {
  const image = mediaFor(id);
  const set = image.small
    ? `${image.small} 760w, ${image.src} ${image.width}w`
    : undefined;
  return (
    <img
      src={image.src}
      srcSet={set}
      sizes={set ? (sizes ?? "(max-width: 770px) 100vw, 50vw") : undefined}
      width={image.width}
      height={image.height}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
