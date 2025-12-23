import React from 'react';
import './Card.css';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

const Card: React.FC<CardProps> = ({
    children,
    className = '',
    hoverEffect = true
}) => {
    return (
        <div className={`card ${hoverEffect ? 'card--hover' : ''} ${className}`}>
            {children}
        </div>
    );
};

export default Card;
