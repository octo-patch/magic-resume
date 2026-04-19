import { SVGProps } from "react";

export default function IconMiniMax(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <rect width="24" height="24" rx="4" fill="currentColor" fillOpacity="0.15" />
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fontFamily="sans-serif"
        fill="currentColor"
      >
        MM
      </text>
    </svg>
  );
}
