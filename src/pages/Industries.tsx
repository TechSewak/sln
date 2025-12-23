import { Factory, Building2, Building, ShoppingBag, Landmark } from 'lucide-react';
import Card from '../components/common/Card';
import './Industries.css';

const Industries = () => {
    const industries = [
        {
            icon: <Factory size={48} />,
            title: 'Factories & Industrial Units',
            description: 'Robust security for expansive industrial complexes, ensuring asset protection and worker safety.'
        },
        {
            icon: <Building size={48} />,
            title: 'Residential Complexes',
            description: 'Peace of mind for residents with 24/7 gate management and premise patrolling.'
        },
        {
            icon: <Building2 size={48} />,
            title: 'Corporate Offices',
            description: 'Professional security personnel that blend seamlessly with your corporate environment.'
        },
        {
            icon: <ShoppingBag size={48} />,
            title: 'Malls & Showrooms',
            description: 'Loss prevention and crowd management services for high-traffic retail environments.'
        },
        {
            icon: <Landmark size={48} />,
            title: 'Hospitals & Institutions',
            description: 'Sensitive and vigilant security for healthcare and educational institutions.'
        }
    ];

    return (
        <div className="industries-page">
            <div className="page-header">
                <div className="container">
                    <h1 className="page-title">Industries We Serve</h1>
                    <p className="page-subtitle">Tailored security solutions for every sector.</p>
                </div>
            </div>

            <div className="section">
                <div className="container">
                    <div className="grid grid-3">
                        {industries.map((industry, index) => (
                            <Card key={index} className="industry-card">
                                <div className="industry-icon">{industry.icon}</div>
                                <h3 className="industry-title">{industry.title}</h3>
                                <p className="industry-desc">{industry.description}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Industries;
