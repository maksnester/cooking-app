import { fireEvent, render, screen } from '@testing-library/react-native';
import { Alert, StyleSheet } from 'react-native';
import { afterEach, describe, expect, it, vi } from 'vitest';

import App from '../App';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('prompt composer', () => {
  it('shows inspiration suggestions and starts with sending disabled', async () => {
    await render(<App />);

    expect(screen.getByText('A little inspiration')).toBeTruthy();
    expect(screen.queryByText('GOOD FOOD, NO FUSS.')).toBeNull();
    expect(screen.getByTestId('inspiration-pills').props.horizontal).toBe(true);
    expect(screen.getByRole('button', { name: 'Fill prompt: Use what I have' })).toBeTruthy();
    expect(screen.getByLabelText('Cooking prompt').props.value).toBe('');
    expect(
      screen.getByRole('button', { name: 'Create recipe' }).props.accessibilityState.disabled,
    ).toBe(true);
  });

  it('fills and focuses the prompt from a suggestion without submitting', async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    await render(<App />);

    await fireEvent.press(screen.getByRole('button', { name: 'Fill prompt: Use what I have' }));

    const input = screen.getByLabelText('Cooking prompt');
    expect(input.props.value).toContain('I have spinach, chickpeas, and coconut milk');
    expect(input.props.value.length).toBeGreaterThan(800);
    expect(input.props.scrollEnabled).toBe(true);
    expect(StyleSheet.flatten(input.props.style).height).toBe(240);
    expect(screen.getByText('A little inspiration')).toBeTruthy();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('updates the prompt and only shows local feedback when the CTA is pressed', async () => {
    const fetchSpy = vi.fn();
    const alertSpy = vi.spyOn(Alert, 'alert').mockImplementation(() => {});
    vi.stubGlobal('fetch', fetchSpy);
    await render(<App />);

    const input = screen.getByLabelText('Cooking prompt');
    const sendButton = screen.getByRole('button', { name: 'Create recipe' });

    await fireEvent.changeText(input, '   ');
    expect(sendButton.props.accessibilityState.disabled).toBe(true);

    await fireEvent.changeText(input, 'A quick tomato pasta');

    expect(input.props.value).toBe('A quick tomato pasta');
    expect(sendButton.props.accessibilityState.disabled).toBe(false);

    await fireEvent.press(sendButton);

    expect(alertSpy).toHaveBeenCalledWith(
      'Almost ready',
      'Recipe generation will be connected in the next step.',
    );
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('keeps the home content available and configures outside-drag keyboard dismissal', async () => {
    await render(<App />);

    const input = screen.getByLabelText('Cooking prompt');
    await fireEvent(input, 'focus');

    expect(screen.getByText('What would you\nlike to eat?')).toBeTruthy();
    expect(screen.getByText('A little inspiration')).toBeTruthy();
    expect(screen.getByTestId('home-page-scroll').props.keyboardDismissMode).toBe('interactive');
  });
});
