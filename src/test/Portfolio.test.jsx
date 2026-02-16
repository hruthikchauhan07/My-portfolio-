import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import Hobbies from '../components/Hobbies';

// Mock Framer Motion to avoid animation issues in tests
vi.mock('framer-motion', () => ({
    motion: {
        div: ({ children, ...props }) => <div {...props}>{children}</div>,
        h1: ({ children, ...props }) => <h1 {...props}>{children}</h1>,
        h2: ({ children, ...props }) => <h2 {...props}>{children}</h2>,
        header: ({ children, ...props }) => <header {...props}>{children}</header>,
        p: ({ children, ...props }) => <p {...props}>{children}</p>,
        span: ({ children, ...props }) => <span {...props}>{children}</span>,
        a: ({ children, ...props }) => <a {...props}>{children}</a>,
        button: ({ children, ...props }) => <button {...props}>{children}</button>,
        section: ({ children, ...props }) => <section {...props}>{children}</section>,
    },
    AnimatePresence: ({ children }) => <>{children}</>,
    useScroll: () => ({ scrollY: { on: vi.fn() } }),
    useTransform: () => ({ get: () => 0 }),
    useMotionValue: () => ({ set: vi.fn() }),
    useSpring: () => ({ set: vi.fn() }),
    useMotionTemplate: () => '',
}));

// Mock Lucide React icons
vi.mock('lucide-react', () => ({
    Menu: () => <div data-testid="menu-icon">Menu</div>,
    X: () => <div data-testid="close-icon">X</div>,
    Sun: () => <div data-testid="sun-icon">Sun</div>,
    Moon: () => <div data-testid="moon-icon">Moon</div>,
    Github: () => <div data-testid="github-icon">Github</div>,
    Linkedin: () => <div data-testid="linkedin-icon">Linkedin</div>,
    Mail: () => <div data-testid="mail-icon">Mail</div>,
    ExternalLink: () => <div data-testid="external-link-icon">ExternalLink</div>,
    ChevronLeft: () => <div data-testid="chevron-left">Left</div>,
    ChevronRight: () => <div data-testid="chevron-right">Right</div>,
    ArrowUpRight: () => <div data-testid="arrow-up-right">Arrow</div>,
}));

describe('Portfolio Component Tests', () => {

    // Test Case 1: Header Rendering
    it('renders the Header component with logo', () => {
        render(<Header />);
        expect(screen.getByText(/\|\| hruthik \|\|/i)).toBeInTheDocument();
    });

    // Test Case 2: Navigation Links
    it('renders navigation links in Header', () => {
        render(<Header />);
        expect(screen.getByText(/About/i)).toBeInTheDocument();
        expect(screen.getByText(/Projects/i)).toBeInTheDocument();
        expect(screen.getByText(/Skills/i)).toBeInTheDocument();
        expect(screen.getByText(/Experience/i)).toBeInTheDocument();
    });

    // Test Case 3: Theme Toggle
    it('renders theme toggle button', () => {
        render(<Header />);
        const toggleBtn = screen.getByLabelText(/Toggle theme/i);
        expect(toggleBtn).toBeInTheDocument();
    });

    // Test Case 4: Hero Section Text
    it('renders Hero section with main heading', () => {
        render(<Hero />);
        // The text is repeated for scrolling effect, getAllByText will find multiple
        const headings = screen.getAllByText(/CREATIVE DEV/i);
        expect(headings.length).toBeGreaterThan(0);
    });

    // Test Case 5: Skills Section Title
    it('renders Skills section with correct title', () => {
        render(<Skills />);
        // Using simple string match as regex with parens can be tricky if not escaped correctly
        // But checking the file content, it has ( Capabilities )
        expect(screen.getByText('( Capabilities )')).toBeInTheDocument();
        expect(screen.getByText(/Technologies/i)).toBeInTheDocument();
    });

    // Test Case 6: Projects Section Rendering
    it('renders Projects section with project cards', () => {
        render(<Projects />);
        expect(screen.getAllByText('( Selected Works )').length).toBeGreaterThan(0);
        expect(screen.getByText(/Jnanetra/i)).toBeInTheDocument();
        expect(screen.getByText(/High-Load Booking Service/i)).toBeInTheDocument();
    });

    // Test Case 7: Project Links Attributes
    it('project source code links open in new tab', () => {
        render(<Projects />);
        const links = screen.getAllByText(/Source Code/i);
        links.forEach(link => {
            expect(link.closest('a')).toHaveAttribute('target', '_blank');
            expect(link.closest('a')).toHaveAttribute('rel', 'noopener noreferrer');
        });
    });

    // Test Case 8: Hobbies Slider Rendering
    it('renders Hobbies section', () => {
        render(<Hobbies />);
        expect(screen.getByText('( Personal )')).toBeInTheDocument();
        expect(screen.getByText(/Beyond the/i)).toBeInTheDocument();
    });

    // Test Case 9: Contact Rendering
    it('renders Contact/Footer section with correct text', () => {
        render(<Contact />);
        expect(screen.getByText(/LET'S WORK/i)).toBeInTheDocument();
        expect(screen.getByText(/TOGETHER/i)).toBeInTheDocument();
    });

    // Test Case 10: Contact Email Link
    it('renders Email link in Contact section', () => {
        render(<Contact />);
        const emailLink = screen.getByText(/Send an Email/i).closest('a');
        expect(emailLink).toHaveAttribute('href', 'mailto:hruthikmnaik07@gmail.com');
    });

    // Test Case 11: Footer Copyright
    it('renders copyright text', () => {
        render(<Contact />);
        expect(screen.getByText(/© 2026 Hruthik M. All rights reserved./i)).toBeInTheDocument();
    });
});
