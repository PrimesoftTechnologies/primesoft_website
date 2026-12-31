import type { PhotoCredit as Credit } from "@/constants/logistics-photos";

type PhotoCreditProps = {
  credit: Credit;
  /** Short description of what the photo shows, e.g. "Hero photo". */
  label?: string;
  className?: string;
};

/** Attribution line required by the Creative Commons BY-SA licence. */
const PhotoCredit = ({ credit, label = "Photo", className = "" }: PhotoCreditProps) => (
  <span className={`text-[11px] leading-4 ${className}`}>
    {label}:{" "}
    <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
      {credit.author}
    </a>
    ,{" "}
    <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline-offset-2 hover:underline">
      {credit.license}
    </a>
    , via Wikimedia Commons
  </span>
);

export default PhotoCredit;
