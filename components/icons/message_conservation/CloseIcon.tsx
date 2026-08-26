import React from "react";

type CloseIconProps = React.SVGProps<SVGSVGElement>;

export default function CloseIcon(props: CloseIconProps) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M7.75708 16.2428L16.2431 7.75684M16.2431 16.2428L7.75708 7.75684"
        stroke="black"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="currentColor"
      />
    </svg>
  );
}
