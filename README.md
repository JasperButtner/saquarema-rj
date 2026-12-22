<p align="center">
  <a href="https://jasperbuttner.github.io/saquarema-rj/">
    <img src="assets/banner.svg" alt="Saquarema, Rio de Janeiro — Região dos Lagos" width="100%">
  </a>
</p>

<p align="center">
  <a href="https://jasperbuttner.github.io/saquarema-rj/"><img alt="Site no GitHub Pages" src="https://img.shields.io/badge/site-online-0d6d8a?style=flat-square&logo=githubpages&logoColor=white"></a>
  <img alt="Dados verificados em dezembro de 2026" src="https://img.shields.io/badge/dados-dez%2F2026-d9663d?style=flat-square">
  <img alt="Fontes" src="https://img.shields.io/badge/fontes-IBGE%20%C2%B7%20INEP%20%C2%B7%20prefeitura-334c58?style=flat-square">
  <img alt="Mapa" src="https://img.shields.io/badge/mapa-58%20pontos-2d7a46?style=flat-square">
</p>

<h3 align="center">Dossiê da cidade: história, dados oficiais e um mapa interativo</h3>

<p align="center">
  <a href="https://jasperbuttner.github.io/saquarema-rj/"><b>Abrir o site</b></a> ·
  <a href="https://jasperbuttner.github.io/saquarema-rj/mapa.html">Mapa interativo</a> ·
  <a href="https://jasperbuttner.github.io/saquarema-rj/historia.html">História</a> ·
  <a href="https://jasperbuttner.github.io/saquarema-rj/dados.html">Dados</a>
</p>

---

## A cidade em números

| Indicador | Valor | Ano |
| :-- | --: | :-- |
| População | **89.559** | Censo 2022 |
| População estimada | **95.355** | 2026 (IBGE) |
| Área | **352,129 km²** | 2025 |
| Densidade | **254,34 hab/km²** | 2022 |
| IDHM | **0,709** (alto) | 2010 |
| IDEB anos iniciais | **6,5** | 2025 (rede municipal) |
| PIB | **R$ 64,7 bi** | 2023 |
| PIB per capita | **R$ 722.441** | 2023 |
| Mortalidade infantil | **20,13 / mil** | 2025 |
| Praias com Bandeira Azul | **4** | 2026/2027 |

**Três distritos:** Saquarema (sede) · Bacaxá (centro comercial) · Sampaio Corrêa (área rural e ambiental).
**Aniversário:** 8 de maio, quando a vila foi emancipada de Cabo Frio, em 1841.

---

## O site

O conteúdo do repositório também está publicado em páginas separadas:

<table>
  <tr>
    <td align="center" width="33%">
      <h3>🏠 Início</h3>
      <p>Índice visual dos 14 temas, os números principais e a ficha rápida da cidade.</p>
      <a href="https://jasperbuttner.github.io/saquarema-rj/"><b>Abrir</b></a>
    </td>
    <td align="center" width="33%">
      <h3>🗺️ Mapa</h3>
      <p>58 pontos reais do município, com filtro por camada e busca por nome.</p>
      <a href="https://jasperbuttner.github.io/saquarema-rj/mapa.html"><b>Abrir</b></a>
    </td>
    <td align="center" width="33%">
      <h3>📚 Temas</h3>
      <p>Uma página para cada pasta, com estatísticas, resumo e fonte.</p>
      <a href="https://jasperbuttner.github.io/saquarema-rj/historia.html"><b>Começar</b></a>
    </td>
  </tr>
</table>

### Mapa interativo

O mapa usa Leaflet com tiles do OpenStreetMap. O contorno é o limite real do município. As camadas têm filtro independente e contagem de pontos:

| Camada | Pontos | O que mostra |
| :-- | --: | :-- |
| 🌊 Praias | 6 | Itaúna, Vila, Prainha, Barrinha, Jaconé e Praia do Tubarão |
| 💧 Lagoas | 8 | Jacarepiá, Vermelha, Boqueirão, Marrecas, Urussanga e outras |
| 🏛️ História e patrimônio | 17 | Igreja Matriz, Sambaqui da Beirada, praças e 10 estações da antiga ferrovia |
| ⛪ Religião | 9 | Igreja do Carmo, capelas e igrejas evangélicas |
| 🏥 Saúde | 4 | Hospital Nossa Senhora de Nazareth, PA 24h e postos |
| 🎓 Educação | 2 | Escolas municipais mapeadas |
| 🏄 Esportes | 3 | Centro de Desenvolvimento do Voleibol (Aryzão), SFC e pista de skate |
| 🚌 Transporte | 1 | Rodoviária de Bacaxá |
| 📍 Bairros | 8 | Bacaxá, Itaúna, Jaconé, Vilatur, Sampaio Corrêa e outros |

Para rodar o site na sua máquina, use qualquer servidor estático:

```bash
python -m http.server 8000
# abra http://127.0.0.1:8000
```

---

## Pastas do repositório

