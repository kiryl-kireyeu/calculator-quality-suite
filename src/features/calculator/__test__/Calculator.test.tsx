import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Calculator } from '../ui/Calculator';

describe('Calculator UI', () => {
  it('renders display and updates value after key presses', async () => {
    const user = userEvent.setup();
    render(<Calculator />);

    expect(screen.getByLabelText('calculator-display')).toHaveTextContent('0');

    await user.click(screen.getByRole('button', { name: '7' }));
    await user.click(screen.getByRole('button', { name: '+' }));
    await user.click(screen.getByRole('button', { name: '3' }));
    await user.click(screen.getByRole('button', { name: '=' }));

    expect(screen.getByLabelText('calculator-display')).toHaveTextContent('10');
  }); 
});
