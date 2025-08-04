function onOpen() { 
    var ui = SpreadsheetApp.getUi(); // Acessa a interface da planilha
    ui.createMenu("Formulários") // Cria o menu "Formulários"
      .addItem("Chamado Técnico (CT)", "openFormCt") // Adiciona o item "Chamado Técnico (CT)" ao menu
      .addItem("CGI-DPI-CHEFIA", "openFormChefia") // Adiciona o item "CGI-DPI-CHEFIA" ao menu
      .addItem("Substituição", "openFormSubstituicao") // Adiciona o item "Substituição" ao menu
      .addItem("Ver datas Expiradas - Substituição", "checkExpiredDates") // Adiciona o item "Ver datas Expiradas - Substituição"
      .addItem("Pré-análise", "openFormPreanalise") // Adiciona o item "Pré-análise"
      .addItem("RH", "openFormRH") // Adiciona o item "RH"
      .addItem("DPPD", "openFormCronograma") // Adiciona o item "DPPD"
      .addItem("Sigo/Ouvidoria", "openFormSigo") // Adiciona o item "Sigo/Ouvidoria"
      //.addSeparator()
      //.addItem("📊 Atualizar Painel DPI", "atualizarPainelConsolidado")
      .addToUi(); // Exibe o menu na interface
  }
  
  // Funções para abrir formulários
  function openFormCt() {
    var htmlOutput = HtmlService.createHtmlOutputFromFile("formulario_tecnico")
      .setWidth(1366)
      .setHeight(768);
    SpreadsheetApp.getUi().showModalDialog(
      htmlOutput,
      "Chamados Técnicos - Atendimentos - CGI-Sentinela"
    );
  }
  
  function openFormChefia() {
    var htmlOutput = HtmlService.createHtmlOutputFromFile("formulario_chefia")
      .setWidth(1366)
      .setHeight(768);
    SpreadsheetApp.getUi().showModalDialog(
      htmlOutput,
      "Chamados Técnicos - Atendimentos - CGI-DPI-CHEFIA"
    );
  }
  
  function openFormSubstituicao() {
    var htmlOutput = HtmlService.createHtmlOutputFromFile(
      "formulario_substituicao"
    )
      .setWidth(1366)
      .setHeight(768);
    SpreadsheetApp.getUi().showModalDialog(htmlOutput, "Substituição");
  }
  
  function openFormPreanalise() {
    var htmlOutput = HtmlService.createHtmlOutputFromFile("formulario_preanalise")
      .setWidth(1366)
      .setHeight(768);
    SpreadsheetApp.getUi().showModalDialog(
      htmlOutput,
      "CGI-PRÉ-ANÁLISE - CGI/DPI"
    );
  }
  
  function openFormRH() {
    var htmlOutput = HtmlService.createHtmlOutputFromFile("formulario_rh")
      .setWidth(1366)
      .setHeight(768);
    SpreadsheetApp.getUi().showModalDialog(htmlOutput, "Formulário RH");
  }
  
  function openFormCronograma() {
    var htmlOutput = HtmlService.createHtmlOutputFromFile("formulario_cronograma")
      .setWidth(1366)
      .setHeight(768);
    SpreadsheetApp.getUi().showModalDialog(htmlOutput, "DPPD");
  }
  
  function openFormSigo() {
    var htmlOutput = HtmlService.createHtmlOutputFromFile("formulario_sigo")
      .setWidth(1366)
      .setHeight(768);
    SpreadsheetApp.getUi().showModalDialog(
      htmlOutput,
      "Formulário Sigo"
    );
  }
  
  
  /// Função chamada no envio do formulário de Chamado Técnico (CT)
  function submitFormCt(data) {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Chamado Técnico (CT)");
  
    // Cria a aba se não existir
    if (!sheet) {
      sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet("Chamado Técnico (CT)");
      sheet.appendRow([
        "Data de Atendimento",
        "Chamado(s)",
        "Solicitante",
        "Solicitação",
        "Atendente",
        "Observações",
        "Vinculado"
      ]);
  
      // Aplica formato de checkbox na coluna Vinculado (coluna G)
      var checkboxRange = sheet.getRange("G2:G");
      checkboxRange.insertCheckboxes();
    }
  
    // Adiciona os dados recebidos na próxima linha
    sheet.appendRow([
      data.dataAtendimento,
      data.chamados,
      data.solicitante,
      data.solicitacao,
      data.atendente,
      data.observacoes,
      data.vinculado // booleano: true ou false
    ]);
  
    // Garante que a nova linha tenha checkbox na coluna Vinculado
    var lastRow = sheet.getLastRow();
    var cell = sheet.getRange(lastRow, 7); // Coluna G
    cell.insertCheckboxes();
  }
  
  
  function submitFormChefia(data) {
    Logger.log(data); // Adicione esta linha para logar os dados recebidos
    var sheet =
      SpreadsheetApp.getActiveSpreadsheet().getSheetByName("CGI-DPI-CHEFIA");
    if (!sheet) {
      sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet("CGI-DPI-CHEFIA");
      sheet.appendRow([
        "Data de Atendimento",
        "Chamado(s)",
        "Grupo solicitante",
        "Solicitação",
        "Atendente",
        "Observações",
        "Concluído ou Local de Encaminhamento",
      ]);
    }
    sheet.appendRow([
      data.dataAtendimento,
      data.chamados,
      data.grupoSolicitante,
      data.solicitacao,
      data.atendente,
      data.observacoes,
      data.concluidoOuLocal,
    ]);
  }
  
  function submitFormSubstituicao(data) {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Substituição");
  
    if (!sheet) {
      sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet("Substituição");
      sheet.appendRow([
        "Origem do chamado",
        "Solicitante",
        "Dar acesso ao Func.",
        "Função",
        "Motivo",
        "Data Início",
        "Data Fim",
        "Retirado em:",
        "Executor",
        "Observações"
      ]);
    }
  
    const newRow = [
      data.origem,
      data.solicitante,
      data.dar_acesso,
      data.funcao,
      data.motivo,
      data.data_inicio,
      data.data_fim,
      data.retirado_em,
      data.executor,
      data.observacoes
    ];
  
    sheet.appendRow(newRow); // apenas aqui!
  
    const lastRow = sheet.getLastRow();
    const dataFimCell = sheet.getRange(lastRow, 7); // Coluna "Data Fim"
  
    if (typeof data.data_fim === "string" && data.data_fim.toLowerCase() === "indeterminado") {
      dataFimCell.setBackground("#00FF00"); // verde limão
    } else {
      dataFimCell.setBackground(null); // sem cor
    }
  }
  
  
  
  function checkExpiredDates() {
    var sheet =
      SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Substituição");
    if (!sheet) return;
  
    var data = sheet.getDataRange().getValues();
    var today = new Date();
    today.setHours(0, 0, 0, 0); // Set to the beginning of today
    var alerts = [];
    var logEntries = [];
  
    for (var i = 1; i < data.length; i++) {
      var endDate = data[i][6]; // Supondo que "Data Fim" esteja na 7ª coluna (índice 6)
      var retiradoEm = data[i][7]; // Supondo que "Retirado em" esteja na 8ª coluna (índice 7)
      var darAcesso = data[i][2]; // Supondo que "Dar acesso ao Func." esteja na 3ª coluna (índice 2)
  
      if (
    !endDate ||
    typeof endDate === "string" && (
      endDate.trim() === "" ||
      endDate.toLowerCase() === "indeterminado" ||
      endDate.toLowerCase().includes("undefined")
    )
  ) {
    continue;
  }
  
  
      // Converta endDate para um objeto Date se ainda não for
      if (!(endDate instanceof Date)) {
        endDate = new Date(endDate);
      }
  
      if (!isNaN(endDate.getTime())) {
        // Verifique se endDate é uma data válida
        endDate.setHours(0, 0, 0, 0);
  
        if (endDate <= today && !retiradoEm) {
          var formattedDate = Utilities.formatDate(
            endDate,
            Session.getScriptTimeZone(),
            "dd/MM/yyyy"
          );
          var message = `Atenção! O acesso '${darAcesso}' está expirado ou expira hoje e nenhum acesso foi retirado. Data de fim: ${formattedDate}.`;
          alerts.push(message);
          logEntries.push({ date: formattedDate, message: message });
        }
      }
    }
  
    if (alerts.length > 0) {
      MailApp.sendEmail({
        to: Session.getActiveUser().getEmail(),
        subject: "Alerta de Data Expirada",
        body: alerts.join("\n\n\n"),
      });
      logExpiredDates(logEntries);
    }
  }
  
  function logExpiredDates(entries) {
    if (!Array.isArray(entries)) return;
  
    var sheet =
      SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Acessos Expirados");
    if (!sheet) {
      sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet("Acessos Expirados");
      sheet.appendRow(["Data da Notificação", "Data Expirada", "Mensagem"]);
    }
  
    var now = new Date();
    entries.forEach(function (entry) {
      sheet.appendRow([now, entry.date, entry.message]);
    });
  
    // Formatação - aplicando estilos
    var lastRow = sheet.getLastRow();
    var range = sheet.getRange(2, 1, lastRow - 1, 3); // Exclui o cabeçalho (primeira linha)
  
    // Aplicar formatação de data às colunas de data
    var dateColumns = sheet.getRange(2, 1, lastRow - 1, 2); // "Data da Notificação" e "Data Expirada"
    dateColumns.setNumberFormat("dd/MM/yyyy");
  
    // Aplicar negrito ao cabeçalho
    sheet.getRange(1, 1, 1, 3).setFontWeight("bold");
  
    for (var i = 2; i <= lastRow; i++) {
      // Inicia em 2 para ignorar o cabeçalho
      if (i % 2 === 0) {
        sheet.getRange(i, 1, 1, 3).setBackground("#f0f0f0"); // Cor clara para linhas pares
      }
  
      // Colocar o nome em negrito na coluna de "Mensagem" (supondo que seja a terceira coluna)
      var messageCell = sheet.getRange(i, 3); // Terceira coluna
      messageCell.setFontWeight("bold"); // Define o texto em negrito
    }
  
    // Alinhar texto ao centro nas colunas de data
    var dateRange = sheet.getRange(2, 1, lastRow - 1, 2); // Colunas de data
    dateRange.setHorizontalAlignment("center");
  
    // Alinhar texto à esquerda na coluna de mensagem
    var messageRange = sheet.getRange(2, 3, lastRow - 1); // Coluna de mensagem
    messageRange.setHorizontalAlignment("left");
  
    // Autoajuste das colunas
    sheet.autoResizeColumns(1, 3);
  }
  
  function createTimeDrivenTriggers() {
    var triggers = ScriptApp.getProjectTriggers();
    for (var i = 0; i < triggers.length; i++) {
      ScriptApp.deleteTrigger(triggers[i]);
    }
  
    ScriptApp.newTrigger("checkExpiredDates")
      .timeBased()
      .everyDays(1)
      .atHour(8)
      .create();
  }
  
  function setup() {
    createTimeDrivenTriggers();
  }
  
  function deleteAllTriggers() {
    var triggers = ScriptApp.getProjectTriggers();
    for (var i = 0; i < triggers.length; i++) {
      ScriptApp.deleteTrigger(triggers[i]);
    }
  }
  
  // Função para submeter formulário de Pré-análise
  function submitFormPreanalise(data) {
    var sheet =
      SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Pré-análise");
    if (!sheet) {
      sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet("Pré-análise");
      sheet.appendRow([
        "Data de Atendimento",
        "Chamado",
        "Solicitante",
        "Solicitação",
        "Atendente",
        "Observações",
        "Situação",
      ]);
    }
    sheet.appendRow([
      data.dataAtendimento,
      data.chamados,
      data.solicitante,
      data.solicitacao,
      data.atendente,
      data.observacoes,
      data.situacao,
    ]);
  }
  
  // Função para submeter formulário RH
  function submitFormRH(data) {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("RH");
    if (!sheet) {
      sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet("RH");
      sheet.appendRow([
        "Nome",
        "Data Saída",
        "Motivo",
        "Observação",
        "Recebido como",
        "Chamado",
        "Data CT/E-mail",
      ]);
    }
    sheet.appendRow([
      data.nome,
      data.dataSaida,
      data.motivo,
      data.observacao,
      data.recebidoComo,
      data.chamado,
      data.dataCTEmail,
    ]);
  }
  
  // Função submeter formulário cronograma dppd
  function submitFormCronograma(data) {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("DPPD");
    if (!sheet) {
      sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet("DPPD");
      sheet.appendRow([
        "CHAMADO",
        "NOME",
        "UNIDADE",
        "GRUPOS (Produção)",
        "DATA DE LIBERAÇÃO",
        "DATA DE RETIRADA",
        "SITUAÇÃO",
      ]);
    }
    sheet.appendRow([
      data.chamado,
      data.nome,
      data.unidade,
      data.grupos,
      data.dataLiberacao,
      data.dataRetirada,
      data.situacao,
    ]);
  }
  
  function submitFormSigo(data) {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("SIGO");
    if (!sheet) {
      sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet("SIGO");
      sheet.appendRow([
        "Data",
        "Sigo",
        "Assunto",
        "Natureza",
        "Atendente",
        "Observações",
        "Situação",
      ]);
    }
    sheet.appendRow([
      data.data,
      data.sigo,
      data.assunto,
      data.natureza,
      data.atendente,
      data.observacoes,
      data.situacao,
    ]);
  }
  