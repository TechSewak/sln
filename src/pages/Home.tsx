import { ArrowRight, Video, Siren, ShieldCheck, Users, Clock, Activity } from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import './Home.css';

const Home = () => {
    const services = [
        {
            icon: <Users size={32} />,
            title: 'Night Patrolling',
            description: 'Dedicated security personnel patrolling your premises throughout the night to prevent unauthorized access.'
        },
        {
            icon: <Video size={32} />,
            title: 'CCTV Monitoring',
            description: '24/7 proactive surveillance with advanced camera systems to monitor every corner of your property.'
        },
        {
            icon: <Siren size={32} />,
            title: 'Alarm Response',
            description: 'Instant reaction to security alarms with our Quick Response Team (QRT) dispatched immediately.'
        }
    ];

    const features = [
        {
            icon: <Activity size={24} />,
            title: 'Proactive Protection',
            description: 'We don’t just react; we prevent incidents before they happen.'
        },
        {
            icon: <Clock size={24} />,
            title: '24/7 Operations',
            description: 'Round-the-clock vigilance ensuring you sleep peacefully.'
        },
        {
            icon: <ShieldCheck size={24} />,
            title: 'Tech + Manpower',
            description: 'The perfect blend of human intelligence and technological precision.'
        }
    ];

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero__overlay"></div>
                <div className="hero__content">
                    <h1 className="hero__title">
                        Uncompromising Security.<br />
                        <span className="text-accent">YOUR SAFETY IS OUR PRIORITY.</span>
                    </h1>
                    <p className="hero__subtitle">
                        SLN Night Eagels Pvt. Ltd. provides unique night patrolling and surveillance services.
                    </p>
                    <div className="hero__actions">
                        <Button size="lg" onClick={() => window.location.href = '/contact'}>
                            Get a Free Quote
                        </Button>
                        <Button variant="outline" size="lg" onClick={() => window.location.href = '/services'}>
                            Our Services
                        </Button>
                    </div>
                </div>
            </section>

            {/* Services Highlights */}
            <section className="section bg-primary">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Our Core Services</h2>
                        <p className="section__subtitle">Comprehensive security solutions tailored to your needs.</p>
                    </div>
                    <div className="grid grid-3">
                        {services.map((service, index) => (
                            <Card key={index}>
                                {service.icon}
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                            </Card>
                        ))}
                    </div>
                    <div className="text-center mt-lg">
                        <Button variant="secondary" onClick={() => window.location.href = '/services'}>
                            View All Services <ArrowRight size={16} style={{ marginLeft: '8px' }} />
                        </Button>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section bg-secondary">
                <div className="container">
                    <div className="row">
                        <div className="col">
                            <h2 className="section__title">Why Choose SLN Night Eagels?</h2>
                            <p className="mb-md text-secondary">
                                We combine traditional security methods with modern technology to provide an impenetrable shield of safety.
                            </p>
                            <ul className="feature-list">
                                {features.map((feature, index) => (
                                    <li key={index} className="feature-item">
                                        <div className="feature-icon">{feature.icon}</div>
                                        <div>
                                            <h4 className="feature-title">{feature.title}</h4>
                                            <p className="feature-desc">{feature.description}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="col">
                            {/* Placeholder for an image or graphic */}
                            <div className="feature-image-placeholder">
                                <ShieldCheck size={120} color="var(--color-accent)" opacity={0.2} />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section cta-section">
                <div className="container text-center">
                    <h2 className="mb-sm">Ready to Upgrade Your Security?</h2>
                    <p className="mb-md text-secondary" style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
                        Contact us today for a comprehensive security audit and customized patrolling plan.
                    </p>
                    <Button size="lg" onClick={() => window.location.href = '/contact'}>
                        Contact Us Now
                    </Button>
                </div>
            </section>
        </div>
    );
};

export default Home;
