import { ArrowRight, Image, Sparkles } from 'lucide-react';

interface Tool {
    id: number;
    title: string;
    description: string;
    icon: React.ReactNode;
    color: string;
}

const ToolsSection = () => {
    const tools: Tool[] = [
        {
            id: 1,
            title: 'Abstract Design',
            description:
                'Create unique abstract compositions with our intuitive editor. Perfect for artistic expressions and creative visuals.',
            icon: <Sparkles className="text-2xl" />,
            color: 'blue',
        },
        {
            id: 2,
            title: 'Photo Editor',
            description:
                'Advanced photo editing with filters, adjustments, and retouching tools for professional results.',
            icon: <Image className="text-2xl" />,
            color: 'green',
        },
        {
            id: 3,
            title: 'Image Background Remover',
            description:
                'Easily remove backgrounds from images with our advanced AI-powered tool. Perfect for product photos and creative projects.',
            icon: <Image className="text-2xl" />,
            color: 'purple',
        },
    ];

    const colorClasses = {
        blue: 'bg-blue-100 text-blue-500',
        green: 'bg-green-100 text-green-500',
        purple: 'bg-purple-100 text-purple-500',
    };

    return (
        <section id="tools" className="bg-light py-20">
            <div className="container mx-auto px-4">
                <div className="mb-16 text-center">
                    <h2 className="text-dark mb-4 text-3xl font-bold md:text-4xl">
                        Powerful Design{' '}
                        <span className="text-primary">Tools</span>
                    </h2>
                    <p className="mx-auto max-w-2xl text-gray-600">
                        Our suite of tools covers everything from abstract
                        graphics to photo editing and background removal.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {tools.map((tool) => (
                        <div
                            key={tool.id}
                            className="tool-card rounded-xl bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl"
                        >
                            <div
                                className={`mb-6 flex h-14 w-14 items-center justify-center rounded-lg ${colorClasses[tool.color as keyof typeof colorClasses]}`}
                            >
                                {tool.icon}
                            </div>
                            <h3 className="text-dark mb-3 text-xl font-bold">
                                {tool.title}
                            </h3>
                            <p className="mb-6 text-gray-600">
                                {tool.description}
                            </p>
                            <div className="group flex cursor-pointer items-center font-medium text-primary">
                                <span>Explore Tool</span>
                                <ArrowRight
                                    className="ml-2 transition-transform group-hover:translate-x-1"
                                    size={16}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ToolsSection;
