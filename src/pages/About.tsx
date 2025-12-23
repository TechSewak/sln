import './About.css';

const About = () => {
    return (
        <div className="about-page">
            <div className="page-header">
                <div className="container">
                    <h1 className="page-title">About Us</h1>
                    <p className="page-subtitle">Dedicated to your safety, driven by integrity.</p>
                </div>
            </div>

            <div className="section">
                <div className="container">
                    <div className="about-content">
                        <div className="about-text">
                            <h2>About Us</h2>
                            <p>
                                <strong>SLN Night Eagels Pvt. Ltd.</strong> has introduced a unique concept of Night Patrolling Services in India.
                                The process involves physical checks at premises and establishments after closing hours or closed premises of a client.
                                This ensures that the security and safety of the establishment is in perfect order.
                            </p>
                            <p>
                                We install specially programmed electronic tag systems at each location. It is read by a programmed electronic key used by the Night Patrolling Officer.
                                The report thus generated through the software is forwarded to the client for his reference.
                            </p>
                        </div>
                        <div className="about-image">
                            <img
                                src="https://images.unsplash.com/photo-1582139329536-e7284fece509?q=80&w=2680&auto=format&fit=crop"
                                alt="Security Team"
                                className="img-rounded"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="section bg-secondary">
                <div className="container">
                    <div className="mission-vision-grid">
                        <div className="mv-card">
                            <h3>Our Mission</h3>
                            <p>To provide peace of mind through proactive, reliable, and technology-driven security services that prevent incidents before they occur.</p>
                        </div>
                        <div className="mv-card">
                            <h3>Our Vision</h3>
                            <p>To be the most trusted name in security services, setting the benchmark for integrity, response time, and client satisfaction.</p>
                        </div>
                        <div className="mv-card">
                            <h3>Core Philosophy</h3>
                            <p>Safety is not a product, but a process. We believe in continuous improvement, rigorous training, and absolute transparency with our clients.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
