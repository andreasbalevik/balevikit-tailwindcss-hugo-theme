# Decap CMS-oppsett (Netlify)

Decap CMS lar redaktørar endre innhald i nettlesaren. Backend `git-gateway` skriv commitane rett til GitHub-repoet, og Netlify byggjer nettsida på nytt etter kvart lagring. Oppsettet under er testa i produksjon på to nettstader (desember 2026).

Føresetnader:

- Hugo-nettside med temaet, liggande i eit GitHub-repo.
- Netlify-området byggjer frå same repo.

## 1. Admin-sida: `static/admin/index.html`

Temaet har ein ferdig standardversjon i `static/admin/index.html` (widget i head, Decap nedst i body). Eit prosjekt kan overstyre fila med eigen `static/admin/index.html` for eiga tittel, språk eller branding — Hugo prioriterer prosjektfila framfor temafila. Skal du ha eigen fil, bruk nøyaktig denne rekkjefølgja på scripta:

```html
<!doctype html>
<html lang="nn">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow, noarchive, nosnippet, noimageindex" />
    <title>Administrasjon</title>
    <link rel="cms-config-url" type="text/yaml" href="/admin/config.yml" />
    <!-- Netlify Identity-widgeten må lastast før Decap, elles skjer ingenting ved innlogging. -->
    <script src="https://identity.netlify.com/v1/netlify-identity-widget.js"></script>
  </head>
  <body>
    <noscript>Du må aktivere JavaScript i nettlesaren for å redigere innhaldet.</noscript>
    <!-- Decap CMS nedst i body. I head feilar bootstrap fordi document.body enno ikkje finst. -->
    <script src="https://unpkg.com/decap-cms@^3/dist/decap-cms.js"></script>
  </body>
</html>
```

Reglar:

- Identity-widgeten **må** lastast før Decap-scriptet. Utan skjer ingenting når brukaren klikkar på Login.
- Decap-scriptet skal stå nedst i `<body>`, ikkje i `<head>`. I head feilar oppstarten med `document.body is null`.
- Bruk `decap-cms@^3` (flytande 3.x) eller ein pinna eksakt 3.x-versjon. Unngå `@latest`.
- `noindex, nofollow, noarchive, nosnippet, noimageindex` så admin-sida ikkje vert indeksert eller arkivert.

## 2. Backend: `static/admin/config.yml`

```yaml
backend:
  name: git-gateway
  branch: main # må samsvare med standardgreina i repoet (main eller master)
publish_mode: simple
locale: nn_no # tilpass grensesnittspråket
site_url: https://example.com
display_url: https://example.com
logo_url: /images/logo.png
media_folder: assets/images
public_folder: images
```

Merk:

- `branch` må samsvare med standardgreina i repoet. `main` mot `master` er den vanlegaste feilen.
- Set `logo_url: /images/logo.png` så logoen til nettsida vert vist på innloggingsskjermen. Temaet publiserer logo-ressursen på denne staden via SEO-metaen (og-biletet), så URL-en finst så lenge `logo` er sett i prosjektet.
- `media_folder` er staden i repoet der opplastingar hamnar, `public_folder` er URL-prefixen dei vert refererte med. Med Hugo sin biletepipeline: set `media_folder` til `assets/images` og `public_folder` til `images`, så prosesserer Hugo filene ved bygg (WebP, srcset). Automatisk komprimering i Decap (`media_processing`) er valfri og unødvendig med Hugo-pipeline; ho kan òg bryte temaet sin bilete-partial om ho gjev eksterne URL-ar.
- `commit_messages` er valfrit, men gjer Git-historikken lesbar:

```yaml
backend:
  commit_messages:
    create: 'CMS: opprett {{collection}} “{{slug}}”'
    update: 'CMS: oppdater {{collection}} “{{slug}}”'
    delete: 'CMS: slett {{collection}} “{{slug}}”'
    uploadMedia: 'CMS: last opp “{{path}}”'
    deleteMedia: 'CMS: slett bilde “{{path}}”'
```

## 3. Aktiver i Netlify (gjeld berre éin gong)

1. **Site configuration → Identity** og slå på **Enable Identity**.
2. Same stad, under tenestene: **Git Gateway → Enable**.
3. **Identity → Invite users**: inviter e-postadressene til redaktørane.
4. Redaktøren opnar invitasjons-eposten, stadfestar og lagar passord (`autoconfirm` er av som standard), og går deretter til `/admin/`.

Test på `netlify.app`-domenet inntil eige domene peikar til Netlify. På eit domene som framleis peikar til ein annan host, høyrer `/admin/` til den gamle sida.

## 4. Samlingar som driv Hugo automatisk

- Bruk fil-samlingar (`file:`) for enkelt-sider (framside, kontakt, personvern) og folder-samlingar (`folder:`) for seriar (tenester, utleige).
- Avgrens folder-samlingar med `filter` på eit felt, til dømes `kategori`, slik at `_index.md` i same mappa ikkje kan øydeleggast ved eit uhell frå itemsamlinga.
- Skal mappa berre vere data og ikkje eigne sider, seier `_index.md` i mappa:

```toml
[cascade]
  [cascade.build]
    render = 'never'
    list = 'always'
```

Då dukkar nye filer opp i templatenes range-løkker (prisliste, val i bestillingsskjema) utan å bli publiserte sider eller kome i sitemap.

- Slugs for norske titlar:

```yaml
slug:
  encoding: ascii
  clean_accents: true
  sanitize_symbol: '-'
```

## 5. Verifisering

- Opna `https://<netlify-domenet>/admin/` og kontroller at Login opnar Identity-widgeten.
- Logga inn, gjer ei lita testendring og lagra. Det skal dukke opp ein commit på GitHub, Netlify byggjer om, og endringa er live i løpet av om lag eit minutt.
- Merk: innlogging via Git Gateway fungerer berre på den deploya sida, ikkje mot lokal `hugo server`.

## 6. Feilsøking

| Symptom                                     | Sannsynleg årsak                                                               |
| ------------------------------------------- | ------------------------------------------------------------------------------ |
| Ingenting skjer ved klikk på Login          | Identity-widget manglar i `index.html`, eller er lasta etter Decap            |
| `can't access property "appendChild", document.body is null` | Decap-scriptet står i `<head>`; flytt det nedst i `<body>` |
| Backend-feil om grein/branch                | `branch` i config samsvarer ikkje med standardgreina i repoet                 |
| Login loop rett etter invitasjon            | Invitasjonen er ikkje godteken/stadfesta enno                                 |
| 404 på `/.netlify/git/config` ved manuell curl | Normalt utan token; seier ingenting om gatewayen er på eller av             |
| Bilete frå mediebiblioteket får feil URL    | `media_folder`/`public_folder` samsvarer ikkje med kvar Hugo-prosjektet held assets |
