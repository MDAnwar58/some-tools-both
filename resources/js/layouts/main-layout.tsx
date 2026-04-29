import Footer from '@/components/userend/Footer';
import Navigation from '@/components/userend/Navigation';
import { usePage } from '@inertiajs/react';

// Fix: Change "chidren" to "children"
function MainLayout({ children }: { children: React.ReactNode }) {
    const { component } = usePage();

    // Hide footer on tools-dashboard, tool-showing and contact pages
    const shouldShowFooter =
        component !== 'tools-dashboard' &&
        component !== 'contact' &&
        component !== 'tool-showing';

    return (
        <div className="flex min-h-screen flex-col">
            <Navigation />
            <main className="flex-grow pt-16">{children}</main>
            {shouldShowFooter && <Footer />}
        </div>
    );
}

export default MainLayout;
