import { CheckCircle, Cloud, Smartphone } from 'lucide-react';

const FeaturesSection = () => {
    const features = [
        {
            icon: <Cloud className="text-xl" />,
            title: 'Cloud Storage',
            description: 'Access your projects anywhere',
            color: 'blue',
        },
        {
            icon: <Smartphone className="text-xl" />,
            title: 'Cross-Platform',
            description: 'Works on all devices',
            color: 'purple',
        },
    ];

    const benefits = [
        'Unlimited projects and templates',
        'Export in multiple formats (SVG, PNG, PDF)',
        'Advanced typography controls',
        'Auto-save and version history',
    ];

    const colorClasses = {
        blue: 'bg-blue-100 text-blue-500',
        green: 'bg-green-100 text-green-500',
        purple: 'bg-purple-100 text-purple-500',
    };

    return (
        <section id="features" className="bg-light py-20">
            <div className="container mx-auto px-4">
                <div className="mb-16 text-center">
                    <h2 className="text-dark mb-4 text-3xl font-bold md:text-4xl">
                        Key <span className="text-primary">Features</span>
                    </h2>
                    <p className="mx-auto max-w-2xl text-gray-600">
                        Discover what makes our platform the best choice for
                        designers.
                    </p>
                </div>

                <div className="mb-12 flex flex-col items-center md:flex-row">
                    <div className="mb-10 md:mb-0 md:w-1/2">
                        <div className="rounded-2xl bg-white p-8 shadow-lg">
                            {features.map((feature, index) => (
                                <div
                                    key={index}
                                    className="mb-6 flex last:mb-0"
                                >
                                    <div
                                        className={`mr-4 flex h-12 w-12 items-center justify-center rounded-lg ${
                                            colorClasses[
                                                feature.color as keyof typeof colorClasses
                                            ]
                                        }`}
                                    >
                                        {feature.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-dark text-xl font-bold">
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="md:w-1/2 md:pl-12">
                        <h3 className="text-dark mb-6 text-3xl font-bold">
                            Work Smarter, Not Harder
                        </h3>
                        <p className="mb-6 text-gray-600">
                            Our platform provides everything you need to bring
                            your creative ideas to life. With intuitive tools
                            and powerful features, you can focus on creating
                            amazing designs without the technical hassles.
                        </p>
                        <ul className="space-y-4">
                            {benefits.map((benefit, index) => (
                                <li key={index} className="flex items-center">
                                    <CheckCircle
                                        className="mr-3 text-green-500"
                                        size={20}
                                    />
                                    <span>{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;
