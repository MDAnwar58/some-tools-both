import MainLayout from '@/layouts/main-layout';
import { Head, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { useRef, useState } from 'react';

const Contact = () => {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        post(route('contact.store'), {
            onSuccess: () => {
                setSuccessMessage(
                    'Thank you for your message. We will get back to you soon!',
                );
                reset();
                setIsSubmitting(false);
            },
            onError: () => {
                setIsSubmitting(false);
            },
        });
    };

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5,
            },
        },
    };

    return (
        <MainLayout>
            <Head title="Contact Us" />
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                        className="mb-16 text-center"
                    >
                        <motion.h1
                            variants={itemVariants}
                            className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl"
                        >
                            Get in{' '}
                            <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
                                Touch
                            </span>
                        </motion.h1>
                        <motion.p
                            variants={itemVariants}
                            className="mx-auto max-w-2xl text-xl text-gray-600"
                        >
                            Have questions or feedback? We'd love to hear from
                            you. Our team is ready to assist you.
                        </motion.p>
                    </motion.div>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                        {/* Contact Information */}
                        <div>
                            <motion.div
                                initial={{ x: -50, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ duration: 0.5 }}
                                className="rounded-2xl bg-white p-8 shadow-xl"
                            >
                                <h2 className="mb-8 text-3xl font-bold text-gray-900">
                                    Contact Information
                                </h2>

                                <div className="space-y-8">
                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        className="group flex items-start"
                                    >
                                        <div className="flex-shrink-0 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 p-4 text-white">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-6 w-6"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                                />
                                            </svg>
                                        </div>
                                        <div className="ml-6">
                                            <h3 className="text-lg font-semibold text-gray-900 transition-colors group-hover:text-indigo-600">
                                                Phone
                                            </h3>
                                            <p className="mt-1 text-gray-600">
                                                +1 (555) 123-4567
                                            </p>
                                            <p className="mt-1 text-sm text-gray-500">
                                                Mon-Fri from 8am to 5pm
                                            </p>
                                        </div>
                                    </motion.div>

                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        className="group flex items-start"
                                    >
                                        <div className="flex-shrink-0 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 p-4 text-white">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-6 w-6"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                                />
                                            </svg>
                                        </div>
                                        <div className="ml-6">
                                            <h3 className="text-lg font-semibold text-gray-900 transition-colors group-hover:text-indigo-600">
                                                Email
                                            </h3>
                                            <p className="mt-1 text-gray-600">
                                                support@graphicdesignpro.com
                                            </p>
                                            <p className="mt-1 text-sm text-gray-500">
                                                We'll respond within 24 hours
                                            </p>
                                        </div>
                                    </motion.div>

                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        className="group flex items-start"
                                    >
                                        <div className="flex-shrink-0 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 p-4 text-white">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-6 w-6"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                                />
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                                />
                                            </svg>
                                        </div>
                                        <div className="ml-6">
                                            <h3 className="text-lg font-semibold text-gray-900 transition-colors group-hover:text-indigo-600">
                                                Office
                                            </h3>
                                            <p className="mt-1 text-gray-600">
                                                123 Design Street
                                            </p>
                                            <p className="text-gray-600">
                                                Creative City, CC 12345
                                            </p>
                                            <p className="mt-1 text-sm text-gray-500">
                                                United States
                                            </p>
                                        </div>
                                    </motion.div>
                                </div>

                                <div className="mt-12">
                                    <h3 className="mb-6 text-xl font-semibold text-gray-900">
                                        Business Hours
                                    </h3>
                                    <div className="rounded-xl bg-gray-50 p-6">
                                        <ul className="space-y-4">
                                            <li className="flex items-center justify-between">
                                                <span className="font-medium text-gray-700">
                                                    Monday - Friday
                                                </span>
                                                <span className="text-gray-600">
                                                    9:00 AM - 6:00 PM
                                                </span>
                                            </li>
                                            <li className="flex items-center justify-between">
                                                <span className="font-medium text-gray-700">
                                                    Saturday
                                                </span>
                                                <span className="text-gray-600">
                                                    10:00 AM - 4:00 PM
                                                </span>
                                            </li>
                                            <li className="flex items-center justify-between">
                                                <span className="font-medium text-gray-700">
                                                    Sunday
                                                </span>
                                                <span className="text-gray-600">
                                                    Closed
                                                </span>
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="mt-10">
                                    <h3 className="mb-6 text-xl font-semibold text-gray-900">
                                        Follow Us
                                    </h3>
                                    <div className="flex space-x-4">
                                        <a
                                            href="#"
                                            className="rounded-full bg-gray-100 p-3 transition-colors hover:bg-indigo-100"
                                        >
                                            <svg
                                                className="h-5 w-5 text-gray-700"
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                                            </svg>
                                        </a>
                                        <a
                                            href="#"
                                            className="rounded-full bg-gray-100 p-3 transition-colors hover:bg-indigo-100"
                                        >
                                            <svg
                                                className="h-5 w-5 text-gray-700"
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                            </svg>
                                        </a>
                                        <a
                                            href="#"
                                            className="rounded-full bg-gray-100 p-3 transition-colors hover:bg-indigo-100"
                                        >
                                            <svg
                                                className="h-5 w-5 text-gray-700"
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Contact Form */}
                        <div>
                            <motion.div
                                initial={{ x: 50, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ duration: 0.5 }}
                                className="rounded-2xl bg-white p-8 shadow-xl"
                            >
                                <h2 className="mb-8 text-3xl font-bold text-gray-900">
                                    Send us a Message
                                </h2>

                                {successMessage && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mb-8 rounded-xl border border-green-200 bg-gradient-to-r from-green-50 to-emerald-50 p-6"
                                    >
                                        <div className="flex">
                                            <div className="flex-shrink-0">
                                                <svg
                                                    className="h-6 w-6 text-green-500"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                                    />
                                                </svg>
                                            </div>
                                            <div className="ml-4">
                                                <h3 className="text-lg font-medium text-green-800">
                                                    Message Sent Successfully!
                                                </h3>
                                                <p className="mt-1 text-green-700">
                                                    {successMessage}
                                                </p>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                <form ref={formRef} onSubmit={handleSubmit}>
                                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                        <motion.div variants={itemVariants}>
                                            <label
                                                htmlFor="name"
                                                className="mb-2 block text-sm font-medium text-gray-700"
                                            >
                                                Name
                                            </label>
                                            <div className="relative">
                                                <input
                                                    type="text"
                                                    id="name"
                                                    value={data.name}
                                                    onChange={(e) =>
                                                        setData(
                                                            'name',
                                                            e.target.value,
                                                        )
                                                    }
                                                    className={`w-full rounded-xl border ${
                                                        errors.name
                                                            ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                                                            : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-500'
                                                    } px-4 py-3 shadow-sm focus:ring-2 focus:outline-none`}
                                                    placeholder="Your name"
                                                />
                                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                                                    <svg
                                                        className="h-5 w-5 text-gray-400"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        viewBox="0 0 20 20"
                                                        fill="currentColor"
                                                    >
                                                        <path
                                                            fillRule="evenodd"
                                                            d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                                                            clipRule="evenodd"
                                                        />
                                                    </svg>
                                                </div>
                                            </div>
                                            {errors.name && (
                                                <p className="mt-2 flex items-center text-sm text-red-600">
                                                    <svg
                                                        className="mr-1 h-4 w-4"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        viewBox="0 0 20 20"
                                                        fill="currentColor"
                                                    >
                                                        <path
                                                            fillRule="evenodd"
                                                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                                                            clipRule="evenodd"
                                                        />
                                                    </svg>
                                                    {errors.name}
                                                </p>
                                            )}
                                        </motion.div>

                                        <motion.div variants={itemVariants}>
                                            <label
                                                htmlFor="email"
                                                className="mb-2 block text-sm font-medium text-gray-700"
                                            >
                                                Email
                                            </label>
                                            <div className="relative">
                                                <input
                                                    type="email"
                                                    id="email"
                                                    value={data.email}
                                                    onChange={(e) =>
                                                        setData(
                                                            'email',
                                                            e.target.value,
                                                        )
                                                    }
                                                    className={`w-full rounded-xl border ${
                                                        errors.email
                                                            ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                                                            : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-500'
                                                    } px-4 py-3 shadow-sm focus:ring-2 focus:outline-none`}
                                                    placeholder="your.email@example.com"
                                                />
                                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                                                    <svg
                                                        className="h-5 w-5 text-gray-400"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        viewBox="0 0 20 20"
                                                        fill="currentColor"
                                                    >
                                                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                                    </svg>
                                                </div>
                                            </div>
                                            {errors.email && (
                                                <p className="mt-2 flex items-center text-sm text-red-600">
                                                    <svg
                                                        className="mr-1 h-4 w-4"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        viewBox="0 0 20 20"
                                                        fill="currentColor"
                                                    >
                                                        <path
                                                            fillRule="evenodd"
                                                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                                                            clipRule="evenodd"
                                                        />
                                                    </svg>
                                                    {errors.email}
                                                </p>
                                            )}
                                        </motion.div>
                                    </div>

                                    <motion.div
                                        variants={itemVariants}
                                        className="mt-6"
                                    >
                                        <label
                                            htmlFor="subject"
                                            className="mb-2 block text-sm font-medium text-gray-700"
                                        >
                                            Subject
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                id="subject"
                                                value={data.subject}
                                                onChange={(e) =>
                                                    setData(
                                                        'subject',
                                                        e.target.value,
                                                    )
                                                }
                                                className={`w-full rounded-xl border ${
                                                    errors.subject
                                                        ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                                                        : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-500'
                                                } px-4 py-3 shadow-sm focus:ring-2 focus:outline-none`}
                                                placeholder="What is this regarding?"
                                            />
                                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                                                <svg
                                                    className="h-5 w-5 text-gray-400"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </div>
                                        </div>
                                        {errors.subject && (
                                            <p className="mt-2 flex items-center text-sm text-red-600">
                                                <svg
                                                    className="mr-1 h-4 w-4"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                                {errors.subject}
                                            </p>
                                        )}
                                    </motion.div>

                                    <motion.div
                                        variants={itemVariants}
                                        className="mt-6"
                                    >
                                        <label
                                            htmlFor="message"
                                            className="mb-2 block text-sm font-medium text-gray-700"
                                        >
                                            Message
                                        </label>
                                        <div className="relative">
                                            <textarea
                                                id="message"
                                                rows={5}
                                                value={data.message}
                                                onChange={(e) =>
                                                    setData(
                                                        'message',
                                                        e.target.value,
                                                    )
                                                }
                                                className={`w-full rounded-xl border ${
                                                    errors.message
                                                        ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                                                        : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-500'
                                                } px-4 py-3 shadow-sm focus:ring-2 focus:outline-none`}
                                                placeholder="Your message here..."
                                            ></textarea>
                                            <div className="pointer-events-none absolute right-3 bottom-3">
                                                <svg
                                                    className="h-5 w-5 text-gray-400"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zM7 8H5v2h2V8zm2 0h2v2H9V8zm6 0h-2v2h2V8z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </div>
                                        </div>
                                        {errors.message && (
                                            <p className="mt-2 flex items-center text-sm text-red-600">
                                                <svg
                                                    className="mr-1 h-4 w-4"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                                {errors.message}
                                            </p>
                                        )}
                                    </motion.div>

                                    <motion.div
                                        variants={itemVariants}
                                        className="mt-8"
                                    >
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full transform rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-4 text-base font-medium text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:from-indigo-600 hover:to-purple-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none disabled:opacity-70"
                                        >
                                            <div className="flex items-center justify-center">
                                                {isSubmitting ? (
                                                    <>
                                                        <svg
                                                            className="mr-3 -ml-1 h-5 w-5 animate-spin text-white"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            fill="none"
                                                            viewBox="0 0 24 24"
                                                        >
                                                            <circle
                                                                className="opacity-25"
                                                                cx="12"
                                                                cy="12"
                                                                r="10"
                                                                stroke="currentColor"
                                                                strokeWidth="4"
                                                            ></circle>
                                                            <path
                                                                className="opacity-75"
                                                                fill="currentColor"
                                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                            ></path>
                                                        </svg>
                                                        Sending...
                                                    </>
                                                ) : (
                                                    <>
                                                        <svg
                                                            className="mr-2 h-5 w-5"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            viewBox="0 0 20 20"
                                                            fill="currentColor"
                                                        >
                                                            <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                                                        </svg>
                                                        Send Message
                                                    </>
                                                )}
                                            </div>
                                        </button>
                                    </motion.div>
                                </form>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default Contact;
