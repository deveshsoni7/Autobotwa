import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const Testimonials = () => {
    const testimonials = [
        {
            name: 'Sarah Johnson',
            role: 'CTO at TechCorp',
            image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
            content: 'CloudSync Pro transformed how our team collaborates. The security features give us peace of mind, and the speed is incredible.',
            rating: 5,
        },
        {
            name: 'Michael Chen',
            role: 'Product Manager at InnovateLabs',
            image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
            content: 'Best cloud storage solution we\'ve used. The interface is intuitive, and the cross-platform support is seamless.',
            rating: 5,
        },
        {
            name: 'Emily Rodriguez',
            role: 'Founder at DesignStudio',
            image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
            content: 'The unlimited storage and lightning-fast sync have been game-changers for our creative team. Highly recommended!',
            rating: 5,
        },
    ];

    return (
        <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 to-slate-950"></div>

            <div className="relative z-10 max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-accent-400">
                            Loved by Teams Worldwide
                        </span>
                    </h2>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                        See what our customers have to say about their experience with CloudSync Pro.
                    </p>
                </div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="glass p-8 rounded-2xl hover:bg-white/15 transition-all duration-300 hover:scale-105 relative"
                        >
                            {/* Quote icon */}
                            <Quote className="absolute top-6 right-6 w-12 h-12 text-primary-500/20" />

                            {/* Rating */}
                            <div className="flex gap-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>

                            {/* Content */}
                            <p className="text-slate-300 mb-6 leading-relaxed italic">
                                &quot;{testimonial.content}&quot;
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-4">
                                <Image
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                    width={48}
                                    height={48}
                                    className="rounded-full ring-2 ring-primary-500/50"
                                />
                                <div>
                                    <div className="font-semibold text-white">{testimonial.name}</div>
                                    <div className="text-sm text-slate-400">{testimonial.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
