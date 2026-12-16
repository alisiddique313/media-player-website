import { Download } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Props = {
  href?: string;
  label: string;
  variant?: "primary" | "secondary";
  className?: string;
};

export default function DownloadButton({
  href,
  label,
  variant = "primary",
  className,
}: Props) {
  if (!href) {
    return (
      <span
        role="link"
        aria-disabled="true"
        className={buttonClass(
          "secondary",
          cn("cursor-not-allowed opacity-60 hover:scale-100", className),
        )}
      >
        {label} (coming soon)
      </span>
    );
  }

  return (
    <a href={href} className={buttonClass(variant, className)}>
      <Download className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  );
}
