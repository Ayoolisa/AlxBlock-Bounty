import React from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FeatureCard } from './components/FeatureCard';
import { 
    DataIcon, 
    CodeIcon, 
    TrainIcon, 
    DeployIcon, 
    MonetizeIcon, 
    WorkflowIcon, 
    MarketplaceIcon, 
    ComputeIcon,
    LabelIcon,
    CommunityIcon
} from './components/icons';

const App: React.FC = () => {

    const features = [
        {
            icon: <DataIcon />,
            title: "Data Engine",
            description: "Unified pipeline for data crawling, curation, and automated large-scale labeling with humans in the loop."
        },
        {
            icon: <WorkflowIcon />,
            title: "Low-Code AI Workflows",
            description: "Create and manage any AI workflow automation. Train/fine-tune AI models directly on workflows."
        },
        {
            icon: <TrainIcon />,
            title: "Distributed Parallel Training",
            description: "Train AI models across decentralized compute nodes with auto-configuration and MoE model support."
        },
        {
            icon: <ComputeIcon />,
            title: "Decentralized Compute",
            description: "Access a global pool of underutilized GPU resources at zero margin, enabling cost-effective AI training."
        },
        {
            icon: <MarketplaceIcon />,
            title: "Decentralized Model Marketplace",
            description: "Buy, sell, and reuse fine-tuned models within a peer-powered ecosystem to accelerate innovation."
        },
        {
            icon: <MonetizeIcon />,
            title: "Monetize Everything",
            description: "Turn your models, idle GPU compute, services, and automation workflow templates into income."
        }
    ];

    const workflowSteps = [
        { icon: <DataIcon />, name: "Curate Data" },
        { icon: <LabelIcon />, name: "Label" },
        { icon: <TrainIcon />, name: "Train" },
        { icon: <DeployIcon />, name: "Deploy" },
        { icon: <WorkflowIcon />, name: "Automate" },
        { icon: <MonetizeIcon />, name: "Monetize" }
    ];

    return (
        <div className="bg-stone-950 text-stone-200 font-sans">
            <Header />

            <main className="container mx-auto px-6 lg:px-8">
                {/* Hero Section */}
                <section id="home" className="py-20 md:py-32 text-center">
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-900/20 via-stone-950 to-stone-950 -z-10"></div>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-stone-100 to-blue-300 text-transparent bg-clip-text">
                        CogniFlow: Intelligent Content Workflows
                    </h1>
                    <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-stone-400">
                        CogniFlow is a showcase application built on AIxBlock, the unified platform for custom AI. See how we leverage decentralized resources to create powerful, automated content analysis pipelines.
                    </p>
                    <div className="mt-8 flex justify-center gap-4">
                        <a href="https://app.aixblock.io" target="_blank" rel="noopener noreferrer" className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-md hover:bg-blue-500 transition-colors duration-300">
                            Launch App
                        </a>
                        <a href="#how-it-works" className="bg-stone-800 text-stone-200 font-semibold px-6 py-3 rounded-md hover:bg-stone-700 transition-colors duration-300">
                            Learn More
                        </a>
                    </div>
                </section>

                {/* How It Works Section */}
                <section id="how-it-works" className="py-16">
                    <h2 className="text-3xl font-bold text-center mb-12">The AIxBlock Workflow Powering CogniFlow</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
                        {workflowSteps.map((step, index) => (
                            <div key={step.name} className="flex flex-col items-center text-center">
                                <div className="bg-stone-900 p-4 rounded-full border border-stone-700 mb-3">
                                    {step.icon}
                                </div>
                                <p className="font-semibold">{index + 1}. {step.name}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="py-16">
                    <h2 className="text-3xl font-bold text-center mb-12">Leveraging AIxBlock's Core Features</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map(feature => (
                            <FeatureCard key={feature.title} icon={feature.icon} title={feature.title} description={feature.description} />
                        ))}
                    </div>
                </section>

                {/* Use Case Section */}
                <section id="use-case" className="py-16">
                    <h2 className="text-3xl font-bold text-center mb-12">Use Case: Automated Content Analysis</h2>
                    <div className="max-w-3xl mx-auto bg-stone-900 rounded-lg p-8 border border-stone-800 text-left">
                        <h3 className="text-xl font-bold text-blue-400 mb-2">The Challenge</h3>
                        <p className="text-stone-400 mb-6">
                            Manually summarizing and tagging large volumes of articles, reports, or user feedback is slow, expensive, and prone to inconsistency. Businesses need a scalable way to extract valuable insights from unstructured text.
                        </p>
                        
                        <h3 className="text-xl font-bold text-blue-400 mb-2">The CogniFlow Solution</h3>
                        <p className="text-stone-400 mb-4">
                            CogniFlow provides an automated pipeline. Simply input your content, and our AI-powered workflow, built on AIxBlock, will:
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-stone-300 mb-6">
                            <li>Generate a concise, accurate summary.</li>
                            <li>Extract key topics and keywords for quick insights.</li>
                            <li>Assign relevant category tags for better organization.</li>
                            <li>Analyze the sentiment to gauge audience reaction.</li>
                        </ul>
                        <p className="text-stone-400 border-t border-stone-700 pt-4">
                            This entire process is a low-code workflow, demonstrating the speed and flexibility of building powerful, custom AI solutions with the AIxBlock platform.
                        </p>
                    </div>
                </section>

                 {/* Community Section */}
                <section id="community" className="py-16 text-center">
                    <div className="max-w-3xl mx-auto bg-gradient-to-r from-blue-700/50 to-indigo-700/50 p-8 rounded-lg">
                        <CommunityIcon />
                        <h2 className="text-3xl font-bold mt-4">Join The AIxBlock Community</h2>
                        <p className="mt-2 text-stone-300">
                            Contribute, learn, and be part of our long-term profit-sharing ecosystem.
                        </p>
                        <div className="mt-6">
                             <a href="https://discord.gg/example" target="_blank" rel="noopener noreferrer" className="bg-indigo-600 text-white font-semibold px-6 py-3 rounded-md hover:bg-indigo-500 transition-colors duration-300">
                                Join Discord
                            </a>
                        </div>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
};

export default App;