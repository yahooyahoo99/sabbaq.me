// A marketing agent's link (?a=<8 letters>): the same release, carrying the agent's code (the agent-apk function marks
// the file and sends the plain release for any code it does not know). Anything else keeps the plain release.
(function () {
  var a = (new URLSearchParams(location.search).get("a") || "").toLowerCase().trim();
  if (!/^[2-9a-hjkmnp-z]{8}$/.test(a)) return;
  // The page's own files go with it, so an agent's driver gets the build this page offers (owner 2026-12-12).
  ["apk", "installer"].forEach(function (id) {
    var link = document.getElementById(id);
    var file = link ? (link.getAttribute("href") || "").split("/").pop() : "";
    if (link) link.href = "https://rxioktlmecdpuyokyatl.supabase.co/functions/v1/agent-apk?a=" + a +
      (/^sabbaq-(?:installer-)?[0-9][0-9A-Za-z._-]{0,60}\.apk$/.test(file) ? "&f=" + encodeURIComponent(file) : "");
  });
})();
