import MainLayout from '@/layouts/main-layout';
import { Head } from '@inertiajs/react';
import {
    Camera,
    Crop,
    Download,
    FileText,
    Move3D,
    Scissors,
    Shuffle,
    SlidersHorizontal,
    Square,
    Upload,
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

// Interface for uploaded files with progress
interface UploadedFile {
    id: string;
    file: File;
    previewUrl: string;
    progress: number;
    status: 'uploading' | 'completed' | 'error';
    processedUrl?: string;
}

const ToolShowing = () => {
    const [activeTool, setActiveTool] = useState<number>(5); // Changed default to Image Background Remover (id: 5)
    const [showUploadArea, setShowUploadArea] = useState<boolean>(false); // Control visibility of upload area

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

    const activeToolData =
        tools.find((tool) => tool.id === activeTool) || tools[4]; // Changed default to Image Background Remover (index: 4)

    // State for image upload
    const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
    const [processedImages, setProcessedImages] = useState<string[]>([]);

    // Handle image upload
    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
            // Show upload area when files are selected
            setShowUploadArea(true);

            const newFiles: UploadedFile[] = [];
            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                const previewUrl = URL.createObjectURL(file);

                newFiles.push({
                    id: `${Date.now()}-${i}`,
                    file,
                    previewUrl,
                    progress: 0,
                    status: 'uploading',
                });
            }

            // Add new files to state
            setUploadedFiles((prev) => [...prev, ...newFiles]);

            // Simulate upload progress
            newFiles.forEach((fileObj, index) => {
                const interval = setInterval(() => {
                    setUploadedFiles((prev) =>
                        prev.map((f) => {
                            if (f.id === fileObj.id) {
                                const newProgress = Math.min(
                                    f.progress + 10,
                                    100,
                                );
                                if (newProgress === 100) {
                                    clearInterval(interval);
                                    // Simulate processing after upload completes
                                    setTimeout(() => {
                                        setUploadedFiles((prevFiles) =>
                                            prevFiles.map((pf) =>
                                                pf.id === fileObj.id
                                                    ? {
                                                          ...pf,
                                                          status: 'completed',
                                                          processedUrl:
                                                              '/placeholder-image.jpg',
                                                      }
                                                    : pf,
                                            ),
                                        );
                                    }, 500);
                                    return {
                                        ...f,
                                        progress: newProgress,
                                        status: 'completed',
                                    };
                                }
                                return { ...f, progress: newProgress };
                            }
                            return f;
                        }),
                    );
                }, 200);
            });
        }
    };

    // Format file size
    const formatFileSize = (bytes: number): string => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    return (
        <MainLayout>
            <Head title="Tool Showcase" />

            {/* Main content area that works with MainLayout */}
            <div className="bg-gray-50">
                <div className="flex">
                    {/* Sidebar */}
                    <aside className="sidebar z-10 min-h-screen w-20 bg-gradient-to-b from-gray-900 to-gray-800 text-white shadow-xl transition-all duration-300 lg:w-64">
                        {/* Logo */}
                        <div className="border-b border-gray-700 p-4">
                            <div className="flex items-center justify-center space-x-3 lg:justify-start">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600">
                                    <Camera className="h-6 w-6 text-white" />
                                </div>
                                <h1 className="hidden text-xl font-bold lg:block">
                                    ImageTools
                                    <span className="text-blue-400">Pro</span>
                                </h1>
                            </div>
                        </div>

                        {/* Tools Navigation */}
                        <nav className="flex-1 overflow-y-auto p-2 lg:p-4">
                            <h2 className="mb-4 hidden text-sm font-semibold text-gray-400 uppercase lg:block">
                                Image Tools
                            </h2>
                            <ul className="space-y-2">
                                {tools.map((tool) => (
                                    <li key={tool.id}>
                                        <button
                                            onClick={() =>
                                                setActiveTool(tool.id)
                                            }
                                            className={`flex w-full items-center rounded-lg p-3 transition-all duration-300 ${
                                                activeTool === tool.id
                                                    ? 'border-l-4 border-blue-500 bg-gradient-to-r from-blue-900/50 to-purple-900/50'
                                                    : 'hover:bg-gray-800'
                                            }`}
                                        >
                                            <div
                                                className={`${tool.color} flex h-10 w-10 items-center justify-center rounded-lg`}
                                            >
                                                {tool.icon}
                                            </div>
                                            <div className="ml-3 hidden text-left lg:block">
                                                <span className="block font-medium">
                                                    {tool.name}
                                                </span>
                                                <p className="text-xs text-gray-400">
                                                    {tool.description}
                                                </p>
                                            </div>
                                            {tool.isActive && (
                                                <div className="ml-auto hidden lg:block">
                                                    <span className="rounded-full bg-blue-500 px-2 py-1 text-xs">
                                                        Active
                                                    </span>
                                                </div>
                                            )}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        {/* User Profile */}
                        <div className="border-t border-gray-700 p-4">
                            <div className="flex items-center justify-center space-x-3 lg:justify-start">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-500">
                                    <span className="font-bold text-white">
                                        JD
                                    </span>
                                </div>
                                <div className="hidden lg:block">
                                    <p className="font-medium">John Doe</p>
                                    <p className="text-xs text-gray-400">
                                        Pro User
                                    </p>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1 overflow-y-auto p-6 lg:p-8">
                        <div className="mx-auto max-w-6xl">
                            {/* Header */}
                            <div className="mb-8">
                                <h1 className="text-3xl font-bold text-gray-900">
                                    Tool Showcase
                                </h1>
                                <p className="mt-2 text-gray-600">
                                    Explore our collection of powerful image
                                    editing tools
                                </p>
                            </div>

                            {/* Active Tool Display */}
                            <div className="mb-8 rounded-xl bg-white p-6 shadow-lg">
                                <div className="flex flex-col items-start justify-between lg:flex-row lg:items-center">
                                    <div className="mb-4 flex items-center lg:mb-0">
                                        <div
                                            className={`${activeToolData.color} mr-4 flex h-16 w-16 items-center justify-center rounded-xl`}
                                        >
                                            {activeToolData.icon}
                                        </div>
                                        <div>
                                            <h2 className="text-2xl font-bold text-gray-900">
                                                {activeToolData.name}
                                            </h2>
                                            <p className="text-gray-600">
                                                {activeToolData.description}
                                            </p>
                                        </div>
                                    </div>
                                    {/* Upload button that shows upload area */}
                                    <button
                                        className="rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
                                        onClick={() => setShowUploadArea(true)}
                                    >
                                        Uploads
                                    </button>
                                </div>
                            </div>

                            {/* Dual Section Image Upload Area - Only shown when showUploadArea is true */}
                            {showUploadArea && (
                                <div className="mb-8 w-full rounded-xl bg-white p-6 shadow-lg">
                                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                                        {/* Uploaded Images Section */}
                                        <div className="border-r border-gray-200 pr-8">
                                            <div className="mb-4 flex items-center justify-between">
                                                <h3 className="text-xl font-bold text-gray-900">
                                                    Original Images
                                                </h3>
                                                <label className="cursor-pointer rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90">
                                                    <Upload className="mr-2 inline h-4 w-4" />
                                                    Add More Images
                                                    <input
                                                        type="file"
                                                        className="hidden"
                                                        multiple
                                                        accept="image/*"
                                                        onChange={
                                                            handleImageUpload
                                                        }
                                                    />
                                                </label>
                                            </div>

                                            <div className="space-y-4">
                                                {uploadedFiles.map(
                                                    (fileObj) => (
                                                        <div
                                                            key={fileObj.id}
                                                            className="rounded-lg border border-gray-200 p-4"
                                                        >
                                                            <div className="flex items-center">
                                                                <div className="flex-shrink-0">
                                                                    <img
                                                                        src={
                                                                            fileObj.previewUrl
                                                                        }
                                                                        alt={
                                                                            fileObj
                                                                                .file
                                                                                .name
                                                                        }
                                                                        className="h-16 w-16 rounded-md object-cover"
                                                                    />
                                                                </div>
                                                                <div className="ml-4 flex-1">
                                                                    <div className="flex justify-between">
                                                                        <h4 className="truncate text-sm font-medium text-gray-900">
                                                                            {
                                                                                fileObj
                                                                                    .file
                                                                                    .name
                                                                            }
                                                                        </h4>
                                                                        <span className="text-sm text-gray-500">
                                                                            {formatFileSize(
                                                                                fileObj
                                                                                    .file
                                                                                    .size,
                                                                            )}
                                                                        </span>
                                                                    </div>
                                                                    <div className="mt-2">
                                                                        <div className="flex h-2 w-full rounded-full bg-gray-200">
                                                                            <div
                                                                                className={`h-2 rounded-full ${
                                                                                    fileObj.status ===
                                                                                    'error'
                                                                                        ? 'bg-red-500'
                                                                                        : 'bg-gradient-to-r from-indigo-500 to-purple-600'
                                                                                }`}
                                                                                style={{
                                                                                    width: `${fileObj.progress}%`,
                                                                                }}
                                                                            ></div>
                                                                        </div>
                                                                        <div className="mt-1 flex justify-between text-xs text-gray-500">
                                                                            <span>
                                                                                {fileObj.status ===
                                                                                'uploading'
                                                                                    ? `Uploading... ${fileObj.progress}%`
                                                                                    : fileObj.status ===
                                                                                        'completed'
                                                                                      ? 'Upload complete'
                                                                                      : 'Error'}
                                                                            </span>
                                                                            <span>
                                                                                {fileObj.progress ===
                                                                                100
                                                                                    ? 'Processing...'
                                                                                    : ''}
                                                                            </span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ),
                                                )}

                                                {uploadedFiles.length === 0 && (
                                                    <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed border-gray-300">
                                                        <div className="text-center">
                                                            <Upload className="mx-auto h-12 w-12 text-gray-400" />
                                                            <p className="mt-2 text-gray-500">
                                                                No images
                                                                uploaded yet
                                                            </p>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Processed Images Section */}
                                        <div className="pl-8">
                                            <div className="mb-4 flex items-center justify-between">
                                                <h3 className="text-xl font-bold text-gray-900">
                                                    Background Removed
                                                </h3>
                                                {processedImages.length > 0 && (
                                                    <button className="rounded-lg bg-gradient-to-r from-green-500 to-teal-600 px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90">
                                                        <Download className="mr-2 inline h-4 w-4" />
                                                        Download All
                                                    </button>
                                                )}
                                            </div>

                                            <div className="space-y-4">
                                                {uploadedFiles
                                                    .filter(
                                                        (f) =>
                                                            f.status ===
                                                            'completed',
                                                    )
                                                    .map((fileObj) => (
                                                        <div
                                                            key={`processed-${fileObj.id}`}
                                                            className="rounded-lg border border-gray-200 p-4"
                                                        >
                                                            <div className="flex items-center">
                                                                <div className="flex-shrink-0">
                                                                    <img
                                                                        src={
                                                                            fileObj.processedUrl ||
                                                                            fileObj.previewUrl
                                                                        }
                                                                        alt={`Processed ${fileObj.file.name}`}
                                                                        className="h-16 w-16 rounded-md object-cover"
                                                                    />
                                                                </div>
                                                                <div className="ml-4 flex-1">
                                                                    <h4 className="truncate text-sm font-medium text-gray-900">
                                                                        {
                                                                            fileObj
                                                                                .file
                                                                                .name
                                                                        }
                                                                    </h4>
                                                                    <p className="mt-1 text-xs text-green-600">
                                                                        Background
                                                                        removed
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}

                                                {uploadedFiles.filter(
                                                    (f) =>
                                                        f.status ===
                                                        'completed',
                                                ).length === 0 && (
                                                    <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed border-gray-300">
                                                        <div className="text-center">
                                                            <Scissors className="mx-auto h-12 w-12 text-gray-400" />
                                                            <p className="mt-2 text-gray-500">
                                                                Processed images
                                                                will appear here
                                                            </p>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </main>
                </div>
            </div>
        </MainLayout>
    );
};

export default ToolShowing;
