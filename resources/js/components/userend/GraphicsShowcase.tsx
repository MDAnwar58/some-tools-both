import { Eye, Images } from 'lucide-react';
import { useState } from 'react';

interface GraphicItem {
    id: number;
    title: string;
    author: string;
    gradient: string;
}

const GraphicsShowcase = () => {
    const [hoveredItem, setHoveredItem] = useState<number | null>(null);

    const graphics: GraphicItem[] = [
        {
            id: 1,
            title: 'Abstract Art',
            author: 'Sarah Design',
            gradient: 'from-blue-400 to-purple-600',
        },
        {
            id: 2,
            title: 'Modern Logo',
            author: 'Mark Studio',
            gradient: 'from-green-400 to-blue-500',
        },
        {
            id: 3,
            title: 'Brand Identity',
            author: 'Creative Agency',
            gradient: 'from-yellow-400 to-red-500',
        },
        {
            id: 4,
            title: 'UI Design',
            author: 'Tech Designs',
            gradient: 'from-pink-500 to-orange-400',
        },
    ];

    return (
        <section id="graphics" className="bg-white py-20">
            <div className="container mx-auto px-4">
                <div className="mb-16 text-center">
                    <h2 className="text-dark mb-4 text-3xl font-bold md:text-4xl">
                        Featured <span className="text-primary">Graphics</span>
                    </h2>
                    <p className="mx-auto max-w-2xl text-gray-600">
                        Browse through stunning graphics created by our
                        community using our tools.
                    </p>
                </div>

                <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {graphics.map((graphic) => (
                        <div
                            key={graphic.id}
                            className="graphic-item relative h-64 cursor-pointer overflow-hidden rounded-xl shadow-lg"
                            onMouseEnter={() => setHoveredItem(graphic.id)}
                            onMouseLeave={() => setHoveredItem(null)}
                        >
                            <div
                                className={`absolute inset-0 bg-gradient-to-br ${graphic.gradient}`}
                            ></div>

                            <div
                                className={`graphic-overlay bg-opacity-70 absolute inset-0 flex items-center justify-center bg-black transition-all duration-300 ${
                                    hoveredItem === graphic.id
                                        ? 'opacity-100'
                                        : 'opacity-0'
                                }`}
                            >
                                <button className="text-dark flex items-center rounded-lg bg-white px-4 py-2 font-medium">
                                    <Eye className="mr-2" size={16} />
                                    View Details
                                </button>
                            </div>

                            <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-white">
                                <h4 className="font-bold">{graphic.title}</h4>
                                <p className="text-sm opacity-90">
                                    By: {graphic.author}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center">
                    <button className="mx-auto flex items-center justify-center rounded-lg bg-primary px-8 py-3 font-semibold text-white transition duration-300 hover:bg-indigo-700">
                        <Images className="mr-2" size={20} />
                        Browse Gallery
                    </button>
                </div>
            </div>
        </section>
    );
};

export default GraphicsShowcase;
