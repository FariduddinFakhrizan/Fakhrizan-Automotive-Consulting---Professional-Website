import './Specialization.css';

const Specialization = () => {
    const specializations = [
        {
            icon: (
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
            ),
            title: 'Engine Management Systems',
            level: 'P-STEP Advance Level',
            description: 'Deep expertise in fuel injection, ignition systems, ECU diagnostics, and emission controls. Specialized in both conventional and modern GDI systems.',
            features: ['ECU Mapping & Tuning', 'Sensor Diagnostics', 'Performance Optimization']
        },
        {
            icon: (
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 12a9 9 0 11-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                    <path d="M21 3v5h-5" />
                </svg>
            ),
            title: 'Transmission Expertise',
            level: 'P-STEP Advance Level',
            description: 'Comprehensive knowledge of manual, automatic, and CVT transmissions. Expert in clutch systems, torque converters, and electronic shift controls.',
            features: ['CVT Specialist', 'Hydraulic Systems', 'Electronic Controls']
        },
        {
            icon: (
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                    <path d="M11 8v6" />
                    <path d="M8 11h6" />
                </svg>
            ),
            title: 'Deep-Dive Research Method',
            level: 'Adaptive Learning',
            description: 'For non-Proton vehicles, I employ a rigorous research methodology—studying manufacturer blueprints, service bulletins, and technical specifications before providing any consultation.',
            features: ['Multi-Brand Knowledge', 'Technical Research', 'Blueprint Analysis']
        }
    ];

    const brands = [
        { name: 'Proton', level: 'Master Expert' },
        { name: 'Perodua', level: 'Advanced' },
        { name: 'Honda', level: 'Proficient' },
        { name: 'Toyota', level: 'Proficient' },
        { name: 'Nissan', level: 'Proficient' },
        { name: 'Others', level: 'Research-Based' }
    ];

    return (
        <section id="specialization" className="specialization">
            <div className="container">
                <div className="section-header">
                    <h2>Areas of <span className="text-gradient">Specialization</span></h2>
                    <p>
                        Certified expertise backed by years of hands-on experience and continuous professional development
                    </p>
                </div>

                <div className="specialization__grid">
                    {specializations.map((spec, index) => (
                        <div key={index} className="specialization__card card">
                            <div className="specialization__icon">{spec.icon}</div>
                            <span className="specialization__level">{spec.level}</span>
                            <h3 className="specialization__title">{spec.title}</h3>
                            <p className="specialization__description">{spec.description}</p>
                            <ul className="specialization__features">
                                {spec.features.map((feature, idx) => (
                                    <li key={idx}>
                                        <span className="specialization__feature-dot"></span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="specialization__brands">
                    <h3 className="specialization__brands-title">Brand Proficiency</h3>
                    <p className="specialization__brands-subtitle">
                        While specialized in Proton vehicles, my adaptive approach ensures quality consulting across all major brands
                    </p>
                    <div className="specialization__brands-grid">
                        {brands.map((brand, index) => (
                            <div key={index} className="specialization__brand">
                                <span className="specialization__brand-name">{brand.name}</span>
                                <span className="specialization__brand-level">{brand.level}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Specialization;
