import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Services', href: '#services' },
        { name: 'Credentials', href: '#credentials' },
        { name: 'Contact', href: '#contact' }
    ];

    const services = [
        'Pre-Purchase Inspection',
        'Expert Diagnostics',
        'Second Opinion',
        'Fleet Management',
        'Restoration Consulting'
    ];

    const scrollToSection = (e, href) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__main">
                    <div className="footer__brand">
                        <a href="#home" className="footer__logo" onClick={(e) => scrollToSection(e, '#home')}>
                            <span className="footer__logo-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <circle cx="12" cy="12" r="3" />
                                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                                </svg>
                            </span>
                            <span className="footer__logo-text">
                                <span className="footer__logo-name">Fakhrizan</span>
                                <span className="footer__logo-subtitle">Automotive Consulting</span>
                            </span>
                        </a>
                        <p className="footer__tagline">
                            22 years of mechanical mastery, now serving as your trusted automotive advisor.
                            Making informed vehicle decisions together.
                        </p>
                        <div className="footer__contact-quick">
                            <a href="tel:010-3182416" className="footer__phone">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                </svg>
                                010-3182416
                            </a>
                        </div>
                    </div>

                    <div className="footer__links">
                        <div className="footer__links-group">
                            <h4>Quick Links</h4>
                            <ul>
                                {quickLinks.map((link, index) => (
                                    <li key={index}>
                                        <a href={link.href} onClick={(e) => scrollToSection(e, link.href)}>
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="footer__links-group">
                            <h4>Services</h4>
                            <ul>
                                {services.map((service, index) => (
                                    <li key={index}>
                                        <a href="#services" onClick={(e) => scrollToSection(e, '#services')}>
                                            {service}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="footer__links-group">
                            <h4>Working Hours</h4>
                            <ul className="footer__hours">
                                <li>
                                    <span>Everyday</span>
                                    <span>9:00 AM - 5:00 PM</span>
                                </li>
                            </ul>
                            <div className="footer__availability">
                                <span className="footer__availability-dot"></span>
                                <span>Available for consultations</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="footer__certifications">
                    <span className="footer__cert-label">Certified & Recognized:</span>
                    <div className="footer__cert-badges">
                        <span className="footer__cert-badge">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                            </svg>
                            P-STEP Advance
                        </span>
                        <span className="footer__cert-badge">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                            </svg>
                            ICC Convention 2010
                        </span>
                        <span className="footer__cert-badge">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                                <polyline points="22 4 12 14.01 9 11.01" />
                            </svg>
                            Proton Certified
                        </span>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p className="footer__copyright">
                        © {currentYear} Fakhrizan Automotive Consulting. All rights reserved.
                    </p>
                    <p className="footer__disclaimer">
                        Independent automotive consulting services. Not affiliated with any automotive manufacturer or dealership.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
