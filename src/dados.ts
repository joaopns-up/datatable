const nomes = ["João", "Pedro", "José", "Maria", "Joana"];

export type Registro = {
  id: number;
  nome: string;
  email: string;
};

export function gerarDados(qtde = 100): Registro[] {
  return Array.from({ length: qtde }, (_, index) => {
    const nome = nomes[index % nomes.length];
    const emailBase = nome
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .replace(/\s+/g, "");

    return {
      id: index + 1,
      nome,
      email: `${emailBase}${index + 1}@email.com`,
    };
  });
}

export const dados = gerarDados(100);
