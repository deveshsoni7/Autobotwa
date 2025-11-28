import { Github, Twitter, Linkedin, Mail, Cloud } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        Product: ['Features', 'Pricing', 'Security', 'Roadmap', 'Changelog'],
        Company: ['About Us', 'Careers', 'Blog', 'Press Kit', 'Partners'],
        Resources: ['Documentation', 'API Reference', 'Community', 'Support', 'Status'],
        Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR', 'Compliance'],
    };

    const socialLinks = [
        { icon: Twitter, href: '#', label: 'Twitter' },
        { icon: Github, href: '#', label: 'GitHub' },
        { icon: Linkedin, href: '#', label: 'LinkedIn' },
        { icon: Mail, href: '#', label: 'Email' },
    ];

    return (
        <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Main footer content */}
                <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
                    {/* Brand column */}
                    <div className="col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                                <Cloud className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-2xl font-bold gradient-primary bg-clip-text text-transparent">
                                CloudSync Pro
                            </span>
                        </div>
                        <p className="text-slate-400 mb-6 max-w-sm">
                            Secure cloud storage and seamless collaboration for modern teams. Store, sync, and share with confidence.
                        </p>
                        {/* Social links */}
                        <div className="flex gap-4">
                            {socialLinks.map((social, index) => {
                                const Icon = social.icon;
                                return (
                                    <a
                                        key={index}
                                        href={social.href}
                                        aria-label={social.label}
                                        className="w-10 h-10 rounded-lg glass flex items-center justify-center hover:bg-white/20 transition-all duration-300 hover:scale-110"
                                    >
                                        <Icon className="w-5 h-5 text-slate-400" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Links columns */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h3 className="font-semibold text-white mb-4">{category}</h3>
                            <ul className="space-y-3">
                                {links.map((link, index) => (
                                    <li key={index}>
                                        <a
                                            href="#"
                                            className="text-slate-400 hover:text-primary-400 transition-colors duration-200"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="pt-8 border-t border-slate-800">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-slate-400 text-sm">
                            © {currentYear} CloudSync Pro. All rights reserved.
                        </p>
                        <div className="flex gap-6 text-sm">
                            <a href="#" className="text-slate-400 hover:text-primary-400 transition-colors">
                                Privacy
                            </a>
                            <a href="#" className="text-slate-400 hover:text-primary-400 transition-colors">
                                Terms
                            </a>
                            <a href="#" className="text-slate-400 hover:text-primary-400 transition-colors">
                                Cookies
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
