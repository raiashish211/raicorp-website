/* SECTION: services — grouped service list.
   data-limit="6" => sirf pehli 6, data-head="off" => heading chhupao, data-only="home" => home ke 3 pillars (content/home.js -> pillars). Content: content/services.js */
RC.section("services", function (el, o) {
  var E = RC.esc, S = CONTENT.services;
  var showHead = o.head !== "off";
  if (o.only === "home" && CONTENT.home && CONTENT.home.pillars) {
    var PL = CONTENT.home.pillars;
    el.innerHTML = '<section class="s-services section"><div class="wrap">' +
      '<div class="section-head"><h2>' + RC.tx(PL.heading) + "</h2><p>" + RC.tx(PL.intro) + "</p></div>" +
      '<div class="svc-pillars">' + RC.list(PL.items, function (p) {
        var s = RC.service(p.id) || {}, price = RC.price(p.from || s.startingFrom);
        return '<a class="svc-pillar" href="' + (p.link || s.link || "service.html?id=" + p.id) + '">' +
          '<span class="svc-ico">' + RC.icon(p.icon || s.icon) + "</span>" +
          '<span class="svc-name">' + E(p.name || s.name) + '</span><span class="svc-short">' + E(p.short || s.short) + "</span>" +
          (price ? '<span class="svc-price">From ' + price + ((p.suffix || s.priceSuffix) ? " " + E(p.suffix || s.priceSuffix) : "") + "</span>" : "") +
          "</a>";
      }) + "</div>" +
      '<p class="svc-more"><a href="services.html">' + E(PL.allLabel || "See all services") + " →</a></p>" +
      "</div></section>";
    return;
  }
  var body = RC.list(S.groups, function (g) {
    var items = S.items.filter(function (s) { return s.group === g.id; });
    return '<div class="svc-group"><div class="svc-group-head"><h3>' + E(g.name) + "</h3><p>" + E(g.blurb) + "</p></div>" +
      '<div class="svc-list">' + RC.list(items, function (s) {
        var price = RC.price(s.startingFrom);
        return '<a class="svc" href="' + (s.link || "service.html?id=" + s.id) + '">' +
          '<span class="svc-ico">' + RC.icon(s.icon) + "</span>" +
          '<span class="svc-body"><span class="svc-name">' + E(s.name) + '</span><span class="svc-short">' + E(s.short) + "</span>" +
          (price ? '<span class="svc-price">From ' + price + (s.priceSuffix ? " " + E(s.priceSuffix) : "") + "</span>" : "") +
          "</span></a>";
      }) + "</div></div>";
  });
  el.innerHTML = '<section class="s-services section"><div class="wrap">' +
    (showHead ? '<div class="section-head"><h2>' + RC.tx(S.heading) + "</h2><p>" + RC.tx(S.intro) + "</p></div>" : "") +
    body + "</div></section>";
});
