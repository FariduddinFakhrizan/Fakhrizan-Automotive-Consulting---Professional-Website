import './Pricing.css';

const Pricing = () => {
    const pricingPlans = [
        {
            name: 'Diagnostic Consultation',
            priceRange: 'RM 150 - 250',
            description: 'Expert analysis of specific mechanical or electrical issues',
            duration: '1-2 hours',
            includes: [
                'Problem discussion & history review',
                'Visual inspection',
                'Diagnostic scan interpretation',
                'Written recommendations',
                'Phone follow-up'
            ],
            note: 'Price varies by complexity'
        },
        {
            name: 'Pre-Purchase Inspection',
            priceRange: 'RM 200 - 400',
            description: 'Comprehensive assessment before vehicle purchase',
            duration: '2-3 hours',
            includes: [
                'Full mechanical inspection',
                'Road test evaluation',
                'Electronic systems check',
                'Detailed written report',
                'Negotiation recommendations'
            ],
            note: 'On-site inspection available',
            featured: true
        },
        {
            name: 'Repair Audit',
            priceRange: 'RM 100 - 150',
            description: 'Independent review of workshop quotes and repairs',
            duration: '30-60 mins',
            includes: [
                'Quote analysis',
                'Repair necessity review',
                'Alternative options',
                'Fair price guidance',
                'Written summary'
            ],
            note: 'Virtual consultation available'
        }
    ];

    const scrollToContact = (e) => {
        e.preventDefault();
        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="pricing" className="pricing">
            <div className="container">
                <div className="section-header">
                    <h2>Consultation <span className="text-gradient">Pricing</span></h2>
                    <p>
                        Transparent, fair pricing for professional automotive consulting services
                    </p>
                </div>

                <div className="pricing__grid">
                    {pricingPlans.map((plan, index) => (
                        <div
                            key={index}
                            className={`pricing__card card ${plan.featured ? 'pricing__card--featured' : ''}`}
                        >
                            {plan.featured && (
                                <span className="pricing__featured-badge">Recommended</span>
                            )}

                            <h3 className="pricing__name">{plan.name}</h3>
                            <p className="pricing__description">{plan.description}</p>

                            <div className="pricing__price">
                                <span className="pricing__amount">{plan.priceRange}</span>
                                <span className="pricing__duration">{plan.duration}</span>
                            </div>

                            <ul className="pricing__includes">
                                {plan.includes.map((item, idx) => (
                                    <li key={idx}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <polyline points="20 6 9 17 4 12"></polyline>
                                        </svg>
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            {plan.note && (
                                <p className="pricing__note">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10" />
                                        <line x1="12" y1="16" x2="12" y2="12" />
                                        <line x1="12" y1="8" x2="12.01" y2="8" />
                                    </svg>
                                    {plan.note}
                                </p>
                            )}

                            <a
                                href="#contact"
                                className={`pricing__cta btn ${plan.featured ? 'btn-primary' : 'btn-secondary'}`}
                                onClick={scrollToContact}
                            >
                                Book Now
                            </a>
                        </div>
                    ))}
                </div>

                <div className="pricing__additional">
                    <h3>Additional Services</h3>
                    <div className="pricing__additional-grid">
                        <div className="pricing__additional-item">
                            <span className="pricing__additional-name">Fleet Consultation</span>
                            <span className="pricing__additional-price">Custom Quote</span>
                        </div>
                        <div className="pricing__additional-item">
                            <span className="pricing__additional-name">Restoration Advisory</span>
                            <span className="pricing__additional-price">Project-Based</span>
                        </div>
                        <div className="pricing__additional-item">
                            <span className="pricing__additional-name">Workshop Audit</span>
                            <span className="pricing__additional-price">From RM 300</span>
                        </div>
                        <div className="pricing__additional-item">
                            <span className="pricing__additional-name">Travel Fee (&gt;10km)</span>
                            <span className="pricing__additional-price">RM 1/km</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
