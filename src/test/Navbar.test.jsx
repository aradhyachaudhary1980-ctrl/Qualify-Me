import { test, expect } from 'vitest';

test('Navbar file is available', async () => {
  const module = await import('../components/Navbar.jsx');
  expect(module.default).toBeDefined();
});