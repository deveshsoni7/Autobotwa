import { Check, Sparkles } from 'lucide-react';

const Pricing = () => {
    const plans = [
        {
            name: 'Starter',
            price: '9',
            period: 'month',
            description: 'Perfect for individuals and small teams',
            features: [
                '100 GB Storage',
                'Up to 5 Team Members',
                'Basic Security Features',
                'Email Support',
                'Mobile & Desktop Apps',
                'File Version History (30 days)',
            ],
            popular: false,
            gradient: 'from-slate-700 to-slate-800',
        },
        {
            name: 'Pro',
            price: '29',
            period: 'month',
            description: 'Best for growing businesses',
            features: [
                'Unlimited Storage',
                'Unlimited Team Members',
                'Advanced Security & Encryption',
                'Priority 24/7 Support',
                'All Platform Apps',
                'Unlimited Version History',
                'Advanced Collaboration Tools',
                'Custom Branding',
            ],
            popular: true,
            gradient: 'from-primary-600 to-accent-600',
        },
        {
            name: 'Enterprise',
            price: '99',
            period: 'month',
            description: 'For large organizations',
            features: [
                'Unlimited Everything',
                'Dedicated Account Manager',
                'Enterprise-Grade Security',
                'SLA Guarantee',
                'Custom Integrations',
                'Advanced Admin Controls',
                'Compliance Support',
                'On-Premise Deployment Option',
            ],
            popular: false,
            gradient: 'from-slate-700 to-slate-800',
        },
    ];

    return (
        <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-accent-400">
                            Simple, Transparent Pricing
                        </span>
                    </h2>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                        Choose the perfect plan for your needs. All plans include a 14-day free trial.
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative glass p-8 rounded-2xl transition-all duration-300 hover:scale-105 ${plan.popular ? 'ring-2 ring-primary-500 shadow-2xl shadow-primary-500/30' : ''
                                }`}
                        >
                            {/* Popular badge */}
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                    <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full text-sm font-semibold">
                                        <Sparkles className="w-4 h-4" />
                                        Most Popular
                                    </div>
                                </div>
                            )}

                            {/* Plan header */}
                            <div className="text-center mb-8">
                                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                                <p className="text-slate-400 mb-6">{plan.description}</p>
                                <div className="flex items-baseline justify-center gap-2">
                                    <span className="text-5xl font-bold gradient-primary bg-clip-text text-transparent">
                                        ${plan.price}
                                    </span>
                                    <span className="text-slate-400">/{plan.period}</span>
                                </div>
                            </div>

                            {/* Features list */}
                            <ul className="space-y-4 mb-8">
                                {plan.features.map((feature, featureIndex) => (
                                    <li key={featureIndex} className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-300">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* CTA button */}
                            <button
                                className={`w-full py-4 rounded-lg font-semibold transition-all duration-300 ${plan.popular
                                        ? 'bg-gradient-to-r from-primary-500 to-accent-500 hover:shadow-2xl hover:shadow-primary-500/50 hover:scale-105'
                                        : 'glass hover:bg-white/20'
                                    }`}
                            >
                                Get Started
                            </button>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="text-center mt-16">
                    <p className="text-slate-400">
                        Need a custom plan?{' '}
                        <a href="#contact" className="text-primary-400 hover:text-primary-300 font-semibold">
                            Contact our sales team
                        </a>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
