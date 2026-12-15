# Testes Automatizados

Projeto de estudo de **testes automatizados** com **Jest** e **TypeScript**. Testes simples, mas que servem de base e podem ser aplicados em qualquer projeto de desenvolvimento.

## O que é testado

Funções de operações matemáticas, cada uma com seu arquivo de teste correspondente (na raiz do projeto):

- `soma` — `soma.ts` e `soma.test.ts`
- `multiplicacao` — `multiplicacao.ts` e `multiplicacao.test.ts`
- `divisao` — `divisao.ts` e `divisao.test.ts`

## Tecnologias

- Node.js
- TypeScript
- Jest
- ts-jest

## Como rodar

Pré-requisito: Node.js instalado.

```bash
# Clone o repositório
git clone https://github.com/FelipeMachado26/Testes-Automatizados.git
cd Testes-Automatizados

# Instale as dependências
npm install

# Execute os testes
npm run jest
```

> Neste projeto o script de testes se chama `jest` (definido no `package.json`), por isso o comando é `npm run jest`. Também é possível rodar com `npx jest`.

## Autor

Felipe Machado — [github.com/FelipeMachado26](https://github.com/FelipeMachado26)
