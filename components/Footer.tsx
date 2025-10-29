
import React from 'react';
import { DiscordIcon, TwitterIcon, TelegramIcon, LinkedInIcon, YoutubeIcon, GithubIcon } from './icons';

export const Footer: React.FC = () => {
    const socialLinks = [
        { name: "Discord", icon: <DiscordIcon />, href: "https://discord.gg/example" },
        { name: "Twitter", icon: <TwitterIcon />, href: "https://twitter.com/example" },
        { name: "Telegram", icon: <TelegramIcon />, href: "https://t.me/example" },
        { name: "LinkedIn", icon: <LinkedInIcon />, href: "https://linkedin.com/company/example" },
        { name: "YouTube", icon: <YoutubeIcon />, href: "https://youtube.com/channel/example" },
        { name: "GitHub", icon: <GithubIcon />, href: "https://github.com/<your-org>/aixblock" },
    ];

    return (
        <footer className="bg-stone-900 border-t border-stone-800">
            <div className="container mx-auto px-6 lg:px-8 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-sm text-stone-500">&copy; {new Date().getFullYear()} AIxBlock. All rights reserved.</p>
                    <div className="flex items-center gap-4">
                        {socialLinks.map(link => (
                            <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className="text-stone-500 hover:text-white transition-colors" aria-label={link.name}>
                                {link.icon}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};
