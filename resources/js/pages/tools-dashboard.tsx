import MainLayout from '@/layouts/main-layout';
import { Head } from '@inertiajs/react';
import {
    Crop,
    FileText,
    Move3D,
    Scissors,
    Shuffle,
    SlidersHorizontal,
    Square,
    Wand2,
} from 'lucide-react';
import { useState } from 'react';

interface Tool {
    id: number;
    name: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    isActive?: boolean;
    lastUsed?: boolean;
}

const ToolsDashboard = () => {
    const [activeTool, setActiveTool] = useState<number>(5); // Changed default to Image Background Remover (id: 5)

    const tools: Tool[] = [
        {
            id: 1,
            name: 'Enhancer Pro',
            description: 'AI-powered enhancement',
            icon: <Wand2 className="h-5 w-5" />,
            color: 'bg-gradient-to-r from-fuchsia-500 to-pink-600',
            isActive: true,
            lastUsed: true,
        },
        {
            id: 2,
            name: 'Smart Crop',
            description: 'Auto-cropping tool',
            icon: <Crop className="h-5 w-5" />,
            color: 'bg-blue-600',
        },
        {
            id: 3,
            name: 'Color Adjust',
            description: 'Color correction',
            icon: <SlidersHorizontal className="h-5 w-5" />,
            color: 'bg-purple-600',
        },
        {
            id: 4,
            name: 'Frame Studio',
            description: 'Add frames & borders',
            icon: <Square className="h-5 w-5" />,
            color: 'bg-green-600',
        },
        {
            id: 5,
            name: 'Image Background Remover',
            description: 'AI background removal',
            icon: <Scissors className="h-5 w-5" />,
            color: 'bg-red-600',
        },
        {
            id: 6,
            name: 'Format Converter',
            description: 'Convert to any format',
            icon: <FileText className="h-5 w-5" />,
            color: 'bg-yellow-600',
        },
        {
            id: 7,
            name: 'Filters Gallery',
            description: '100+ professional filters',
            icon: <Shuffle className="h-5 w-5" />,
            color: 'bg-indigo-600',
        },
        {
            id: 8,
            name: 'Vectorizer',
            description: 'Convert to vector',
            icon: <Move3D className="h-5 w-5" />,
            color: 'bg-pink-600',
        },
    ];

    return (
        <MainLayout>
            <Head title="Advanced Image Tools Dashboard" />

            {/* Main content area that works with MainLayout */}
            <div className="bg-gray-50">
                <div className="flex">
                    {/* Main Content */}
                    <main className="flex-1 overflow-y-auto p-6 lg:p-8">
                        <div className="mx-auto max-w-6xl">
                            {/* Header */}
                            <div className="mb-8">
                                <h1 className="text-3xl font-bold text-gray-900">
                                    Advanced Image Tools
                                </h1>
                                <p className="mt-2 text-gray-600">
                                    Professional image editing suite with
                                    AI-powered features
                                </p>
                            </div>

                            {/* Tools Grid */}
                            <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {tools.map((tool) => (
                                    <div
                                        key={tool.id}
                                        className="tool-card cursor-pointer rounded-xl bg-white p-6 shadow-md transition-all duration-300 hover:shadow-lg"
                                        onClick={() => setActiveTool(tool.id)}
                                    >
                                        <div className="flex items-start">
                                            <div
                                                className={`${tool.color} mr-4 flex h-12 w-12 items-center justify-center rounded-lg`}
                                            >
                                                {tool.icon}
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-bold text-gray-900">
                                                    {tool.name}
                                                </h3>
                                                <p className="mt-1 text-sm text-gray-600">
                                                    {tool.description}
                                                </p>
                                            </div>
                                        </div>
                                        {tool.lastUsed && (
                                            <span className="mt-4 inline-block rounded-full bg-blue-100 px-2 py-1 text-xs text-blue-800">
                                                Last Used
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>

                            {/* Recent Activity */}
                            <div className="rounded-xl bg-white p-6 shadow-lg">
                                <h2 className="mb-4 text-xl font-bold text-gray-900">
                                    Recent Activity
                                </h2>
                                <div className="space-y-4">
                                    <div className="flex items-center rounded-lg bg-gray-50 p-4">
                                        <div className="mr-4 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                                            <Wand2 className="h-5 w-5 text-blue-600" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-medium text-gray-900">
                                                Enhanced product photos
                                            </h3>
                                            <p className="text-sm text-gray-600">
                                                2 hours ago • 15 images
                                                processed
                                            </p>
                                        </div>
                                        <span className="text-sm font-medium text-green-600">
                                            Completed
                                        </span>
                                    </div>

                                    <div className="flex items-center rounded-lg bg-gray-50 p-4">
                                        <div className="mr-4 flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100">
                                            <Scissors className="h-5 w-5 text-purple-600" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-medium text-gray-900">
                                                Removed backgrounds
                                            </h3>
                                            <p className="text-sm text-gray-600">
                                                Yesterday • 8 images processed
                                            </p>
                                        </div>
                                        <span className="text-sm font-medium text-green-600">
                                            Completed
                                        </span>
                                    </div>

                                    <div className="flex items-center rounded-lg bg-gray-50 p-4">
                                        <div className="mr-4 flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
                                            <Crop className="h-5 w-5 text-green-600" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-medium text-gray-900">
                                                Cropped profile pictures
                                            </h3>
                                            <p className="text-sm text-gray-600">
                                                Dec 18, 2025 • 24 images
                                                processed
                                            </p>
                                        </div>
                                        <span className="text-sm font-medium text-green-600">
                                            Completed
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </MainLayout>
    );
};

export default ToolsDashboard;
