import styles from "./kicscore-case-study.module.css";

type ArtworkProps = {
  slice: { src: string; width: number; height: number };
  alt: string;
  priority?: boolean;
  preloadPortrait?: boolean;
};

// Both sources decode to the same full-resolution pixels. Let the browser
// select one before fetching, including for the first visible slice.
export default function Artwork({ slice, alt, priority, preloadPortrait }: ArtworkProps) {
  const webp = slice.src.replace(/\.png$/, ".webp");
  return (
    <>
      {/* On tall phones the third panel can be the largest visible image. */}
      {preloadPortrait && (
        <link
          rel="preload"
          as="image"
          type="image/webp"
          href={webp}
          media="(max-width: 700px) and (max-aspect-ratio: 2/3)"
          fetchPriority="high"
        />
      )}
      <picture>
        <source type="image/webp" srcSet={webp} />
        <img
          src={slice.src}
          width={slice.width}
          height={slice.height}
          alt={alt}
          aria-hidden={alt ? undefined : true}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className={styles.image}
          draggable={false}
        />
      </picture>
    </>
  );
}
