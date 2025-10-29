
import React from 'react';

interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
    return (
        <div className="bg-stone-900 p-6 rounded-lg border border-stone-800 hover:border-blue-500/50 hover:bg-stone-800/50 transition-all duration-300">
            <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-600/20 text-blue-400 mb-4">
                {icon}
            </div>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-stone-400">{description}</p>
        </div>
    );
};
