import { Eye, Play } from 'lucide-react';

const Hero = () => {
    return (
        <section
            id="home"
            className="gradient-bg pt-24 pb-20 md:pt-32 md:pb-28"
        >
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center md:flex-row">
                    {/* Content */}
                    <div className="mb-12 md:mb-0 md:w-1/2">
                        <h1 className="mb-6 text-4xl font-bold text-white md:text-5xl">
                            Powerful Graphics Tools for{' '}
                            <span className="text-yellow-300">
                                Creative Minds
                            </span>
                        </h1>
                        <p className="mb-8 text-xl text-gray-200">
                            Create stunning visuals with our suite of design
                            tools. Perfect for designers, marketers, and content
                            creators.
                        </p>
                        <div className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
                            <button className="flex items-center justify-center rounded-lg bg-white px-8 py-3 font-semibold text-primary shadow-lg transition duration-300 hover:bg-gray-100">
                                <Play className="mr-2" size={20} />
                                Start Free Trial
                            </button>
                            <button className="flex items-center justify-center rounded-lg border-2 border-white bg-transparent px-8 py-3 font-semibold text-white transition duration-300 hover:bg-white hover:text-primary">
                                <Eye className="mr-2" size={20} />
                                View Demo
                            </button>
                        </div>
                    </div>

                    {/* Visual */}
                    <div className="flex justify-center md:w-1/2">
                        <div className="relative">
                            <div className="absolute -top-6 -left-6 h-64 w-64 animate-pulse rounded-full bg-yellow-400 opacity-70 mix-blend-multiply blur-xl filter"></div>
                            <div className="absolute -right-6 -bottom-6 h-64 w-64 animate-pulse rounded-full bg-purple-400 opacity-70 mix-blend-multiply blur-xl filter delay-1000"></div>

                            <div className="relative rounded-2xl bg-white p-6 shadow-2xl">
                                <div className="mb-4 flex items-center">
                                    <div className="mr-2 h-3 w-3 rounded-full bg-red-500"></div>
                                    <div className="mr-2 h-3 w-3 rounded-full bg-yellow-500"></div>
                                    <div className="mr-2 h-3 w-3 rounded-full bg-green-500"></div>
                                </div>

                                {/* Design Preview */}
                                <div className="mb-4 space-y-3">
                                    <div className="h-4 w-3/4 rounded bg-blue-200"></div>
                                    <div className="h-4 w-1/2 rounded bg-green-200"></div>
                                    <div className="h-4 w-2/3 rounded bg-purple-200"></div>
                                    <div className="h-6 w-full rounded bg-blue-300"></div>
                                    <div className="h-8 w-full rounded bg-gradient-to-r from-blue-400 to-purple-500"></div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex space-x-2">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                                            <span className="font-bold text-blue-500">
                                                P
                                            </span>
                                        </div>
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                                            <span className="font-bold text-green-500">
                                                S
                                            </span>
                                        </div>
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100">
                                            <span className="font-bold text-red-500">
                                                B
                                            </span>
                                        </div>
                                    </div>
                                    <div className="text-sm text-gray-600">
                                        Design in progress...
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
