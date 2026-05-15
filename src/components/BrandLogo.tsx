import logo from "@/assets/seasons-landscapers-logo.png";

type BrandLogoProps = {
  compact?: boolean;
};

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <span className="inline-flex shrink-0 items-center">
      <img
        src={logo}
        alt="Seasons Landscapers"
        className={`block object-contain ${
          compact ? "h-10 w-44 sm:h-12 sm:w-56 lg:h-14 lg:w-64" : "h-20 w-72 max-w-full sm:h-24 sm:w-80"
        }`}
      />
    </span>
  );
}
