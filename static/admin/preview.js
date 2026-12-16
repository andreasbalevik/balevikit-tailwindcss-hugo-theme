// Theme default Decap preview bootstrap.
//
// Registers the site's built stylesheets in the Decap preview pane so
// custom preview templates render with the real design. The stylesheet
// URLs are fingerprinted per build, so they are read from the built
// homepage instead of being hardcoded.
//
// Sites override this file (static/admin/preview.js in the project) with
// their own preview templates. Keep the style registration below when
// overriding, or the templates will render unstyled.
(function () {
  var CMSApi = window.CMS || window.DecapCms;
  if (!CMSApi || !CMSApi.registerPreviewStyle) return;
  fetch('/')
    .then(function (r) {
      return r.text();
    })
    .then(function (html) {
      var doc = new DOMParser().parseFromString(html, 'text/html');
      doc.querySelectorAll('link[rel="stylesheet"]').forEach(function (link) {
        var href = link.getAttribute('href');
        if (href) CMSApi.registerPreviewStyle(href);
      });
    })
    .catch(function () {});
})();
