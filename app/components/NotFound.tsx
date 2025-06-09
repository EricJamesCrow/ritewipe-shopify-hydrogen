import {Link} from '@remix-run/react';

export default function NotFound({ status, message}: { status: number, message: string }) {
    return (
    <main className="mx-auto flex w-full max-w-7xl flex-auto flex-col justify-center px-6 py-24 sm:py-64 lg:px-8">
        <div className="text-center">
            <p className="text-base font-semibold leading-8 text-ritewipe-primary font-helvetica">{status}</p>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-ritewipe-secondary sm:text-5xl font-helvetica">Page not found</h1>
            <p className="mt-6 text-base leading-7 text-ritewipe-secondary font-montserrat">Sorry, we couldn't find the page you're looking for.</p>
            <div className="mt-10">
                <Link 
                    prefetch='intent' 
                    to="/" 
                    className="inline-flex items-center gap-2 rounded-lg bg-ritewipe-primary px-6 py-3 text-sm font-semibold text-ritewipe-white hover:bg-ritewipe-accent-1 transition-colors duration-200 font-helvetica"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to home
                </Link>
            </div>
            <div className="mt-8">
                <p className="text-sm text-ritewipe-secondary font-montserrat">
                    Need help? <Link to="/contact" className="text-ritewipe-primary hover:text-ritewipe-accent-1 font-semibold transition-colors duration-200">Contact us</Link>
                </p>
            </div>
        </div>
    </main>
    )
}