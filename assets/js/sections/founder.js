/* SECTION: founder — chhota "meet the engineer" block. Content: content/home.js -> founder */
RC.section("founder", function (el) {
  var E = RC.esc, F = CONTENT.home.founder, S = CONTENT.site;
  if (!F) { el.innerHTML = ""; return; }
  var initials = (S.founder || "").split(" ").map(function (w) { return w.charAt(0); }).join("").slice(0, 2).toUpperCase();
  var photo = F.photo ? '<img class="fd-photo" src="' + E(F.photo) + '" alt="' + E(S.founder) + '">' : '<span class="fd-photo fd-initials" aria-hidden="true">' + E(initials) + "</span>";
  el.innerHTML = '<section class="s-founder section"><div class="wrap"><div class="fd-card">' + photo +
    '<div class="fd-body"><p class="fd-kicker">' + E(F.kicker) + "</p>" +
    "<h2>" + E(S.founder) + '</h2><p class="fd-role">' + E(S.founderRole) + " · " + E(F.places) + "</p>" +
    '<p class="fd-text">' + RC.tx(F.text) + "</p>" +
    '<ul class="fd-stack">' + RC.list(F.stack, function (t) { return "<li>" + E(t) + "</li>"; }) + "</ul>" +
    '<div class="actions">' +
      (F.linkedin ? '<a class="btn btn-ghost" href="' + E(F.linkedin) + '" target="_blank" rel="noopener">LinkedIn ↗</a>' : "") +
      '<a class="btn btn-ghost" href="' + E(S.founderUrl) + '">Founder profile</a>' +
      '<a class="btn btn-primary" ' + RC.waAttrs("Hi Ashish, I'd like to discuss a project.") + ">Talk to Ashish on WhatsApp</a>" +
    "</div></div></div></div></section>";
});
