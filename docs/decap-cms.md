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
- Temaet leverer admin-sida og invitasjons-handtering som standard, så eit nytt prosjekt treng ingen eigne filer for å få invitasjonsflyten til å virke. Invitasjonslenker kan lande på ei vanleg side med token i hash (`#invite_token=…`); temaets `utils/identity-invite-loader.html` lastar då Identity-widgeten, opnar passordboksen og sender brukaren til `/admin/` etter innlogging. Loaderen går ikkje på login-sida (layout `login`), som handterar tokenar sjølv. Prosjekt med eiga invitasjons-handtering slår loaderen av ved å leggje ein tom `layouts/partials/utils/identity-invite-loader.html` i prosjektet.

## 2. Backend: `static/admin/config.yml`

```yaml
backend:
  name: git-gateway
  branch: main # må samsvare med standardgreina i repoet (main eller master)
publish_mode: simple
locale: nn_no # tilpass grensesnittspråket
logo_url: /images/logo.png
media_folder: assets/images
public_folder: images
```

Merk:

- `branch` må samsvare med standardgreina i repoet. `main` mot `master` er den vanlegaste feilen.
- `site_url` og `display_url` er medvetne utelatne i eksempelet: `display_url` legg ein knapp øvst i CMS-et som berre går til produksjonsframsida, òg ved lokal redigering med proxyserveren, så knappen viser aldri utkastet brukaren redigerer. Kladdar ser ein i forhandvisingspanelet. Legg `site_url` tilbake berre om samlingane får `preview_path` med redaksjonell arbeidsflyt seinare.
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
4. Sjekk at **Site URL** i Identity-innstillingane har rett domene (til dømes `https://<netlify-domenet>` inntil eige domene peikar til Netlify). Stien er valfri: med `/admin/` landar lenkene rett i CMS-et, og landar dei på ei vanleg side, handterer temaet dei automatisk (sjå §1).
5. Redaktøren opnar invitasjons-eposten, stadfestar og lagar passord (`autoconfirm` er av som standard), og går deretter til `/admin/`.

Test på `netlify.app`-domenet inntil eige domene peikar til Netlify. På eit domene som framleis peikar til ein annan host, høyrer `/admin/` til den gamle sida.

## 4. Eiga innloggingsside (tilrådd)

Temaet har ein ferdig innloggingsside (`layouts/_default/login.html`) med nettsidelogoen og sitenamnet frå prosjektet. Ho erstattar widget-knappen: besøkande på `/admin/` vert sende til `/login/`, loggar inn der, og kjem tilbake til `/admin/` med sesjonen i nettlesaren. Decap brukar same sesjonen vidare, så admin-sida treng ingen endringar.

Sett opp i prosjektet:

1. Lag `content/login/_index.md`:

```yaml
---
layout: login
robots: noindex, follow
sitemap:
  disable: true
---
```

2. Legg desse redirect-reglane **fyrst** i `netlify.toml` (rekkjefølgja tel):

```toml
[[redirects]]
  from = "/login"
  to = "/login/"
  status = 200
  force = true

[[redirects]]
  from = "/login/*"
  to = "/login/:splat"
  status = 200
  force = true

[[redirects]]
  from = "/admin/*"
  to = "/admin/:splat"
  status = 200
  force = true
  conditions = {Role = ["admin"]}

[[redirects]]
  from = "/admin/*"
  to = "/login/"
  status = 401
  force = true
```

3. I Netlify Identity: opprett rolla `admin` (eller namnet du brukar ovanfor) og tildel ho til kvar redaktørbrukar. Utan rolla slepp ikkje brukarane forbi redirecten til `/admin/`.

Slik verkar det:

