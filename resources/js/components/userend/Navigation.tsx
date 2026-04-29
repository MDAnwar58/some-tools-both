import { Link } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const Navigation = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isToolsDropdownOpen, setIsToolsDropdownOpen] = useState(false);
    const toolsRef = useRef<HTMLDivElement>(null);
    const toolsButtonRef = useRef<HTMLDivElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const navItems = [
        { label: 'Home', href: '/' },
        { label: 'Tools', href: '#tools', hasDropdown: true },
        { label: 'Projects', href: '/projects' },
        { label: 'Contact Us', href: '/contact' },
    ];

    const toolsDropdownItems = [
        {
            label: 'Abstract Design',
            href: '#abstract-design',
            description: 'Create unique abstract compositions',
            icon: '🔷',
        },
        {
            label: 'Photo Editor',
            href: '#photo-editor',
            description: 'Enhance your images',
            icon: '📷',
        },
        {
            label: 'Background Remover',
            href: '#background-remover',
            description: 'AI-powered removal',
            icon: '✂️',
        },
        {
            label: 'Advanced Level',
            href: '#advanced-level',
            description: 'Professional features',
            icon: '✨',
        },
        {
            label: 'Tool Showcase',
            href: '/tool-showing',
            description: 'Explore all our tools',
            icon: '🛠️',
        },
    ];

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            // Close tools dropdown if click is outside both the button and dropdown
            if (
                toolsRef.current &&
                toolsButtonRef.current &&
                !toolsRef.current.contains(event.target as Node) &&
                !toolsButtonRef.current.contains(event.target as Node)
            ) {
                setIsToolsDropdownOpen(false);
            }

            // Close mobile menu if click is outside
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const scrollToSection = (href: string) => {
        const element = document.querySelector(href);
        if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition =
                elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth',
            });
        }
        setIsMenuOpen(false);
    };

    const toggleToolsDropdown = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsToolsDropdownOpen(!isToolsDropdownOpen);
    };

    const toggleMobileMenu = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav className="fixed z-50 w-full bg-white/90 shadow-md backdrop-blur-md">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between py-4">
                    {/* Logo */}
                    <div className="flex items-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600">
                            <span className="text-xl font-bold text-white">
                                G
                            </span>
                        </div>
                        <span className="text-dark ml-3 text-xl font-bold">
                            GraphicDesign
                            <span className="text-primary">Pro</span>
                        </span>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden space-x-8 md:flex">
                        {navItems.map((item) => (
                            <div key={item.label} className="relative">
                                {item.hasDropdown ? (
                                    <div
                                        ref={toolsButtonRef}
                                        className="text-dark flex cursor-pointer items-center font-medium transition-all duration-300 hover:text-primary"
                                        onClick={toggleToolsDropdown}
                                    >
                                        {item.label}
                                        <svg
                                            className={`ml-1 h-4 w-4 transform transition-transform duration-300 ${isToolsDropdownOpen ? 'rotate-180' : ''}`}
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </div>
                                ) : item.href.startsWith('/') ? (
                                    <Link
                                        href={item.href}
                                        className="text-dark font-medium transition-all duration-300 hover:text-primary"
                                    >
                                        {item.label}
                                    </Link>
                                ) : (
                                    <button
                                        onClick={() =>
                                            scrollToSection(item.href)
                                        }
                                        className="text-dark font-medium transition-all duration-300 hover:text-primary"
                                    >
                                        {item.label}
                                    </button>
                                )}

                                {/* Tools Dropdown */}
                                {item.hasDropdown && isToolsDropdownOpen && (
                                    <div
                                        ref={toolsRef}
                                        className="ring-opacity-5 absolute left-0 mt-2 w-64 origin-top-right rounded-xl bg-white shadow-xl ring-1 ring-black/10 transition-all duration-300 ease-out"
                                    >
                                        <div className="py-2">
                                            {toolsDropdownItems.map(
                                                (dropdownItem) => (
                                                    <button
                                                        key={dropdownItem.label}
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            if (
                                                                dropdownItem.href.startsWith(
                                                                    '/',
                                                                )
                                                            ) {
                                                                // For internal links, use Inertia
                                                                window.location.href =
                                                                    dropdownItem.href;
                                                            } else {
                                                                // For anchor links, scroll
                                                                scrollToSection(
                                                                    dropdownItem.href,
                                                                );
                                                            }
                                                            setIsToolsDropdownOpen(
                                                                false,
                                                            );
                                                        }}
                                                        className="flex w-full items-start px-4 py-3 text-left text-sm text-gray-700 transition-all duration-200 hover:bg-gray-50 hover:text-gray-900"
                                                    >
                                                        <span className="mr-3 text-lg">
                                                            {dropdownItem.icon}
                                                        </span>
                                                        <div>
                                                            <div className="font-medium">
                                                                {
                                                                    dropdownItem.label
                                                                }
                                                            </div>
                                                            <div className="text-xs text-gray-500">
                                                                {
                                                                    dropdownItem.description
                                                                }
                                                            </div>
                                                        </div>
                                                    </button>
                                                ),
                                            )}
                                        </div>
                                        <div className="border-t border-gray-100 px-4 py-3">
                                            <Link
                                                href="/tools-dashboard"
                                                className="block w-full rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-center text-sm font-medium text-white transition-all duration-300 hover:from-indigo-600 hover:to-purple-700"
                                            >
                                                View All Tools
                                            </Link>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <div className="hidden md:block">
                        <button className="rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-2 text-white transition-all duration-300 hover:from-indigo-600 hover:to-purple-700 hover:shadow-lg">
                            Get Started
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden" onClick={toggleMobileMenu}>
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div ref={dropdownRef} className="pb-4 md:hidden">
                        <div className="flex flex-col space-y-4">
                            {navItems.map((item) => (
                                <div key={item.label}>
                                    {item.hasDropdown ? (
                                        <>
                                            <button
                                                onClick={toggleToolsDropdown}
                                                className="text-dark flex w-full items-center justify-between py-2 text-left font-medium hover:text-primary"
                                            >
                                                {item.label}
                                                <svg
                                                    className={`h-4 w-4 transform transition-transform ${isToolsDropdownOpen ? 'rotate-180' : ''}`}
                                                    fill="currentColor"
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </button>
                                            {isToolsDropdownOpen && (
                                                <div className="space-y-2 pl-4">
                                                    {toolsDropdownItems.map(
                                                        (dropdownItem) => (
                                                            <button
                                                                key={
                                                                    dropdownItem.label
                                                                }
                                                                onClick={() => {
                                                                    if (
                                                                        dropdownItem.href.startsWith(
                                                                            '/',
                                                                        )
                                                                    ) {
                                                                        window.location.href =
                                                                            dropdownItem.href;
                                                                    } else {
                                                                        scrollToSection(
                                                                            dropdownItem.href,
                                                                        );
                                                                    }
                                                                    setIsToolsDropdownOpen(
                                                                        false,
                                                                    );
                                                                    setIsMenuOpen(
                                                                        false,
                                                                    );
                                                                }}
                                                                className="text-dark block w-full py-2 text-left font-medium hover:text-primary"
                                                            >
                                                                {
                                                                    dropdownItem.label
                                                                }
                                                            </button>
                                                        ),
                                                    )}
                                                </div>
                                            )}
                                        </>
                                    ) : item.href.startsWith('/') ? (
                                        <Link
                                            href={item.href}
                                            className="text-dark py-2 text-left font-medium hover:text-primary"
                                            onClick={() => setIsMenuOpen(false)}
                                        >
                                            {item.label}
                                        </Link>
                                    ) : (
                                        <button
                                            onClick={() => {
                                                scrollToSection(item.href);
                                                setIsMenuOpen(false);
                                            }}
                                            className="text-dark py-2 text-left font-medium hover:text-primary"
                                        >
                                            {item.label}
                                        </button>
                                    )}
                                </div>
                            ))}
                            <button className="w-full rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-2 text-white transition duration-300 hover:from-indigo-600 hover:to-purple-700">
                                Get Started
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navigation;
