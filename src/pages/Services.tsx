import { Video, Siren, Users, Truck, ShieldAlert, UserCheck } from 'lucide-react';
import Card from '../components/common/Card';
import './Services.css';

const Services = () => {
    const serviceList = [
        {
            icon: <Users size={40} />,
            title: 'Night Patrolling Concept',
            description: 'Night patrolling concept is fairly new in India. Under the new scheme SLN shall cover a defined area for commercial buildings, construction sites, industrial areas, residences, showrooms, retail outlets etc. Our patrolling officers shall visit each of these points twice in a Night.',
            benefits: [
                'Check the premises at least twice during the shift',
                'Carry out checks on client’s existing Security personnel',
                'Check that the premises is properly locked and safe',
                'Investigate all unusual activity at the premises'
            ]
        },
        {
            icon: <UserCheck size={40} />,
            title: 'Lady Security Guard Services',
            description: 'Traditionally, the security industry is a field that male employees have mainly included. Many ladies have shown attentiveness in security in modern years, creating an opportunity for companies to even the playing field and make room for gender equality in the workplace.',
            benefits: [
                'Can go where males cannot (toilets, ladies\' dressing rooms)',
                'Physically examine women arriving in secured areas',
                'Can usually resolve difficulties calmly, resulting in less violent outcomes'
            ]
        },
        {
            icon: <Video size={40} />,
            title: 'CCTV Camera Monitoring',
            description: 'We provide 24/7 remote monitoring of your CCTV feeds. Our control room eliminates the risk of human error or sleeping guards by keeping a constant digital eye on your property.',
            benefits: ['Real-time surveillance', 'Video evidence archiving', 'Motion detection alerts']
        },
        {
            icon: <Siren size={40} />,
            title: 'Alarm System Activation',
            description: 'Installation and monitoring of advanced alarm systems including intrusion detection, fire alarms, and glass break sensors linked directly to our response center.',
            benefits: ['Instant triggering', 'Low false-alarm rate', 'Integrated with QRT']
        },
        {
            icon: <Truck size={40} />,
            title: 'Quick Response Team (QRT)',
            description: 'In case of an emergency or breach, our mobile QRT units are dispatched immediately to the location to secure the perimeter and assist local law enforcement.',
            benefits: ['Rapid reaction time', 'Equipped for emergencies', 'Trained for de-escalation']
        },
        {
            icon: <ShieldAlert size={40} />,
            title: 'Night Patrolling Response',
            description: 'During the Patrolling rounds, in case Patrolling Officer comes across any sticky situations (Fire, Burglary, Tampering, Suspicious movements), he will immediately inform the concerned person and our 24 hours Control Room.',
            benefits: ['Detect Fire/Burglary', 'Identify Suspicious Vehicles/Movements', 'Immediate emergency response']
        }
    ];

    return (
        <div className="services-page">
            <div className="page-header">
                <div className="container">
                    <h1 className="page-title">Our Services</h1>
                    <p className="page-subtitle">Comprehensive patrolling and surveillance solutions.</p>
                </div>
            </div>

            <div className="section">
                <div className="container">
                    <div className="grid grid-2">
                        {serviceList.map((service, index) => (
                            <Card key={index} className="service-card">
                                <div className="service-icon-wrapper">{service.icon}</div>
                                <h3 className="service-title">{service.title}</h3>
                                <p className="service-desc">{service.description}</p>
                                <div className="service-benefits">
                                    <h4>Key Benefits / Functions:</h4>
                                    <ul>
                                        {service.benefits.map((benefit, idx) => (
                                            <li key={idx}>{benefit}</li>
                                        ))}
                                    </ul>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Services;
