import { expect, inject, test, vi } from "vitest";

const baseUrl = inject("baseUrl");

test('a home retorna 200 e mostra "Em construção"', async () => {
  const response = await fetch(baseUrl);
  const html = await response.text();

  expect(response.status).toBe(200);
  // Com os delimitadores, o texto do <title> não satisfaz a verificação.
  expect(html).toContain(">Em construção<");
});

test("um endereço que não existe retorna 404", async () => {
  const response = await fetch(`${baseUrl}/endereco-que-nao-existe`);

  expect(response.status).toBe(404);
});

// ERROS PROPOSITAIS para verificar que o CI bloqueia o PR.
const variavelNaoUsada = 42;

test("um mock que o ESLint deve bloquear", async () => {
  const fetchFalso = vi.fn().mockResolvedValue({ status: 200 });
  const response = await fetchFalso(baseUrl);

  expect(response.status).toBe(200);
});

test("um expect que nunca é executado", async () => {
  const response = await fetch(baseUrl);

  if (response.status === 999) {
    expect(response.status).toBe(999);
  }
});
