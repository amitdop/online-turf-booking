import { cn } from '../../utils/cn';

const Button = ({ children, variant = 'primary', className, ...props }) => {
    const baseStyles = "px-4 py-2 rounded-xl font-semibold transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:translate-y-0 disabled:opacity-60";
    
    const variants = {
        primary: "bg-primary text-white hover:bg-primary-hover focus:ring-primary",
        secondary: "bg-secondary text-white hover:bg-secondary/90 focus:ring-secondary",
        outline: "border-2 border-primary text-primary hover:bg-primary/5 focus:ring-primary",
        danger: "bg-red-500 text-white hover:bg-red-600 focus:ring-red-500",
    };

    return (
        <button 
            className={cn(baseStyles, variants[variant], className)} 
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
