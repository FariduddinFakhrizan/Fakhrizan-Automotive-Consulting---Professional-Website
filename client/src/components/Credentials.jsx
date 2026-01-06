import { useState, useEffect } from 'react';
import './Credentials.css';

const Credentials = () => {
    const [certifications, setCertifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCert, setSelectedCert] = useState(null);

    // Certificate images mapping
    const certificateImages = {
        'P-STEP Level 1': '/cert-pstep-level1.jpg',
        'P-STEP Advance': '/cert-pstep-advance.jpg',
        'ICC Regional': '/cert-icc-regional.jpg',
        'ICC National': '/cert-icc-national.jpg',
        'ICC Wilayah': '/cert-icc-wilayah.jpg'
    };

    // Static certifications as fallback
    const staticCertifications = [
        {
            id: 1,
            cert_name: 'Proton P-STEP Level 1',
            year: 2009,
            issuing_body: 'Proton Holdings Berhad',
            level: 'Competent',
            image: '/cert-pstep-level1.jpg'
        },
        {
            id: 2,
            cert_name: 'Proton P-STEP Advance Level',
            year: 2011,
            issuing_body: 'Proton Holdings Berhad',
            level: 'Advanced Certification',
            image: '/cert-pstep-advance.jpg'
        },
        {
            id: 3,
            cert_name: 'Innovative Creative Circle (ICC)',
            year: 2010,
            issuing_body: 'Proton Edar',
            level: 'Regional Team Learning Program',
            image: '/cert-icc-regional.jpg'
        },
        {
            id: 4,
            cert_name: 'Konvensyen ICC Kebangsaan 2010',
            year: 2010,
            issuing_body: 'MPC (Perbadanan Produktiviti Malaysia)',
            level: 'National Convention Participant',
            image: '/cert-icc-national.jpg'
        },
        {
            id: 5,
            cert_name: 'Konvensyen ICC Wilayah Utara',
            year: 2010,
            issuing_body: 'MPC (Perbadanan Produktiviti Malaysia)',
            level: 'Regional Convention Participant',
            image: '/cert-icc-wilayah.jpg'
        }
    ];

    useEffect(() => {
        const fetchCertifications = async () => {
            try {
                const response = await fetch('http://localhost:5001/api/certifications');
                const data = await response.json();
                if (data.success && data.data.length > 0) {
                    // Map images to database certifications
                    const certsWithImages = data.data.map((cert, index) => ({
                        ...cert,
                        image: staticCertifications[index]?.image || null
                    }));
                    setCertifications(certsWithImages);
                } else {
                    setCertifications(staticCertifications);
                }
            } catch (error) {
                console.log('Using static certifications');
                setCertifications(staticCertifications);
            } finally {
                setLoading(false);
            }
        };

        fetchCertifications();
    }, []);

    const openCertificate = (cert) => {
        setSelectedCert(cert);
    };

    const closeCertificate = () => {
        setSelectedCert(null);
    };

    return (
        <section id="credentials" className="credentials">
            <div className="container">
                <div className="section-header">
                    <h2>Professional <span className="text-gradient">Credentials</span></h2>
                    <p>
                        Verified certifications and achievements that validate 22 years of automotive expertise
                    </p>
                </div>

                {loading ? (
                    <div className="credentials__loading">
                        <div className="credentials__loading-spinner"></div>
                        <p>Loading credentials...</p>
                    </div>
                ) : (
                    <>
                        <div className="credentials__grid">
                            {certifications.map((cert, index) => (
                                <div
                                    key={cert.id}
                                    className="credentials__card card"
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                    onClick={() => cert.image && openCertificate(cert)}
                                >
                                    {cert.image && (
                                        <div className="credentials__image-wrapper">
                                            <img
                                                src={cert.image}
                                                alt={cert.cert_name}
                                                className="credentials__image"
                                            />
                                            <div className="credentials__image-overlay">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <circle cx="11" cy="11" r="8" />
                                                    <path d="M21 21l-4.35-4.35" />
                                                    <path d="M11 8v6" />
                                                    <path d="M8 11h6" />
                                                </svg>
                                                <span>View Certificate</span>
                                            </div>
                                        </div>
                                    )}
                                    <div className="credentials__content">
                                        <h3 className="credentials__name">{cert.cert_name}</h3>
                                        <p className="credentials__issuer">{cert.issuing_body}</p>
                                        <div className="credentials__meta">
                                            <span className="credentials__level">{cert.level}</span>
                                            <span className="credentials__year">{cert.year}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="credentials__summary">
                            <div className="credentials__summary-item">
                                <span className="credentials__summary-number">5</span>
                                <span className="credentials__summary-label">Professional Certifications</span>
                            </div>
                            <div className="credentials__summary-divider"></div>
                            <div className="credentials__summary-item">
                                <span className="credentials__summary-number">3</span>
                                <span className="credentials__summary-label">ICC Conventions</span>
                            </div>
                            <div className="credentials__summary-divider"></div>
                            <div className="credentials__summary-item">
                                <span className="credentials__summary-number">22+</span>
                                <span className="credentials__summary-label">Years of Excellence</span>
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* Certificate Modal */}
            {selectedCert && (
                <div className="credentials__modal" onClick={closeCertificate}>
                    <div className="credentials__modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="credentials__modal-close" onClick={closeCertificate}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                        <img
                            src={selectedCert.image}
                            alt={selectedCert.cert_name}
                            className="credentials__modal-image"
                        />
                        <div className="credentials__modal-info">
                            <h3>{selectedCert.cert_name}</h3>
                            <p>{selectedCert.issuing_body} • {selectedCert.year}</p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Credentials;