- Uinnlogga treff på `/admin/*` vert skrivne om til `/login/` (401). Etter innlogging set `@netlify/identity` ein `nf_jwt`-cookie; brukarar med rolla får 200-gjennomgang til `/admin/`, og Decap finn same sesjonen i `localStorage`.
- Logo, faviconar og CSS vert publiserte under `/login/` av `login-assets`-partialen frå logo- og favicon-params i prosjektet. Ingen eigne login-filer trengst i prosjektet.
- `@netlify/identity` vert lasta frå CDN via importmap i layouten (versjon 2.0.1), så prosjektet treng ingen npm-avhengnad for innloggingssida.
- Heile nettsida bak innlogging (medlemssider): bruk `/*` i staden for `/admin/*` i dei to siste reglane.
- `site.Params.credit` (tabell med `label` og `url`) gjev valfri kredittlenke nedst på innloggingssida.
- Logikken (invitasjon, gjenoppretting, feilmeldingar, ventetilstand) er testa med `npm test` i temaet.

## 5. Samlingar som driv Hugo automatisk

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

Unntak for adapter-sidor: genererer ein `_content.gotmpl`-adapter sider frå bladfilene (sjå §9 prinsipp 4), er det ofte ryddigare å **ikkje** bruke cascade, men setje `build` på kvar bladfil. Ein cascade på mappa ville òg fanga dei genererte sidene og gjere dei usynlege. Kva som passar, avgjerast av om sida har adapterar eller berre lister – det er ei lokalavgjerd, ikkje ein regel.

- Slugs for norske titlar:

```yaml
slug:
  encoding: ascii
  clean_accents: true
  sanitize_symbol: '-'
```

## 6. Preview i Decap

Temaets `static/admin/index.html` lastar `/admin/preview.js` etter Decap-scriptet. Temaets eige `preview.js` registrerer berre stilarka frå den bygde framsida, slik at previewen får same design som nettsida. Hugo publiserer stilarka med fingeravtrykk i filnamnet, så dei vert lesne frå framsida i staden for å vere hardkoda.

Prosjekt med eigne preview-malar legg `static/admin/preview.js` i prosjektet. Statiske filer frå prosjektet vinn over temaets filer med same sti. Filen registrerer malar med `CMS.registerPreviewTemplate(samlingsnamn, komponent)` der komponenten er ein `createClass`-komponent med `h()` (React sin `createElement`) som begge ligg globalt etter at Decap er lasta. Bilete må løysast med `getAsset(sti)` frå props, ikkje direkte sti, fordi Hugo berre publiserer prosesserte biletevariantar, ikkje originalane på `public_folder`-stien.

Previewen er ei tilnærming, ikkje eit Hugo-bygg. Ein komponent ser berre data frå den eine filen som vert redigert. Hugo-deler som hentar andre filer, biletebeskjæring, `srcset`, menyar og JavaScript vert ikkje køyrde i previewen. Preview-malane må spegle Hugo-malane og oppdaterast når dei endrast. Prosjekt som treng full kontroll lokalt, brukar `hugo server`; på Netlify gjev berre deploy-preview frå branch eller PR eit identisk bygg. Prosjekt med eigne preview-malar bør køyre ein byggjesjekk som stadfestar at kvart registrerte preview-namn finst som samling i `config.yml`, sidan ein skrivefeil elles gjev standard preview utan feilmelding.

Kva preview-malen bør vise, kjem an på kva Decap kan vite om den eine fila som vert redigert (sjå òg §9 prinsipp 12):

- **Enkelt-sidefiler** (`file:`-samlingar): spegl heile sida seksjon for seksjon med delte hjelparar og verkelege CSS-klasar frå Hugo-malane.
- **Mappe-oppføringar** (`folder:`-samlingar): render raden eller seksjonen oppføringa vert ein del av på listesida – aldri ei oppfunnen heil listeside.
- **Aggregatsider** (sida som listar ei anna samling, til dømes tenestesida): vis eigen hero pluss ei ærleg setning om at lista kjem frå samlinga, sidan den eine oppføringa ikkje når dei andre.
- **Konfigurasjonslister**: berre namna, med ei tom-melding når lista er tom.

