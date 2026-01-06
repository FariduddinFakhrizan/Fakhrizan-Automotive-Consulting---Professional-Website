import './Services.css';

const Services = () => {
    const services = [
        {
            icon: (
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                </svg>
            ),
            title: 'Pre-Purchase Inspection',
            description: 'Comprehensive vehicle assessment before you buy. I examine mechanical condition, hidden issues, accident history signs, and provide a detailed report to inform your decision.',
            features: [
                'Full mechanical inspection',
                'Electronic systems check',
                'Test drive evaluation',
                'Written condition report'
            ],
            popular: true
        },
        {
            icon: (
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                </svg>
            ),
            title: 'Expert Diagnostics',
            description: 'Advanced diagnostic consultation for complex issues that other workshops struggle to identify. Using systematic analysis and years of pattern recognition.',
            features: [
                'OBD-II & manufacturer tools',
                'Root cause analysis',
                'Repair recommendations',
                'Cost-benefit guidance'
            ],
            popular: false
        },
        {
            icon: (
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
            ),
            title: 'Second Opinion',
            description: "Unsure about a workshop's diagnosis or quote? I provide an independent technical review to ensure you're not paying for unnecessary repairs.",
            features: [
                'Quote verification',
                'Technical review',
                'Alternative solutions',
                'Fair pricing guidance'
            ],
            popular: false
        },
        {
            icon: (
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="1" y="3" width="15" height="13" rx="2" />
                    <path d="M16 8h4l3 3v5a2 2 0 0 1-2 2h-1" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
            ),
            title: 'Fleet Management',
            description: 'Technical consultation for business vehicle fleets. Optimize maintenance schedules, reduce downtime, and control costs with expert oversight.',
            features: [
                'Maintenance planning',
                'Vehicle selection advice',
                'Cost optimization',
                'Workshop quality audits'
            ],
            popular: false
        },
        {
            icon: (
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                </svg>
            ),
            title: 'Restoration Consulting',
            description: 'Expert guidance for classic car restoration projects. From sourcing authentic parts to overseeing workshop quality, ensure your restoration is done right.',
            features: [
                'Project planning',
                'Parts authenticity check',
                'Workshop supervision',
                'Quality milestones'
            ],
            popular: false
        }
    ];

    const scrollToContact = (e) => {
        e.preventDefault();
        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="services" className="services">
            <div className="container">
                <div className="section-header">
                    <h2>Consulting <span className="text-gradient">Services</span></h2>
                    <p>
                        Professional automotive advisory services tailored to protect your interests and investments
                    </p>
                </div>

                <div className="services__grid">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className={`services__card card ${service.popular ? 'services__card--popular' : ''}`}
                        >
                            {service.popular && (
                                <span className="services__popular-badge">Most Popular</span>
                            )}
                            <div className="services__icon">{service.icon}</div>
                            <h3 className="services__title">{service.title}</h3>
                            <p className="services__description">{service.description}</p>
                            <ul className="services__features">
                                {service.features.map((feature, idx) => (
                                    <li key={idx}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <polyline points="20 6 9 17 4 12"></polyline>
                                        </svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <a
                                href="#contact"
                                className="services__cta btn btn-secondary"
                                onClick={scrollToContact}
                            >
                                Book Consultation
                            </a>
                        </div>
                    ))}
                </div>

                <div className="services__note">
                    <div className="services__note-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="12" y1="16" x2="12" y2="12" />
                            <line x1="12" y1="8" x2="12.01" y2="8" />
                        </svg>
                    </div>
                    <p>
                        <strong>Not sure which service you need?</strong> Contact me for a free initial
                        conversation to discuss your situation. I'll recommend the most appropriate
                        consultation based on your specific needs.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Services;
