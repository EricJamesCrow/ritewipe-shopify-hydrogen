import {ReactNode} from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'light' | 'dark' | 'alt';
  size?: 'small' | 'medium' | 'large';
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  target?: string;
  rel?: string;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'medium',
  href,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  target,
  rel,
}: ButtonProps) {
  const baseClasses = `btn btn-${variant} btn-${size}`;
  const combinedClasses = `${baseClasses} ${className}`.trim();

  // If href is provided, render as link
  if (href) {
    return (
      <a
        href={href}
        className={combinedClasses}
        aria-disabled={disabled}
        target={target}
        rel={rel}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  // Otherwise render as button
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClasses}
    >
      {children}
    </button>
  );
}

// Button Group component for organizing multiple buttons
interface ButtonGroupProps {
  children: ReactNode;
  className?: string;
}

export function ButtonGroup({children, className = ''}: ButtonGroupProps) {
  return (
    <div className={`btn-group ${className}`.trim()}>
      {children}
    </div>
  );
}

// Usage examples:
// 
// <Button variant="primary" size="large" href="/contact">
//   Contact Us
// </Button>
//
// <Button variant="light" onClick={() => console.log('clicked')}>
//   Click Me
// </Button>
//
// <ButtonGroup>
//   <Button variant="primary">Save</Button>
//   <Button variant="secondary">Cancel</Button>
// </ButtonGroup>