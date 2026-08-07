# Site Loja Completo

Interface web em React + Tailwind CSS para gerenciar e visualizar dados dos projetos [Automação de Loja](https://github.com/marldg/automacaodeloja) e [Análise de Loja](https://github.com/marldg/analisedaloja).

## Tecnologias
- React 18
- Tailwind CSS
- JavaScript
- HTML5

## Pré-requisitos
- O projeto [automacaodeloja](https://github.com/marldg/automacaodeloja) rodando em `http://localhost:8080`

## Como rodar

```bash
git clone https://github.com/marldg/Site-Loja-Completo.git
cd Site-Loja-Completo
```

Abre o `index.html` direto no navegador ou usa o **Live Server** do VS Code.

## Funcionalidades

### Automação
- Cadastrar, listar e deletar produtos
- Cadastrar, listar e deletar clientes
- Badge de estoque disponível/esgotado em tempo real

### Análise
- Dashboard com total de vendas, quantidade de pedidos e status da automação
- Registrar novas vendas com múltiplos itens
- Histórico completo de vendas

## Estrutura

```
Site-Loja-Completo/
├── index.html
└── src/
    └── App.jsx
```

## Projetos relacionados
- [Automação de Loja](https://github.com/marldg/automacaodeloja) — API REST Spring Boot + MySQL
- [Análise de Loja](https://github.com/marldg/analisedaloja) — Dashboard JavaFX
