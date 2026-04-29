import CTASection from '@/components/userend/CTASection';
import FeaturesSection from '@/components/userend/FeaturesSection';
import GraphicsShowcase from '@/components/userend/GraphicsShowcase';
import Hero from '@/components/userend/Hero';
import StatsSection from '@/components/userend/StatsSection';
import ToolsSection from '@/components/userend/ToolsSection';
import MainLayout from '@/layouts/main-layout';

export default function Home() {
    return (
        <MainLayout>
            <Hero />
            <ToolsSection />
            <GraphicsShowcase />
            <StatsSection />
            <FeaturesSection />
            <CTASection />
        </MainLayout>
    );
}
