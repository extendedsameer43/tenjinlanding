import * as React from "react"

interface LogoProps extends React.SVGProps<SVGSVGElement> {
  size?: number
}

export function Logo({ size = 24, className, ...props }: LogoProps) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 205 199" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <rect width="205" height="47" fill="currentColor"/>
      <rect x="107" y="47" width="50" height="152" fill="currentColor"/>
      <rect x="37" y="58" width="50" height="141" fill="currentColor"/>
    </svg>
  )
}
