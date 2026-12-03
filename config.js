/* ==========================================================================
   CONFIGURAÇÃO DO SITE: é aqui que você troca os dados da cliente.
   Salve o arquivo e recarregue a página. Não precisa mexer no index.html.
   ========================================================================== */
window.SITE = {
  // [PREENCHER] Nome do consultório/marca. Vazio = o site usa "Dra. Shayenne Frulani".
  CLINIC_NAME: "",

  // [PREENCHER] WhatsApp no formato 55DDDNUMERO (só números). Ex.: 5524999999999
  // Enquanto estiver como 55DDDNUMERO, os botões abrem um link de teste que não conversa com ninguém.
  WHATSAPP: "55DDDNUMERO",

  // Mensagem pré-preenchida que chega no WhatsApp.
  WHATSAPP_MENSAGEM: "Olá, Dra. Shayenne, vi seu site e gostaria de agendar uma avaliação",

  // [PREENCHER] Instagram, só o usuário, sem @. Ex.: dra.shayenne
  INSTAGRAM: "PREENCHER",

  // [PREENCHER] Horários de atendimento (aparecem na seção Visita). Texto livre por linha.
  HORARIOS: [
    ["Segunda a sexta", "a preencher"],
    ["Sábado", "a preencher"]
  ]
};

(function () {
  var S = window.SITE || {};
  var ready = function (fn) { document.readyState !== "loading" ? fn() : document.addEventListener("DOMContentLoaded", fn); };
  ready(function () {
    var wa = "https://wa.me/" + encodeURIComponent(S.WHATSAPP || "55DDDNUMERO") + "?text=" + encodeURIComponent(S.WHATSAPP_MENSAGEM || "");
    document.querySelectorAll("a[data-wa]").forEach(function (a) { a.href = wa; });

    var ig = (S.INSTAGRAM || "").replace(/^@/, "");
    document.querySelectorAll("a[data-ig]").forEach(function (a) {
      if (ig && ig !== "PREENCHER") { a.href = "https://www.instagram.com/" + encodeURIComponent(ig) + "/"; }
    });

    if (S.CLINIC_NAME) {
      document.querySelectorAll("[data-clinic-name]").forEach(function (el) { el.textContent = S.CLINIC_NAME; });
      document.title = S.CLINIC_NAME + " | " + document.title;
    }

    var hours = document.querySelector("dl[data-hours]");
    if (hours && Array.isArray(S.HORARIOS) && S.HORARIOS.length) {
      hours.textContent = "";
      S.HORARIOS.forEach(function (r) {
        var dt = document.createElement("dt"), dd = document.createElement("dd");
        dt.textContent = r[0]; dd.textContent = r[1];
        hours.appendChild(dt); hours.appendChild(dd);
      });
    }
  });
})();
