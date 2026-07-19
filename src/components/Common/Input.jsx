import React from 'react';

const Input = ({ label, name, value, onChange, type = 'text', placeholder, error, required, className = '' }) => {
    return (
        <div className={`field-group ${className}`.trim()}>
            {label && (
                <label htmlFor={name} className="field-label">
                    {label}
                    {required && <span className="required">*</span>}
                </label>
            )}
            <input
                id={name}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`form-input ${error ? 'input-error' : ''}`.trim()}
            />
            {error && <span className="error-text">{error}</span>}
        </div>
    );
};

export default Input;