Vikle kvar mal i tryggleik (`try`/`catch`) som viser ei roleg feilmelding, så éi øydelagd oppføring ikkje blankar heile CMS-et. Skjulte systemfelt (`build`, `layout`, `robots`) har ingen plass i previewen – dei er røyrleggjarbeid, ikkje innhald.

Byggportar frå dag éin (køyr før `hugo`, gjerne i `prebuild`):

- Registrerte preview-namn finst i `config.yml` – og omvendt: kvar samling eller fil har ein preview-mal, eller står eksplisitt på ei løyveliste (til dømes enkle sider som bewust får standard-preview).
- `node --check` på `preview.js`.
- Stil-henteblokka frå temaet overlevde eit eventuelt prosjektoverbrygg (temaets `preview.js` hentar finger-avtrykte stilark frå framsida; eit overstyr må behalde blokka).
- Relasjons-widgetar peikar på samlingar/filer som finst (`collection` + `file`/`folder`).
- `config.yml` er gyldig YAML.

Einaste retningslinja, ikkje eit krav: portane er statiske sjekkar på tekst og namn. Dei køyrer ikkje Hugo eller nettlesaren, så dei fangar ikkje røyrlege feil inni Decap – dei er eit tidleg varsel, ikkje ein garanti.

### Lokal testing mot Hugo lokalt

Med `local_backend: true` i `config.yml` brukar Decap ein lokal proxyserver i staden for Netlify når admin-sida vert opna frå `localhost` eller `127.0.0.1`. På produksjonsdomenet er innstillinga utan verknad.

Køyr proxyserveren og Hugo i kvar sin terminal i prosjektrota:

```sh
npm run cms-proxy # netlify-cms-proxy-server på port 8081
npm run dev       # hugo server på 127.0.0.1:1313
```

Opna `http://localhost:1313/admin/`. Proxyserveren må køyre i same mappe som git-repoet. Publiserer du i Decap lokalt, vert endringane committa lokalt på greina proxyserveren starta frå. Hugo byggjer sida på nytt med ein gong og nettlesaren lastar på nytt, så publiser i Decap for å lagre før du skriv vidare. Inspiser lokale commits med `git log` og `git status` før dei eventuelt vert pusha.

## 7. Verifisering

- Opna `https://<netlify-domenet>/admin/` og kontroller at Login opnar Identity-widgeten.
- Logga inn, gjer ei lita testendring og lagra. Det skal dukke opp ein commit på GitHub, Netlify byggjer om, og endringa er live i løpet av om lag eit minutt.
- Merk: innlogging via Git Gateway fungerer berre på den deploya sida, ikkje mot lokal `hugo server`.

## 8. Feilsøking

| Symptom                                     | Sannsynleg årsak                                                               |
| ------------------------------------------- | ------------------------------------------------------------------------------ |
| Ingenting skjer ved klikk på Login          | Identity-widget manglar i `index.html`, eller er lasta etter Decap            |
| `can't access property "appendChild", document.body is null` | Decap-scriptet står i `<head>`; flytt det nedst i `<body>` |
| Backend-feil om grein/branch                | `branch` i config samsvarer ikkje med standardgreina i repoet                 |
| Login loop rett etter invitasjon            | Invitasjonen er ikkje godteken/stadfesta enno                                 |
| 404 på `/.netlify/git/config` ved manuell curl | Normalt utan token; seier ingenting om gatewayen er på eller av             |
| Invitasjonslenke gjer ingenting etter klikk | Lenka landar på ei side utan Identity-widget eller på feil domene. Temaet lastar widgeten automatisk på vanlege sider når URL-en har token i hash (`#invite_token=…`). Site URL i Identity-innstillingane må ha rett domene (til dømes `netlify.app`-domenet inntil eige domene peikar til Netlify). Stien er valfri: temaet lastar widgeten ved token i hash og sender brukaren til `/admin/` etter innlogging, men `/admin/` som Site URL-sti er enklast fordi lenka då landar rett i CMS-et; send invitasjonen på nytt etter endring |
| Bilete frå mediebiblioteket får feil URL    | `media_folder`/`public_folder` samsvarer ikkje med kvar Hugo-prosjektet held assets |

