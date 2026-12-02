import {navLinks} from '../constants/index.js'
import { useEffect, useState } from 'react';

const NavBar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        // React skips the re-render when the value hasn't changed, so this
        // only does work when crossing the threshold
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        }

        handleScroll();
        // passive: tells the browser we never block scrolling
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => window.removeEventListener('scroll', handleScroll);
    }, [])


  return (
    <header className={`navbar ${scrolled ? 'scrolled' : 'not-scrolled'}`}>
        <div className="inner">
            <a className="logo" href="#hero">
                Weaam Richani
            </a>

            <nav className="desktop">
                <ul>
                    {navLinks.map(({link, name}) => (
                        <li key={name} className="group">
                            <a href={link}>
                                <span>{name}</span>
                                <span className="underline"></span>
                            </a>
                        </li>
                    ))}
                </ul>

            </nav>

            
        </div>
    </header>
  )
}

export default NavBar
