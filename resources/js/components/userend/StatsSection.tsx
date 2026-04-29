import { useEffect, useRef } from 'react';

interface StatItem {
    id: number;
    value: number;
    label: string;
    suffix?: string;
}

const StatsSection = () => {
    const statsRef = useRef<HTMLDivElement>(null);
    const countersRef = useRef<(HTMLDivElement | null)[]>([]);

    const stats: StatItem[] = [
        { id: 1, value: 500, label: 'Tools & Templates' },
        { id: 2, value: 125, label: 'Countries' },
        { id: 3, value: 50, label: 'K+ Active Users', suffix: 'K+' },
        { id: 4, value: 98, label: '% Satisfaction', suffix: '%' },
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        countersRef.current.forEach((counter, index) => {
                            if (counter) {
                                const target = stats[index].value;
                                const suffix = stats[index].suffix || '';
                                const duration = 1500;
                                const step = target / (duration / 16);
                                let current = 0;

                                const updateCounter = () => {
                                    current += step;
                                    if (current < target) {
                                        counter.textContent =
                                            Math.floor(current) + suffix;
                                        requestAnimationFrame(updateCounter);
                                    } else {
                                        counter.textContent = target + suffix;
                                    }
                                };

                                updateCounter();
                            }
                        });
                        observer.disconnect();
                    }
                });
            },
            { threshold: 0.5 },
        );

        if (statsRef.current) {
            observer.observe(statsRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section className="gradient-bg py-16">
            <div className="container mx-auto px-4" ref={statsRef}>
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                    {stats.map((stat, index) => (
                        <div key={stat.id} className="text-center">
                            <div
                                ref={(el) => {
                                    countersRef.current[index] = el;
                                }}
                                className="mb-2 text-4xl font-bold text-white md:text-5xl"
                            >
                                0{stat.suffix || ''}
                            </div>
                            <p className="text-gray-200">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsSection;