## 9. Strukturere innhald i Decap

Denne delen samlar erfaringar frå oppsettet på leikangerauto.no (desember 2026). Det er retningslinjer, ikkje reglar: nettstader har ulike innhaldstypar, og ein god struktur for ein verkstad er ikkje nødvendigvis rett for ein klubb eller ein butikk. Prinsippa under reiser likevel godt, og målet er det same overalt: ein redaktør skal kunne legge til og endre innhald i Decap utan utviklarhjelp, og ting som «berre skal virke» (ny teneste dukkar opp i prislista og bestillingsskjemaet) skal faktisk virke.

Sjekkliste før ein ny innhaldstype vert sett opp – svar på desse fyrst:

- Kvar bur innhaldet? Éi kjelde, éin eigar (sidefil, datafil eller params).
- Kva kan avleidast frå andre felt i staden for å lagrast eigne verdiar (slug, pris, knappetekst, metabeskriving)?
- Trengst taksonomi (taggar/kategoriar), og kor bur ho? Ein mekanisme per aksje, ikkje to overlappande.
- Skal typen ha eigne sider (genererte frå kjelda), eller berre seksjonar på ei side?
- Kva skal vere påkrevd for at sida skal verke? Kva er ekte valfritt?
- Korleis skal akkurat dette sjå ut i Decap: rekkefølgje, gruppering, sammendrag, preview?
- Korleis vert dette publisert: direkte til hovudgreina (`simple`), eller trengst utkast/gjennomgang og commit-meldingar? Kva er sikkerhetsnettet om noko går gale?

### Prinsipp

**1. Éi kjelde per sak.** Kvar opplysning skal ha nøyaktig éin heimstad. Taksonomi (taggar, tenestekategoriar) bur i datafiler under Konfigurasjon i Decap (`data/tagger.yml`, `data/tenestekategoriar.yml`), kontaktinfo som vert brukt fleire stader (telefon, adresse, opningstider) bur i prosjektparams, og sidetekstar bur på sida eller i ein datafil sida les frå (til dømes `data/kontakt.yml` for ei generert kontaktside). Når éi opplysning finst to stader, driv dei frå kvarandre – det er den vanlegaste feilen i eit CMS-oppsett.

**2. Skjemaet speglar sida.** Feltrekkefølgja i Decap skal vere den same som rekkefølgja innhaldet møter lesaren på sida. Då finn redaktøren fram utan å tenkje, og spørsmål om «kvar på sida kjem dette?» svarar seg sjølv. Maskineri som redaktøren ikkje skal røre (Hugo `build`, layout, robots, sitemap) ligg nedst som skjulte felt med trygge standardar. Ein framside kan til dømes nestast som objekt per seksjon – `hero`, `tenester`, `kvifor`, `utleige`, `faqgruppe` – i same rekkefølgje som seksjonane på sida, medan ein oppføring i ei mappe-samling ofte er flat. Tilpass til innhaldstypen.

