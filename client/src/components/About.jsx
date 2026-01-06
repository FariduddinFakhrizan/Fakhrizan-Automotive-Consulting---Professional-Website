import './About.css';

const About = () => {
    const timeline = [
        {
            period: '1996 - 2001',
            title: 'EON Service Centre',
            role: 'Automotive Technician',
            duration: '5 Years',
            highlights: [
                'Akademi Saga Certified (1996)',
                'Foundation in Proton vehicle systems',
                'Developed systematic diagnostic approach'
            ]
        },
        {
            period: '2001 - 2018',
            title: 'Proton Edar Service Centre',
            role: 'Senior Master Technician',
            duration: '17 Years',
            highlights: [
                'P-STEP Advance Level Certification',
                'National ICC Convention Participant (2010)',
                'Engine Management & Transmission Specialist',
                'Mentored junior technicians'
            ]
        },
        {
            period: '2018 - Present',
            title: 'Independent Consultant',
            role: 'Automotive Consulting Expert',
            duration: 'Ongoing',
            highlights: [
                'Elite advisory services',
                'Pre-purchase inspections',
                'Technical audits for workshops'
            ]
        }
    ];

    return (
        <section id="about" className="about">
            <div className="container">
                <div className="section-header">
                    <h2>About <span className="text-gradient">Fakhrizan</span></h2>
                    <p>
                        Two decades of hands-on expertise transformed into trusted automotive guidance
                    </p>
                </div>

                <div className="about__content">
                    <div className="about__intro">
                        <div className="about__intro-card card">
                            <div className="about__intro-icon">
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                                </svg>
                            </div>
                            <h3>The Master-Tech Protocol</h3>
                            <p>
                                After 22 years of diagnosing thousands of vehicles, I've developed a systematic
                                approach called the <strong>Master-Tech Protocol</strong>. This methodology combines
                                deep technical knowledge with a client-first philosophy—ensuring every consultation
                                delivers clear, actionable insights.
                            </p>
                            <p>
                                My journey from EON's Akademi Saga to achieving Proton's highest P-STEP Advance Level
                                certification has given me an unparalleled understanding of vehicle systems, particularly
                                in engine management and transmission technologies.
                            </p>
                        </div>

                        <div className="about__values">
                            <div className="about__value">
                                <div className="about__value-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10" />
                                        <circle cx="12" cy="12" r="3" />
                                    </svg>
                                </div>
                                <div className="about__value-content">
                                    <h4>Precision First</h4>
                                    <p>Every diagnosis backed by data</p>
                                </div>
                            </div>
                            <div className="about__value">
                                <div className="about__value-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                        <circle cx="9" cy="7" r="4" />
                                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                    </svg>
                                </div>
                                <div className="about__value-content">
                                    <h4>Client Advocacy</h4>
                                    <p>Your interests are my priority</p>
                                </div>
                            </div>
                            <div className="about__value">
                                <div className="about__value-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                                        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                                    </svg>
                                </div>
                                <div className="about__value-content">
                                    <h4>Continuous Learning</h4>
                                    <p>Staying ahead of technology</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="about__timeline">
                        <h3 className="about__timeline-title">Career Journey</h3>
                        <div className="about__timeline-line"></div>

                        {timeline.map((item, index) => (
                            <div
                                key={index}
                                className="about__timeline-item"
                                style={{ animationDelay: `${index * 0.2}s` }}
                            >
                                <div className="about__timeline-marker"></div>
                                <div className="about__timeline-content card">
                                    <span className="about__timeline-period">{item.period}</span>
                                    <h4 className="about__timeline-company">{item.title}</h4>
                                    <p className="about__timeline-role">{item.role}</p>
                                    <span className="about__timeline-duration">{item.duration}</span>
                                    <ul className="about__timeline-highlights">
                                        {item.highlights.map((highlight, idx) => (
                                            <li key={idx}>
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <polyline points="20 6 9 17 4 12" />
                                                </svg>
                                                {highlight}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
