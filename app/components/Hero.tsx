'use client';

import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-bg pt-16">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-float"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in">
                    <Sparkles className="w-4 h-4 text-accent-400" />
                    <span className="text-sm font-medium">Trusted by 50,000+ teams worldwide</span>
                </div>

                {/* Main heading */}
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-primary-200 to-accent-300">
                        Secure Cloud Storage
                    </span>
                    <br />
                    <span className="text-white">
                        Built for Modern Teams
                    </span>
                </h1>

                {/* Subtext */}
                <p className="text-xl sm:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
                    Store, sync, and share your files effortlessly. CloudSync Pro delivers enterprise-grade security with consumer-friendly simplicity.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
                    <button className="group px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-primary-500/50 transition-all duration-300 hover:scale-105 flex items-center gap-2">
                        Start Free Trial
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button className="px-8 py-4 glass rounded-lg font-semibold text-lg hover:bg-white/20 transition-all duration-300">
                        Watch Demo
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-8 mt-20 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.6s' }}>
                    <div className="glass p-6 rounded-xl">
                        <div className="text-3xl font-bold gradient-primary bg-clip-text text-transparent">99.9%</div>
                        <div className="text-slate-400 mt-2">Uptime SLA</div>
                    </div>
                    <div className="glass p-6 rounded-xl">
                        <div className="text-3xl font-bold gradient-primary bg-clip-text text-transparent">50K+</div>
                        <div className="text-slate-400 mt-2">Active Users</div>
                    </div>
                    <div className="glass p-6 rounded-xl">
                        <div className="text-3xl font-bold gradient-primary bg-clip-text text-transparent">5PB</div>
                        <div className="text-slate-400 mt-2">Data Stored</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
