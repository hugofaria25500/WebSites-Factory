import { render, screen } from '@testing-library/react';
import type { TeamMemberWithText } from '@/config/team';
import { TeamGrid } from './TeamGrid';

const base: TeamMemberWithText = { id: 'first', name: 'Test Person' };

describe('TeamGrid', () => {
  it('shows the licence number with its professional body', () => {
    render(<TeamGrid members={[{ ...base, licenseNumber: '12345', licenseBody: 'OMD' }]} />);

    expect(screen.getByText(/12345/)).toHaveTextContent('OMD');
  });

  it('shows the licence number without a body', () => {
    render(<TeamGrid members={[{ ...base, licenseNumber: '12345' }]} />);

    expect(screen.getByText(/12345/)).not.toHaveTextContent('(');
  });

  it('shows no licence line when the member has none', () => {
    render(<TeamGrid members={[base]} />);

    expect(screen.getByRole('heading', { name: 'Test Person' })).toBeInTheDocument();
    expect(screen.queryByText(/licen[cs]e|cédula/i)).not.toBeInTheDocument();
  });

  it('renders the photo with explicit size and alt text', () => {
    render(<TeamGrid members={[{ ...base, photo: '/p.webp' }]} />);

    const photo = screen.getByRole('img', { name: 'Test Person' });
    expect(photo).toHaveAttribute('width', '400');
    expect(photo).toHaveAttribute('height', '400');
  });
});
