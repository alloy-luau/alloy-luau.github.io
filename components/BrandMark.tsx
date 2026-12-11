/** The Alloy mark: the A in white, through a mask of `mark-a.png`, and
 *  the purple diamond of `mark-diamond.png` in its counter. Both files
 *  share one 1024 px canvas, so the two layers line up at any size.
 *
 *  Beside the word "Alloy" the mark is decoration and takes no text.
 *  Where it stands alone, `alt` names it. */
export default function BrandMark({
  size = 24,
  alt = "",
  className = "",
}: {
  size?: number;
  alt?: string;
  className?: string;
}) {
  return (
    <span className={`brandmark ${className}`} style={{ width: size, height: size }}>
      <span className="brandmark-a" />
      <img src="/mark-diamond.png" alt={alt} />
    </span>
  );
}