**3. Lagre visningstekst, leid maskinverdiar.** Lagr det menneska skriv og les (tittel, namn), og leid det tekniske frå det: nettadresse-id/slug frå tittelen eller namnet med slug-partialen i malane, prisar rekna frå alternativlista, knappar laga frå tenestenamnet, «Les meir»-lenker frå første tagg. Då treng ingen vedlikehalde ein id ved sidan av tittelen, og ein omdøying er éin stad å endre (med åtvaring i hjelpeteksten: om ein endrar eit namn som andre oppføringar peikar på, må ein endre dei òg). I praksis: filnamnet er slugen ved oppretting (Decap lagar det frå tittelen), og malane leiar visningsslugen frå tittel/namn med slug-partialen (`æ→ae`, `ø→oe`, `å→aa`, samle ikkje-alfanumeriske teikn til éin bindestrek). Metabeskriving kan leidast frå tittel + ingress + pris i adapteren i staden for å verte eit eige felt på kvar oppføring; prisintervall for ei utleigegruppe kan reknast ut frå prisane i alternativlista. Kjenn etter per felt: kan Hugo rekne det ut frå noko som allereie finst, er det sjeldan verdt eit redaktørfelt.

**4. Generer sider frå adapterar når noko allereie finst.** Detaljesider per teneste, temasider per tagg, FAQ-side av alle spørsmålsgrupper og kontaktsida kan alle genererast av content adapters frå den eine kjelda. Bladfilene som ber dataa får `render: never` (+ `list: never` der dei heller ikkje skal i lister), så dei aldri vert publiserte dobbelt. Ein redaktør endrar éin stad; resten fylgjer automatisk, eventuelt med alias frå gamal adresse. Ramma i ein adapter er enkel – les kjeldefilene ein gong, filtrer skjulte oppføringar, og legg til genererte sider med parametra frå kjelda:

```gotmpl
{{ range $fil := os.ReadDir "content/utleige" }}
  {{ if and (hasSuffix $fil.Name ".md") (ne $fil.Name "_index.md") }}
    {{ $fm := unmarshal (index (split (os.ReadFile (printf "content/utleige/%s" $fil.Name)) "---") 1) }}
    {{ if and (ne $fm.skjul true) $fm.title }}
      {{ $.AddPage (dict
        "path" ($fil.Name | replaceRE "\\.md$" "")
        "kind" "page"
        "type" "utleige"
        "layout" "rental-group"
        "title" $fm.title
        "params" (dict "intro" $fm.intro "alternativ" $fm.alternativ)
      ) }}
    {{ end }}
  {{ end }}
{{ end }}
```

Eigenskapen `list: never` på bladfilene held dei borte frå `RegularPages` når dei berre skal vere data; `list: always` held dei i lista når templatar treng å nå dei der òg (som tenestene). Sidan ingen av leikangerauto-adapterane brukar cascade, ligg `build` på kvar fil – sjå unntaket i §5.

**5. Ein skjulebrytar, øvst, standard av.** Kvar oppføringssamling (og kvar side i Sider/Konfigurasjon) får feltet «Skjul frå nettsida» som fyrste felt, standard `false`. På = borte overalt: lister, skjema, genererte sider, sitemap (via `noindex`). Ein namn og éin åtferd overalt gjer at redaktøren lærer brytaren éin gong. Skjuling er ikkje sletting – innhaldet ligg framleis i repoet med alt innhaldet sitt. Alle formene byrjar likt, så brytaren vert funnen utan å bla:

```yaml
- label: Skjul frå nettsida
  name: skjul
  widget: boolean
  default: false
```

Merknad: same etikett, litt ulik verknad er lovleg om hjelpeteksten seier det – ei heil side skjulast frå søk/sitemap, medan ei oppføring skjulast òg med den genererte sida si. Datafiler på disk treng ikkje lagre nøkkelen i det heile tatt: utelaten nøkkel tydar usynleg (`false`) i malane som sjekkar `ne … true`.

**6. Påkrevd berre det som må finnast.** Gå gjennom alle felt ved oppsett og spør: «Viss dette feltet er tomt, vert sida broten eller berre fattigare?» Ting som må finnast for at sida skal verke (tittel, kategorival, svar på eit spørsmål, gruppa som front-FAQ peikar på) skal vere `required`. Ting som er ekte valfritt (bilete, detaljar, mobilvariant av spørsmål, forma til ein tagg) skal vere valfrie. Decap krev det meste som standard; det er `required: false`-feltene ein må grunngje særskilt. I leikangerauto ligg tittel, kort beskriving og pris som implisitt påkrevde, medan taggar, detaljar og bilete er eksplisitt valfrie – det treng ikkje vere slik alle stader, men gjennomsøkinga bør gjerast bevisst per innhaldstype.

