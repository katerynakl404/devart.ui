import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, onTestFinished, vi } from 'vitest';
import { InputGroup, InputGroupInput } from '../index';

function Port() {
  const [value, setValue] = useState('');
  return (
    <InputGroup>
      <InputGroupInput
        aria-label="Port"
        allow="digits"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </InputGroup>
  );
}

describe('Input allow="digits"', () => {
  it('keeps the digits of a value that landed uncleaned', () => {
    render(<Port />);
    const field = screen.getByRole('textbox', { name: 'Port' });
    fireEvent.change(field, { target: { value: '3a0s' } });
    expect(field).toHaveValue('30');
    fireEvent.change(field, { target: { value: ' 5 432 ' } });
    expect(field).toHaveValue('5432');
  });

  it('a letter alone leaves the value as it was', () => {
    render(<Port />);
    const field = screen.getByRole('textbox', { name: 'Port' });
    fireEvent.change(field, { target: { value: '30' } });
    fireEvent.change(field, { target: { value: '30e' } });
    expect(field).toHaveValue('30');
  });

  it('cancels a typed letter and lets a digit through', () => {
    render(<Port />);
    const field = screen.getByRole('textbox', { name: 'Port' });
    const type = (data: string) =>
      field.dispatchEvent(
        new InputEvent('beforeinput', {
          data,
          inputType: 'insertText',
          cancelable: true,
        })
      );
    expect(type('x')).toBe(false);
    expect(type('7')).toBe(true);
  });

  it('hands the digits of a mixed paste to execCommand', () => {
    const original = document.execCommand;
    const insert = vi.fn(() => true);
    document.execCommand = insert;
    onTestFinished(() => {
      document.execCommand = original;
    });
    render(<Port />);
    const field = screen.getByRole('textbox', { name: 'Port' });
    field.dispatchEvent(
      new InputEvent('beforeinput', {
        data: '30s',
        inputType: 'insertFromPaste',
        cancelable: true,
      })
    );
    expect(insert).toHaveBeenCalledWith('insertText', false, '30');
  });

  it('asks the phone for its numeric keypad', () => {
    render(<Port />);
    expect(screen.getByRole('textbox', { name: 'Port' })).toHaveAttribute(
      'inputmode',
      'numeric'
    );
  });

  it('cleans a number field, which has no selection to restore', () => {
    const onChange = vi.fn();
    render(
      <InputGroup>
        <InputGroupInput
          aria-label="Count"
          type="number"
          allow="digits"
          onChange={onChange}
        />
      </InputGroup>
    );
    const field = screen.getByRole('spinbutton', { name: 'Count' });
    fireEvent.change(field, { target: { value: '1.5' } });
    expect(field).toHaveValue(15);
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});
