import MainLayout from '@/layouts/main-layout';
import { Head } from '@inertiajs/react';
import { useState } from 'react';

// Sample project data - in a real app this would come from the server
const sampleProjects = [
    {
        id: 1,
        title: 'Modern Website Redesign',
        description:
            'Complete redesign of corporate website with modern UI/UX principles',
        image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80',
        category: 'Web Design',
        date: '2025-12-01',
        client: 'TechCorp Inc.',
    },
    {
        id: 2,
        title: 'Mobile App UI Kit',
        description: 'Comprehensive UI kit for finance mobile application',
        image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
        category: 'Mobile Design',
        date: '2025-11-15',
        client: 'FinBank Solutions',
    },
    {
        id: 3,
        title: 'Brand Identity Package',
        description: 'Complete brand identity for eco-friendly startup',
        image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1760&q=80',
        category: 'Branding',
        date: '2025-10-22',
        client: 'GreenLife Co.',
    },
    {
        id: 4,
        title: 'Dashboard Analytics',
        description: 'Data visualization dashboard for SaaS platform',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
        category: 'Web Design',
        date: '2025-09-30',
        client: 'Analytica Pro',
    },
    {
        id: 5,
        title: 'E-commerce Platform',
        description: 'Full e-commerce solution with custom checkout flow',
        image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
        category: 'Web Development',
        date: '2025-08-18',
        client: 'ShopEasy Ltd.',
    },
    {
        id: 6,
        title: 'Social Media Campaign',
        description: 'Creative assets for holiday marketing campaign',
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
        category: 'Marketing',
        date: '2025-07-05',
        client: 'StyleHub',
    },
    {
        id: 7,
        title: 'Logo Design Collection',
        description: 'Set of logo variations for rebranding project',
        image: 'https://images.unsplash.com/photo-1618004652321-13a63e576b80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
        category: 'Branding',
        date: '2025-06-12',
        client: 'NovaTech',
    },
    {
        id: 8,
        title: 'Illustration Series',
        description: 'Custom illustrations for educational platform',
        image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a96fcd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
        category: 'Illustration',
        date: '2025-05-20',
        client: 'EduLearn',
    },
    {
        id: 9,
        title: 'Packaging Design',
        description: 'Sustainable packaging concept for food products',
        image: 'https://images.unsplash.com/photo-1601619126156-2645f195311d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
        category: 'Product Design',
        date: '2025-04-14',
        client: 'Organic Foods Co.',
    },
    {
        id: 10,
        title: 'Infographic Set',
        description: 'Data visualization infographics for annual report',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
        category: 'Graphic Design',
        date: '2025-03-08',
        client: 'Global Stats Inc.',
    },
    {
        id: 11,
        title: 'App Icon Design',
        description: 'Custom app icons for productivity suite',
        image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
        category: 'Mobile Design',
        date: '2025-02-17',
        client: 'Productivity Plus',
    },
    {
        id: 12,
        title: 'Print Ad Campaign',
        description: 'Magazine ads for luxury car brand',
        image: 'https://images.unsplash.com/photo-1533750349081-1f5caa97db7e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
        category: 'Print Design',
        date: '2025-01-25',
        client: 'Luxury Motors',
    },
];

const Projects = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const projectsPerPage = 6;

    // Calculate pagination
    const indexOfLastProject = currentPage * projectsPerPage;
    const indexOfFirstProject = indexOfLastProject - projectsPerPage;
    const currentProjects = sampleProjects.slice(
        indexOfFirstProject,
        indexOfLastProject,
    );
    const totalPages = Math.ceil(sampleProjects.length / projectsPerPage);

    // Handle page change
    const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

    return (
        <MainLayout>
            <Head title="Our Projects" />

            <div className="min-h-screen bg-gray-50 py-12">
                <div className="container mx-auto px-4">
                    {/* Header */}
                    <div className="mb-12 text-center">
                        <h1 className="mb-4 text-4xl font-bold text-gray-900">
                            Our Projects
                        </h1>
                        <p className="mx-auto max-w-2xl text-xl text-gray-600">
                            Explore our portfolio of creative work and
                            successful client collaborations
                        </p>
                    </div>

                    {/* Projects Grid */}
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {currentProjects.map((project) => (
                            <div
                                key={project.id}
                                className="overflow-hidden rounded-xl bg-white shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div className="h-48 overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                                <div className="p-6">
                                    <div className="mb-2 flex items-start justify-between">
                                        <h3 className="text-xl font-bold text-gray-900">
                                            {project.title}
                                        </h3>
                                        <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-800">
                                            {project.category}
                                        </span>
                                    </div>
                                    <p className="mb-4 text-gray-600">
                                        {project.description}
                                    </p>
                                    <div className="flex items-center justify-between text-sm text-gray-500">
                                        <span>{project.client}</span>
                                        <span>
                                            {new Date(
                                                project.date,
                                            ).toLocaleDateString()}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="mt-12 flex justify-center">
                        <nav className="inline-flex rounded-md shadow">
                            <button
                                onClick={() =>
                                    paginate(
                                        currentPage > 1 ? currentPage - 1 : 1,
                                    )
                                }
                                disabled={currentPage === 1}
                                className={`rounded-l-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium ${
                                    currentPage === 1
                                        ? 'cursor-not-allowed text-gray-300'
                                        : 'text-gray-700 hover:bg-gray-50'
                                }`}
                            >
                                Previous
                            </button>

                            {[...Array(totalPages)].map((_, i) => (
                                <button
                                    key={i + 1}
                                    onClick={() => paginate(i + 1)}
                                    className={`border-t border-b border-gray-300 px-4 py-2 text-sm font-medium ${
                                        currentPage === i + 1
                                            ? 'z-10 border-indigo-500 bg-indigo-50 text-indigo-600'
                                            : 'bg-white text-gray-700 hover:bg-gray-50'
                                    }`}
                                >
                                    {i + 1}
                                </button>
                            ))}

                            <button
                                onClick={() =>
                                    paginate(
                                        currentPage < totalPages
                                            ? currentPage + 1
                                            : totalPages,
                                    )
                                }
                                disabled={currentPage === totalPages}
                                className={`rounded-r-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium ${
                                    currentPage === totalPages
                                        ? 'cursor-not-allowed text-gray-300'
                                        : 'text-gray-700 hover:bg-gray-50'
                                }`}
                            >
                                Next
                            </button>
                        </nav>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default Projects;
