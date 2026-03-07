import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
    size?: 'default' | 'sm' | 'lg' | 'icon'
    isLoading?: boolean
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'default', size = 'default', isLoading, children, asChild = false, disabled, ...props }, ref) => {

        const variants = {
            default: "bg-gray-900 text-white hover:bg-gray-800",
            destructive: "bg-red-600 text-white hover:bg-red-700",
            outline: "border border-gray-300 bg-transparent hover:bg-gray-100",
            secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200",
            ghost: "hover:bg-gray-100 hover:text-gray-900",
            link: "underline-offset-4 hover:underline text-blue-600",
        }

        const sizes = {
            default: "h-12 px-4 py-2", // min-h-12 for better mobile tap targets
            sm: "h-9 px-3 rounded-md",
            lg: "h-14 px-8 rounded-md text-lg",
            icon: "h-12 w-12",
        }

        const combinedClassName = cn(
            "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
            variants[variant],
            sizes[size],
            className
        );

        if (asChild && React.isValidElement(children)) {
            return React.cloneElement(children as React.ReactElement<any>, {
                className: cn(combinedClassName, (children.props as any).className),
                ...props,
            });
        }

        return (
            <button
                ref={ref}
                disabled={disabled || isLoading}
                className={combinedClassName}
                {...props}
            >
                {isLoading && (
                    <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                )}
                {children}
            </button>
        )
    }
)
Button.displayName = "Button"

export { Button }
