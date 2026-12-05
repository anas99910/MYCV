import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import App from './App';

afterEach(() => {
  cleanup();
});

// Mock WebGL and Three.js because jsdom doesn't support 3D rendering
vi.mock('@react-three/fiber', () => ({
  Canvas: ({ children }) => <div data-testid="mock-canvas">{children}</div>,
}));

vi.mock('@react-three/drei', () => ({
  Float: ({ children }) => <div>{children}</div>,
  Sphere: ({ children }) => <div data-testid="mock-sphere">{children}</div>,
  MeshDistortMaterial: () => null,
}));

// Mock MatrixRain since it uses canvas.getContext
vi.mock('./components/ui/MatrixRain', () => ({
  default: () => <div data-testid="mock-matrix-rain"></div>
}));

// Mock window/ResizeObserver for Framer Motion
global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};

global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  observe() {}
  unobserve() {}
  disconnect() {}
};

window.matchMedia = window.matchMedia || function() {
    return {
        matches: false,
        addListener: function() {},
        removeListener: function() {},
        addEventListener: function() {},
        removeEventListener: function() {}
    };
};

describe('App DOM Rendering Tests', () => {
  it('renders the Hero section with the correct name', () => {
    render(<App />);
    expect(screen.getAllByText(/Anas Ben Chikhe/i)[0]).toBeInTheDocument();
  });

  it('renders the 3D Canvas element', () => {
    render(<App />);
    expect(screen.getByTestId('mock-canvas')).toBeInTheDocument();
    expect(screen.getByTestId('mock-sphere')).toBeInTheDocument();
  });

  it('renders the initial typing effect text', () => {
    render(<App />);
    expect(screen.getAllByText(/Technical Field Support Engineer/i)[0]).toBeInTheDocument();
  });

  it('renders the projects section with TiltCards', () => {
    render(<App />);
    expect(screen.getAllByText(/Doctor Biker Garage/i)[0]).toBeInTheDocument();
    expect(screen.getAllByText(/Speedyex Filtre/i)[0]).toBeInTheDocument();
  });

  it('renders current Valeo MES Key User experience and updated social links', () => {
    render(<App />);
    expect(screen.getAllByText(/MES Key User/i)[0]).toBeInTheDocument();
    expect(screen.getAllByText(/Tangier Metropolitan Area/i)[0]).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/anas-ben-chikhe/'
    );
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/anas99910'
    );
  });
});
