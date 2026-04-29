import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
    const socialLinks = [
        { icon: <Twitter size={18} />, label: 'Twitter' },
        { icon: <Facebook size={18} />, label: 'Facebook' },
        { icon: <Instagram size={18} />, label: 'Instagram' },
        { icon: <Linkedin size={18} />, label: 'LinkedIn' },
    ];

    return (
        <footer className="bg-gray-900 py-12 text-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center justify-between md:flex-row">
                    <div className="mb-8 md:mb-0">
                        <div className="flex items-center">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                                <span className="text-xl font-bold text-white">
                                    G
                                </span>
                            </div>
                            <span className="ml-3 text-xl font-bold">
                                GraphicDesign
                                <span className="text-primary">Pro</span>
                            </span>
                        </div>
                        <p className="mt-4 max-w-md text-gray-400">
                            Powerful graphics tools for designers, marketers,
                            and content creators. Create stunning visuals with
                            our intuitive platform.
                        </p>
                    </div>

                    <div className="flex space-x-4">
                        {socialLinks.map((link) => (
                            <a
                                key={link.label}
                                href="#"
                                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 transition duration-300 hover:bg-primary"
                                aria-label={link.label}
                            >
                                {link.icon}
                            </a>
                        ))}
                    </div>
                </div>

                <div className="mt-10 border-t border-gray-800 pt-8 text-center text-gray-400">
                    <p>
                        &copy; {new Date().getFullYear()} GraphicDesignPro. All
                        rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
