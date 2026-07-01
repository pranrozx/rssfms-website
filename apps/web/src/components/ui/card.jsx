
import * as React from "react"
import { cn } from "@/lib/utils"

const Card = React.forwardRef(({ className, interactive = false, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "bg-[#FFFFFF] rounded-2xl p-6 border border-[#E5E7EB] shadow-soft",
      interactive && "transition-all duration-300 ease-in-out hover:-translate-y-[2px] hover:shadow-[0_8px_20px_rgba(11,42,74,0.12)] cursor-pointer",
      className
    )}
    {...props}
  >
    {children}
  </div>
))
Card.displayName = "Card"

// Exporting subcomponents for compatibility with existing shadcn usage if needed
const CardHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex flex-col space-y-1.5 pb-4", className)} {...props} />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("font-bold font-['Poppins'] leading-none tracking-tight text-[#1E293B]", className)} {...props} />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("text-sm text-[#1E293B]/70 font-['Inter']", className)} {...props} />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex items-center pt-4", className)} {...props} />
))
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }
