import { home } from '@/routes';
import { Link } from '@inertiajs/react';
import { type PropsWithChildren } from 'react';

interface AuthLayoutProps {
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: PropsWithChildren<AuthLayoutProps>) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
            <div className="w-full max-w-sm">
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col items-center gap-4">
                        <Link
                            href={home()}
                            className="flex flex-col items-center gap-2 font-medium"
                        >
                            <div className="flex flex-col items-center">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-black">
                                    <span className="text-xl font-bold text-white">
                                        G
                                    </span>
                                </div>
                                <span className="text-dark mt-3 text-xl font-bold">
                                    GraphicDesign
                                    <span className="text-primary">Pro</span>
                                </span>
                            </div>
                            <span className="sr-only">{title}</span>
                        </Link>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
