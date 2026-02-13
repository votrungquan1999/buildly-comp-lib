import type { HTMLAttributes, ReactNode } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
  shadow?: "sm" | "md" | "lg" | "xl";
}

export function Card({
  children,
  hover = false,
  shadow = "md",
  className = "",
  ...props
}: CardProps) {
  const shadowStyles = {
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
    xl: "shadow-xl",
  };

  return (
    <div
      className={`
        bg-white rounded-xl border border-gray-200 overflow-hidden
        ${shadowStyles[shadow]}
        ${hover ? "transition-all duration-300 hover:shadow-2xl hover:-translate-y-1" : ""}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}

interface CardSubComponentProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

Card.Header = function CardHeader({
  children,
  className = "",
  ...props
}: CardSubComponentProps) {
  return (
    <div
      className={`px-6 py-4 border-b border-gray-200 bg-linear-to-r from-gray-50 to-gray-100 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

Card.Body = function CardBody({
  children,
  className = "",
  ...props
}: CardSubComponentProps) {
  return (
    <div className={`px-6 py-5 ${className}`} {...props}>
      {children}
    </div>
  );
};

Card.Footer = function CardFooter({
  children,
  className = "",
  ...props
}: CardSubComponentProps) {
  return (
    <div
      className={`px-6 py-4 border-t border-gray-200 bg-gray-50 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
