
import React from 'react';

export const LogoIcon: React.FC = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" fill="url(#grad1)" stroke="#4A90E2" strokeWidth="1.5"/>
        <path d="M2 7L12 12L22 7" stroke="#4A90E2" strokeWidth="1.5"/>
        <path d="M12 22V12" stroke="#4A90E2" strokeWidth="1.5"/>
        <defs>
            <linearGradient id="grad1" x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse">
                <stop stopColor="#1E3A8A"/>
                <stop offset="1" stopColor="#3B82F6"/>
            </linearGradient>
        </defs>
    </svg>
);

export const DataIcon: React.FC = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7l8-4 8 4m-8 14v-4"></path>
    </svg>
);

export const LabelIcon: React.FC = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5a2 2 0 012 2v5a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2zm0 0v18"></path>
    </svg>
);

export const CodeIcon: React.FC = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
    </svg>
);

export const TrainIcon: React.FC = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
    </svg>
);

export const DeployIcon: React.FC = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9V3m-9 9h18"></path>
    </svg>
);

export const MonetizeIcon: React.FC = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 10v-1m0 0a2.5 2.5 0 001.124-4.765M12 14a2.5 2.5 0 01-1.124-4.765m6-1.735a2.5 2.5 0 01.375 2.5A2.5 2.5 0 0115 14m-3-8a2.5 2.5 0 01-.375 2.5A2.5 2.5 0 019 14m0-6a2.5 2.5 0 00-.375-2.5A2.5 2.5 0 006 8"></path>
    </svg>
);

export const WorkflowIcon: React.FC = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"></path>
    </svg>
);

export const MarketplaceIcon: React.FC = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5h1.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293h3.172a1 1 0 00.707-.293l2.414-2.414a1 1 0 01.707-.293H21"></path>
    </svg>
);

export const ComputeIcon: React.FC = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path>
    </svg>
);

export const CommunityIcon: React.FC = () => (
    <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.28-1.25-1.457-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.28-1.25 1.457-1.857m0 0a5.002 5.002 0 019.086 0M12 14a4 4 0 100-8 4 4 0 000 8z"></path>
    </svg>
);

