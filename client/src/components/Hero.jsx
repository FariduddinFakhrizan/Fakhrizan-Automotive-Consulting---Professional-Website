import './Hero.css';

const Hero = () => {
    const scrollToContact = (e) => {
        e.preventDefault();
        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToServices = (e) => {
        e.preventDefault();
        document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" className="hero">
            <div className="hero__background">
                <div className="hero__overlay"></div>
                <div className="hero__pattern"></div>
            </div>

            <div className="hero__content container">
                <div className="hero__text">
                    <div className="hero__badge animate-fadeInUp">
                        <span className="hero__badge-icon">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                            </svg>
                        </span>
                        <span>22 Years of Excellence</span>
                    </div>

                    <h1 className="hero__title animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
                        Expert Oversight for Your{' '}
                        <span className="text-gradient">Peace of Mind</span>
                    </h1>

                    <p className="hero__subtitle animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                        22 years of award-winning mechanical mastery transitioned into elite automotive consulting.
                        Your trusted advisor for informed vehicle decisions.
                    </p>

                    <div className="hero__stats animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
                        <div className="hero__stat">
                            <span className="hero__stat-number">22+</span>
                            <span className="hero__stat-label">Years Experience</span>
                        </div>
                        <div className="hero__stat">
                            <span className="hero__stat-number">5000+</span>
                            <span className="hero__stat-label">Vehicles Serviced</span>
                        </div>
                        <div className="hero__stat">
                            <span className="hero__stat-number">100%</span>
                            <span className="hero__stat-label">Client Satisfaction</span>
                        </div>
                    </div>

                    <div className="hero__actions animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
                        <a href="#contact" className="btn btn-primary btn-lg" onClick={scrollToContact}>
                            Book Consultation
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </a>
                        <a href="#services" className="btn btn-secondary btn-lg" onClick={scrollToServices}>
                            View Services
                        </a>
                    </div>
                </div>

                <div className="hero__visual animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
                    <div className="hero__image-wrapper">
                        <div className="hero__image-frame">
                            <img
                                src="/hero-image.jpg"
                                alt="Fakhrizan - Master Automotive Consultant"
                                className="hero__image"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.nextSibling.style.display = 'flex';
                                }}
                            />
                            <div className="hero__image-placeholder" style={{ display: 'none' }}>
                                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <circle cx="12" cy="8" r="4" />
                                    <path d="M20 21a8 8 0 10-16 0" />
                                </svg>
                                <span className="hero__placeholder-text">Professional Photo</span>
                            </div>
                        </div>
                        <div className="hero__floating-badge hero__floating-badge--1">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                            </svg>
                            <span>Award Winner</span>
                        </div>
                        <div className="hero__floating-badge hero__floating-badge--2">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                                <polyline points="22 4 12 14.01 9 11.01" />
                            </svg>
                            <span>Certified Expert</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="hero__scroll-indicator">
                <span>Scroll to explore</span>
                <div className="hero__scroll-arrow"></div>
            </div>
        </section>
    );
};

export default Hero;
