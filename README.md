# Senhas-S

![Banner oficial do Senhas-S](./docs/assets/banner_hero_1600x900.png)

<p align="left">
  <img src="https://img.shields.io/badge/Painel_Web-Alto_Contraste-267CC2?style=flat-square" alt="Painel Web Alto Contraste" />
  <img src="https://img.shields.io/badge/Filas-Comum_e_Preferencial-C2410C?style=flat-square" alt="Filas Comum e Preferencial" />
  <img src="https://img.shields.io/badge/Audio-Campainha_WAV_Local-0B4D8F?style=flat-square" alt="Campainha WAV Local" />
  <img src="https://img.shields.io/badge/Licenca-MIT-0F172A?style=flat-square" alt="Licenca MIT" />
</p>

Painel Eletronico de Chamada de Senhas de Atendimento em alto contraste para TVs, monitores de salao, balcoes, clinicas e cartorios, com separacao visual entre fila Comum e Preferencial, selecao de guiche, campainha sonora e historico das ultimas chamadas.

- **Pagina do projeto:** [edvan.org/projetos/senhas-s](https://edvan.org/projetos/senhas-s/)
- **Painel original hospedado:** [edvan.org/projetos/projeto/senhas-s](https://edvan.org/projetos/projeto/senhas-s/)

---

## O que o Projeto Entrega

- **Chamada Comum e Preferencial com identidade distinta:** senhas normais (`001`, `002`...) exibidas em gradiente azul (`#6CB5FF` para `#1A8CFF`) e senhas preferenciais (`P001`, `P002`...) destacadas em laranja-ambar (`#FB923C` para `#C2410C`) com selo proprio no topo do cartao.
- **Operacao dupla (teclado e toque/mouse):** atalhos diretos no teclado (`Seta para Cima` chama Comum, `Seta para Direita` chama Preferencial, `Seta para Baixo` desfaz a ultima chamada e `Espaco` repete a chamada atual) alem da barra clicavel responsiva com seletor de **Guiche (`01` a `04`)**, controle de mudo e botao **Zerar**.
- **Pilha real de desfazer e historico:** registra e exibe os ultimos 3 tickets chamados (`ULTIMA CHAMADA #1`, `#2` e `#3`), desfazendo chamadas normais ou preferenciais com restauracao fiel de horario e historico.
- **Campainha sonora e relogio digital:** executa `midias/ss.wav` a cada chamada (com sintetizacao em dois tons via Web Audio API como fallback automatico), exibe hora `HH:MM:SS` e data `DD/MM/YYYY` com digito zero e salva a fila localmente no navegador via `localStorage`.

---

## Capturas Reais

| Tela Inicial (Desktop 1440x900) | Chamada Normal em Andamento |
| :---: | :---: |
| ![Tela inicial Senhas-S](./docs/prints/01_tela_inicial.png) | ![Chamada Normal 003 no Senhas-S](./docs/prints/02_senha_gerada.png) |

| Atendimento Preferencial e Controles | Layout Mobile (390x844) |
| :---: | :---: |
| ![Atendimento Preferencial P001 no Guiche 02](./docs/prints/03_opcoes_ou_recursos.png) | ![Visualizacao mobile do Senhas-S](./docs/prints/04_mobile.png) |

---

## Estrutura do Projeto

```text
Senhas-S/
├── docs/
│   ├── assets/
│   │   ├── banner_hero_1600x900.png
│   │   ├── icone_512.png
│   │   ├── promo_1x1.png
│   │   └── promo_9x16.png
│   └── prints/
│       ├── 01_tela_inicial.png
│       ├── 02_senha_gerada.png
│       ├── 03_opcoes_ou_recursos.png
│       └── 04_mobile.png
├── midias/
│   ├── senhas-s.png
│   └── ss.wav
├── aparencia.css
├── index.html
├── LICENSE
├── README.md
└── script.js
```

---

## Tecnologias

| Tecnologia | Papel no Projeto |
| :--- | :--- |
| **HTML5** | Estrutura semantica do telao, regioes acessiveis e barra de controles |
| **CSS3** | Fundo azul pulsante, tipografia `clamp()` escalavel e layout responsivo para TV e celular |
| **JavaScript** | Pilha de chamadas e desfazer, relogio tabular, `localStorage` e fallback Web Audio |
| **Midias Locais** | Icone `midias/senhas-s.png` e campainha `midias/ss.wav` |

---

## Como Executar Localmente

```bash
git clone https://github.com/Edvan-Pinheiro/Senhas-S.git
cd Senhas-S
python3 -m http.server 8000
```

Acesse `http://localhost:8000` em qualquer navegador moderno ou exiba em tela cheia (`F11`) no monitor do balcao.

---

## Licenca

Distribuido sob a licenca **MIT**. Consulte o arquivo [LICENSE](./LICENSE) para mais detalhes.

---

Desenvolvido por **[Edvan Pinheiro](https://edvan.org)** | [oi.edvan.org](https://oi.edvan.org) | [contato@edvan.org](mailto:contato@edvan.org)
