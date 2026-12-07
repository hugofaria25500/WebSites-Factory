import { render, screen } from '@testing-library/react';
import { HealthRegistration } from './HealthRegistration';

describe('HealthRegistration', () => {
  it('shows every registration number that is set', () => {
    render(
      <HealthRegistration
        health={{ ersRegistration: '111', establishmentRegistry: '222', operatingLicence: '333' }}
      />,
    );

    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.getByText(/111/)).toBeInTheDocument();
    expect(screen.getByText(/222/)).toBeInTheDocument();
    expect(screen.getByText(/333/)).toBeInTheDocument();
  });

  it('shows only the numbers that are set', () => {
    render(<HealthRegistration health={{ ersRegistration: '111' }} />);

    expect(screen.getAllByRole('listitem')).toHaveLength(1);
  });

  it('renders nothing without a health block', () => {
    const { container } = render(<HealthRegistration health={undefined} />);

    expect(container).toBeEmptyDOMElement();
  });
});
