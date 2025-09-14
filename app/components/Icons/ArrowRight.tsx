import { SVGProps } from "react";
const ArrowRight = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 39 18"
    {...props}
  >
    <g stroke="#fff" strokeLinecap="round" strokeWidth={1.5}>
      <path strokeMiterlimit={10} d="M1.54 8.946h35.277" />
      <path strokeLinejoin="round" d="m26.276 1 11.428 7.83-11.428 7.792" />
    </g>
  </svg>
);
export default ArrowRight;