**7. Sammendrag og val viser namn, aldri id.** Bruk `summary` på lister og `display_fields` på relasjonar mot det menneskelege namnet (`tittel`/`namn`), slik at redaktøren ser «Bremser», ikkje `bremser` eller `einKolonne`. Relasjonar lagrer visningsteksten (`value_field` på tittel/namn), og malane leid slugen frå han – same mønster som i prinsipp 3. Ein nøsta liste kan leggje til éin stabil skiljeleg eigenskap ved sidan av namnet (til dømes namn + pris for eit utleigealternativ) – men aldri ein id eller ein slug.

**8. Grupper følgjesvenar som eitt objekt.** Bilete + alt-tekst, tittel + ingress og liknande par høyrer saman i eitt objekt på bruksstaden, så alt-teksten ikkje vert ståande att utan bilete (eller omvendt). Eit bilete er difor nesten alltid eit objekt, aldri to lause felt spreidde frå kvarandre:

```yaml
- label: Hero-bilete
  name: bilete
  widget: object
  required: false
  fields:
    - { label: Bilete, name: src, widget: image, required: false }
    - { label: Alt-tekst, name: alt, widget: string, required: false }
```

Om alt-tekst skal vere påkrevd, er ei redaksjonell avgjerd per prosjekt – mønsteret er berre at ho bur saman med biletet. Seksjonsobjekt som `kvifor` (tittel, ingress, liste, lenke, bilete) følgjer same tanke: det som vert lese saman, redigerast saman.

**9. Taksonomi éin stad under Konfigurasjon, vald med relasjonar.** Kontrollerte ordlister (taggar, tenestekategoriar) bur i datafiler ei gong, redigerte frå ei eiga Konfigurasjon-samling i Decap (`data/tagger.yml`, `data/tenestekategoriar.yml`). Oppføringar vel verdiar med relasjons-widget som lagrar visningsteksten, og hjelpeteksten viser vegen ved behov – «Ny kategori? Opprett han fyrst under Konfigurasjon»:

```yaml
- label: Kategori
  name: kategori
  widget: relation
  collection: konfigurasjon
  file: tenestekategoriar
  value_field: kategoriar.*.namn
  display_fields: kategoriar.*.namn
  search_fields: kategoriar.*.namn
  hint: Ny kategori? Opprett han fyrst under Konfigurasjon.
```

Fritekst i staden for relasjon bryt dei stille samanlikningane i malane (`kategori == «Dekk og felg»`), og ein omdøying av eit ordliste-namn må gjerast saman med oppføringane som peikar på det. Éin mekanisme per aksje: bruk ikkje både ein kategori og ein tagg til å styre det same.

**10. Færre samlingar, kategori som felt.** Eitt skjema per redaksjonell jobb, med eit kategorifelt eller eit Decap-`filter` inni, heller enn eitt skjema per kategori med skjult standardverdi. Leikangerauto har fem topp-samlingar totalt (utleige, tenester, sider, spørsmål, konfigurasjon) – ein redaktør skal ikkje trenge å lære interne oppdelinger. Splitting er rett når jobbane, løyva eller forma verkeleg er ulike; elles er kategorien eit felt.

**11. Etikettar på redaktørens språk, interne namn stabile.** Skriv `label`, `hint` og hjelpetekstar på språket redaktøren les (`locale: nn_no` her), og lat interne feltnamn vere tekniske og stabile. Å omdøyme eit internt namn bryt stille adapterar og preview-`get()`-stiar, så metodenamnet er kontrakten – etiketten er grensesnittet. Til dømes bruker FAQ-lista engelske interne namn (`question`, `answer`, `question_mobil`) med norske etikettar; det er heilt greitt så lenge namna står stille.