const SocialIcon: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        {children}
    </svg>
);
export const DiscordIcon = () => <SocialIcon><path d="M20.317 4.36981C18.7915 3.74831 17.1895 3.32131 15.5295 3.09581C15.4215 3.36081 15.2865 3.71281 15.1905 3.97481C13.4715 3.63881 11.7255 3.63881 9.97953 3.97481C9.88353 3.71281 9.74853 3.36081 9.64053 3.09581C7.98053 3.32131 6.37853 3.74831 4.85253 4.36981C1.65053 8.35381 0.730531 12.1368 1.25253 15.8218C3.12053 16.9188 4.94253 17.5558 6.69753 17.9738C6.98053 17.5108 7.22853 17.0148 7.44853 16.4958C7.01853 16.3208 6.60253 16.1218 6.19653 15.8998C6.07153 15.7958 5.96153 15.6808 5.84853 15.5678C5.55053 15.2538 5.37853 14.8998 5.38353 14.5028C5.38353 14.4988 5.38453 14.4958 5.38553 14.4918C5.38553 10.4578 9.07253 7.05881 13.9115 7.05881C18.7505 7.05881 22.4375 10.4578 22.4375 14.4918C22.4375 14.4958 22.4385 14.4988 22.4385 14.5028C22.4435 14.8998 22.2715 15.2538 21.9735 15.5678C21.8605 15.6808 21.7505 15.7958 21.6255 15.8998C21.2195 16.1218 20.8035 16.3208 20.3735 16.4958C20.5935 17.0148 20.8415 17.5108 21.1245 17.9738C22.8795 17.5558 24.7015 16.9188 26.5695 15.8218C27.1805 11.4008 25.8605 7.73481 20.317 4.36981ZM10.5895 13.6338C9.53953 13.6338 8.68953 12.7408 8.68953 11.6328C8.68953 10.5258 9.53953 9.63181 10.5895 9.63181C11.6395 9.63181 12.4895 10.5258 12.4895 11.6328C12.4895 12.7408 11.6395 13.6338 10.5895 13.6338ZM17.2345 13.6338C16.1845 13.6338 15.3345 12.7408 15.3345 11.6328C15.3345 10.5258 16.1845 9.63181 17.2345 9.63181C18.2845 9.63181 19.1345 10.5258 19.1345 11.6328C19.1345 12.7408 18.2845 13.6338 17.2345 13.6338Z"/></SocialIcon>;
export const TwitterIcon = () => <SocialIcon><path d="M22.46,6C21.69,6.35 20.86,6.58 20,6.69C20.88,6.16 21.56,5.32 21.88,4.31C21.05,4.81 20.13,5.16 19.16,5.36C18.37,4.5 17.26,4 16,4C13.65,4 11.73,5.92 11.73,8.29C11.73,8.63 11.77,8.96 11.84,9.27C8.28,9.09 5.11,7.38 3,4.79C2.63,5.42 2.42,6.16 2.42,6.94C2.42,8.43 3.17,9.75 4.33,10.5C3.62,10.48 2.96,10.28 2.38,9.95C2.38,9.97 2.38,9.99 2.38,10.02C2.38,12.11 3.86,13.85 5.82,14.24C5.46,14.34 5.08,14.39 4.69,14.39C4.42,14.39 4.15,14.36 3.89,14.31C4.43,16.02 6.13,17.26 8.13,17.3C6.66,18.46 4.84,19.17 2.89,19.17C2.54,19.17 2.19,19.15 1.85,19.11C3.85,20.41 6.17,21.23 8.75,21.23C16,21.23 20.24,15.22 20.24,10.03C20.24,9.85 20.24,9.67 20.23,9.49C20.98,8.98 21.8,8.23 22.46,7.36V7.36L22.46,6Z"/></SocialIcon>;
export const TelegramIcon = () => <SocialIcon><path d="M9.78,18.46l.28-4.23-7.58-5.12,21.11-8.11-2.22,17.47-5.94-1.42-2.79,2.77-3.86-1.36Z"/></SocialIcon>;
export const LinkedInIcon = () => <SocialIcon><path d="M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3H19M8.5,8H11V13.5H8.5V8M6,8H7.5V13.5H6V8M13,8H14.5V9.5H13V8M15,8H16.5V13.5H15V8M17.5,8H19V9.5H17.5V8M13,10.5H14.5V12H13V10.5M17.5,10.5H19V12H17.5V10.5M13,13H14.5V14.5H13V13M17.5,13H19V14.5H17.5V13Z"/></SocialIcon>;
export const YoutubeIcon = () => <SocialIcon><path d="M21.582,6.186c-0.23-0.86-0.908-1.538-1.768-1.768C18.254,4,12,4,12,4S5.746,4,4.186,4.418 c-0.86,0.23-1.538,0.908-1.768,1.768C2,7.746,2,12,2,12s0,4.254,0.418,5.814c0.23,0.86,0.908,1.538,1.768,1.768 C5.746,20,12,20,12,20s6.254,0,7.814-0.418c0.861-0.23,1.538-0.908,1.768-1.768C22,16.254,22,12,22,12S22,7.746,21.582,6.186z M10,15.464V8.536L16,12L10,15.464z"/></SocialIcon>;
export const GithubIcon = () => <SocialIcon><path d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21C9.5,20.77 9.5,20.14 9.5,19.31C6.73,19.91 6.14,17.97 6.14,17.97C5.68,16.81 5.03,16.5 5.03,16.5C4.12,15.88 5.1,15.9 5.1,15.9C6.1,15.97 6.63,16.93 6.63,16.93C7.5,18.45 8.97,18 9.54,17.73C9.63,17.11 9.89,16.67 10.17,16.42C7.95,16.17 5.62,15.31 5.62,11.5C5.62,10.39 6,9.5 6.65,8.79C6.55,8.54 6.2,7.5 6.75,6.15C6.75,6.15 7.59,5.88 9.5,7.17C10.29,6.95 11.15,6.84 12,6.84C12.85,6.84 13.71,6.95 14.5,7.17C16.41,5.88 17.25,6.15 17.25,6.15C17.8,7.5 17.45,8.54 17.35,8.79C18,9.5 18.38,10.39 18.38,11.5C18.38,15.32 16.04,16.16 13.81,16.41C14.17,16.72 14.5,17.33 14.5,18.26C14.5,19.6 14.5,20.68 14.5,21C14.5,21.27 14.66,21.59 15.17,21.5C19.14,20.16 22,16.42 22,12A10,10 0 0,0 12,2Z" /></SocialIcon>;
