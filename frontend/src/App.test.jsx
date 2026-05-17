import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('muestra el título de la aplicación', () => {
    render(<App />);

    const titulo = screen.getByText(/Inventario Web \(Demo\)/i);

    expect(titulo).toBeDefined();
  });

  it('muestra el formulario para crear productos', () => {
    render(<App />);

    expect(screen.getByLabelText(/SKU/i)).toBeDefined();
    expect(screen.getByLabelText(/Nombre/i)).toBeDefined();
    expect(screen.getByText(/Crear producto/i)).toBeDefined();
  });
});

