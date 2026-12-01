# Heranca-HR
💍 Herança HR — Sistema de Memória e Gestão Artesanal Uma plataforma conceitual e tecnológica que une a herança afetiva da ourivesaria tradicional com a rastreabilidade digital e a gestão analítica.
# Ourivesaria, Memória Familiar e Quiz Interativo

Aplicação web full stack que conecta memória familiar, história da ourivesaria, um quiz interativo e uma dashboard de desempenho. Ao concluir o quiz, os resultados (`acertos` e `erros`) são enviados para o banco de dados **MySQL** via API e utilizados para alimentar os gráficos e indicadores da **dashboard**.

---

## Contexto e História

Este projeto nasce da trajetória dos meus pais — meu pai, vindo do litoral de Pernambuco, e minha mãe, do interior do Ceará — que enfrentaram uma realidade de extrema vulnerabilidade material, sem acesso básico a saneamento e energia elétrica, carregando raízes históricas próximas da condição escravocrata (costumo dizer que minha mãe representa a última geração marcada por essa realidade).

Buscando novas oportunidades em São Paulo, ambos seguiram irmãos mais velhos:
- **Meu pai** hospedou-se na casa do meu tio mais velho, que havia chegado antes a São Paulo e conseguido trabalho como ourives por meio dos classificados dos "jornais amarelinhos". Com pequenas tarefas e trabalhos repassados pelo tio, meu pai encontrou na ourivesaria o ofício que transformou sua história.
- **Minha mãe** hospedou-se na casa da irmã mais velha e foi indicada para trabalhar como doméstica na casa de uma senhora que, por coincidência, viria a ser patroa do meu pai na ourivesaria. Foi nesse encontro que meus pais se conheceram.

Crescer nesse ambiente fez com que a ourivesaria se tornasse parte da minha formação cotidiana — costumo dizer que tenho mais tempo de ateliê do que fora da barriga da minha mãe. O projeto transforma essa vivência e o conhecimento do ofício em uma experiência digital interativa e mensurável.

---

## Funcionalidades

- **Página informativa e narrativa:** Apresenta a história familiar, a relação com a ourivesaria e a identidade visual inspirada no ofício (tons terrosos e metálicos, como `#a8895a`, `#5b4630` e `#2b2118`).
- **Cadastro, código de ativação e login:** Fluxo de acesso com validação de código de ativação e armazenamento do identificador do usuário em `sessionStorage`.
- **Quiz sobre ourivesaria:** Questionário interativo que contabiliza acertos e erros ao longo das perguntas.
- **Persistência em banco de dados (MySQL):** Na função `finalizarJogo()`, os resultados são enviados via `fetch` para a API back-end e salvos na tabela `Quiz` vinculados ao usuário (`fkUsuario`).
- **Dashboard de desempenho:** Consulta os resultados gravados no banco para exibir KPIs (aproveitamento, meta e tentativas) e gráficos com **Chart.js** (gráfico de rosca de acertos/erros e evolução por tentativa).

---

## Tecnologias Utilizadas

- **Front-end:** HTML5, CSS3, JavaScript ( `fetch`, `sessionStorage`) e **Chart.js**
- **Back-end:** **Node.js** e **Express** (arquitetura em camadas: `routes`, `controller` e `model`)
- **Banco de dados:** **MySQL**

---

## Estrutura do Projeto (Referência)

```text
├── public/                 # Arquivos estáticos (HTML, CSS, JS do front-end e imagens)
│   ├── cadastro.html
│   ├── login.html
│   ├── quiz.html           # (ou página do quiz)
│   ├── dashboard.html
│   └── css/
│       └── dashboard-quiz.css
├── src/                    # Camadas da API back-end
│   ├── routes/
│   ├── controllers/
│   └── models/
├── app.js                  # (ou server.js) Configuração e inicialização do servidor Express
├── package.json
└── README.md
