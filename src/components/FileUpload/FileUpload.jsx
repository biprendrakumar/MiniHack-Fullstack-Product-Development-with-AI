import React, { useState } from 'react';
import { FiUploadCloud } from 'react-icons/fi';

const FileUpload = ({ label, name, accept, onFileSelect, error }) => {
    const [fileName, setFileName] = useState('');

    const handleChange = (event) => {
        const file = event.target.files?.[0];
        if (file) {
            setFileName(file.name);
            onFileSelect?.(name, file);
        }
    };

    return (
        <div className="field-group">
            <label className="field-label">{label}</label>
            <label className={`upload-box ${error ? 'input-error' : ''}`}>
                <FiUploadCloud size={22} />
                <span>{fileName || 'Upload ZIP'}</span>
                <input type="file" accept={accept} onChange={handleChange} hidden />
            </label>
            {error && <span className="error-text">{error}</span>}
        </div>
    );
};

export default FileUpload;
