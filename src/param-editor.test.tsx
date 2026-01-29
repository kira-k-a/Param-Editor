import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ParamEditor, Param, Model } from './param-editor';

const params: Param[] = [
  { id: 1, name: 'Назначение', type: 'string' },
  { id: 2, name: 'Длина', type: 'string' },
];

const model: Model = {
  paramValues: [
    { paramId: 1, value: 'повседневное' },
    { paramId: 2, value: 'макси' },
  ],
};

describe('ParamEditor', () => {
  it('отображает все поля', () => {
    render(<ParamEditor params={params} model={model} />);
    expect(screen.getByLabelText(/Назначение/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Длина/i)).toBeInTheDocument();
  });

  it('инициализирует поля из model.paramValues', () => {
    render(<ParamEditor params={params} model={model} />);
    expect((screen.getByLabelText(/Назначение/i) as HTMLInputElement).value).toBe('повседневное');
    expect((screen.getByLabelText(/Длина/i) as HTMLInputElement).value).toBe('макси');
  });

  it('возвращает корректный Model через getModel()', () => {
    const ref = React.createRef<ParamEditor>();
    render(<ParamEditor ref={ref} params={params} model={model} />);
    fireEvent.change(screen.getByLabelText(/Длина/i), { target: { value: 'мини' } });
    const updatedModel = ref.current?.getModel();
    expect(updatedModel?.paramValues).toEqual([
      { paramId: 1, value: 'повседневное' },
      { paramId: 2, value: 'мини' },
    ]);
  });
});
