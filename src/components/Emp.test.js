import { render, screen, fireEvent } from '@testing-library/react';
import Emp from './Emp';

describe('Emp Component', () => {
  test('renders form and employee details', () => {
    render(<Emp />);
    expect(screen.getByText(/Employee Component/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Name:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Age:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Designation:/i)).toBeInTheDocument();
  });

  test('updates input fields and submits form', () => {
    render(<Emp />);
    fireEvent.change(screen.getByLabelText(/Name:/i), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText(/Age:/i), { target: { value: '30' } });
    fireEvent.change(screen.getByLabelText(/Designation:/i), { target: { value: 'Developer' } });
    expect(screen.getByDisplayValue('John Doe')).toBeInTheDocument();
    expect(screen.getByDisplayValue('30')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Developer')).toBeInTheDocument();
    fireEvent.click(screen.getByText(/Update Employee/i));
    // You can mock window.alert to test the alert
  });

  test('displays employee details', async () => {
    render(<Emp />);
    // Initial state
    expect(screen.getByText(/Name:/i)).toBeInTheDocument();
    expect(screen.getByText(/Age:/i)).toBeInTheDocument();
    expect(screen.getByText(/Designation:/i)).toBeInTheDocument();
  });
});
