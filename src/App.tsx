import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { About } from './About';
import { Contact } from './Contact';
import { Footer } from './Footer';
import { Gigs } from './Gigs';
import { Hero } from './Hero';
import { Music } from './Music';
import { Navbar } from './Navbar';
import { Socials } from './Socials';

import './App.scss';

export function App() {
    const { i18n } = useTranslation();

    useEffect(() => {
        document.documentElement.lang = i18n.resolvedLanguage ?? 'fr';
    }, [i18n.resolvedLanguage]);

    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <About />
                <Music />
                <Gigs />
                <Socials />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
