# Senhas-S

<p align="left">
  <img src="https://img.shields.io/badge/Linguagem-JavaScript-0088FF?style=flat-square" alt="Linguagem JavaScript" />
  <img src="https://img.shields.io/badge/Licenca-MIT-0D1117?style=flat-square" alt="Licenca MIT" />
  <img src="https://img.shields.io/badge/Release-v1.0.0-0088FF?style=flat-square" alt="Release v1.0.0" />
  <a href="https://edvan.org/projetos/projeto/senhas-s/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Demo-Online-0D1117?style=flat-square" alt="Demonstracao ao Vivo" /></a>
</p>

Sistema web de gerenciamento de filas com painel de alto contraste para monitores e TVs, desenvolvido a partir de demanda real de atendimento presencial, com atalhos de teclado e historico de chamadas.

---

## Funcionalidades

- Operacao agil pelo teclado: `ArrowUp` (senha comum), `ArrowDown` (voltar) e `ArrowRight` (preferencial).
- Painel de alto contraste otimizado para leitura a distancia em teloes e televisores.
- Registro automatico de horario e exibicao das ultimas senhas chamadas na tela.
- Execucao leve e independente em navegador comum ou embarcado no Web-N-OS.

---

## Tecnologias

| Tecnologia | Papel no Projeto |
| :--- | :--- |
| **HTML5** | Estrutura do painel de chamada e historico |
| **CSS3** | Tipografia ampliada e alto contraste (`aparencia.css`) |
| **JavaScript** | Controle de fila, atalhos de teclado e relogio (`script.js`) |

---

## Estrutura do Projeto

```text
Senhas-S/
├── midias/
│   └── senhas-s.png
├── aparencia.css
├── index.html
├── LICENSE
├── README.md
└── script.js
```

---

## Como Executar Localmente

1. Clone o repositorio ou baixe o pacote ZIP da Release `v1.0.0`:

```bash
git clone https://github.com/Edvan-Pinheiro/Senhas-S.git
cd Senhas-S
```

2. Abra o arquivo `index.html` diretamente no navegador ou inicie um servidor HTTP local:

```bash
python3 -m http.server 8000
```

3. Acesse `http://localhost:8000` no navegador.

---

## Demonstracao ao Vivo

- **Aplicacao / Demo:** [https://edvan.org/projetos/projeto/senhas-s/](https://edvan.org/projetos/projeto/senhas-s/)
- **Pagina do Projeto:** [https://edvan.org/projetos/senhas-s/](https://edvan.org/projetos/senhas-s/)
- **Portfolio Oficial:** [edvan.org](https://edvan.org)

---

## Licenca

Distribuido sob a licenca **MIT**. Consulte o arquivo [LICENSE](./LICENSE) para mais detalhes.

---

Desenvolvido por **[Edvan Pinheiro](https://edvan.org)** · [oi.edvan.org](https://oi.edvan.org) · [contato@edvan.org](mailto:contato@edvan.org)