**Mønster: tekstsider som seksjonslister, rytme automatisk.** For sider av typen Om oss er eit liste-felt i sidefila fleksibelt nok for dei fleste tekst/bilete-sider: kvart element har valfri overskrift (som sammendrag i Decap), ein enkel tekst (textarea, ikkje markdown-editor), valfritt bilete og ein layout (éin kolonne sentrert og smal, eller to kolonner med tekst og bilete ved sidan av kvarandre). Ein generisk mal rendrer lista; nye seksjonar kjem frå Decap utan kodeendring. Bakgrunnsrytme vert automatisk: sida merker seksjonane med `data-auto-sections`, og CSS gjev `section:nth-of-type(odd)` ein overflatetone. Handsette bakgrunnar per seksjon er vedlikehald som driv frå kvarandre så snart nokon set inn eller slettar ein seksjon.

**12. Preview speglar malen, etter slag.** Preview-mal kvar samling etter kva Decap kan vite frå den eine fila (sjå §6 for detaljar): enkelt-sidefiler speglar heile sida med delte hjelparar (`getAsset` for bilete, små markdown-hjelparar) og verkelege CSS-klasar; mappe-oppføringar rendrar raden eller seksjonen dei vert ein del av på listesida; aggregatsider viser eigen hero pluss ei ærleg plasssetning («… vert lista frå samlinga …»); konfigurasjonslister viser berre namna. Ein oppfunnen heil listeside vil lure redaktøren, så ærlegskapen er mønsteret. Vikle kvar mal i tryggleik (`safe()` med `try`/`catch`) som viser ei roleg setning ved feil, så éi øydelagd oppføring ikkje blankar CMS-et – men merk at ei generisk feilmelding òg gjer ekte malfeil usynlege, så feilen bør dukke opp i lokal Hugo òg om ho er reell. Preview er likevel ei tilnærming der innhald kjem frå fleire filer (til dømes ein seksjon som peikar på ei anna samling, eller ein FAQ-seksjon som peikar på ei spørsmålsgruppe): test slike relasjonar i lokal Hugo eller på ein branch-deploy, ikkje berre i preview. Hardkoda speil (til dømes kategorinamn kopierte inn i `preview.js`) driv frå kvarandre stille – dei er unntak som må vedlikehaldast for hand, ikkje ein modell å kopiere.

**13. Tema-levert rørleggjararbeid og portar frå dag éin.** Admin-sida, invitasjons-handteringa og stil-henteblokka i previewen leverast av temaet (sjå §1 og §6), så kvart prosjekt berre legg til `config.yml` og eigne malar. Køyr byggportar før `hugo` frå fyrste dag – `config.yml` er gyldig YAML, relasjons-mål finst, kvar samling/fil har ein preview-mal eller står på ei løyveliste, `preview.js` består `node --check`, og eit eventuelt prosjektoverstyr har behalde stil-henteblokka. Desse portane er statiske namn- og tekst-sjekkar, ikkje nettlesarbevis: dei fangar øydelagd config før deploy, men ikkje røyrlege feil inni Decap. Lokal testing med Decap-proxyen (`npm run cms-proxy`) mot lokal Hugo (`npm run dev`, `127.0.0.1`, minne-rendering) gjer at redaktør og utviklar testar det same innhaldet; begge prosessane trengst for lagring lokalt.

### Anti-mønster å unngå