| # | Tema | Página | Pasta | O que você encontra |
| :-: | :-- | :-- | :-- | :-- |
| 01 | 🏛️ História | [site](https://jasperbuttner.github.io/saquarema-rj/historia.html) | [`historia/`](historia/) | Sambaquis, Tamoios, carmelitas, emancipação, “Tempo Saquarema”, linha do tempo |
| 02 | 🧭 Geografia | [site](https://jasperbuttner.github.io/saquarema-rj/geografia.html) | [`geografia/`](geografia/) | Relevo, geologia, lagoas, barras, clima, unidades de conservação |
| 03 | 👥 População | [site](https://jasperbuttner.github.io/saquarema-rj/populacao.html) | [`populacao/`](populacao/) | Censo 2022, distritos, 46 bairros, IDHM e renda |
| 04 | 🎓 Educação | [site](https://jasperbuttner.github.io/saquarema-rj/educacao.html) | [`educacao/`](educacao/) | 95 escolas, IDEB, escola destaque e ensino superior |
| 05 | 🏥 Saúde | [site](https://jasperbuttner.github.io/saquarema-rj/saude.html) | [`saude/`](saude/) | Hospitais, 15 ESF, cobertura, mortalidade infantil |
| 06 | ⛪ Religião | [site](https://jasperbuttner.github.io/saquarema-rj/religiao.html) | [`religiao/`](religiao/) | Censo religioso, Igreja Matriz, Círio de Nazareth |
| 07 | 🎭 Cultura | [site](https://jasperbuttner.github.io/saquarema-rj/cultura.html) | [`cultura/`](cultura/) | Patrimônio, festas, Templo do Rock, Walmir Ayala |
| 08 | 🛢️ Economia | [site](https://jasperbuttner.github.io/saquarema-rj/economia.html) | [`economia/`](economia/) | Royalties do Campo de Lula, trabalho, pesca, turismo |
| 09 | 🏄 Esportes | [site](https://jasperbuttner.github.io/saquarema-rj/esportes.html) | [`esportes/`](esportes/) | Itaúna e a WSL, vôlei, canoa havaiana, paramotor |
| 10 | 🌅 Turismo | [site](https://jasperbuttner.github.io/saquarema-rj/turismo.html) | [`turismo/`](turismo/) | Praias, trilhas, cachoeiras, roteiros de 1 a 3 dias |
| 11 | 🛣️ Infraestrutura | [site](https://jasperbuttner.github.io/saquarema-rj/infraestrutura.html) | [`infraestrutura/`](infraestrutura/) | Via Lagos, transporte, saneamento, resíduos |
| 12 | 🏛️ Política | [site](https://jasperbuttner.github.io/saquarema-rj/politica.html) | [`politica/`](politica/) | Prefeitura, Câmara, orçamento, transparência |
| 13 | 📊 Dados | [site](https://jasperbuttner.github.io/saquarema-rj/dados.html) | [`dados/`](dados/) | 5 tabelas CSV prontas para download |
| 14 | 📚 Fontes | [site](https://jasperbuttner.github.io/saquarema-rj/fontes.html) | [`fontes/`](fontes/) | Lista de fontes, método e limites |

---

## Dados

| Arquivo | Conteúdo |
| :-- | :-- |
| [`dados/populacao.csv`](dados/populacao.csv) | Série histórica de população |
| [`dados/populacao-distritos.csv`](dados/populacao-distritos.csv) | População dos 3 distritos |
| [`dados/ideb.csv`](dados/ideb.csv) | IDEB de 2005, 2023 e 2025 |
| [`dados/religiao.csv`](dados/religiao.csv) | Religião no Censo 2022 |
| [`dados/indicadores.csv`](dados/indicadores.csv) | Resumo geral com fonte e ano |

---

## Estrutura do site

```text
saquarema-rj/
├── index.html            # página inicial: índices e números
├── mapa.html             # mapa com filtros e busca
├── historia.html         # 14 páginas de tema
├── geografia.html
├── ...
├── assets/
│   ├── style.css         # estilos
│   ├── data.js           # indicadores, textos e pontos do mapa
│   ├── site.js           # cabeçalho, rodapé e páginas
│   ├── mapa.js           # Leaflet, filtros, lista lateral
│   └── banner.svg        # arte do README
├── historia/ ... fontes/ # conteúdo em markdown
└── dados/                # tabelas CSV
```

Sem frameworks, sem chaves de API e sem build. Só HTML, CSS e JavaScript.

---

## Como os dados foram checados

1. Prioridade para fontes oficiais: **IBGE**, **INEP**, prefeitura e Câmara.
2. Cruzamento com a imprensa local quando o dado oficial ainda não saiu.
3. Cada arquivo informa o **ano** do número e a **fonte**.
4. O que é tradição oral, estimativa ou dado preliminar aparece marcado no texto.
5. Última verificação: **dezembro de 2026**.

**Limites importantes**

- O IDHM mais recente é de 2010. O próximo só sai com novo cálculo.
- Os dados de religião do Censo 2022 são preliminares.
- A população flutuante do verão não entra nas estatísticas.
- Parte dos dados de saúde vem de notícias da prefeitura, não do DATASUS.
- Os pontos do mapa vêm do OpenStreetMap e são aproximados.

---

## Fontes principais

- [IBGE Cidades — Saquarema](https://cidades.ibge.gov.br/brasil/rj/saquarema/panorama) — população, área, finanças, educação e saúde
- [IBGE — História e formação administrativa](https://cidades.ibge.gov.br/brasil/rj/saquarema/historico)
- [IBGE — Censo 2022](https://censo2022.ibge.gov.br/)
- [INEP](https://www.gov.br/inep/) — Censo Escolar e IDEB
- [Prefeitura de Saquarema](https://www.saquarema.rj.gov.br/)
- [Portal de Turismo do RJ](https://www.turismo.rj.gov.br/cidades/saquarema)
- [OpenStreetMap](https://www.openstreetmap.org/copyright) — pontos e limite do município (ODbL)

Lista completa em [`fontes/README.md`](fontes/README.md).

---

<p align="center">
  <sub>Conteúdo educacional. Não substitui documentos oficiais.<br>
  Feito com dados públicos · Saquarema, RJ · 2026</sub>
</p>
