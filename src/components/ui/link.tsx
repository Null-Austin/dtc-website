import { forwardRef, type AnchorHTMLAttributes } from "react";
import { Link as RouterLink } from "react-router-dom";

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
};

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  ({ href, ...props }, ref) => {
    if (!href.startsWith("/") || href.startsWith("//")) {
      return <a ref={ref} href={href} {...props} />;
    }

    return <RouterLink ref={ref} to={href} {...props} />;
  },
);

Link.displayName = "Link";
