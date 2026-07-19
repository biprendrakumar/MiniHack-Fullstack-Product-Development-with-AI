import React from 'react';

const Button = ({ children, className = '', variant = 'primary', ...props }) => {
    return (
        <button className={`btn ${variant === 'secondary' ? 'btn-secondary' : 'btn-primary'} ${className}`.trim()} {...props}>
            {children}
        </button>
    );
};

export default Button;
