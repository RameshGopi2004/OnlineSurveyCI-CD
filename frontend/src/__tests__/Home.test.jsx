import { describe, test, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Home from '../component/Home';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe("Home Component", () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  test("renders heading and footer", () => {
    render(<Home />);
    expect(screen.getByText(/Home Interface/i)).toBeInTheDocument();
    expect(screen.getByText(/copy rights reserved by Commitee 2026/i)).toBeInTheDocument();
  });

  test("renders all available buttons", () => {
    render(<Home />);
    expect(screen.getByRole('button', { name: /Add Survey/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /View Survey/i })).toBeInTheDocument();
  });

  test("navigates to /viewsurvey when View Survey is clicked", () => {
    render(<Home />);
    fireEvent.click(screen.getByRole('button', { name: /View Survey/i }));
    expect(mockNavigate).toHaveBeenCalledWith("/viewsurvey");
  });
});