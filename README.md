# Projeto de Formulários Google Apps Script

Este projeto consiste em um conjunto de formulários HTML e um script Google Apps Script (`Code.js`) que se integram a uma planilha Google Sheets para automatizar a coleta e organização de dados de diversas operações internas.

## Funcionalidades

O script `Code.js` cria um menu personalizado na interface do Google Sheets, permitindo o acesso rápido a diferentes formulários. Cada formulário é projetado para coletar informações específicas e enviá-las para abas correspondentes na planilha.

Os formulários disponíveis são:

- **Chamado Técnico (CT)**: Para registrar atendimentos técnicos.
- **CGI-DPI-CHEFIA**: Para registro de chamados e encaminhamentos relacionados à chefia.
- **Substituição**: Para gerenciar acessos de substituição de funcionários, incluindo validação de datas e alertas de expiração.
- **Pré-análise**: Para registrar informações de pré-análise de demandas.
- **RH**: Para coletar dados relacionados a recursos humanos, como desligamentos.
- **DPPD (Cronograma)**: Para gerenciar cronogramas e liberações.
- **Sigo/Ouvidoria**: Para registrar informações de atendimentos de Sigo/Ouvidoria.

### Alerta de Datas Expiradas (Substituição)

O script inclui uma funcionalidade para verificar datas de fim de substituição. Se um acesso estiver expirado ou expirar no dia atual e não tiver sido "retirado", um e-mail de alerta é enviado ao usuário ativo e um registro é salvo em uma aba "Acessos Expirados" na planilha.

## Estrutura do Projeto

- `Code.js`: O script principal do Google Apps Script que gerencia a interface, abre os formulários e processa o envio de dados.
- `formulario_chefia.html`: Formulário HTML para registro de dados da chefia.
- `formulario_cronograma.html`: Formulário HTML para registro de cronogramas DPPD.
- `formulario_preanalise.html`: Formulário HTML para registro de pré-análises.
- `formulario_rh.html`: Formulário HTML para registro de dados de RH.
- `formulario_sigo.html`: Formulário HTML para registro de dados de Sigo/Ouvidoria.
- `formulario_substituicao.html`: Formulário HTML para registro de substituições.
- `formulario_tecnico.HTML`: Formulário HTML para registro de chamados técnicos.

## Como Usar

Para utilizar este projeto, siga os passos abaixo:

1.  **Crie uma nova planilha Google Sheets** ou abra uma existente onde deseja integrar os formulários.
2.  No Google Sheets, vá em `Extensões > Apps Script`.
3.  No editor do Apps Script, copie e cole o conteúdo do arquivo `Code.js`.
4.  Para cada arquivo HTML (`formulario_chefia.html`, `formulario_cronograma.html`, etc.), crie um novo arquivo HTML no Apps Script com o mesmo nome (ex: `formulario_chefia`) e cole o conteúdo correspondente.
5.  Salve todos os arquivos no Apps Script.
6.  **Execute a função `onOpen()`** uma vez no editor do Apps Script (selecione `onOpen` no menu de funções e clique em `Executar`). Isso criará o menu "Formulários" na sua planilha.
7.  **Autorize o script** quando solicitado. Você precisará conceder permissões para que o script possa interagir com sua planilha e enviar e-mails.
8.  **Configure o gatilho de tempo (opcional, para alertas de substituição)**:
    - No editor do Apps Script, clique no ícone de relógio (Gatilhos).
    - Clique em `Adicionar Gatilho`.
    - Escolha `checkExpiredDates` para a função a ser executada.
    - Escolha `Baseado no tempo` para o tipo de evento.
    - Defina a frequência (ex: `Todos os dias` e `Às 8h`).
    - Salve o gatilho.

Após a configuração, o menu "Formulários" aparecerá na sua planilha. Ao clicar nos itens do menu, os formulários HTML serão abertos em uma janela modal, permitindo a inserção de dados que serão automaticamente salvos nas abas correspondentes da planilha.


## Funções do Code.js

A função `onOpen()` cria o menu **Formulários** na planilha, com os seguintes itens, cada um abrindo um formulário HTML em uma janela modal:

| Item do menu | Função | Formulário |
|---|---|---|
| Chamado Técnico (CT) | `openFormCt()` | `formulario_tecnico` |
| CGI-DPI-CHEFIA | `openFormChefia()` | `formulario_chefia` |
| Substituição | `openFormSubstituicao()` | `formulario_substituicao` |
| Ver datas Expiradas - Substituição | `checkExpiredDates()` | — |
| Pré-análise | `openFormPreanalise()` | `formulario_preanalise` |
| RH | `openFormRH()` | `formulario_rh` |
| DPPD | `openFormCronograma()` | `formulario_cronograma` |
| Sigo/Ouvidoria | `openFormSigo()` | `formulario_sigo` |

O item "Ver datas Expiradas - Substituição" não abre um formulário: ele executa `checkExpiredDates()`, a mesma função usada pelo gatilho de tempo para alertar sobre acessos de substituição com data de fim expirada.
