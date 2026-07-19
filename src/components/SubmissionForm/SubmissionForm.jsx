import React, { useState } from 'react';
import { FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import Button from '../Common/Button';
import Input from '../Common/Input';
import Select from '../Common/Select';
import FileUpload from '../FileUpload/FileUpload';
import './SubmissionForm.css';

const problemOptions = [
    { value: 'LearnHub — Online Course Platform (React)', label: 'LearnHub — Online Course Platform (React)' },
    { value: 'HealthMate — Wellness App', label: 'HealthMate — Wellness App' },
    { value: 'FinFlow — Finance Tracker', label: 'FinFlow — Finance Tracker' },
];

const SubmissionForm = () => {
    const [formData, setFormData] = useState({
        problemStatement: 'LearnHub — Online Course Platform (React)',
        projectName: 'VISION CODERS_Solution Submission',
        sourceCode: null,
        pptUpload: null,
        githubRepository: '',
        liveDemoUrl: '',
        projectDescription: '',
    });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: '' }));
    };

    const handleFileSelect = (name, file) => {
        setFormData((prev) => ({ ...prev, [name]: file }));
        setErrors((prev) => ({ ...prev, [name]: '' }));
    };

    const validate = () => {
        const nextErrors = {};
        if (!formData.problemStatement.trim()) nextErrors.problemStatement = 'Please select a problem statement';
        if (!formData.projectName.trim()) nextErrors.projectName = 'Project name is required';
        if (!formData.githubRepository.trim()) nextErrors.githubRepository = 'GitHub repository is required';
        if (!formData.liveDemoUrl.trim()) nextErrors.liveDemoUrl = 'Live demo URL is required';
        if (!formData.projectDescription.trim()) nextErrors.projectDescription = 'Project description is required';
        if (!formData.sourceCode) nextErrors.sourceCode = 'Source code upload is required';
        if (!formData.pptUpload) nextErrors.pptUpload = 'PPT upload is required';
        return nextErrors;
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const nextErrors = validate();
        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            setSubmitted(false);
            return;
        }

        console.log('Submission payload:', formData);
        setSubmitted(true);
    };

    const handleReset = () => {
        setFormData({
            problemStatement: 'LearnHub — Online Course Platform (React)',
            projectName: 'VISION CODERS_Solution Submission',
            githubRepository: '',
            liveDemoUrl: '',
            projectDescription: '',
            sourceCode: null,
            pptUpload: null,
        });
        setErrors({});
        setSubmitted(false);
    };

    return (
        <section className="submission-section">
            <div className="submission-banner">
                <div className="banner-icon">
                    <FiCheckCircle size={18} />
                </div>
                <div>
                    <h3>Submit your solution - Solution Submission</h3>
                    <p>Your latest submission will be considered for evaluation. You can add or edit the solution multiple times.</p>
                </div>
            </div>

            {submitted && (
                <div className="success-alert">
                    <FiAlertCircle size={18} />
                    <span>Your submission has been prepared successfully.</span>
                </div>
            )}

            <form className="submission-form" onSubmit={handleSubmit}>
                <Select
                    label="Problem Statement"
                    name="problemStatement"
                    value={formData.problemStatement}
                    onChange={handleChange}
                    options={problemOptions}
                    error={errors.problemStatement}
                    required
                />

                <Input
                    label="Project Name"
                    name="projectName"
                    value={formData.projectName}
                    onChange={handleChange}
                    error={errors.projectName}
                    required
                />

                <div className="upload-grid">
                    <FileUpload
                        label="Source Code Upload"
                        name="sourceCode"
                        accept=".zip,.rar,.7z"
                        onFileSelect={handleFileSelect}
                        error={errors.sourceCode}
                    />

                    <FileUpload
                        label="PPT Upload"
                        name="pptUpload"
                        accept=".ppt,.pptx"
                        onFileSelect={handleFileSelect}
                        error={errors.pptUpload}
                    />
                </div>

                <Input
                    label="GitHub Repository"
                    name="githubRepository"
                    value={formData.githubRepository}
                    onChange={handleChange}
                    placeholder="https://github.com/username/repository"
                    error={errors.githubRepository}
                    required
                />

                <Input
                    label="Live Demo URL"
                    name="liveDemoUrl"
                    value={formData.liveDemoUrl}
                    onChange={handleChange}
                    placeholder="https://your-demo-url.com"
                    error={errors.liveDemoUrl}
                    required
                />

                <div className="field-group">
                    <label htmlFor="projectDescription" className="field-label">
                        Project Description <span className="required">*</span>
                    </label>
                    <textarea
                        id="projectDescription"
                        name="projectDescription"
                        value={formData.projectDescription}
                        onChange={handleChange}
                        className={`form-input textarea ${errors.projectDescription ? 'input-error' : ''}`.trim()}
                        rows="5"
                        placeholder="Describe your solution, features, and impact..."
                    />
                    {errors.projectDescription && <span className="error-text">{errors.projectDescription}</span>}
                </div>

                <div className="form-actions">
                    <Button type="submit">Submit</Button>
                    <Button variant="secondary" onClick={handleReset}>
                        Cancel
                    </Button>
                </div>
            </form>
        </section>
    );
};

export default SubmissionForm;