- **Same tekst to stader** – ei gruppebeskriving som òg vert vist på detaljesida, eller ei prismerknad som eige felt i tillegg til ingressen. Flett teksten inn der ho høyrer heime, éin stad.
- **Lagra maskinverdiar ved sidan av visningstekst** – ein `id` som må haldast i synk med tittelen, ein pris som må reknast opp att for hand. Leid dei (prinsipp 3).
- **Faste param-objekt per unik seksjon** – `maal:`, `miljoe:`, `visjon:` på ei side. Neste side treng same mønster med andre namn. Bruk ein seksjonsliste (mønsteret over).
- **To taksonomiar for same aksje** – ein kategori _og_ ein tagg som begge avgjer visning. Lat éin styre visning/sider og den andre berre vere filter (slik tenestekategoriar berre filtrerer prislista, medan taggar styrer kva spørsmål som visast kor).
- **Metabeskriving som rutinefelt på kvar side.** Temaet sitt reservehierarki (description, så sammendrag ≤ 160 teikn, så site-params) gjev eit godt utgangspunkt. Eige felt berre for særtilfelle som treng nøyaktig kontroll.
- **Synlege maskinfelt i redaktørskjemaet** – Bygg-tall, sitemap-brytarar eller vekt-felt som ingen redaktør skal røre. Skjul dei nedst med standardar, eller fjern dei heilt (prinsipp 2).
- **Samling per kategori med skjult standard** – heile skjema kopiert per kategori, med ein usynleg `kategori`-standard som bestemmer alt. Eitt skjema med kategorifeltet inni er lettare å halde ved like (prinsipp 10).
- **Alt påkrevd, eller bilete utan alt** – påkrevde felt for alt mogleg lærer redaktøren å fylle inn tull for å få lagra; valfrie bilete med valfri alt-tekst lagrer stille bilete utan alt-tekst. Vel bevisst per felt (prinsipp 6 og 8).
- **Blind cascade over adapter-mapper** – `render/list: never` frå `_index.md` fangar òg dei genererte sidene når adapterar lagar dei. Nomin mønsteret til mappera (sjå §5).
- **Omdøying utan å følgje peikarane** – å endre eit kategori-, tagg- eller gruppenamn i Konfigurasjon utan å endre oppføringane som brukar det, bryt samanlikningane stille. Ingen port fangar det enno; hinttekst og omtanke er vernet her (prinsipp 3 og 9).
- **Stille hopp og stille preview-feil** – adapterar som hoppar over oppføringar utan tittel, tomme grupper som ikkje genererer side, ein stil-henting med tom `catch`, og ei einaste generisk preview-feilmelding gjer alle feil usynlege. Namngi dei stille tilstandane i prosjektet ditt i staden for å late som mønsteret er feilfritt.
- **Ein-veis portar** – ei sjekk som berre stadfestar at registrerte preview-namn finst, utan å sjekke at kvar samling har ein mal, let manglande malar passere stille. Sjekk begge vegar, eller før ei løyveliste (prinsipp 13).
- **«Nøyaktig éin stad» som absolutte krav** – nokre hand-lista unntak finst òg på gode nettstader (til dømes ei `llmsPages`-liste med genererte ruter, eller framside-lenker som må leggast til for hand). Behandle éi kjelde som eit mål med namngivne unntak, ikkje eit løfte som vert brote av fyrste unntak.
- **Kopierte aktiveringssteg per nettstad** – å duplisere Netlify-aktiveringa i kvar prosjekt-README utan lenke til denne fila driv frå kvarandre. Lenk hit, og lat prosjekt-README berre stå for sitt eige redaktørkart (kvar samling bur).
- **Publiseringsflyt utan namn** – `publish_mode: simple` lagrer rett til hovudgreina. Om prosjektet treng utkast, gjennomgang eller betre commit-meldingar (`commit_messages`, sjå §2), er det ei avgjerd som bør stå i config og README – elles er git-historikken einaste sikkerhetsnettet, og det bør seiast høgt.

Tilpass samlingar og feltnamn til prosjektet – det er alltid ei lokalavgjerd. Ta med prinsippa. Viss eit konkret mønster motsei eit prinsipp på ein side, dokumenter kvifor der, så neste person ikkje «rettar» det ved eit uhell.
