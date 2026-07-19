import React from 'react';

const Select = ({ label, name, value, onChange, options, error, required, className = '' }) => {
    return (
        <div className={`field-group ${className}`.trim()}>
            {label && (
                <label htmlFor={name} className="field-label">
                    {label}
                    {required && <span className="required">*</span>}
                </label>
            )}
            <select id={name} name={name} value={value} onChange={onChange} className={`form-input ${error ? 'input-error' : ''}`.trim()}>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {error && <span className="error-text">{error}</span>}
        </div>
    );
};

export default Select;
