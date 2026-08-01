'use client';

export function Footer() {
    return (
        <footer className="bg-surface-container-lowest w-full py-12 flat no shadows mt-12 border-t border-surface-variant/30">
            <div className="flex flex-col md:flex-row justify-between items-center px-margin-desktop max-w-container-max mx-auto transition-all duration-300 gap-6">
                <div className="text-headline-md font-headline-md text-primary">AetherStream</div>
                <div className="flex flex-wrap justify-center gap-6">
                    <a className="text-primary font-label-sm text-label-sm hover:text-primary transition-colors" href="#">
                        Privacy Policy
                    </a>
                    <a className="text-on-surface-variant hover:text-secondary-fixed transition-colors hover:text-primary font-label-sm text-label-sm" href="#">
                        Terms of Service
                    </a>
                    <a className="text-on-surface-variant hover:text-secondary-fixed transition-colors hover:text-primary font-label-sm text-label-sm" href="#">
                        Help Center
                    </a>
                    <a className="text-on-surface-variant hover:text-secondary-fixed transition-colors hover:text-primary font-label-sm text-label-sm" href="#">
                        Contact Us
                    </a>
                </div>
                <div className="font-body-md text-body-md text-on-surface-variant text-sm">
                    © 2024 AetherStream Entertainment. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
