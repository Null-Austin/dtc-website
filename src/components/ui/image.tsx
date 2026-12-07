import { forwardRef, type ImgHTMLAttributes } from "react";

type ImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  fill?: boolean;
  priority?: boolean;
};

export const Image = forwardRef<HTMLImageElement, ImageProps>(
  ({ fill, priority, className, loading, ...props }, ref) => (
    <img
      ref={ref}
      className={[fill ? "absolute inset-0 h-full w-full" : "", className]
        .filter(Boolean)
        .join(" ")}
      loading={priority ? "eager" : loading ?? "lazy"}
      {...props}
    />
  ),
);

Image.displayName = "Image";
