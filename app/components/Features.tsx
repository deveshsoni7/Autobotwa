import { Shield, Zap, Users, Lock, Cloud, Smartphone } from 'lucide-react';

const Features = () => {
    const features = [
        {
            icon: Shield,
            title: 'Enterprise Security',
            description: 'Bank-level encryption and advanced security protocols to keep your data safe and compliant.',
            gradient: 'from-blue-500 to-cyan-500',
        },
        {
            icon: Zap,
            title: 'Lightning Fast',
            description: 'Ultra-fast file syncing and sharing with our global CDN infrastructure.',
            gradient: 'from-yellow-500 to-orange-500',
        },
        {
            icon: Users,
            title: 'Team Collaboration',
            description: 'Real-time collaboration tools with comments, mentions, and version control.',
            gradient: 'from-purple-500 to-pink-500',
        },
        {
            icon: Lock,
            title: 'Privacy First',
            description: 'Zero-knowledge encryption ensures only you can access your files.',
            gradient: 'from-green-500 to-emerald-500',
        },
        {
            icon: Cloud,
            title: 'Unlimited Storage',
            description: 'Scale effortlessly with unlimited storage for all your business needs.',
            gradient: 'from-indigo-500 to-purple-500',
        },
        {
            icon: Smartphone,
            title: 'Cross-Platform',
            description: 'Access your files anywhere with native apps for all major platforms.',
            gradient: 'from-pink-500 to-rose-500',
        },
    ];

    return (
        <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-accent-400">
                            Powerful Features
                        </span>
                    </h2>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                        Everything you need to store, sync, and collaborate on your files with complete peace of mind.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <div
                                key={index}
                                className="group glass p-8 rounded-2xl hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary-500/20"
                            >
                                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                    <Icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-2xl font-semibold mb-3 text-white">{feature.title}</h3>
                                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Features;
