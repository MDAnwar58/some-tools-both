import { Rocket } from 'lucide-react';

const CTASection = () => {
    return (
        <section className="bg-dark py-20">
            <div className="container mx-auto px-4 text-center">
                <h2 className="mb-6 text-3xl font-bold text-white md:text-4xl">
                    Ready to Create Amazing Graphics?
                </h2>
                <p className="mx-auto mb-10 max-w-2xl text-gray-300">
                    Join thousands of designers and creators who are already
                    using our tools to bring their ideas to life.
                </p>
                <button className="mx-auto flex items-center justify-center rounded-lg bg-primary px-10 py-4 text-lg font-semibold text-white shadow-lg transition duration-300 hover:bg-indigo-700">
                    <Rocket className="mr-2" size={20} />
                    Start Your Free Trial Now
                </button>
            </div>
        </section>
    );
};

export default CTASection;
