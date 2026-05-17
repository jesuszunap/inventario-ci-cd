const {
  crearProducto,
  listarProductos,
  limpiarProductos
} = require('./inventoryService');

beforeEach(() => {
  limpiarProductos();
});

test('crea un producto válido con stock inicial 0 si no se define', () => {
  const prod = crearProducto({
    sku: 'A-001',
    nombre: 'Cable HDMI'
  });

  expect(prod.id).toBe(1);
  expect(prod.sku).toBe('A-001');
  expect(prod.nombre).toBe('Cable HDMI');
  expect(prod.stock).toBe(0);
});

test('crea un producto válido con stock definido', () => {
  const prod = crearProducto({
    sku: 'A-002',
    nombre: 'Mouse inalámbrico',
    stock: 8
  });

  expect(prod.stock).toBe(8);
});

test('lanza error si falta sku o nombre', () => {
  expect(() => crearProducto({ sku: 'A-003' }))
    .toThrow('SKU y nombre son obligatorios');

  expect(() => crearProducto({ nombre: 'Teclado' }))
    .toThrow('SKU y nombre son obligatorios');
});

test('lista los productos creados', () => {
  crearProducto({
    sku: 'A-004',
    nombre: 'Cargador USB-C',
    stock: 5
  });

  const productos = listarProductos();

  expect(productos.length).toBe(1);
  expect(productos[0].nombre).toBe('Cargador USB-C');
});