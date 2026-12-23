import React from 'react';
import {vi} from 'vitest';
import {render, screen, fireEvent} from '@testing-library/react';
import SliderField from './SliderField';

const buildField = (overrides = {}) => ({
    name: 'percent',
    displayName: 'Completion percentage',
    readOnly: false,
    ...overrides
});

// The element carrying role="slider" is a native <input type="range">: it holds
// the value and aria-label, and the disabled state is its disabled attribute.
// jsdom does not move a range input on arrow keys, so a value change is
// simulated with a change event, as the browser fires it after a key press.

describe('SliderField', () => {
    it('renders a slider with the accessible name from field.displayName', () => {
        render(
            <SliderField
                id="myField"
                field={buildField()}
                value="40"
                onChange={() => {}}
            />
        );

        const slider = screen.getByRole('slider');
        expect(slider).toBeInTheDocument();
        expect(slider).toHaveAttribute('aria-label', 'Completion percentage');
    });

    it('falls back to field.name when displayName is absent', () => {
        render(
            <SliderField
                id="myField"
                field={buildField({displayName: undefined})}
                value="40"
                onChange={() => {}}
            />
        );

        expect(screen.getByRole('slider')).toHaveAttribute('aria-label', 'percent');
    });

    it('passes the value to the slider as a number', () => {
        render(
            <SliderField
                id="myField"
                field={buildField()}
                value="73"
                onChange={() => {}}
            />
        );

        expect(screen.getByRole('slider')).toHaveValue('73');
    });

    it('defaults to 0 when value is empty', () => {
        render(
            <SliderField
                id="myField"
                field={buildField()}
                value=""
                onChange={() => {}}
            />
        );

        expect(screen.getByRole('slider')).toHaveValue('0');
    });

    it('defaults to 0 when value is a non-numeric string', () => {
        render(
            <SliderField
                id="myField"
                field={buildField()}
                value="abc"
                onChange={() => {}}
            />
        );

        expect(screen.getByRole('slider')).toHaveValue('0');
    });

    it('defaults to 0 when value is omitted (undefined)', () => {
        render(
            <SliderField
                id="myField"
                field={buildField()}
                onChange={() => {}}
            />
        );

        expect(screen.getByRole('slider')).toHaveValue('0');
    });

    it('calls onChange with a STRING when the slider value changes', () => {
        const onChange = vi.fn();
        render(
            <SliderField
                id="myField"
                field={buildField()}
                value="40"
                onChange={onChange}
            />
        );

        // ArrowRight on the focused slider increments the value by the step (1).
        const slider = screen.getByRole('slider');
        slider.focus();
        fireEvent.change(slider, {target: {value: '41'}});

        expect(onChange).toHaveBeenCalled();
        const arg = onChange.mock.calls[0][0];
        expect(typeof arg).toBe('string');
        expect(arg).toBe('41');
    });

    it('disables the slider when field.readOnly is true', () => {
        render(
            <SliderField
                id="myField"
                field={buildField({readOnly: true})}
                value="40"
                onChange={() => {}}
            />
        );

        // A disabled native input is removed from the tab order (and has no
        // tabindex="0"), so it cannot be focused or edited by keyboard users.
        // This is the real mechanism that makes a read-only field non-interactive;
        // an event-level fireEvent bypasses focusability and is therefore
        // not a faithful proxy for "the user cannot change it".
        const slider = screen.getByRole('slider');
        expect(slider).toBeDisabled();
        expect(slider).not.toHaveAttribute('tabindex', '0');
    });
});
