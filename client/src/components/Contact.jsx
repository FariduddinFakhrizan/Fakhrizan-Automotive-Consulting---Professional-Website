import { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        client_name: '',
        phone: '',
        car_make: '',
        car_model: '',
        service_type: '',
        message: ''
    });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const serviceTypes = [
        'Diagnostic Consultation',
        'Pre-Purchase Inspection',
        'Repair Audit / Second Opinion',
        'Fleet Management',
        'Restoration Consulting',
        'Other'
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus({ type: '', message: '' });

        try {
            const response = await fetch('http://localhost:5001/api/consultations', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (data.success) {
                setStatus({
                    type: 'success',
                    message: 'Thank you! Your consultation request has been submitted. I will contact you within 24 hours.'
                });
                setFormData({
                    client_name: '',
                    phone: '',
                    car_make: '',
                    car_model: '',
                    service_type: '',
                    message: ''
                });
            } else {
                throw new Error(data.message || 'Failed to submit');
            }
        } catch (error) {
            setStatus({
                type: 'error',
                message: 'Sorry, there was an error submitting your request. Please call me directly at 010-3182416.'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="contact">
            <div className="container">
                <div className="section-header">
                    <h2>Request a <span className="text-gradient">Consultation</span></h2>
                    <p>
                        Fill out the form below and I'll get back to you within 24 hours to discuss your needs
                    </p>
                </div>

                <div className="contact__content">
                    <div className="contact__info">
                        <div className="contact__info-card card">
                            <h3>Get In Touch</h3>
                            <p>
                                Whether you're buying a car, facing a complex repair decision, or need expert
                                guidance on your fleet—I'm here to help you make informed decisions.
                            </p>

                            <div className="contact__details">
                                <div className="contact__detail">
                                    <div className="contact__detail-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                        </svg>
                                    </div>
                                    <div className="contact__detail-content">
                                        <span className="contact__detail-label">Phone / WhatsApp</span>
                                        <a href="tel:010-3182416" className="contact__detail-value">010-3182416</a>
                                    </div>
                                </div>

                                <div className="contact__detail">
                                    <div className="contact__detail-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <circle cx="12" cy="12" r="10" />
                                            <polyline points="12 6 12 12 16 14" />
                                        </svg>
                                    </div>
                                    <div className="contact__detail-content">
                                        <span className="contact__detail-label">Working Hours</span>
                                        <span className="contact__detail-value">9:00 AM - 5:00 PM</span>
                                        <span className="contact__detail-sub">Open Everyday</span>
                                    </div>
                                </div>

                                <div className="contact__detail">
                                    <div className="contact__detail-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                            <circle cx="12" cy="10" r="3" />
                                        </svg>
                                    </div>
                                    <div className="contact__detail-content">
                                        <span className="contact__detail-label">Service Area</span>
                                        <span className="contact__detail-value">Klang Valley</span>
                                        <span className="contact__detail-sub">On-site inspections available</span>
                                    </div>
                                </div>
                            </div>

                            <div className="contact__response">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                                </svg>
                                <p>Usually responds within 2 hours during business hours</p>
                            </div>
                        </div>
                    </div>

                    <div className="contact__form-wrapper">
                        <form className="contact__form card" onSubmit={handleSubmit}>
                            <div className="contact__form-row">
                                <div className="form-group">
                                    <label htmlFor="client_name" className="form-label">Full Name *</label>
                                    <input
                                        type="text"
                                        id="client_name"
                                        name="client_name"
                                        className="form-input"
                                        placeholder="Your name"
                                        value={formData.client_name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="phone" className="form-label">Phone Number *</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        className="form-input"
                                        placeholder="e.g. 012-3456789"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="contact__form-row">
                                <div className="form-group">
                                    <label htmlFor="car_make" className="form-label">Car Make</label>
                                    <input
                                        type="text"
                                        id="car_make"
                                        name="car_make"
                                        className="form-input"
                                        placeholder="e.g. Proton, Honda"
                                        value={formData.car_make}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="car_model" className="form-label">Car Model</label>
                                    <input
                                        type="text"
                                        id="car_model"
                                        name="car_model"
                                        className="form-input"
                                        placeholder="e.g. Saga, Civic"
                                        value={formData.car_model}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="service_type" className="form-label">Service Type *</label>
                                <select
                                    id="service_type"
                                    name="service_type"
                                    className="form-select"
                                    value={formData.service_type}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select a service...</option>
                                    {serviceTypes.map((type, index) => (
                                        <option key={index} value={type}>{type}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="message" className="form-label">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    className="form-textarea"
                                    placeholder="Describe your situation or what you need help with..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="4"
                                ></textarea>
                            </div>

                            {status.message && (
                                <div className={`contact__status contact__status--${status.type}`}>
                                    <span className="contact__status-icon">
                                        {status.type === 'success' ? (
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                                                <polyline points="22 4 12 14.01 9 11.01" />
                                            </svg>
                                        ) : (
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <circle cx="12" cy="12" r="10" />
                                                <line x1="12" y1="8" x2="12" y2="12" />
                                                <line x1="12" y1="16" x2="12.01" y2="16" />
                                            </svg>
                                        )}
                                    </span>
                                    {status.message}
                                </div>
                            )}

                            <button
                                type="submit"
                                className="contact__submit btn btn-primary btn-lg"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <span className="contact__submit-spinner"></span>
                                        Submitting...
                                    </>
                                ) : (
                                    <>
                                        Submit Request
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                                        </svg>
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
