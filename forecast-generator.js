// Generátor roční prognózy

const __FORECAST_GENERATOR_STYLE__ = "\n    body {\n      margin: 0;\n      font-family: Arial, sans-serif;\n      background: #f6f1e8;\n      color: #231914;\n    }\n    .generator-panel {\n      max-width: 920px;\n      margin: 28px auto;\n      padding: 22px;\n      background: #fffaf2;\n      border: 1px solid #d9c8a0;\n      border-radius: 14px;\n      box-shadow: 0 8px 24px rgba(0,0,0,0.08);\n    }\n    .generator-panel h1 {\n      margin: 0 0 18px;\n      font-size: 26px;\n      color: #5c1620;\n    }\n    .generator-form {\n      display: grid;\n      grid-template-columns: repeat(3, 1fr);\n      gap: 14px;\n      align-items: end;\n    }\n    .generator-form label {\n      display: block;\n      font-weight: 700;\n      margin-bottom: 6px;\n    }\n    .generator-form input {\n      width: 100%;\n      box-sizing: border-box;\n      padding: 11px 12px;\n      border: 1px solid #c9b890;\n      border-radius: 9px;\n      font-size: 16px;\n      background: white;\n    }\n    .buttons {\n      margin-top: 16px;\n      display: flex;\n      flex-wrap: wrap;\n      gap: 10px;\n    }\n    button {\n      border: 0;\n      border-radius: 10px;\n      padding: 12px 18px;\n      font-size: 16px;\n      font-weight: 700;\n      cursor: pointer;\n      background: #7a1f2b;\n      color: white;\n    }\n    button.secondary {\n      background: #b8860b;\n    }\n    .status {\n      margin-top: 12px;\n      font-size: 14px;\n      color: #4a3b32;\n    }\n    #previewWrap {\n      max-width: 920px;\n      margin: 18px auto 40px;\n      background: white;\n      border: 1px solid #ddd;\n      box-shadow: 0 8px 24px rgba(0,0,0,0.08);\n    }\n    #previewFrame {\n      width: 100%;\n      min-height: 760px;\n      border: 0;\n      display: block;\n      background: white;\n    }\n\n    .planet-field { margin-top: 18px; }\n    .planet-field label { display: block; font-weight: 700; margin-bottom: 6px; }\n    .planet-hint { font-size: 14px; line-height: 1.45; color: #4a3b32; margin-bottom: 8px; }\n    .planet-field textarea {\n      width: 100%; box-sizing: border-box; padding: 11px 12px;\n      border: 1px solid #c9b890; border-radius: 9px; font-size: 15px; line-height: 1.5;\n      background: white; font-family: Arial, sans-serif; resize: vertical; min-height: 180px;\n    }\n    .planet-actions { margin-top: 8px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }\n    button.ghost { background: transparent; color: #7a1f2b; border: 1px solid #c9b890; padding: 8px 14px; font-size: 14px; }\n    .planet-saved { font-size: 13px; color: #6b8e6e; }\n    @media (max-width: 760px) {\n      .generator-form { grid-template-columns: 1fr; }\n      .generator-panel, #previewWrap { margin-left: 10px; margin-right: 10px; }\n    }\n    @media print {\n      .generator-panel, #previewWrap { display: none !important; }\n    }\n    button:disabled { opacity: .5; cursor: default; }\n    #pdfFrame { position: absolute; left: -12000px; top: 0; width: 210mm; height: 297mm; border: 0; }\n  ";
const __FORECAST_GENERATOR_MARKUP__ = "<div class=\"generator-panel\">\n    <h1>Generátor roční prognózy</h1>\n    <div class=\"generator-form\">\n      <div>\n        <label for=\"clientName\">Jméno klienta</label>\n        <input id=\"clientName\" type=\"text\" placeholder=\"Jméno klienta\">\n      </div>\n      <div>\n        <label for=\"clientDob\">Datum narození</label>\n        <input id=\"clientDob\" type=\"date\">\n      </div>\n      <div>\n        <label for=\"forecastYear\">Rok prognózy</label>\n        <input id=\"forecastYear\" type=\"number\" value=\"2027\">\n      </div>\n    </div>\n    <div class=\"planet-field\">\n      <label for=\"planetYearText\">Číslo roku pro celou planetu</label>\n      <div class=\"planet-hint\" id=\"planetYearHint\"></div>\n      <textarea id=\"planetYearText\" rows=\"10\" placeholder=\"Sem napište popis roku pro celou planetu. Odstavce oddělte prázdným řádkem.\"></textarea>\n      <div class=\"planet-actions\">\n        <button type=\"button\" class=\"ghost\" onclick=\"resetPlanetYearText()\">Vrátit připravený text pro tento rok</button>\n        <span class=\"planet-saved\" id=\"planetYearSaved\"></span>\n      </div>\n    </div>\n    <div class=\"buttons\">\n      <button type=\"button\" id=\"forecastPreview\" onclick=\"generateForecast()\">Zobrazit prognózu</button>\n      <button type=\"button\" class=\"secondary\" id=\"forecastDownload\" onclick=\"downloadForecast()\">Stáhnout barevnou i černobílou verzi</button>\n    </div>\n    <div class=\"status\" id=\"status\">Prognózu si můžete nejdřív zobrazit, nebo rovnou stáhnout. Obě verze se uloží najednou do složky se jménem klienta.</div>\n  </div>\n\n  <div id=\"previewWrap\">\n    <iframe id=\"previewFrame\"></iframe>\n  </div>";


(function initForecastGeneratorMarkup() {
  const root = document.getElementById("forecast-generator");
  if (!root) {
    console.error("Forecast generator: missing #forecast-generator container.");
    return;
  }

  const style = document.createElement("style");
  style.textContent = __FORECAST_GENERATOR_STYLE__;
  document.head.appendChild(style);

  root.innerHTML = __FORECAST_GENERATOR_MARKUP__;
})();

// ===== ČÍSLO ROKU PRO CELOU PLANETU =====
// Připravené texty podle roku. Každá vnitřní skupina = jedna stránka, každý řetězec = jeden odstavec.
const PLANET_YEAR_TEXTS = {
  "2026": [
    [
      "Rok 2026 je velmi neobvyklý, protože v sobě nese hned dvě energie: energie 1 a 10.",
      "Proto půjde o období neuvěřitelně silné, výjimečné a úplně jiné než to předchozí. Co je vlastně Jednička? Je to nová etapa. Předchozí cyklus uzavírá Devítka a rok 2025 byl jeho posledním rokem. Jednička přináší zcela nový životní cyklus celému lidstvu. Očistili jsme se. Uzavřeli jsme všechny nepotřebné vztahy, události, přátelství i práci. A teď je pro nás důležité zasít semínka ve všech oblastech života a začít něco nového. Opět platí, že by měly být zapojeny všechny sféry života.",
      "V práci by se mělo objevit něco nového. Vztahy by měly znovu ožít a Vy do nich máte něco přinést, případně se v nich stát novým člověkem. Totéž platí pro nová partnerství, nové lidi, nové peníze i nové zdroje příjmů a také pro novou, výjimečnou péči o zdraví. Pokud už máte pevný vztah s partnerem, měl by alespoň přejít na vyšší úroveň. Pokud máte stabilní podnikání, i to by se mělo posunout na další stupeň. Vstoupit do toho všeho lze pouze skrze vlastní rozvoj a učení.",
      "V roce Jedničky je nesmírně důležité nestát na místě a zapisovat si cíle a plány. A pokud se Vám cestou přestanou líbit a vymyslíte něco nového, můžete se od původního směru odklonit. Hlavní je v Jedničce položit základ pro nový cyklus a prostě se rozvíjet a růst jako osobnost. To je velmi, velmi důležité. Pokud se zaměříte jen na jednu oblast života, budete se zbylých osm let buď potýkat pouze s ní, nebo se rozvíjet jen v ní. Proto je klíčové věnovat se všemu, co je pro Vás v životě podstatné."
    ],
    [
      "Stejně tak je v roce Jedničky důležité se nepřetěžovat, udržovat rovnováhu mezi zátěží a odpočinkem a nezahlcovat se problémy. Zároveň však vstupujeme do Desítky. Tomuto číslu se říká Štěstí nebo Kolo štěstí. Je to ale také velmi karmické číslo, které může udeřit zcela nečekaným způsobem. Máte-li nějaké karmické záležitosti, které se Vám rok co rok či cyklus co cyklus opakují, nebo pokud v něčem stojíte na místě, může Vás Desítka nečekaně „otočit“. Dostanete šanci z toho vystoupit, možná i skrze bolest. To však platí pouze tehdy, pokud se Vás takové záležitosti skutečně týkají.",
      "U Desítky je po celý rok zásadní důvěřovat proměnám. Umět důvěřovat, nekontrolovat, umět se uvolnit a své nápady realizovat hned. To je velmi důležité. Desítka totiž umí „trestat“ ve chvíli, kdy propadáme úzkosti, nedůvěřujeme dění a snažíme se tlačit na vnější okolnosti místo toho, abychom se spolehli na vnitřní vedení. Hlavní lekcí Desítky je proto naučit se důvěřovat sobě i vyšším silám a vše přijímat s obrovskou vděčností.",
      "Prožíváte-li tento rok v důvěře, přináší neuvěřitelný úspěch. Události se budou vyvíjet ve Váš prospěch. A i když se na první pohled může zdát, že se vše hroutí, nakonec Desítka přinese ty nejcennější dary. Pokud však rok prožíváte „v minusu“, může být obtíží opravdu hodně. Je to doslova boj s větrnými mlýny: nekonečný, bezvýchodný a zcela zbytečný.",
      "Využívejte tedy všechny příležitosti, které Vám život v tomto období nabízí. Nedržte se starého a otevřete se změnám, protože k Vám přicházejí s maximální péčí."
    ]
  ],
  "2027": [
    [
      "Rok 2027 v sobě opět nese dvě energie: energie 11 a 2. Jedenáctka vzniká součtem všech číslic roku (2 + 0 + 2 + 7), a když její číslice sečteme ještě jednou (1 + 1), dostaneme Dvojku. Je to tedy rok síly a zároveň rok spojení.",
      "V roce 2026 jsme jako celé lidstvo vstoupili do nového devítiletého cyklu. Jednička nás učila začínat, zasévat semínka a stavět nový základ. Rok 2027 je druhým rokem tohoto cyklu a Dvojka je párová energie. Je to pár v lásce, pár v přátelství, pár v práci. Dvojka přišla na tento svět proto, aby všechno vyrovnávala, harmonizovala a obrušovala ostré hrany. Proto se celý rok bude točit kolem vztahů, spolupráce a lidí, kteří jsou nám blízcí duchem, cíli i hodnotami.",
      "Je to rok vztahů, manželství a dětí. Kdo je zatím bez partnera, má velkou šanci ho potkat. Ve vztazích, které už máte, může být hodně konfliktů, ale právě ony Vás posunou na novou úroveň. A tam, kde dítě zatím není, je velká šance, že přijde.",
      "A teď to nejdůležitější. Hlavním klíčem Dvojky je upřímnost, a to v první řadě upřímnost k sobě. Přiznat si, co opravdu cítíte, co chcete a jaké vlastnosti v sobě máte, ty dobré i ty horší. Dvojka v negativu má takzvané dvojité dno: navenek říkáme jedno, uvnitř cítíme druhé, slibujeme a sliby nedodržujeme, chceme dvě úplně opačné věci najednou. Právě tohle v roce Dvojky rozhodí vztahy nejrychleji. Lepší hořká pravda než sladká lež, a v roce 2027 to bude platit doslova."
    ],
    [
      "Mohou přijít hádky s přáteli, konflikty s matkou nebo ztráta některých blízkých přátel. Zároveň do Vašeho života může vstoupit nový okruh přátel a lidé s podobným smýšlením. Dvojka přímo odpovídá za spojení s duší, proto je velmi, velmi důležité neustále dávat přednost svému vnitřnímu stavu. Chodit do přírody, obklopovat se tím, co je přirozené, a naslouchat své intuici. Nepodléhat agresi, netrávit rok o samotě, učit se odpouštět a nebát se. Strachy jsou většinou jen iluze mozku, kterým odevzdáváme svou energii. A ať se děje cokoliv, dejte přednost sobě.",
      "Nad tím vším stojí Jedenáctka, energie síly a potenciálu. Je to rok důležitých rozhodnutí, odvahy a inspirace. Jedenáctka je jako baterie, která neustále vyrábí energii, a ta se potřebuje proměnit v činy. Hlavní lekcí roku je jednat a dosahovat stanovených cílů. Pro Dvojku, která umí být pasivní a nerozhodná, je to velmi důležitá kombinace: tento rok se budeme učit rozhodovat se a nést za svá rozhodnutí odpovědnost.",
      "Pokud rok prožíváte správně, čeká Vás úspěch v podnikání a kariéře, zisk, vítězství ve sporech, sebevědomí a dobré zdraví. V negativu se Jedenáctka projevuje agresí, tlakem a snahou všechno prorazit silou. Pak přichází nedostatek sil, prohry, deprese, slabost, skrytí nepřátelé a konkurenti a také problémy se zdravím a lékařské omyly. Jedenáctka totiž umí sílu dát i vzít. Kdo ji používá k tlaku a jde do všeho přes odpor, ten ji ztrácí.",
      "Proto je v roce 2027 důležité starat se o své tělo. Pomůže sport, plavání, procházky, meditace, cokoliv, co uvolní nahromaděnou energii, aby se ve Vás neproměnila v agresi. Učte se odpočívat, i když Jedenáctka nechce na nic čekat a chce všechno hned. A tam, kde budete mít chuť zatlačit, se zkuste domluvit. Zaměřte svou sílu na to, co je pro Vás skutečně důležité, a pomáhejte světu. Pokud spojíte upřímnost Dvojky se silou Jedenáctky, může Vám rok 2027 dát opravdu hodně."
    ]
  ],
  "2028": [
    [
      "Rok 2028 nese energie 12 a 3. Součet číslic roku (2 + 0 + 2 + 8) dává Dvanáctku, a když její číslice sečteme ještě jednou (1 + 2), dostaneme Trojku. Je to rok tvořivosti, sebevyjádření a nového pohledu na sebe.",
      "Je to třetí rok devítiletého cyklu, který začal v roce 2026. V Jedničce jsme zasévali semínka, ve Dvojce jsme se učili spojení a upřímnosti. A teď přichází Trojka, energie Císařovny. Je to energie tvorby, hojnosti, růstu a zrození. Týká se to dětí, ale také projektů, produktů a všeho, co vytváříme vlastníma rukama. V Trojce chytáme druhý dech a projekty, které vznikly na začátku cyklu, se mohou rozšiřovat a růst.",
      "Hlavní lekcí Trojky je projevit se a rozšířit svůj záběr. Proto jednejte a ukažte se. Tento rok odměňuje ty, kdo se nebojí být vidět, tvořit a nabízet světu to, co umí. Pokud rok prožíváte správně, přináší růst, dobrou pověst, větší známost a zlepšení materiální situace. Mohou přijít noví přátelé, stěhování a cestování. A je to také rok, kdy je vysoká pravděpodobnost narození dítěte.",
      "Trojka je energie matky. Proto se v tomto roce může hodně věcí ukázat ve vztahu s matkou a se ženami kolem nás. Pokud v sobě nesete vůči matce odmítání nebo křivdu, tento rok Vám to připomene a Vaším úkolem je přijmout ji takovou, jaká je. V negativu se Trojka projevuje kontrolou partnera, dětí i všeho kolem a s tím přichází neklid, hysterie a nervové vyčerpání. Jediné, co je opravdu potřeba kontrolovat, jsme my sami a naše činy."
    ],
    [
      "Zároveň nad celým rokem stojí Dvanáctka. Je to energie služby, pomoci, tvořivosti a pokory. Dvanáctka nás učí vážit si sebe a své práce a dívat se na obvyklé věci novýma očima. Lidé s touto energií vidí věci z jiného úhlu a nacházejí ta nejneobvyklejší řešení. V roce 2028 tuto schopnost dostáváme všichni, proto je to skvělý čas na tvořivost, nové nápady a přehodnocení toho, co už nám neslouží.",
      "Dvanáctka má ale i svou stinnou stránku, a tou je role oběti. Pomáháme všem kolem, zapomínáme na sebe a pak máme pocit, že nás druzí využívají a vysávají a že nám nezbyla žádná energie. Proto se v tomto roce budeme učit říkat „ne“ tomu, co nechceme, bránit své osobní hranice a pomáhat jen tehdy, když to opravdu chceme a máme z čeho dávat. Pomoc by měla být nezištná, bez výčitek a bez vyvolávání pocitu viny. Dobro se určitě vrátí, ale ne nutně od toho, komu jsme ho dali.",
      "Pokud rok prožíváte správně, přináší tvůrčí rozlet, nalezení sebe sama, duchovní růst, zotavení po nemoci a vstup na novou úroveň. Pokud ho prožíváte v negativu, může přinést nejistotu, strach, situace, kdy se ocitnete v roli oběti, ztrátu peněz, rozvody a vyčerpání.",
      "Proto chraňte svou energii a rozšiřujte oblasti své činnosti. Tvořte, ukazujte se a dovolte si růst. A pamatujte, že sebe musíte dávat na první místo. Teprve když se postaráte o sebe, můžete dávat ostatním z hojnosti, a přesně v tom je síla roku 2028. Každý problém má řešení a nic Vás nemusí zlomit, pokud budete znát svou hodnotu."
    ]
  ],
  "2029": [
    [
      "Rok 2029 nese energie 13 a 4. Součet číslic roku (2 + 0 + 2 + 9) dává Třináctku, a když její číslice sečteme ještě jednou (1 + 3), dostaneme Čtyřku. Je to rok těla, opory a hlubokých proměn.",
      "Je to čtvrtý rok devítiletého cyklu. Po Jedničce, která zasévala, Dvojce, která spojovala, a Trojce, která nechala všechno růst, přichází Čtyřka, energie Císaře. Je to energie pevného základu, odpovědnosti, řádu a práce. Čtyřka je o půdě pod nohama: o těle, domově, penězích a stabilitě. Všechno, co jsme za první tři roky cyklu vytvořili, teď potřebuje pevnou strukturu.",
      "Hlavní lekcí roku je tělo. Tělo ztělesňuje zemi a oporu, proto je v roce 2029 nesmírně důležité dávat mu přednost a pečovat o své zdraví a svůj stav. Pokud rok prožíváte pozitivně, přináší silné, pevné a zdravé tělo, velké peníze, nový domov, prodej nebo nákup nemovitosti. Pokud negativně, mohou se ozvat chronická onemocnění, stres, přetížení a vyčerpání a hrozí i ztráta bydlení nebo kapitálu.",
      "Je to rok usilovné a pečlivé práce. Může přijít stěhování i rozvod. Pro muže je to často rok, kdy se stávají otci a přebírají více odpovědnosti. Čtyřka se dotýká také vztahu s otcem. Pokud v sobě vůči otci nesete křivdu, tento rok je čas mu odpustit. V negativu se Čtyřka projevuje kontrolou, diktátem, soupeřením a snahou mít všechno a všechny pod svou mocí. A čím víc kontrolujeme, tím víc sil ztrácíme."
    ],
    [
      "Důležité je nikam se nehnat a věci neuspěchat. Čtyřka nemá ráda chaos a ukvapenost. Je to rok, kdy dotahujeme, upevňujeme a stavíme na pevný základ to, co už máme, a s novým podnikáním je lepší nespěchat. Mohou přijít zkoušky v přátelství a překážky spojené s rodinou a je důležité projít jimi důstojně.",
      "Nad celým rokem zároveň stojí Třináctka, energie proměny a nového zrození. V Matici osudu smrt nikdy neznamená konec. Znamená, že něco starého odchází, aby mohlo přijít nové. Hlavní lekcí Třináctky je naučit se pustit staré a neulpívat na minulosti. Pustit práci, která už nenaplňuje, vztahy, které už nepřinášejí štěstí, i věci a přesvědčení, které nás jen zatěžují. Abychom se dostali výš, potřebujeme se zbavit přebytečného břemene.",
      "V negativu nás Třináctka drží v minulosti s heslem „lepší špatně, ale stabilně“. Kdo se v roce 2029 bude křečovitě držet starého, může zažít krizové situace v práci a ve vztazích, zdravotní problémy, prudké změny k horšímu a závislosti. Kdo se proměnám otevře, toho čeká transformace, kariérní růst, výrazné pozitivní změny a setkání s novými lidmi.",
      "Proto se v tomto roce nebojte měnit. Projevujte vděčnost v jakékoli situaci, dodržujte rovnováhu mezi prací a odpočinkem a nepřetěžujte se. Dopřejte si i silné emoce, protože Třináctka potřebuje cítit, že žije. Čtyřka dává pevnou půdu pod nohama a Třináctka odvahu pustit to, co už k Vám nepatří. Když je spojíte, může být rok 2029 rokem, kdy postavíte svůj život na nový, pevný základ."
    ]
  ]
};

function planetEscape(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// Výchozí text pro daný rok jako prostý text (odstavce oddělené prázdným řádkem).
function getDefaultPlanetYearText(year) {
  const pages = PLANET_YEAR_TEXTS[String(year)];
  if (!pages) return "";
  return pages.map(p => p.join("\n\n")).join("\n\n");
}

// Rozdělí odstavce na stránky A4. První stránka má nadpis, proto menší limit.
function paginatePlanetParagraphs(paragraphs) {
  const pages = [];
  let current = [];
  let used = 0;
  const limitFor = () => (pages.length === 0 ? 2100 : 2600);
  paragraphs.forEach(p => {
    if (current.length && used + p.length > limitFor()) {
      pages.push(current);
      current = [];
      used = 0;
    }
    current.push(p);
    used += p.length;
  });
  if (current.length) pages.push(current);
  return pages;
}

// planetText: text z formuláře (nebo undefined = použít připravený text pro rok).
function renderPlanetYearPages(year, planetText) {
  let pages;
  const defaultText = getDefaultPlanetYearText(year);
  const text = typeof planetText === "string" ? planetText.trim() : defaultText;
  if (!text) return "";

  if (text === defaultText.trim() && PLANET_YEAR_TEXTS[String(year)]) {
    pages = PLANET_YEAR_TEXTS[String(year)];
  } else {
    const paragraphs = text
      .replace(/\r/g, "")
      .split(/\n\s*\n/)
      .map(p => p.replace(/\s*\n\s*/g, " ").trim())
      .filter(Boolean);
    pages = paginatePlanetParagraphs(paragraphs);
  }

  return pages.map((paras, i) => {
    const body = paras.map((p, n) => `        <p>\n          ${i > 0 && n === 0 ? `<span class="first-letter">${planetEscape(p.charAt(0))}</span>${planetEscape(p.slice(1))}` : planetEscape(p)}\n        </p>`).join("\n\n");
    if (i === 0) {
      return `<section class="page planet-year-page" data-toc-title="Číslo roku ${year} pro celou planetu">
  <h1>Číslo roku ${year} pro celou planetu</h1>
${body}
        <div class="corner-bl"></div><div class="corner-br"></div>
      </section>`;
    }
    return `      <section class="page planet-year-page planet-year-page-2">
${body}
        <div class="corner-bl"></div><div class="corner-br"></div>
      </section>`;
  }).join("\n\n");
}

// ===== POLE PRO ČÍSLO ROKU PLANETY (formulář) =====
const PLANET_STORAGE_PREFIX = "mo_planet_year_text_";
function planetStoreGet(year) {
  try { return localStorage.getItem(PLANET_STORAGE_PREFIX + year); } catch (e) { return null; }
}
function planetStoreSet(year, value) {
  try {
    if (value === null) localStorage.removeItem(PLANET_STORAGE_PREFIX + year);
    else localStorage.setItem(PLANET_STORAGE_PREFIX + year, value);
  } catch (e) {}
}
// V listopadu a prosinci přidáme i následující rok.
function includesNextYear(year) {
  const today = new Date();
  return year === today.getFullYear() && today.getMonth() >= 10;
}
function updatePlanetHint(year, source) {
  const hint = document.getElementById("planetYearHint");
  if (!hint) return;
  const hasDefault = !!PLANET_YEAR_TEXTS[String(year)];
  let t = "";
  if (source === "saved") {
    t = "Pro rok " + year + " je tu Váš vlastní text. Uloží se v tomto prohlížeči a použije se u každé prognózy na tento rok.";
  } else if (hasDefault) {
    t = "Pro rok " + year + " je připravený text. Můžete ho nechat, upravit nebo nahradit vlastním. Změny se uloží v tomto prohlížeči.";
  } else {
    t = "Pro rok " + year + " zatím připravený text není. Napište sem svůj popis roku pro celou planetu. Pokud pole necháte prázdné, tato kapitola se v prognóze nezobrazí.";
  }
  hint.textContent = t + " Odstavce oddělte prázdným řádkem, stránky se rozdělí samy." + (includesNextYear(year) ? " V listopadu a prosinci se do prognózy přidá i rok " + (year + 1) + ". Jeho text upravíte tak, že nahoře na chvíli přepnete rok na " + (year + 1) + "." : "");
}
function loadPlanetYearText() {
  const yearInput = document.getElementById("forecastYear");
  const area = document.getElementById("planetYearText");
  if (!yearInput || !area) return;
  const year = Number(yearInput.value);
  const saved = planetStoreGet(year);
  if (saved !== null) {
    area.value = saved;
    updatePlanetHint(year, "saved");
  } else {
    area.value = getDefaultPlanetYearText(year);
    updatePlanetHint(year, "default");
  }
  const flag = document.getElementById("planetYearSaved");
  if (flag) flag.textContent = "";
}
function resetPlanetYearText() {
  const year = Number(document.getElementById("forecastYear").value);
  planetStoreSet(year, null);
  loadPlanetYearText();
}
(function initPlanetYearField() {
  const yearInput = document.getElementById("forecastYear");
  const area = document.getElementById("planetYearText");
  if (!yearInput || !area) return;
  const now = new Date();
  yearInput.value = now.getFullYear();
  yearInput.addEventListener("input", loadPlanetYearText);
  yearInput.addEventListener("change", loadPlanetYearText);
  area.addEventListener("input", () => {
    const year = Number(yearInput.value);
    const value = area.value;
    if (value.trim() === getDefaultPlanetYearText(year).trim()) planetStoreSet(year, null);
    else planetStoreSet(year, value);
    const flag = document.getElementById("planetYearSaved");
    if (flag) flag.textContent = "Uloženo v tomto prohlížeči";
  });
  loadPlanetYearText();
})();
window.resetPlanetYearText = resetPlanetYearText;

// ===== DATA =====
const shortYearForecastTexts = {"3":{"title":"Kreativita a komunikace","text":"Tento rok pro Vás bude obdobím kreativity, sebevyjádření a rozvoje komunikačních dovedností. Bude důležité využít své nápady a sdílet je s ostatními. Můžete se ocitnout v situacích, které Vás budou motivovat k větší otevřenosti a spontánnosti. Je to ideální čas pro navazování nových kontaktů, učení se novým věcem a rozvíjení talentů."},"4":{"title":"Stabilita a práce","text":"Tento rok pro Vás bude obdobím tvrdé práce a budování pevného základu pro budoucí úspěchy. Bude nutné soustředit se na projekty, které vyžadují strukturu a disciplínu. Toto období je ideální pro vytváření dlouhodobých plánů a posílení životní stability."},"5":{"title":"Svoboda a změny","text":"Bude to pro Vás rok změn, cestování a touhy po svobodě. Životní okolnosti se mohou výrazně měnit. Bude třeba zachovat si flexibilitu a ochotu se přizpůsobit. Můžete narazit na nečekané příležitosti, které bude nutné rychle využít. Je důležité nezůstávat na jednom místě a hledat nové perspektivy."},"6":{"title":"Láska a vztahy","text":"Tento rok pro Vás bude časem lásky k sobě, upevnění partnerského vztahu a možná i svatby. Budete se zaměřovat na osobní život, harmonii a pohodlí. Toto období podporuje budování stabilních a pevných vztahů s ostatními."},"7":{"title":"Duchovní růst a poznání","text":"Tento rok pro Vás bude obdobím zaměření na sebe a hledání pravdy. Budete se více věnovat seberozvoji, vzdělávání a duchovnímu životu. Možná budete potřebovat více samoty k zamyšlení nad důležitými životními otázkami. Vaše intuice zesílí a budete usilovat o vnitřní rovnováhu."},"8":{"title":"Rovnováha a finanční příležitosti","text":"Tento rok Vás čekají velké příležitosti, zejména v oblasti financí. Bude důležité najít rovnováhu mezi dáváním a přijímáním, mezi prací a osobním životem. Budete se učit přijímat peníze a úspěch s vědomím, že si je zasloužíte. Pokud správně využijete své zdroje a energii, může se Vaše finanční situace výrazně zlepšit."},"9":{"title":"Moudrost a uzavření","text":"Tento rok pro Vás bude obdobím dokončování starých záležitostí a uzavírání kapitol. Bude důležité pustit vše, co už neslouží Vašemu rozvoji. Tento rok od Vás vyžaduje hluboké pochopení vlastních životních lekcí a získání nové moudrosti. Mohou se uzavřít vztahy, projekty nebo situace, které již splnily svůj účel. Je to čas uvolnění a přípravy na nový životní cyklus."},"10":{"title":"Síla a realizace","text":"Tento rok pro Vás bude časem velkých příležitostí k dosažení nových cílů. Budete mít možnost projevit svou vnitřní sílu a vůdčí schopnosti. Můžete uskutečnit ambiciózní projekty a upevnit své postavení ve společnosti. Tento rok od Vás vyžaduje sebevědomí a aktivní přístup. Úspěch Vás čeká, pokud půjdete rozhodně za svými cíli."},"11":{"title":"Duchovní růst a poznání","text":"Tento rok pro Vás bude časem duchovního rozvoje a důležitých uvědomění. Vaše intuice výrazně zesílí a bude hrát klíčovou roli při rozhodování. Mohou přijít významné události, které Vám otevřou nové perspektivy a pomohou Vám pochopit Vaše životní poslání. Bude důležité otevřít se novým poznatkům a duchovnímu růstu."},"12":{"title":"Služba a pokora","text":"Tento rok pro Vás bude časem, kdy je důležité přijímat události takové, jaké jsou. Možná budete muset čelit situacím, které si vyžádají trpělivost, podporu druhých a službu blízkým. Úspěch k Vám přijde prostřednictvím pomoci ostatním a schopnosti pokorně přijmout životní lekce."},"13":{"title":"Transformace a znovuzrození","text":"Tento rok pro Vás bude časem hluboké transformace. Čekají Vás důležité změny, které se mohou zdát náročné, ale pomohou Vám zbavit se starých vzorců a přesvědčení. Bude to vyžadovat hodně úsilí a ochotu změny přijmout, ale zároveň Vám tento rok přinese vnitřní obnovu a nové příležitosti."},"14":{"title":"Svoboda a rovnováha","text":"Tento rok pro Vás bude obdobím hledání rovnováhy mezi svobodou a povinnostmi. Budete se učit, jak hospodařit se svou energií a rozdělovat síly mezi různé oblasti života. Je důležité najít soulad mezi osobní nezávislostí a zodpovědností vůči ostatním. Tento rok Vám otevře nové obzory, pokud dokážete udržet vnitřní i vnější rovnováhu."},"15":{"title":"Síla a pokušení","text":"Tento rok pro Vás bude zkouškou vnitřní síly a morálních hodnot. Setkáte se se situacemi, které budou vyžadovat pevnou vůli a odolnost vůči vnějším vlivům. Mohou se objevit pokušení, která prověří Vaši stabilitu. Je důležité zaměřit svou energii na pozitivní cíle, jinak hrozí ztráta kontroly nad situací."},"16":{"title":"Transformace","text":"Tento rok bude časem hluboké transformace a očisty. Mohou přijít krizové situace, které Vás přimějí přehodnotit své hodnoty a přesvědčení. Staré vazby a iluze se mohou rozpadnout. Je to období vnitřního růstu a obnovy. Překonáním těžkostí získáte novou sílu a jasnější pohled na svůj život."},"17":{"title":"Popularita","text":"Tento rok přinese úspěch, uznání a nové příležitosti. Je čas ukázat své schopnosti, být vidět a inspirovat ostatní. Kreativita a odvaha Vám otevřou nové dveře. Řiďte se intuicí a nebojte se zářit: tento rok je o rozmachu a seberealizaci."},"18":{"title":"Iluze a intuice","text":"Tento rok pro Vás bude časem práce s vnitřními strachy a iluzemi. Bude důležité naučit se rozlišovat mezi pravdou a klamem. Tento rok od Vás bude vyžadovat rozvoj intuice a hlubší analýzu situací kolem Vás. Pokud budete důvěřovat svému vnitřnímu hlasu, můžete se vyhnout chybám a posílit své duchovní vnímání."},"19":{"title":"Úspěch a vůdcovství","text":"Tento rok Vám přinese příležitosti k dosažení nového úspěchu a uznání. Budete mít možnost projevit svou sílu, charisma a vůdčí schopnosti. Lidé si Vás začnou více všímat a můžete je inspirovat svým příkladem. Pro udržení rovnováhy a harmonie je však důležité zachovat si pokoru a nepodléhat egocentrismu."},"20":{"title":"Poslání a služba světu","text":"Tento rok pro Vás bude časem duchovního růstu a naplňování životního poslání. Budete mít příležitost pochopit svou roli ve světě a začít sdílet své zkušenosti a poznatky s ostatními. Mohou nastat důležité události, které do Vašeho života přinesou zásadní změny. Tento rok Vám umožní hluboce pochopit sebe i své místo ve světě."},"21":{"title":"Celistvost","text":"Tento rok pro Vás bude časem sjednocení a harmonie. Mohou nastat významné události, které Vám pomohou pochopit své místo v životě a propojit všechny dosavadní zkušenosti a znalosti. Budete silně toužit po dosažení velkých cílů a po spolupráci s ostatními. Úspěch přijde díky moudrosti a schopnosti jednat v souladu se sebou i okolním světem."},"22":{"title":"Mistrovství","text":"Tento rok Vám přináší obrovský potenciál k realizaci ambiciózních projektů. Bude od Vás vyžadovat zodpovědnost a mistrovství ve zvolené oblasti. Můžete dostat příležitost převzít vedení a projevit své jedinečné schopnosti. Důležité však bude mít své touhy pod kontrolou a nezneužívat svou sílu."}};

const fullYearDescriptions = {"1":"Toto číslo představuje změnu a novou životní etapu, do které vstupujete skrze očistu karmy. Vaší hlavní lekcí v tomto roce je zasít semínka ve všech oblastech (nevybírat si pouze jednu) a začít něco nového.\n\nMůžete založit vlastní firmu, pustit se do nového podnikání nebo navázat nový vztah. Pokud máte pevný vztah s partnerem, měl by se posunout na novou úroveň. Totéž platí pro podnikání: pokud se Vašemu podniku daří, měl by se rovněž posunout dál.\n\nA dosáhnout toho lze pouze rozvojem a vzděláváním.\n\nDŮLEŽITÉ:\n\n• Neseďte na místě, stanovte si cíle a plány pro VŠECHNY oblasti života a měňte je, neomezujte se pouze na jednu.\n\n• Pokud se zaměříte jen na finance, bude se celých osm let všechno točit pouze kolem nich.\n\n• Pokud zanedbáte osobní vztahy, během osmi let nic dobrého nepřijde.\n\n• Nepřetěžujte se: mezi zátěží a odpočinkem musí být rovnováha, nenechte se zahltit problémy.","2":"Toto číslo se týká spojení s lidmi, kteří jsou Vám blízcí duchem, cíli i hodnotami.\n\nJe to také rok dětí, manželství a vztahů.\n\n• Pokud ještě nemáte partnera, je v tomto roce velmi pravděpodobné, že ho potkáte.\n\n• Pokud už partnera máte, čeká Vás mnoho konfliktů, ty ale pomohou posunout vztah na novou úroveň.\n\n• Pokud s partnerem nemáte dítě, je velká šance, že přijde na svět.\n\nAbyste tento rok prožili co nejpříznivěji, je nejdůležitější dávat neustále přednost své energii a svému vnitřnímu stavu. Dvojka totiž přímo odpovídá za spojení s duší.\n\nV tomto roce se můžete potýkat s hádkami s přáteli, konflikty s matkou nebo ztrátou blízkých přátelství. Do Vašeho života může vstoupit nový okruh přátel nebo lidé s podobným smýšlením.\n\nAle ať se děje cokoliv, nezapomeňte dát přednost sobě.\n\nDŮLEŽITÉ:\n\n• Nebuďte agresivní, netravte rok o samotě, učte se odpouštět a chraňte svou psychiku.","3":"Toto je rok tvořivosti. Hlavní lekcí roku je sebevyjádření a rozmach. Proto jednejte, ukažte se! Uvidíte, že to přinese své ovoce!\n\nV tomto roce je také velmi pravděpodobné, že se Vám narodí dítě a že zrealizujete skvělé tvůrčí projekty.\n\n• Pokud prožíváte své lekce správně, čeká Vás růst, dobrá pověst, věhlas a zlepšení materiální situace. Možná získáte nové přátele, přestěhujete se, budete cestovat nebo rozšíříte projekty z prvního roku cyklu.\n\n• Pokud tento rok prožijete negativně, čekají Vás hysterické záchvaty, nervová zhroucení, špatné vztahy s matkou a zkoušky spojené s dětmi.\n\nJe to období, kdy chytáte druhý dech. A jestli půjdete negativní, nebo pozitivní cestou, rozhodujete pouze Vy.\n\nDŮLEŽITÉ:\n\n• Chraňte svou energii a rozšiřujte oblasti své činnosti.","4":"Tento rok se týká zdraví a fyzického stavu. Hlavní lekcí roku je tělo.\n\n• Pokud tento rok prožijete negativně, mohou se ozvat chronická onemocnění a přijít stres, těžká fyzická zátěž, přetížení a vyčerpání.\n\n• Tělo ztělesňuje zemi a oporu. Proto při negativním přístupu můžete přijít o bydlení nebo o kapitál.\n\n• Při pozitivním přístupu to znamená silné, pevné a zdravé tělo a velké peníze. A také nový byt, prodej či nákup nemovitosti.\n\nAbyste rok prožili pozitivně, je důležité dávat přednost svému tělu a pečovat o svůj stav.\n\nV tomto roce mohou přijít také zkoušky spojené s přátelstvím, snažte se jimi projít důstojně. Muži se v tomto roce stávají otci a mají více zodpovědnosti.\n\nJe to také rok usilovné, pečlivé práce. Často dochází k rozvodům a může přijít i stěhování.\n\nDŮLEŽITÉ:\n\n• Nikam se nežeňte a nic neuspěchejte, nezačínejte podnikat. Je třeba počkat na narození dětí a překonávat překážky spojené s rodinou.","5":"Toto číslo představuje rychlé změny: cestování, výlety, stěhování, naprostou proměnu života.\n\nHlavní lekcí roku je říkat všemu „Ano!“. Zapamatujte si to a odpovídejte tak na všechny nabídky a příležitosti, které Vám Vesmír posílá.\n\nJe důležité pouštět se do všeho jako první a neustále se otevírat. Toto je rok velkých a skvělých emocí!\n\n• Pokud tento rok prožijete pozitivně, čeká Vás nové vzdělávání, mentorství, spousta objevů, seznámení a přátelství, návštěvy skvělých výstav, workshopů atd. Je třeba žít lehce a hravě.\n\n• Pokud však rok prožijete negativně, očekávejte stagnaci a změny skrze bolest.\n\nDŮLEŽITÉ:\n\nŠetřete si nervy a sami se udržujte v pohybu, abyste se nedostali pod vliv negativity.","6":"Toto je rok manželství, rodiny a zkoušek lásky.\n\n• Pokud tento rok prožijete pozitivně, čeká Vás neuvěřitelná láska, manželství, pevné vztahy, těhotenství, narození dítěte a vše, co se pojí se slovem „láska“.\n\nRozkvete dokonce i podnikání, ať už rodinné, nebo jakékoliv jiné (založené na lásce).\n\n• Pokud však rok prožijete negativně, uvidíte, že sami sebe nemáte rádi. Vztahy se mohou zhroutit, komunikace s okolím se může zhoršit.\n\nA to vše Vám bude ukazovat jediné: nedostatek lásky k sobě.\n\nDŮLEŽITÉ:\n\nAbyste rok prožili pozitivně, je třeba naučit se milovat a přijímat sami sebe a věnovat se právě sobě, a ne někomu jinému.","7":"Toto je rok velkých životních změn a jen na Vás záleží, jak proběhne. Snažte se ponořit do sebe, věnovat čas sebepoznání a častěji se stahovat do ústraní.\n\n• V pozitivním případě to znamená kvantový skok, rychlý růst, duchovní transformaci, stěhování, rozmach, nová města a země.\n\n• Pokud však tento rok prožijete negativně, čekají Vás časté rozchody, samota a rozpad.\n\nAbyste tomu předešli, věnujte zvláštní pozornost práci. Je to rok, kdy můžete dosáhnout velkých úspěchů.\n\nDŮLEŽITÉ:\n\nSamozřejmě nezapomínejte ani na ostatní oblasti života, ale hlavní důraz kladte na úspěch.","8":"Pokud tento rok prožijete pozitivně, čeká Vás vzestup a rozšíření toho, co začalo již dříve.\n\nHlavní je v tomto roce upřímnost: pracovat poctivě, nelhat sobě ani ostatním.\n\nPředevším je třeba sejmout masky, přestat si hrát na někoho jiného a být opravdu sami sebou.\n\nNikoho nesuďte, jednejte opatrně. Respektujte cizí hranice, neberte si cizí věci. Více dávejte a investujte do sebe i do ostatních.\n\nMůžete začít nový projekt, ale malý a krátkodobý, aby stihl během roku „vystřelit“.\n\nNELZE:\n\nPůjčovat nebo si půjčovat. V průběhu roku může přijít několik kontrol.\n\nDŮLEŽITÉ:\n\nDodržujte své sliby a dělte se s ostatními.","9":"Toto je rok očisty a uzavírání projektů, vztahů, partnerství a mnohého dalšího.\n\nHlavní lekcí tohoto roku je pustit vše, co má odejít.\n\nDůležité pravidlo zní: nesnažte se držet starého a vracet něco zpět. A také přestaňte kontrolovat vše kolem sebe.\n\nPokud to neuděláte dobrovolně, vše, co je třeba, Vám bude odebráno silou. 🙏\n\nTakže ukliďte byt, vyhoďte vše nepotřebné, vyhýbejte se lidem, kteří do Vašeho života nepatří, a opusťte práci, která Vás netěší. A hlavně mějte na paměti, že svět není náš nepřítel. Bere to, co už s Vámi nemá zůstat.\n\nDŮLEŽITÉ:\n\nNové projekty už můžete začínat, ale opatrně, a pomalu se připravujte na příští rok. Stejně opatrně přistupujte i k investicím.","10":"Toto číslo se týká štěstí, osudu, důvěry a změn.\n\nVaší hlavní lekcí roku je naučit se věřit sobě a vyšším silám a přijímat s vděčností vše, co je Vám dáno. 🙌\n\n• Pokud prožíváte své lekce správně, čeká Vás úspěch v oblasti financí: výhry, výhodné obchody, splnění snu, úspěch v podnikání či obchodu, výhodný nákup a prodej. Všechno se vyvine tím nejlepším způsobem.\n\n• Pokud však rok prožíváte negativně, čekají Vás ztráty, finanční obtíže, krádeže, pochybnosti, nejistota a podezíravost. Budete mít pocit, jako by se život zastavil.\n\nDŮLEŽITÉ:\n\nVyužívejte příležitosti, které Vám život nabízí. Nelpěte na minulosti a věřte změnám.","11":"Je to rok důležitých rozhodnutí, odvahy a inspirace. ✨\n\nHlavní lekcí roku je být aktivní, jednat a dosahovat stanovených cílů. 🙌\n\n• Pokud prožíváte své lekce správně, čeká Vás úspěch v podnikání a kariéře, zisk, vítězství v každém sporu, sebevědomí a dobré zdraví.\n\n• Pokud však rok prožíváte negativně, čeká Vás nedostatek sil, prohry, deprese, slabost, skrytí nepřátelé a konkurenti. Mohou nastat také problémy se zdravím a lékařské omyly.\n\nDŮLEŽITÉ:\n\nZaměřte svou sílu a energii na skutečně důležité věci. A také se věnujte sportu, meditujte a pomáhejte světu. 🤍","12":"Toto číslo je o tvořivosti, pokoře a přehodnocení názorů.\n\nHlavní lekcí roku je naučit se vážit si sebe a své práce, věnovat se tvoření a začít se na obvyklé věci dívat z nového úhlu. 🙌\n\n• Pokud prožíváte své lekce správně, čeká Vás tvůrčí vzlet, nalezení sebe sama, duchovní růst, uzdravení po nemoci, změna hodnot, schopnost opustit to, co už je přežité, a vstup na novou úroveň.\n\n• Pokud však rok prožíváte negativně, čeká Vás životní nejistota, strach, různé situace, kdy se ocitnete v roli oběti, zkoušky, ztráta peněz, rozvod a vyčerpání.\n\nDŮLEŽITÉ:\n\nNedovolte, aby Vás negativní emoce a strach zlomily a udělaly z Vás oběť. Vždy si pamatujte, že každý problém má řešení, a naučte se říkat „ne“ tomu, co se Vám nelíbí. 🤍","13":"Toto číslo je o transformacích a změnách. 🔄\n\nHlavní lekcí roku je naučit se pustit staré a nelpět na minulosti. Pamatujte: abyste se dostali výš, je třeba zbavit se „zbytečné zátěže“.\n\n• Pokud prožíváte své lekce správně, čekají Vás transformace, kariérní růst, výrazné pozitivní změny v životě a setkání s novými lidmi.\n\n• Pokud však rok prožíváte negativně a neprojdete svými lekcemi, mohou Vás čekat krizové situace v práci i ve vztazích, zdravotní problémy, prudké změny k horšímu a závislosti.\n\nDŮLEŽITÉ:\n\nNedržte se starého, naučte se ho pouštět. Projevujte za všech okolností vděčnost, udržujte rovnováhu mezi prací a odpočinkem a nepřetěžujte se. 🤍","14":"Je to rok bilancování a revize toho, co zbylo po uplynulém roce.\n\nNení kam spěchat: je třeba přemýšlet, vše zvážit a počkat, protože rozhodnutí učiněná v tomto roce budou hrát ve Vašem životě důležitou roli. 🙌\n\nHlavní je pro Vás rozlišit mezi touhami a přáními, která se důležitá jen zdají, a těmi, která jsou důležitá opravdu.\n\nVíc než kdy jindy je třeba zachovat vnější klid a vnitřní pokoj. 🙏\n\nDŮLEŽITÉ:\n\nMějte na paměti, že se v tomto roce mohou různé procesy protahovat. Netříštěte síly mezi mnoho záležitostí a projektů: je třeba dosáhnout harmonie, klidu, trpělivosti a stabilizace všech procesů. 🤍","15":"Toto je rok materiálních změn! Můžete dosáhnout úspěchu, kariérního růstu a dobrého zisku (mimochodem, finanční podpora může přijít od někoho z Vašeho okolí). 💰\n\nS největší pravděpodobností se změní Váš pohled na život a zmizí Vaše obavy.\n\nJe důležité nelpět na materiálních věcech a lidech, abyste se nestali jejich otroky. Ke slabostem druhých buďte shovívavější. 🙌\n\nJe to také čas zásadních změn a nečekaných překvapení. Každá událost bude mít skrytý, dvojí význam. Nebude to jen odměna, ale i zkouška poctivosti, upřímnosti a opravdovosti Vašich přání. 🙏\n\nMůžete například náhle získat vysoké postavení nebo větší majetek. Je velmi důležité, jak s tímto darem naložíte. Pokud budete jednat moudře, získáte ještě více. V opačném případě se Váš úspěch může stát trestem. ❌\n\nVe vztazích může přijít pokušení, žárlivost, zkoušky poctivosti a upřímnosti. Na druhou stranu může tento rok přinést hlubokou lásku. Můžete potkat člověka, který se stane nejdůležitějším ve Vašem životě. Otevřete se mu, vypořádejte se s dřívějšími psychickými problémy a nepřenášejte břímě minulosti do nových vztahů. ✨\n\nDŮLEŽITÉ:\n\nNezaplétejte se do milostných trojúhelníků, nepodvádějte a nezrazujte.","16":"Toto číslo se týká příznivé situace v podnikání, úspěchu v jakékoli oblasti a postupu po kariérním žebříčku. A také se týká zlepšení Vašeho podnikání nebo založení nového, koupě nemovitosti, stavby domu, rekonstrukce či stěhování. Všechno se bude vyvíjet ve Váš prospěch. 🙌\n\nVaší hlavní lekcí je neničit, ale snažit se budovat. Pokud pocítíte touhu něco zničit (vztahy, partnerství, pracovní vazby), nedělejte to, jinak Vás čeká kolaps ve všech oblastech. ❌\n\nMusíte se naučit komunikovat s lidmi a budovat vztahy, nikoli se vzdávat na půli cesty. 🚀\n\n• Pokud prožíváte své lekce správně, čeká Vás velký kariérní růst a nové začátky i v osobním životě. Možné je také smíření a obnovení vztahu s bývalým partnerem.\n\n• Pokud však rok prožíváte negativně, může se zhroutit podnikání, kariéra, postavení, vztahy či manželství a můžete přijít o peníze. Kromě toho hrozí pomluvy, nehody a neúspěšné operace.\n\nDŮLEŽITÉ:\n\nNasměrujte svou energii k vytváření něčeho nového nebo k rozvoji toho, co již máte. Věnujte se duchovnímu rozvoji a nezaměřujte se jen na peníze, protože právě skrze duchovní poznání k Vám přijdou. 💰","17":"Toto je tvořivé číslo a je o vzestupu, úspěchu v podnikání, tvůrčí realizaci a otevírání nových možností. A také se týká šťastných znamení osudu, naplnění přání a nečekané důležité pomoci zvenčí. V osobním životě toto číslo naznačuje nové vztahy a romantiku. 💖\n\n• Pokud prožíváte své lekce správně, tento rok Vám přinese štěstí, slávu a úspěch.\n\n• Pokud však rok prožíváte negativně, mohou se Vám uzavřít všechny tvůrčí možnosti, mohou přijít zklamané naděje, podvody, loupeže či neopětovaná láska.\n\nDŮLEŽITÉ:\n\nRozvíjejte svou sebedůvěru, otevírejte svůj vnitřní svět lidem. Jednejte upřímně se sebou i se svým okolím. Věřte Vesmíru, vykročte na svou hvězdnou cestu a začněte vystupovat na veřejnosti. 🤍","18":"Toto je rok seznamování, zakládání rodiny a narození dětí. 👶👨‍👩‍👧‍👦\n\nVaší hlavní lekcí pro tento rok je zbavit se všech strachů a fobií a nic si nenalhávat. 🙌\n\nDůležité pravidlo zní: nelpěte na minulosti a nesnažte se nic vracet zpět. Myslete vždy pouze pozitivně, Vaše myšlenky mají hmotnou sílu.\n\nPokud se nezbavíte svých strachů a budete si neustále přehrávat negativní události, může to mít špatný dopad na Vaše zdraví, způsobit psychické poruchy nebo bolesti na hrudi. 🙏\n\nUdržujte dobré vztahy s rodiči, kolegy a přáteli! Založte rodinu, pokud ji ještě nemáte, a zamyslete se nad narozením dítěte. 🤍\n\nPojmenujte své obavy a pracujte na jejich překonání, rozvíjejte svou intuici. Sledujte své zdraví i zdraví svých dětí. Sněte a vizualizujte! ✨\n\nDŮLEŽITÉ:\n\nNeporušujte zákony, podnikejte legálně, neklamte a zbavujte se strachů. A také se neuzavírejte do sebe a nevyhýbejte se kontaktu s okolím. 🙏","19":"Toto číslo je o příznivém období pro nové začátky. V tomto roce můžete zažít citový vzestup, užívat si jednoduché radosti, probudit hravost svého vnitřního dítěte nebo uspokojit nenaplněné potřeby z dětství. 🙌\n\nBude skvělé, když budete v kontaktu s dětmi (i pracovně). A je to také ideální čas pro posílení vztahů se sourozenci, pokud jste byli delší dobu od sebe.\n\nDovolte si uvolnit se a nechte se unášet proudem života: ve všech oblastech se věci začnou uspořádávat samy od sebe. Ale to funguje pouze tehdy, pokud neulpíváte na nějaké myšlence nebo na něčem konkrétním (práce, peníze, vztahy). 🙏\n\nManželství uzavřené v tomto období bude skutečně šťastné. A setkání s přáteli a čas strávený s rodinou přinesou jen užitek. ✨\n\nDŮLEŽITÉ:\n\nZbavte se vtíravých myšlenek, například na svatbu za každou cenu. O vztahy ani materiální statky není třeba usilovat příliš urputně, mohlo by to vše zkomplikovat. ❌\n\nVažte si toho, co Vám život přináší, nekontrolujte všechno v práci a ve vztazích, nechte dětem a partnerovi více svobody. 🙌\n\nDŮLEŽITÉ:\n\nRozdělte svou energii rovnoměrně mezi různé oblasti života a každé z nich věnujte čas.\n\nOdpusťte si a pracujte s pocitem viny, neodsuzujte se za minulé činy. Pamatujte: negativní myšlenky Vám berou hodně energie a času, nedovolte jim, aby Vás ničily. 🙏","20":"V tomto roce Vás čeká radost a zbavení se problémů. Během roku získáte něco cenného a důležitého. A je to také ideální čas ke zlepšení rodinných vztahů. 🙏\n\n• Pokud jste v životě na svém místě, můžete získat uznání a úspěch ve společnosti díky své profesi. To Vám otevře mnoho skvělých příležitostí k růstu. V tomto roce také budete moci založit rodinu, mít dítě a vybudovat krásné vztahy s příbuznými.\n\n• Pokud budete rok prožívat se zápornou energií, nedokážete dosáhnout nové úrovně, neustále budete narážet na překážky a propásnete příležitosti. Může Vás čekat nadměrné pracovní nasazení, které nepřinese užitek a může způsobit hádky v rodině. Také se mohou prohloubit problémy a křivdy z dětství.\n\nDŮLEŽITÉ:\n\nPracujte na zpracování křivd, budujte dobré vztahy s rodiči, smiřte se se svým rodem. Přijměte své blízké takové, jací jsou. Bude skvělé a užitečné studovat historii svého rodu a více se propojit se starší generací. 🙌\n\nPrávě díky zpracování rodových úkolů přijdou v tomto období peníze a nové příležitosti.","21":"Je to rok rozšíření a velkého rozmachu. 🔄\n\nVaší hlavní lekcí roku je projevit se a nebát se pustit do něčeho většího. Proto jednejte směle, abyste nakonec sklidili plody. 🙏\n\nV tomto roce je také velmi pravděpodobné, že se Vám narodí dítě a že spustíte rozsáhlý projekt. 🔥\n\n• Pokud prožíváte rok s pozitivní energií, čeká Vás rozšíření, růst, uznání, úspěch v zahraničí nebo stěhování, zcela nová cesta, cestování, nečekané dárky, spuštění velkých projektů a nová přátelství.\n\n• Pokud prožíváte rok se zápornou energií, může přijít emoční nestabilita, nervové záchvaty, zhoršení vztahů s matkou a dětmi, omezení vyplývající z okolností, obavy či strach z jiného člověka, problémy a neúspěchy v zahraničí a stagnace v pracovních záležitostech.\n\nDŮLEŽITÉ:\n\nRozšiřujte se, naplňujte se energií, projevujte se, odstraňujte všechna omezení, zachovejte si svobodu a nebojte se velkých věcí. 🤍","22":"Je to rok rozhodování, změn a naplnění přání. ✨\n\nHlavní lekcí roku je naučit se převzít odpovědnost za svůj život a činy, aniž byste ztratili pocit lehkosti. A také se zbavit omezení a hranic. 🙌\n\n• Pokud prožíváte své lekce správně, čekají Vás příjemná setkání, pocit lehkosti, cestování, zamilovanost, hezké události ve vztazích, životní zlom, stěhování, podpora od blízkých a spojenců. Možná si také pořídíte domácího mazlíčka.\n\n• Pokud budete tento rok prožívat se zápornou energií, čekají Vás omezení, nezodpovědnost, nerozvážné činy, zrady přátel, vysoké riziko neštěstí, nemoc, ztráta peněz a konflikty s dětmi.\n\nDŮLEŽITÉ:\n\nVěřte své intuici, nebojte se vstoupit do něčeho nového a začít vše od začátku. Určitě zpracujte to, v čem ještě necítíte svobodu. 🙏"};

const monthDescriptions = {"1":{"1":"Události v pozitivním projevu:\nDobré vztahy se sourozenci, mladší generací, žáky a stážisty. Kontakty v podnikání, úspěch v novém projektu, úspěšné podepisování smluv a vyřizování dokumentů, úspěch v získávání a předávání znalostí. 🙌\nUdálosti v negativním projevu:\nZrada ze strany sourozenců, žáků nebo mladší generace, těžký osud sourozenců (v případě, že se nebudete podílet na jejich životě). Chyby v dokumentech, ztráta peněz, riziko, že se nový projekt nebude rozvíjet. Možný podvod, krach začínajícího podniku. ❌\nOBLAST FINANCÍ: 🔥\nTeď je ideální čas začít něco nového! Je čas opustit staré a vydat se novým směrem.\nKaždý z nás má své poslání. Víte jistě, že jste na svém místě? Je nesmírně důležité najít to své. 🙌\nNastává čas nových obchodů a výhodných nabídek.\nA ano, teď je třeba odvážně investovat do svého osobního rozvoje a říkat všemu „ANO“!\nOBLAST VZTAHŮ: 💞\nZačíná nová etapa ve vztazích.\nLidé bez partnera mohou potkat svou druhou polovičku. A ti, kteří už vztah mají, ho posunou na novou úroveň blízkosti.\nMožné je také stěhování, zásnuby nebo svatba. 👰🤵\nOBLAST ZDRAVÍ: 🏥\nNačítají se do Vás nové programy, proto můžete onemocnět bez zjevného důvodu.\nImunita slabne, je třeba pečlivě sledovat svůj stav a nepřepínat se v práci.","2":"Události v pozitivním projevu:\nČekají Vás vřelé vztahy s rodinou a se žáky (pokud někoho vyučujete).\nTento měsíc je příznivý pro podepisování smluv, uzavírání obchodů a zahájení studia. Pokud už dlouho plánujete založit vlastní firmu nebo rozvíjet tu stávající, jednejte!\nUdálosti v negativním projevu:\nMůže se zhoršit vztah s rodinou. Snažte se vyhýbat konfliktům a učte se druhé slyšet a naslouchat jim. Možné jsou také chyby v dokumentech (pečlivě je kontrolujte) a neúspěch v novém projektu. Důležitá je opatrnost, jinak hrozí, že narazíte na podvodníky.\nOBLAST FINANCÍ: 🔥\nPokud už dlouho chcete začít se učit něco nového, podnikat nebo rozjet nějaký projekt, jděte do toho! Je čas zbavit se všeho, co Vás brzdilo, a vydat se za novými cíli.\nDůležité je také si uvědomit, zda jdete svou cestou. Věnujete se tomu, co je pro Vás to pravé? 🙌\nV tomto měsíci Vám mohou přijít skvělé nabídky, nenechte si je ujít.\nOBLAST VZTAHŮ: 💞\nV lásce Vás čekají zásadní změny. Pokud nikoho nemáte, je dost možné, že brzy potkáte svou lásku. A pokud už partnera máte, Váš vztah se ještě více prohloubí. 💖\nOBLAST ZDRAVÍ: 🏥\nTento měsíc se můžete cítit hůř, a to i bez zjevné příčiny, proto o sebe pečujte a nepřetěžujte se. 💤","3":"Události v pozitivním projevu:\nBude to velmi vřelý měsíc: pouto s rodinou a blízkými se prohloubí, proto se jim snažte věnovat více času a pozornosti. Pracovní záležitosti a projekty se budou vyvíjet pozitivně. Mohou se objevit skvělé příležitosti, proto se nebojte uzavírat nové perspektivní smlouvy.\nUdálosti v negativním projevu:\nPozor: mohou se zhoršit vztahy s rodinou a blízkými. Je dokonce pravděpodobné, že se na nějakou dobu přestanete stýkat. Snažte se zachovat moudře, a když je to třeba, ustupte a nehádejte se. Vysoké je také riziko chyb v důležitých smlouvách.\nProto je lepší buď jejich uzavření odložit na příští měsíc (pokud je to možné), nebo je několikrát důkladně zkontrolovat. Jednejte obezřetně, zejména pokud zvedáte hovory z neznámých čísel nebo odpovídáte na zprávy od neznámých lidí: hrozí, že narazíte na podvodníky.\nOBLAST FINANCÍ: 🔥\nTeď je ideální chvíle začít něco nového. Může to být projekt, podnikání nebo studium a později Vám to přinese slušný zisk.\nA ještě se právě teď zamyslete: víte jistě, že jdete cestou, která je Vám určena? Každý člověk potřebuje najít sám sebe.\nOBLAST VZTAHŮ: 💞\nVztahy jsou důležitou součástí našeho života.\nA pokud stále nikoho nemáte a trápí Vás to, v tomto měsíci možná potkáte někoho, s kým navážete pevný vztah.\nA pokud už takového člověka máte, ještě více se sblížíte. 💞\nOBLAST ZDRAVÍ: 🏥\nTento měsíc je měsícem restartu, takže Vaše imunita může být oslabená, mějte to na paměti.\nJe velmi důležité sledovat své zdraví, naslouchat sobě a hlavně se nepřetěžovat. 🙏"},"2":{"1":"Události v pozitivním projevu:\nDobré vztahy s matkou, zdraví matky, ochrana ze strany žen. Úspěch v profesích spojených s krásou a zdravím. Otěhotnění a narození dětí, častěji dívek 👶.\nUdálosti v negativním projevu:\nKonflikty s matkou, její nemoc, zrada ze strany žen, zdržení důležitých věcí kvůli vlivu žen. Špatné zdraví, intriky, pomluvy v kolektivu, podvod ze strany žen. Křivdy, které je třeba odpustit ❌.\nOBLAST FINANCÍ: 🔥\nV tomto měsíci snadno najdete společnou řeč s obchodními partnery, kolegy a nadřízenými.\nV mnoha záležitostech Vám může pomoci žena, buď z Vašeho rodu, nebo taková, která má vyšší postavení (učitelka, šéfová, matka, babička atd.).\nKromě toho se Vám začne rozvíjet intuice, proto jí nezapomeňte naslouchat 🙏.\nOBLAST VZTAHŮ: 💞\nV tomto měsíci budete pracovat na vztazích se všemi lidmi. Budou Vás zrcadlit a ukazovat Vám Vaše slabé stránky. Je velmi důležité je vidět a pracovat na nich 🙌.\nZa žádnou cenu se nenechte vyprovokovat ani vtáhnout do konfliktů. Buďte upřímní k sobě i k ostatním. Snažte se nehádat s blízkými ani s okolím. Zvláštní pozornost věnujte své matce a ženám ve svém rodu.\nTento měsíc se také mohou opakovat rodové scénáře. Hlavní je naučit se odpouštět a nechat křivdy být. A ještě něco: domlouvejte se se svým partnerem i s lidmi kolem sebe ✨.\nOBLAST ZDRAVÍ: 🏥\nMožné je početí a narození dětí (častěji dívek).\nJe důležité věnovat pozornost svému zdraví i zdraví žen ve Vaší rodině (matky, babičky). Ženy by v tomto měsíci neměly zapomínat na pravidelné gynekologické prohlídky a péči.","2":"Události v pozitivním projevu:\nČekají Vás skvělé vztahy s matkou. Pokud ji nemáte nebo ji neznáte, budou Vás do jisté míry chránit jiné ženy. Můžete se věnovat činnosti spojené s krásou a zdravím, ve které budete mít úspěch. V tomto měsíci je také možné otěhotnění nebo narození dítěte. Pokud se to nebude týkat přímo Vás, může jít o někoho z Vašeho okolí a brzy se o tom dozvíte 🙌.\nUdálosti v negativním projevu:\nV tomto měsíci se mohou zhoršit vztahy s matkou nebo Vás mohou některé ženy zradit. Může se také zhoršit Vaše zdraví a mohou se o Vás začít šířit pomluvy (zejména pokud pracujete v ženském kolektivu).\nOBLAST FINANCÍ: 🔥\nPozitivní komunikace, to je heslo tohoto měsíce. S lidmi si budete skvěle rozumět, zejména s kolegy, obchodními partnery a nadřízenými.\nMějte na paměti, že v peněžních záležitostech Vám může pomoci žena z Vašeho rodu.\nKromě toho začnete slyšet svůj vnitřní hlas, neignorujte ho.\nOBLAST VZTAHŮ: 💞\nČeká Vás práce na vztazích, a to nejen s partnerem, ale i s okolím. Ostatní Vám budou často nastavovat zrcadlo a ukazovat Vaše slabé stránky 🙌.\nHlavní je neignorovat je a snažit se na nich pracovat.\nTaké Vás mohou začít provokovat k hádkám či sporům. Je velmi důležité nenechat se do nich vtáhnout a nevyvolávat konflikty s ostatními.\nV tomto měsíci se také potřebujete naučit odpouštět. Nedržte v sobě křivdy a učte se místo hádek dohodnout ✨.\nOBLAST ZDRAVÍ: 🏥\nTento měsíc je příznivý pro otěhotnění a narození dětí.\nBuďte také pozornější k ženám ze svého rodu, postarejte se o ně a o jejich zdraví 🙌.","3":"Události v pozitivním projevu:\nVáš vztah s matkou se dostane na novou úroveň, hlubší a vědomější. Snažte se s ní více mluvit a trávit s ní čas. Pokud už matka nežije nebo ji neznáte, mluvte s ní alespoň v duchu.\nPokud už dlouho přemýšlíte, čemu se věnovat, je lepší zvolit oblast krásy nebo zdraví, tam Vás čeká úspěch.\nUdálosti v negativním projevu:\nKomunikace s matkou se může zhoršit, ale snažte se s ní udržet kontakt. Důležité věci mohou uváznout, a to ne Vaší vinou, ale vlivem žen z okolí. Může se také zhoršit Vaše zdraví i vztahy se ženami v kolektivu. Možná se ve Vás usadí pocit křivdy, je ale velmi důležité všem odpustit.\nOBLAST FINANCÍ: 🔥\nVeškerá komunikace s obchodními partnery, nadřízenými a kolegy bude probíhat velmi snadno a v pozitivním duchu.\nV mnoha úkolech (zejména obchodních) Vám může pomoci žena z okolí.\nČím dál častěji budete slyšet hlas své intuice. Nezapomeňte mu naslouchat a jednat podle něj 🙏.\nOBLAST VZTAHŮ: 💞\nPokud už dlouho chcete pracovat na svých slabých stránkách, tento měsíc k tomu dostanete příležitost. Lidé ve Vašem okolí Vás doslova zrcadlí a díky tomu uvidíte, na čem je třeba zapracovat. Snažte se to rozpoznat a věnovat se tomu 🙌.\nPokud Vás bude někdo vtahovat do hádek nebo konfliktů, držte se od nich dál. Pamatujte, že nejdůležitější je upřímnost k sobě i k ostatním.\nA za žádnou cenu v sobě nedržte křivdy, je velmi důležité je pustit. Ucítíte, jak z Vás spadne tíha ✨.\nOBLAST ZDRAVÍ: 🏥\nVěnujte pozornost svému zdraví (ať už mužskému, či ženskému) i zdraví matky, babičky a dalších žen ze svého rodu."},"3":{"1":"Události v pozitivním projevu:\nMožné události: otěhotnění a narození dětí, založení vlastní firmy nebo projektu, získání známky kvality pro Váš produkt.\nDobré vztahy s dětmi, uskutečnění plánů, které se jich týkají, úspěch v kariéře a v podnikání. Příznivé působení vlivných podnikavých žen a také bezproblémové vyřízení dokumentů a smluv 🙌.\nUdálosti v negativním projevu:\nZrada ze strany dětí a jejich nemoci, problémy s početím. Selhání všech plánů, dokonce i těch, které byly promyšlené do nejmenších detailů. Problémy s tchyní ❌.\nOBLAST FINANCÍ: 🔥\nTento měsíc Vás čeká plodnost, hojnost a úspěch v kreativní činnosti 🌾.\nJe vhodná doba pracovat na nových projektech, podepisovat dlouhodobé smlouvy a začít podnikat se ženami a pro ženy. Právě ony Vám pomohou s realizací 🥰.\nMožná je také pomoc od státu: získání rodičovského příspěvku apod.\nOBLAST VZTAHŮ: 💞\nMožná brzy dostanete výhodnou nabídku, tak ji nepropásněte.\nCo se týče lásky, opačné pohlaví Vás může začít aktivně oslovovat, projevovat Vám zájem a dávat drahé dárky 🎁.\nKromě toho budete mít dobré vztahy s dětmi a možné je také těhotenství a porod 🤰.\nPamatujte, že mezi kariérou a rodinou musí být rovnováha. Navazujte kontakty se ženami, nehádejte se s matkou ani s tchyní.\nOBLAST ZDRAVÍ: 🏥\nMožné je otěhotnění a narození dětí.\nMohou však nastat i gynekologické potíže: problémy s plodností, potraty 😢.","2":"Události v pozitivním projevu:\nTento měsíc je velmi příznivý pro zahájení vlastního projektu, podnikání, studia apod. Čekají Vás také dobré vztahy s dětmi, úspěch v kariéře i v podnikání. V životě se mohou objevit ženy, které pozitivně ovlivní Váš rozvoj. Pokud už dlouho chcete podepsat důležité smlouvy, udělejte to tento měsíc.\nUdálosti v negativním projevu:\nV tomto měsíci mohou nastat problémy s početím nebo mohou onemocnět děti.\nKvůli tomu mohou selhat důležité plány, dokonce i ty, které se zdály být neotřesitelné. Může také dojít k nedorozuměním s tchyní, hlavní je snažit se situaci vyřešit bez konfliktů.\nOBLAST FINANCÍ: 🔥\nČeká Vás velmi úspěšný měsíc! Vše, co souvisí s kreativitou, novými projekty, smlouvami a novým podnikáním (pokud podnikáte se ženami a pro ženy), půjde kupředu!\nNavíc budete mít možnost získat pomoc ve formě státních příspěvků, nenechte si to ujít 🙌.\nOBLAST VZTAHŮ: 💞\nČekají Vás romantické chvíle s protějškem. Připravte se na rande 💖.\nPokud máte děti, vztahy s nimi se budou ještě více zlepšovat. A pokud si dítě přejete, je tu tento měsíc šance na těhotenství.\nA nezapomeňte, že je třeba udržovat rovnováhu mezi rodinou a prací. Nepřiklánějte se příliš na jednu stranu.\nVelmi důležité je také navazovat kontakty se ženami ve svém okolí a bez konfliktů řešit vztahy s tchyní či matkou.\nOBLAST ZDRAVÍ: 🏥\nJe velmi pravděpodobné, že tento měsíc dojde k otěhotnění nebo narození dítěte.\nPokud jste žena, pečujte velmi pozorně o své ženské zdraví, jinak mohou nastat potíže s narozením dítěte, dokonce může dojít k potratu.","3":"Události v pozitivním projevu:\nVšímejte si podnikavých žen ve svém okolí, právě ony Vám tento měsíc mohou pomoci růst. Pokud máte děti, věnujte jim více času, Vaše vztahy se tím ještě více posílí. Tento měsíc je také příznivý pro otěhotnění nebo narození dítěte a pro založení něčeho vlastního, ať už nového projektu, nebo plnohodnotného podnikání.\nUdálosti v negativním projevu:\nNejtěžší, co se tento měsíc může stát, je zrada lidí, kterým důvěřujete, a onemocnění dětí.\nMohou také nastat potíže s početím (dávejte pozor na své zdraví). Plány se mohou zhroutit a vztahy s tchyní se mohou zhoršit ❌.\nOBLAST FINANCÍ: 🔥\nPokud založíte nový projekt, snažte se ho co nejaktivněji rozvíjet: podepisujte dlouhodobé smlouvy, budujte pevné vztahy s obchodními partnery. Bude skvělé, pokud ho spustíte se ženami a pro ženy.\nBude to měsíc hojnosti, zejména pokud jde o události a emoce. Navíc Vám mohou přijít nečekané příspěvky od státu.\nOBLAST VZTAHŮ: 💞\nTento měsíc je plný výhodných nabídek od okolí. Vaším úkolem je naučit se je včas rozpoznat a nepropásnout.\nCo se týče lásky, je velmi pravděpodobné, že Vás čekají rande a zvýšená pozornost 💖.\nPokud byly vztahy s dětmi obtížné, tento měsíc se zlepší. V brzké době je také možné těhotenství a narození dítěte 🤰.\nOBLAST ZDRAVÍ: 🏥\nVěnujte maximální pozornost svému zdraví (ať už ženskému, nebo mužskému), protože to je tento měsíc nejdůležitější.\nJinak mohou nastat potíže s početím nebo narozením dítěte."},"4":{"1":"Události v pozitivním projevu:\nÚspěch v podnikání i v kariéře, finanční a materiální stabilita, nové profesní cesty nebo začátek vlastního podnikání, práce v týmu. Je důležité, abyste se do všech podstatných záležitostí zapojili osobně. Získáte tak podporu kolegů, úspěšné obchody a výhry v tendrech 🙌.\nUdálosti v negativním projevu:\nKrach kariéry nebo podnikání, propuštění z práce, přeřazení na nižší pozici. Zrada a podlé jednání kolegů, neúspěšné obchody a smlouvy, nezaplacená práce. Kromě toho mohou nastat vážné problémy ve vztahu s otcem, urážky a zrada z jeho strany. Z přetížení se také mohou objevit zdravotní potíže ❌.\nOBLAST FINANCÍ: 🔥\nObjeví se před Vámi mnoho příležitostí k výdělku, ale nespěchejte a nepřijímejte vše najednou ✌️.\nPřistupujte k věci s rozumem, protože práce na Vašem projektu a investice do něj mohou přinést dlouho očekávané plody.\nV tomto měsíci můžete bez obav uzavírat smlouvy a obchody, kupovat a prodávat nemovitosti.\nOBLAST VZTAHŮ: 💞\nMějte na paměti, že Vaši blízcí mohou potřebovat pomoc, a tím Vám přidělat další práci.\nKvůli silné únavě můžete být na lidi příliš příkří a nevlídní 😔.\nKromě toho mohou vzniknout konflikty a nedorozumění s otcem. Nezapomeňte se však ovládat: raději neříkejte nic, čeho byste později litovali 🙏.\nOBLAST ZDRAVÍ: 🏥\nV tomto měsíci se mohou ozvat chronická onemocnění. Nepřetěžujte se, jinak by Vaše zdraví mohlo selhat. Pamatujte, že nejste stroj a odpočinek je velmi důležitý.\nNepřepínejte se a nepřebírejte cizí úkoly ani odpovědnost. Vzpomeňte si, že povinnosti se dají i delegovat. Dbejte na své zdraví a nepouštějte se do věcí, na které nemáte dost sil či prostředků 🙏.","2":"Události v pozitivním projevu:\nV tomto měsíci se Vám otevře profesní cesta. Zaměřte se na kariéru, finance a podnikání (pokud podnikáte). Bude skvělé, když budete aktivně pracovat v týmu. Pomůže Vám to dosáhnout úspěchu a získat podporu kolegů 🙌.\nUdálosti v negativním projevu:\nMěsíc může být náročný: vztahy s otcem se mohou zhoršit a je možné, že Vás někdo zradí nebo se k Vám zachová velmi podle. Může přijít propuštění z práce, přeřazení na nižší pozici nebo neúspěch v podnikání. Kvůli velkému přetížení také hrozí zdravotní potíže.\nOBLAST FINANCÍ: 🔥\nToto je měsíc příležitostí! Mohou se objevit různé možnosti výdělku, ale vše je třeba pečlivě zvážit a rozhodnout se, do čeho se pustíte. Neberte si toho na sebe příliš najednou ✋.\nPokud podnikáte, je tento měsíc skvělou příležitostí k růstu. Hlavní je přistupovat ke všemu s rozumem a nespěchat.\nA pokud už dlouho chcete koupit či prodat nemovitost, klidně se do toho pusťte, vše dobře dopadne.\nOBLAST VZTAHŮ: 💞\nNaslouchejte svému tělu, nepřetěžujte se. Jinak hrozí, že únava povede ke konfliktům s okolím.\nKromě toho mohou vzniknout nedorozumění s otcem nebo jinými členy rodiny. V takových situacích se snažte neříkat nic, čeho byste později hořce litovali 🙏.\nOBLAST ZDRAVÍ: 🏥\nA znovu: nepřetěžujte se, jinak se mohou ozvat chronická onemocnění. Snažte se více odpočívat, práce počká.\nA co je velmi důležité: nepřebírejte cizí úkoly a neberte na sebe příliš velkou odpovědnost. Pamatujte, že nemusíte dělat věci, na které nemáte dost sil a prostředků 🙏.","3":"Události v pozitivním projevu:\nV tomto měsíci Vás čeká úspěch, a to především v profesní oblasti.\nNezapomínejte se věnovat práci nebo podnikání (pokud podnikáte) a zapojte se do všech důležitých procesů. Bude to jeden z předpokladů úspěchu 🙌.\nUdálosti v negativním projevu:\nV práci nebo podnikání se vše nemusí vyvíjet podle plánu: hrozí neúspěšné obchody, podlé jednání kolegů a zrada. Navíc se mohou zhoršit vztahy s otcem a objevit zdravotní potíže ❌.\nOBLAST FINANCÍ: 🔥\nV práci buďte maximálně pozorní a bdělí, protože to ovlivní, jaké výsledky Vaše kroky přinesou.\nPokud už dlouho plánujete koupit či prodat byt nebo jinou nemovitost, pusťte se do toho, tento měsíc vše dobře dopadne.\nA ještě očekávejte nové nabídky: pozvánky ke spolupráci se na Vás doslova pohrnou. S přijetím však nespěchejte a vše si pečlivě rozmyslete ✌️.\nOBLAST VZTAHŮ: 💞\nV tomto měsíci mohou Vaši blízcí potřebovat Vaši pomoc. Pomozte jim, ale nepřetěžujte se.\nNaučte se naslouchat svému tělu: pokud cítíte únavu, snažte se zpomalit a odpočinout si. Jinak se může únava negativně podepsat na Vašich vztazích s rodinou.\nOBLAST ZDRAVÍ: 🏥\nBuďte maximálně obezřetní: v tomto měsíci se mohou ozvat chronická onemocnění. Aby k tomu nedošlo, nepřetěžujte se a dbejte o své zdraví 🙌.\nA ještě něco: nehrajte roli „zachránce“, není třeba přebírat cizí úkoly a odpovědnost 🙏."},"5":{"1":"Události v pozitivním projevu:\nPodpora ze strany mužů, přízeň nadřízených a mentorů. Úspěch v získávání znalostí, v duchovním rozvoji a v jakékoli dobré věci. V kariéře Vás čeká vysoké postavení, ale na platu se to neprojeví. Všechny konflikty se vyřeší podle spravedlnosti, nikoli podle zákona. Je pravděpodobné, že v tomto měsíci budete také učit jiné lidi 🙌.\nUdálosti v negativním projevu:\nNemoci otce a blízkých starších mužů, konflikty s otcem. Zrada a konflikty s nadřízenými, vedením, mentory. Jakékoli procesy se mohou zastavit nebo ztroskotat ❌.\nOBLAST FINANCÍ: 🔥\nPo finanční stránce bude měsíc dobrý. Vaše práce bude oceněna a nejasné situace se vyřeší, a to spravedlivě.\nNezapomeňte věnovat čas svému duchovnímu rozvoji, pomůže Vám načerpat sílu a energii k dosažení nových cílů 🏔️.\nOBLAST VZTAHŮ: 💞\nMěsíc je ideální pro seznamování, komunikaci a novou společnost. Na nové lidi kolem sebe však nebuďte příliš nároční ✌️.\nMůžete najít svého duchovního mentora, učitele. Pokud Vás pozve na cestu (a to se může stát), rozhodně řekněte „ano“.\nUdržujte také dobré vztahy s otcem a věnujte mu čas. A rozhodně se nepouštějte do konfliktů s muži 🙅‍♀️.\nOBLAST ZDRAVÍ: 🏥\nDbejte na své zdraví. Vaše tělo je Váš chrám. Pokud jíte fast food, zkuste ho vynechat a jíst zdravě 🍽️.\nA také si sestavte denní režim a držte se ho ✍️.","2":"Události v pozitivním projevu:\nV tomto měsíci pocítíte obrovskou podporu, zejména ze strany nadřízených a mentorů. Uspějete ve všem, do čeho se pustíte. Všechny konflikty, které Vás trápily, se vyřeší. Je také pravděpodobné, že postoupíte na kariérním žebříčku 🙌.\nUdálosti v negativním projevu:\nV tomto měsíci mohou vzniknout nedorozumění a hádky s otcem, nadřízenými nebo mentorem. Muži ve Vaší rodině, včetně otce, mohou onemocnět. Také se může stát, že věci nepůjdou podle plánu ❌.\nOBLAST FINANCÍ: 🔥\nMěsíc bude nejspíš úspěšný. Vaše práce bude spravedlivě oceněna a dostanete slušnou finanční odměnu.\nNezapomínejte však věnovat čas duchovnímu rozvoji. Díky němu získáte energii a sílu k dosahování dalších a dalších cílů.\nOBLAST VZTAHŮ: 💞\nPokud už delší dobu chcete poznat někoho opačného pohlaví nebo najít novou společnost, nepromarněte tuto příležitost! Tento měsíc je pro to ideální.\nMimochodem, díky těmto setkáním můžete najít svého duchovního mentora. V tomto měsíci je také velmi důležité udržovat dobré vztahy s otcem. Snažte se s ním více komunikovat a věnovat mu čas. 🙌\nOBLAST ZDRAVÍ: 🏥\nVěnujte maximální pozornost svému zdraví. Snažte se jíst zdravě a hlídat si váhu. Pamatujte, že nadváha je příčinou mnoha zdravotních problémů. 🙌","3":"Události v pozitivním projevu:\nTento měsíc je měsícem bezpodmínečné podpory, zejména ze strany mužů a mentorů. Díky ní můžete dosáhnout kariérních vrcholů. Je také pravděpodobné, že Vás čeká vzdělávání a že i Vy budete učit ostatní 🙌.\nUdálosti v negativním projevu:\nV tomto měsíci se vše nemusí vyvíjet podle plánu: procesy se mohou zastavit nebo ztroskotat. Také se mohou zhoršit vztahy s blízkými, zejména se staršími muži ❌.\nOBLAST FINANCÍ: 🔥\nVe finanční oblasti bude vše v pořádku. Veškeré Vaše úsilí bude dobře odměněno 💰.\nNezapomeňte ale, že je třeba věnovat čas duchovnosti: jen tak získáte energii pro rozvoj a dosažení nových cílů ✨.\nOBLAST VZTAHŮ: 💞\nTento měsíc je ideální pro navazování nových kontaktů. Můžete tak najít spřízněné duše, a dokonce i člověka, který se v budoucnu stane Vaším učitelem.\nA také se snažte trávit více času s otcem, Váš vztah se tím upevní.\nPokud otce nemáte nebo ho neznáte, mluvte s ním v duchu. A ano, v tomto měsíci rozhodně nesmí dojít ke konfliktům s muži ✋.\nOBLAST ZDRAVÍ: 🏥\nPamatujte, že Vaše tělo je Váš chrám. Proto se o něj pečlivě starejte. Pokud Vás něco trápí, neotálejte a nechte se vyšetřit u lékaře 🩺.\nA také si na každý den sestavte plán a držte se ho ✍️."},"6":{"1":"Události v pozitivním projevu:\nLáska, rodina, narození dětí, úspěch v rodinném životě. Uzavření dlouhodobých smluv, partnerství, založení rodinného podniku. Jakékoli konflikty se vyřeší rychle a smírně 🙌.\nUdálosti v negativním projevu:\nNemoci, rozvod, nevěry, zrady v osobním i obchodním životě, neúspěšné obchodní dohody a smlouvy.\nKromě toho je možná průmyslová špionáž (podvod na pracovišti), uzavřené srdce, problémy s reprodukčním systémem ❌.\nOBLAST FINANCÍ: 🔥\nNikdo z nás není dokonalý. Přiznejte si to a dovolte si dělat v práci chyby. Nebuďte k sobě příliš nároční a kritičtí. Nevyvolávejte v okolí negativitu a sami jí nepodléhejte 🙏. Také nezapomínejte naslouchat svému vnitřnímu hlasu, je to velmi důležité ✌️. Pokud máte vlastní podnik, odměňte své podřízené laskavým slovem nebo štědrým bonusem. Pokud pracujete jako zaměstnanec, vyzařujte pozitivitu a navrhujte zajímavé projekty, případně uspořádejte odpočinkovou akci pro celý tým, například v přírodě 🌳.\nOBLAST VZTAHŮ: 💞\nTento měsíc Vás čeká nový pocit: láska 💞.\nNová setkání nejsou vyloučena, proto neztrácejte čas, domlouvejte si schůzky a choďte na rande. Hlavní je, abyste se nedostali do milostného trojúhelníku! Proto si už při seznámení ujasněte všechny detaily, nenechte se zlákat krásnými slovy a všímejte si činů 🙌. Pokud už jste ve vztahu, je důležité si uvědomit, že na tomto světě nikdo není ideální, a proto nemusíte partnerovi zbytečně vyčítat maličkosti. Dívejte se na svět realisticky, jinak Vás čeká zklamání v lásce. Pamatujte, od lásky k nenávisti je jen jeden krok ❗ Také byste se neměli řídit názory okolí a předvádět, jak dokonalý máte vztah.\nOBLAST ZDRAVÍ: 🏥\nMůže přijít nervové zhroucení, deprese, disharmonie, migrény. Pravděpodobně se objeví touha zapracovat na postavě a začít držet dietu 🥦. Ideální je trávit čas v lázních nebo v masážním křesle. V tomto období je důležité udržovat tělo i duši v harmonii. Hlavní je nenechat se svést pokušeními a nepropadat závislostem. Sledujte své zdraví: mohou se objevit alergie a obyčejné nachlazení může skončit angínou 😷. V tomto měsíci je tu také šance na těhotenství nebo na zprávu o něm 🤰.","2":"Události v pozitivním projevu:\nV tomto měsíci bude Váš život naplněn láskou a útulnými rodinnými posezeními a někomu se narodí děti. I v podnikání půjde vše dobře, proto se nebojte uzavírat smlouvy, vstupovat do partnerství nebo zakládat rodinný podnik. Jakékoli konflikty se vyřeší snadno a rychle 🙌.\nUdálosti v negativním projevu:\nMohou přijít těžké nemoci, nevěry nebo rozvod. Také Vás může někdo podvést na pracovišti a blízcí lidé, kolegové či obchodní partneři Vás mohou zradit. Je také možné, že nevyjdou důležité obchody a smlouvy ❌.\nOBLAST FINANCÍ: 🔥\nVypněte přehnaný perfekcionismus a dovolte si konečně dělat chyby. Přiznejte si, že omyly v práci nejsou tak děsivé, jak se někdy zdají. Někdo Vás může provokovat k negativitě nebo konfliktům. Hlavní je nenechat se tím strhnout a nikoho neprovokovat 🙏.\nPokud máte podnik a tým, pracujte na jeho soudržnosti. Pokud jste v zaměstnání, snažte se co nejvíce zlepšit vztahy s kolegy 🙌.\nOBLAST VZTAHŮ: 💞\nPokud zatím nikoho nemáte, mějte na paměti, že Vaše láska může být velmi blízko 💖.\nAktivně se seznamujte a choďte na schůzky! Nedejte však jen na krásná slova a sledujte činy 🙌.\nPokud už partnera máte, pamatujte: není třeba se rozčilovat kvůli maličkostem, každý má své nedostatky. Dívejte se na svět střízlivě, nikoli skrz růžové brýle, jinak hrozí zklamání ❗.\nOBLAST ZDRAVÍ: 🏥\nVěnujte pozornost svému zdraví a nepřetěžujte se. Jinak hrozí nervové zhroucení, alergie nebo nachlazení, může se objevit i bolest hlavy.\nSnažte se více odpočívat a udržovat tělo i duši v harmonii. Hlavní je nenechat se svést pokušeními, kterých bude dost.\nA ještě něco: v tomto měsíci je vysoká pravděpodobnost těhotenství nebo zprávy o něm 🤰.","3":"Události v pozitivním projevu:\nPokud už dlouho chcete začít s rodinným podnikem, teď je ten správný čas! Nebojte se uzavírat obchody a podepisovat smlouvy, vše dobře dopadne. Jakékoli hádky a nedorozumění, pokud nastanou, se vyřeší rychle a v tichosti.\nČekají Vás také vřelé vztahy s rodinou a blízkými, proto se snažte trávit s nimi více času 🙌.\nUdálosti v negativním projevu:\nTento měsíc nebude jednoduchý: mohou přijít neúspěšné obchody a smlouvy, nevěry, rozvod a zrady od blízkých, problémy s početím i nemoci.\nOBLAST FINANCÍ: 🔥\nKaždý z nás má své nedostatky, je na čase to přiznat. Nebuďte k sobě příliš kritičtí a pochopte, že dělat něco špatně je normální. Nepřikládejte některým věcem takovou důležitost, i Vy máte právo na chybu. Nevstupujte do konfliktů s okolím a snažte se nevnímat negativitu ostatních 🙏.\nA vězte, že Vaše intuice Vám vždy poradí, kterým směrem se vydat, stačí jí důvěřovat 🙌.\nZaměřte se také na pozitivitu a radost a snažte se zlepšovat vztahy s těmi, s nimiž pracujete každý den.\nOBLAST VZTAHŮ: 💞\nPokud jste ve vztahu, snažte se s partnerem více mluvit o svých pocitech a neodsuzujte ho za jeho myšlenky či činy. Pochopte, že dokonalí lidé neexistují.\nA pokud zatím nikoho nemáte, aktivně choďte na schůzky, v tomto měsíci jich bude dost. Hlavní je být ve střehu a vyhnout se milostnému trojúhelníku 🙌.\nA ano, pamatujte: předvádět dokonalý vztah na veřejnosti není vhodné. Řídit se názory společnosti je špatný nápad.\nOBLAST ZDRAVÍ: 🏥\nMěsíc může být náročný, proto věnujte pozornost svému zdraví. Nepřetěžujte se, protože to může negativně ovlivnit Váš stav a vést až k nervovému zhroucení, migrénám apod. Také Vás čeká mnoho pokušení a Vaším úkolem je jim odolat. Pokud máte možnost, choďte častěji na masáže, relaxujte a uvolňujte napětí. A pokud už dlouho toužíte po dítěti, tento měsíc je tu šance na těhotenství nebo na zprávu o něm 💗."},"7":{"1":"Události v pozitivním projevu:\nÚspěch v pracovních záležitostech i v kariéře, otevírání nových cest. Snadno dosáhnete vysokých cílů. Možné je také časté cestování nebo stěhování 🙌\nUdálosti v negativním projevu:\nZablokování profesních cest, zastavení kariérního růstu, problémy s autem nebo s úvěrem na auto, dopravní nehody. Může Vás také omezovat někdo z blízkých ❌\nOBLAST FINANCÍ: 🔥\nProjevte rozhodnost a sebevědomí, ale nezacházejte do extrémů, jinak to může skončit zbytečným hrdinstvím.\nPřiznejte si konečně, že o místo na slunci nemusíte bojovat 👸. V tomto období je důležité soustředit se na své cíle, zůstat ve střehu a nezapomínat na dochvilnost.\nJednejte rychle a rozhodně. Nad nabídkami není třeba dlouho váhat, pokud Vám přinášejí užitek.\nZároveň se snažte vyhnout přehnanému workoholismu a držte se pracovního harmonogramu. Je velmi důležité, aby Vám zbyla síla na dosahování dalších cílů 🏔️\nOBLAST VZTAHŮ: 💞\nPokud jste ve vztahu, nedělejte v tomto měsíci unáhlené závěry. Nespěchejte s důležitými rozhodnutími a nevyžadujte je ani od partnera 🙏\nV tomto období může vztah trochu ochladnout nebo může být kvůli nedostatku času těžší se s partnerem domluvit. Nejlepším řešením bude strávit spolu čas o samotě, třeba na konci světa 🌌\nPokud zatím ve vztahu nejste, nespěchejte s hledáním partnera a nevybírejte si hned prvního, kdo projeví zájem. Buďte zdrženliví.\nOBLAST ZDRAVÍ: 🏥\nV tomto měsíci se snažte dbát na správnou výživu i na to, jak mluvíte, a zbavte se škodlivých návyků 🙌\nBylo by skvělé pořídit si roční permanentku do fitness centra a začít se věnovat sportu 🏃\nBuďte na pozoru: mohou nastat problémy s klouby, zhoršit se bolesti zad nebo se ozvat zuby.","2":"Události v pozitivním projevu:\nV tomto měsíci se Vám otevřou nové obchodní příležitosti, nenechte si je ujít. Může Vás čekat také cestování nebo stěhování. Měsíc bude nejspíš velmi nabitý událostmi 🙌\nUdálosti v negativním projevu:\nNa silnicích je třeba maximální opatrnosti, hrozí dopravní nehoda. Mohou se objevit také problémy v práci a ve vztazích s blízkými lidmi ❌\nOBLAST FINANCÍ: 🔥\nHlavní je v tomto měsíci nezacházet do extrémů. Nemusíte nic dobývat, nechte vše plynout svým tempem.\nVeškerou pozornost věnujte svým cílům a krok za krokem jich dosahujte.\nPokud dostanete výhodnou nabídku, nerozmýšlejte se příliš dlouho, jen zvažte všechna „pro“ a „proti“.\nA ano, nepřetěžujte se. Nezůstávejte zbytečně v práci přesčas, jinak Vám nezbude síla na další velké cíle.\nOBLAST VZTAHŮ: 💞\nPokud nejste ve vztahu, nevrhejte se hned na prvního, kdo Vám projeví sympatie. Tento měsíc není pro budování vztahů nejvhodnější.\nA pokud partnera máte, nedělejte unáhlené závěry, ať se děje cokoliv. Ve vztahu mohou nastat potíže, ale snažte se projevit moudrost a pochopení.\nOBLAST ZDRAVÍ: 🏥\nV tomto měsíci je velmi důležité zbavit se škodlivých návyků. Zaměřte se také na své zdraví. Bylo by skvělé pořídit si permanentku do fitness centra a začít se věnovat sportu.","3":"Události v pozitivním projevu:\nČeká Vás skvělý a nabitý měsíc. Snadno budete dosahovat svých cílů a uspějete ve všech záležitostech. Mohou se Vám také naskytnout výhodné obchodní příležitosti a nabídky, nenechte si je ujít 🙌\nUdálosti v negativním projevu:\nV tomto měsíci mohou nastat problémy v práci: buď přijdete o výhodné příležitosti, nebo se dočasně zastaví všechny pracovní procesy. Pokud řídíte auto, buďte maximálně pozorní, protože hrozí poškození vozidla nebo dopravní nehoda ❌\nOBLAST FINANCÍ: 🔥\nV tomto měsíci nepřikládejte některým pracovním záležitostem takovou důležitost a snažte se nepřetěžovat, jinak hrozí, že Vám nezbude síla a energie na dosažení vlastních cílů.\nA ano, skoncujte s hrdinstvím. Prostě se soustřeďte na to, co je třeba udělat, a začněte jednat. Pokud dostanete výhodnou nabídku, nerozmýšlejte se dlouho, tento měsíc přeje rychlým rozhodnutím ✨\nOBLAST VZTAHŮ: 💞\nPokud máte partnera, nebuďte na něj příliš nároční a zatím nedělejte důležitá rozhodnutí ohledně vztahu 🙏\nPokud ho opravdu milujete, věnujte veškerou pozornost rozvoji a prohlubování Vašeho vztahu 🌌\nA pokud zatím partnera nemáte, nespěchejte s hledáním nových známostí a buďte zdrženliví. Teď není nejlepší čas začínat nový vztah.\nOBLAST ZDRAVÍ: 🏥\nPokud nesportujete, začněte. Osvojte si zdravé návyky a dbejte na správnou výživu 🙌\nMohou se objevit potíže, například bolesti zubů, kloubů či krku. Proto začněte situaci řešit hned při prvním náznaku nepohodlí."},"8":{"1":"Události v pozitivním projevu:\nČeká Vás úspěch v jakékoli právní oblasti, úspěšné obchody za Vašich podmínek, získání dědictví, pomoc od státu a vítězství v soudních sporech. Všechny konflikty se vyřeší ve Váš prospěch. Události na sebe také mohou navazovat (jedna vyvolá druhou) 🙌\nUdálosti v negativním projevu:\nMohou nastat konflikty, prohry u soudu, nespravedlivé pokuty, problémy se státem či se zákonem. Kromě toho může dojít ke zradě, nevěře, problémům s úřady, chybám v právních dokumentech a nespravedlivému odsouzení, které může skončit až vězením.\nSituace se mohou zásadně měnit a obracet proti Vám, navíc neštěstí nikdy nechodí samo ❌\nOBLAST FINANCÍ: 🔥\nMusíte budovat svou autoritu a nenechat si od ostatních skákat po hlavě.\nNepoužívejte svou sílu a moc ke škodě druhých. Je důležité jednat čestně a otevřeně, začít žít podle pravidel a dodržovat je ☝🏻\nBylo by skvělé zapsat se na kurz finančního myšlení. Nyní je také nejvhodnější čas založit firmu nebo své podnikání oficiálně zaregistrovat.\n‼️ALE: vyhněte se workoholismu kvůli statusu a penězům. Pamatujte, že všechny peníze vydělat nejde.\nOBLAST VZTAHŮ: 💞\nPokud jste ve vztahu, je čas uzavřít sňatek.\nV tomto období také nešetřete na sobě a na svých přáních.\nJe to doba změn. Važte si svého času i času svého partnera. A pamatujte, že spolehlivost, čestnost a otevřenost jsou zárukou dobrého vztahu 💑\nPokud zatím ve vztahu nejste, je to skvělá doba na sebereflexi a ujasnění priorit 🧘‍♀️\nOBLAST ZDRAVÍ: 🏥\nOvládejte své emoce, netrapte se sebeobviňováním a pusťte negativní myšlenky. Jinak to může vést k selhání imunitního systému nebo k zažívacím potížím ☝🏻\nNeseďte také dlouho před počítačem nebo telefonem, může to vyvolat problémy se zrakem.","2":"Události v pozitivním projevu:\nPokud plánujete uzavírat obchody, řešit záležitosti u soudu, získat dědictví nebo pomoc od státu, v tomto měsíci bude vše probíhat ve Váš prospěch 🙌\nUdálosti v negativním projevu:\nPozor: mohou nastat hádky s okolím, prohry u soudu a problémy se zákonem. Je třeba maximální opatrnosti a důkladné kontroly všech právních dokumentů, jinak to může mít negativní důsledky.\nOBLAST FINANCÍ: 🔥\nJe velmi důležité jednat čestně a žít podle pravidel a podle zákona. Nedovolte ostatním, aby Vás využívali, a budujte svou autoritu.\nPokud už dlouho chcete založit vlastní firmu, nyní je ten pravý čas. Předtím ale zapracujte na své finanční gramotnosti, abyste uměli peníze správně investovat.\nOBLAST VZTAHŮ: 💞\nPokud máte partnera, je čas uvažovat o sňatku. A pamatujte, že důvěra, čestnost a otevřenost Váš vztah ještě upevní 💑\nA pokud zatím partnera nemáte, nyní je nejlepší čas věnovat se sebereflexi a ujasnit si životní priority ✨\nOBLAST ZDRAVÍ: 🏥\nPokud Vás neustále pronásledují negativní myšlenky, pokuste se je pustit.\nJinak Vám hrozí zdravotní problémy ☝🏻\nA ano, omezte čas, který trávíte u obrazovek, Váš zrak je důležitější.","3":"Události v pozitivním projevu:\nTento měsíc bude obzvlášť úspěšný, pokud plánujete uzavírat důležité obchody nebo podepisovat smlouvy. Můžete také získat dědictví nebo hmotnou pomoc od státu. A pokud se ve Vašem životě objeví konflikty, vyřeší se ve Váš prospěch 🙌\nUdálosti v negativním projevu:\nMějte na paměti, že se situace v tomto měsíci může velmi rychle měnit, a to k horšímu. Mohou nastat například hádky s okolím, prohry u soudu, problémy se zákonem, chyby ve smlouvách nebo v jiných důležitých dokumentech ❌\nOBLAST FINANCÍ: 🔥\nPamatujte, že všechny peníze vydělat nejde. Proto nemá smysl pracovat 24 hodin denně, raději se starejte o sebe a své zdraví 🙏\nA ano, nedovolte ostatním, aby s Vámi manipulovali, a budujte svou autoritu. Nepoužívejte k tomu ale sílu.\nPokud navíc cítíte, že Vaše finanční myšlení pokulhává, je nejvyšší čas zapsat se na kurz. Po jeho absolvování můžete klidně založit firmu 🙌\nOBLAST VZTAHŮ: 💞\nJe velmi důležité, abyste na sobě nešetřili. Pamatujte, že jste tím nejdůležitějším člověkem ve svém životě, a snažte se plnit si svá hmotná přání.\nNastal čas změn a ty by měly být jen k lepšímu, jak ve vztahu k sobě, tak ve vztahu s partnerem.\nPokud s partnerem stále nejste manželé, je čas o sňatku vážně přemýšlet 💑\nA pokud zatím partnera nemáte, do vztahu nespěchejte. Nyní je nejlepší čas věnovat se sebereflexi.\nOBLAST ZDRAVÍ: 🏥\nNejdůležitější je v tomto měsíci netrápit se sebeobviňováním.\nNeupínejte se na negativní věci, jinak si můžete přivodit nemoc ☝🏻\nA neseďte příliš dlouho před počítačem nebo telefonem, může Vám to zhoršit zrak."},"9":{"1":"Události v pozitivním projevu:\nČeká Vás úspěch v individuálních projektech a v duchovním rozvoji. Můžete v sobě také objevit extrasenzorické schopnosti a uspět v ezoterice. V tomto období je navíc obzvlášť důležité pomáhat starší generaci a svým rodičům 🙌\nUdálosti v negativním projevu:\nHrozí citová nebo fyzická ztráta blízkých osob a dočasná izolace kvůli nemoci. Může přijít nezaměstnanost, nedostatek komunikace a stranění se lidí. Mohou se zrušit jakékoli projekty založené na partnerství. Je lepší pracovat na sobě, protože Vám nikdo nepomůže a není se na koho spolehnout ❌\nOBLAST FINANCÍ: 🔥\nNyní je nejlepší čas začít pracovat na sobě, případně požádat vedení o individuální projekt 🔥\nNež se v tomto měsíci pustíte do jakékoli práce, dobře si to rozmyslete.\nTaké není vhodné dávat nevyžádané rady. Buďte moudří a trpěliví. Vnímejte život jako příležitost, nikoli jako omezení 🙌\nA ano, pokud Vás někdo pochválí, není to důvod dívat se na ostatní svrchu a myslet si, že jste chytřejší 🙏\nOBLAST VZTAHŮ: 💞\nV tomto měsíci partnerovi více důvěřujte, učte se rozumět si beze slov a být spolu v harmonii, když jste o samotě 💑\nNejspíš také pocítíte potřebu nastavit si osobní hranice. Pokud zatím nejste ve vztahu, je to nejlepší období na vychutnávání svobody a čas pro sebe. Věnujte ho plnění svých přání, pracujte na překonání svých komplexů a buďte více s přáteli 🙌\nOBLAST ZDRAVÍ: 🏥\nNyní je nejlepší čas věnovat se svému zdraví! Nechte si udělat kompletní prohlídku a neodkládejte léčbu, pokud Vás něco trápí 🏥\nTaké není dobré brát si všechno příliš k srdci a vnímat bolest druhých jako svou vlastní. Věnujte čas péči o vlasy a zajděte si na kosmetiku. A pokud máte to štěstí být rodičem, dbejte na zdraví svých dětí, protože v tomto měsíci není vyloučeno, že onemocní 🙏","2":"Události v pozitivním projevu:\nPokud Vás už dlouho láká ezoterika, nyní je ten pravý čas. Vyzkoušejte tuto novou oblast a pocítíte, jak Vám sedne.\nČeká Vás také úspěch v duchovním rozvoji, tak se do toho pusťte! A věnujte více času svým rodičům, velmi Vás to sblíží 🙌\nUdálosti v negativním projevu:\nHrozí, že zůstanete bez práce, začnete se stranit lidí a pokazíte si vztahy s blízkými. Pracovní záležitosti, projekty a partnerství se mohou rozpadnout. Může Vás také provázet pocit, že se není na koho spolehnout ❌\nOBLAST FINANCÍ: 🔥\nNyní je nejvhodnější čas ukázat svůj profesionální přístup. Pokud pracujete na plný úvazek, požádejte nadřízeného, aby Vám přidělil individuální projekt nebo úkol. Máte šanci se prosadit 🔥\nMějte také na paměti, že je třeba moudrosti a trpělivosti. Pokud Vás o radu nikdo nežádá, nedávejte ji.\nA ano, pokud v sobě cítíte přílišnou pýchu, je třeba ji zkrotit. Není správné myslet si po pochvale, že jste chytřejší než ostatní 🙏\nOBLAST VZTAHŮ: 💞\nPokud zatím partnera nemáte, nic neuspěchejte, vychutnávejte si svobodu a věnujte čas sobě. Poznávejte sami sebe, plňte si svá přání, trávte více času s přáteli a povídejte si s nimi.\nA pokud jste ve vztahu, snažte se partnerovi ještě více důvěřovat a budovat s ním harmonický vztah 💑\nOBLAST ZDRAVÍ: 🏥\nPokud někoho z Vašeho okolí potká něco nepříjemného, snažte se to nebrat příliš osobně, jinak to může ovlivnit Vaše zdraví.\nVěnujte svému zdraví zvýšenou pozornost. Bylo by skvělé absolvovat kompletní lékařskou prohlídku 🏥\nA pokud máte děti, dávejte pozor na jejich zdraví, protože v tomto měsíci mohou onemocnět 🙏","3":"Události v pozitivním projevu:\nPokud už dlouho chcete spustit svůj projekt, začít podnikat nebo se ponořit do duchovna, nyní je ten pravý čas. Ničeho se nebojte a jednejte rozhodně!\nV tomto měsíci se u Vás mohou projevit také extrasenzorické schopnosti. Pokud je budete rozvíjet, můžete dosáhnout úspěchu.\nNezapomínejte častěji navštěvovat starší příbuzné a rodiče. Pokud takovou možnost nemáte, alespoň jim častěji volejte 🙌\nUdálosti v negativním projevu:\nV tomto měsíci Vás může čekat řada nemocí, nezaměstnanost a nedostatek komunikace s lidmi. Mohou se také zrušit naplánované projekty a objevit se nedorozumění s blízkými ❌\nOBLAST FINANCÍ: 🔥\nHlavní lekcí tohoto měsíce je nemyslet si, že jste chytřejší než ostatní.\nPokud pracujete jako zaměstnanec, požádejte svého nadřízeného o individuální úkol či projekt. Když ho úspěšně splníte, nejspíš Vám to pomůže v kariérním postupu 🔥\nA ano, vnímejte život jako příležitost, nikoli jako omezení. S takovým přístupem je Váš růst nevyhnutelný 🙌\nOBLAST VZTAHŮ: 💞\nUčte se budovat s partnerem harmonický vztah: snažte se mu naslouchat a slyšet ho, přistupujte k němu s pochopením a důvěrou 🤗\nA pokud zatím nemáte partnera, užívejte si vše, co se ve Vašem životě děje.\nPlňte si svá přání, pracujte na svých slabostech a proměňte je v silné stránky 🙌\nOBLAST ZDRAVÍ: 🏥\nPokud svému zdraví zatím nevěnujete dostatečnou pozornost, je čas to změnit. Zajděte k lékaři, nechte se vyšetřit, a pokud Vás něco trápí, neodkládejte léčbu 🏥\nA pokud máte děti, věnujte zvýšenou péči i jim, hrozí totiž, že se jim oslabí imunita a onemocní 🙏"},"10":{"1":"Události v pozitivním projevu:\nČeká Vás úspěch ve finanční oblasti: výhry, výhodné obchody, splacení dluhů, příliv peněz. Bude se Vám dařit v obchodování i při získávání úvěrů, můžete počítat se ziskem a s výhodným nákupem či prodejem. Možné je i časté stěhování, a to i do zahraničí.\nUdálosti v negativním projevu:\nOdliv peněz, velké finanční dluhy, ztráty, krádeže, „zamrzlé“ finance, krach podniku. Vše se zpomaluje, život jako by se zastavoval.\nOBLAST FINANCÍ: 🔥\nJe na čase přehodnotit svůj rozvrh. Měl by být co nejpružnější a přizpůsobený Vašim potřebám. Nejlepším řešením bude nečekaně si vzít dovolenou a svěřit všechny nedokončené záležitosti kolegovi.\nPamatujte, že nadměrná kontrola nezabrání chybám.\nToto je vhodné období požádat o zvýšení platu. Pokud podnikáte, zvažte spuštění nového projektu, úspěch je zaručen.\nOBLAST VZTAHŮ: 💞\nBude se Vám chtít vznášet nad zemí, cítit lehkost a bezstarostnost, zapomenout na každodenní rutinu a jednoduše vyzařovat radost. Možná zatoužíte nečekaně odjet někam daleko k moři.\nVáš šarm může přilákat nové známosti a lehký flirt se může proměnit buď ve šťastný a pevný vztah, nebo v krátkodobý románek.\nPokud už ve vztahu jste, stanete se tento měsíc pro svého partnera inspirací a múzou, čímž posunete svůj vztah na novou úroveň.\nZařiďte romantické večeře a vymýšlejte zajímavé nápady na společné trávení času.\nOBLAST ZDRAVÍ: 🏥\nZdravotní problémy se mohou objevit i u těch nejšťastnějších.\nBerte ohled na roční období: pokud je teplo, neseďte dlouho pod klimatizací, a pokud je chladno, oblékejte se tepleji, jinak by mohly vzniknout potíže s dýcháním.\nTaké se vyvarujte nadměrné konzumace nápojů, která by mohla vést k zadržování tekutin a problémům s trávicím systémem.\nSnažte se nesedět příliš dlouho, předejdete tím vzniku křečových žil.","2":"Události v pozitivním projevu:\nVše, co se týká financí, bude probíhat úspěšně. Máte šanci vyhrát peníze nebo cennosti, uzavřít výhodné obchody, dočkat se splacení dluhů, zvýšit si příjem atd.\nPokud už dlouho chcete něco koupit nebo prodat, pusťte se do toho!\nJe také pravděpodobné, že se budete často stěhovat, a to i do zahraničí.\nUdálosti v negativním projevu:\nVšechno se může zastavit: hrozí ztráta peněz, dluhy, krach podniku.\nOBLAST FINANCÍ: 🔥\nJe čas zamyslet se nad odpočinkem. Nejlepším řešením bude upravit si rozvrh a vzít si alespoň týden dovolené, to Vám dodá sílu pro důležité záležitosti.\nPokud pracujete na plný úvazek a toužíte po povýšení, nyní je vhodný čas to projednat s nadřízeným.\nPokud plánujete zahájit vlastní podnikání, udělejte první kroky.\nOBLAST VZTAHŮ: 💞\nStaňte se pro svého partnera opravdovou múzou a připravte příjemná překvapení.\nPokud jste bez partnera, nebraňte se novým seznámením, která by mohla vést k vážnému vztahu.\nOBLAST ZDRAVÍ: 🏥\nNeexperimentujte s nápoji, vyhnete se tak problémům s trávicím traktem.\nVíce se hýbejte, oblékejte se podle počasí a vyhýbejte se dlouhému sezení na jednom místě.","3":"Události v pozitivním projevu:\nMěsíc bude velmi úspěšný: pokud prodáváte nějaké zboží, čeká Vás úspěch v prodeji. Také je možné, že něco vyhrajete, zvýšíte si příjem nebo něco výhodně koupíte či prodáte. Celkově bude dostatek pozitivních emocí. 🙌\nUdálosti v negativním projevu:\nV tomto měsíci je riziko ztráty peněz, zadlužení nebo neúspěchu v podnikání.\nOBLAST FINANCÍ: 🔥\nPřiznejte si, že Vám už dlouho chybí pořádný odpočinek. Vezměte si týden volna, někam vyrazte nebo stravte čas o samotě. To Vás naplní energií a dodá Vám sílu k dalším krokům.\nA ano, přehnaná kontrola nikam nevede. Jakmile si odpočinete, můžete uvažovat o spuštění vlastního podnikání nebo požádat v práci o vyšší pozici. 🙌\nOBLAST VZTAHŮ: 💞\nLehkost, naplnění a radost, to jsou stavy, které budete tento měsíc prožívat. 🤍\nPokud jste bez partnera, očekávejte zajímavá seznámení, která mohou vést k něčemu velmi vážnému.\nA pokud jste ve vztahu, věnujte svému partnerovi maximum času a pozornosti. Uvidíte, že se Váš vztah ještě více upevní. 💑\nOBLAST ZDRAVÍ: 🏥\nOblékejte se podle počasí: pokud je chladno, noste teplé oblečení, a pokud je teplo, nesedejte si pod klimatizaci, jinak můžete snadno onemocnět. 😔\nHýbejte se více: běhejte, choďte. Hlavně neseďte na jednom místě, ať se Vám neudělají křečové žíly. 🙌"},"11":{"1":"Události v pozitivním projevu:\nČekají Vás úspěchy v podnikání a kariéře. Zvítězíte v jakékoli diskusi či konkurenčním boji. Výsledek překoná Vaše očekávání, posunete se na novou úroveň a získáte dokonce více, než bylo slíbeno.\n(Tento měsíc Vám přinese spoustu pozitivní energie a nové příležitosti.)\nUdálosti v negativním projevu:\nMůžete se setkat s tajnými nepřáteli a vítězství bude na jejich straně. Pokud se pustíte do útoku, hrozí Vám porážka. Mohou přijít agrese a útlak ze strany ostatních, neúspěšné operace, lékařské chyby či dokonce zranění.\nOBLAST FINANCÍ: 🔥\nTento měsíc můžete pracovat naplno, budete mít spoustu energie a síly. Čeká Vás úspěch v kariéře a podnikání. Když vytrváte, dosáhnete svých cílů, ale nezapomeňte na odpočinek.\nV tomto období je vhodné věnovat se charitě: čím více dáváte, tím více dostáváte.\nOBLAST VZTAHŮ: 💞\nV tomto měsíci se může projevit Vaše ego. Snažte se zbavit pýchy a netrpělivosti vůči ostatním. Nasměrujte svou energii k tvoření, nikoliv k ničení. Naučte se projevovat své emoce zdravým způsobem, pak k Vám přijde harmonie.\nV tomto období můžete svému okolí přinést mnoho užitku. Jednejte!\nOBLAST ZDRAVÍ: 🏥\nHrozí, že u Vás propukne agresivita. Mohou nastat konflikty a útoky. Naučte se ovládat své emoce. Věnujte se sportu, choďte na procházky a k obnovení sil zařaďte tělesná i duchovní cvičení. Nedodržení těchto doporučení může vést ke zraněním, zlomeninám či otřesům mozku.\nDávejte si pozor, můžete se setkat s nepříjemnými lidmi, kteří se Vás pokusí vyvést z rovnováhy. V tomto měsíci je rovněž lepší nepodstupovat operace.","2":"Události v pozitivním projevu:\nVšechno, co očekáváte, se splní dvojnásobně. Úspěch je zaručen. Pokud podnikáte, nyní je nejvhodnější čas k rozvoji a rozšiřování Vašeho podniku.\n(Naplňte své plány s odhodláním a optimismem.)\nUdálosti v negativním projevu:\nMohou se objevit zlomyslní lidé, kteří Vám budou házet klacky pod nohy. Jakmile zjistíte, kdo to je, nepokoušejte se o útok, jen si tím uškodíte.\nMůže také dojít k hádkám s okolím, lékařským chybám či neúspěšným operacím.\n(Postupujte opatrně a zachovejte klid v konfliktních situacích.)\nOBLAST FINANCÍ: 🔥\nBude Vás provázet velká síla a energie do práce, přesto se nepřetěžujte. Věnujte pozornost svým projektům a cílům, ale nezapomínejte ani na odpočinek.\n(Přemýšlejte, zda je Vaše tempo udržitelné, a pravidelně si dopřejte regeneraci.)\nOBLAST VZTAHŮ: 💞\nV tomto měsíci je nejdůležitější zbavit se pýchy, která by mohla zničit důležité vztahy.\nPokud můžete pomoci svému okolí, jednejte rozhodně.\n(Laskavost a otevřenost Vám pomohou vytvořit pevné a harmonické vztahy.)\nOBLAST ZDRAVÍ: 🏥\nNegativní emoce nasměrujte do sportu. Zařaďte do svého režimu duchovní praktiky, které Vám pomohou udržet rovnováhu a energii. Může dojít ke zraněním či zlomeninám, proto buďte pozorní a opatrní.\nVelmi pravděpodobně se setkáte s provokacemi a konflikty, kterým je lepší se vyhýbat.\n(Pečujte o své tělo i duši a naslouchejte signálům svého organismu.)","3":"Události v pozitivním projevu:\nČekají Vás úspěchy v podnikání, partnerství i kariéře. Vše půjde podle plánu a výsledky na sebe nenechají dlouho čekat.\n(Tento měsíc Vám přinese stabilitu, růst a nová vítězství.)\nUdálosti v negativním projevu:\nMůžete čelit konfliktům, agresi ze strany okolí, lékařským chybám a neúspěšným operacím.\n(Dávejte pozor na své vztahy a komunikaci, aby nedošlo ke zbytečným nedorozuměním.)\nOBLAST FINANCÍ: 🔥\nTento měsíc věnujte pozornost charitě. Pamatujte si jednoduché pravidlo: čím více dáváte, tím více dostáváte. Svých cílů dosáhnete poměrně snadno, nezapomeňte však na odpočinek.\n(Udržujte rovnováhu mezi prací a volným časem a nezanedbávejte regeneraci.)\nOBLAST VZTAHŮ: 💞\nMůže se projevit Vaše ego. Mějte trpělivost a nasměrujte svou energii k tvoření. Pokud pomůžete svému okolí, brzy se Vám to vrátí.\n(Sdílejte lásku a porozumění se svými blízkými a budujte pozitivní vztahy.)\nOBLAST ZDRAVÍ: 🏥\nNaučte se ovládat své emoce. Nevybuchujte na své blízké a mějte s nimi trpělivost. Věnujte se duchovním praktikám, například meditaci, které Vám přinesou pocit naplnění. Nedodržení těchto doporučení může vést ke zraněním a otřesům mozku.\n(Pravidelná meditace a duchovní cvičení Vám pomohou udržet si vnitřní klid a sílu.)"},"12":{"1":"Události v pozitivním projevu:\nČeká Vás společenské uznání, rozšíření okruhu známých a podpora od cizích i blízkých lidí. Můžete se těšit na tvůrčí vzlet, objevení sebe sama a nalezení nové inspirace.\n(Tento měsíc Vám přináší příležitost zazářit a posunout se vpřed ve všech oblastech života.)\nUdálosti v negativním projevu:\nMůže dojít k rozvodu a k depresi kvůli problémům ve vztazích, k nedostatku vzájemného porozumění či veřejnému odmítnutí. Může nastat situace, kdy se buď ocitnete v roli oběti, nebo obětujete sebe. Rovněž hrozí zrada ze strany blízkých, závažné nemoci a pocit prázdnoty.\n(Dávejte pozor na komplikované vztahy, dbejte na své emocionální zdraví a obklopte se lidmi, kteří Vás podporují.)\nOBLAST FINANCÍ: 🔥\nFinance mohou přicházet díky Vaší tvůrčí činnosti, novým pohledům na svět, upřímné oddanosti a službě ostatním. Tento měsíc máte možnost vytvořit něco nového, ať už jde o projekt, nový přístup, umělecké dílo či akci. Hlavní je neváhat a jednat.\n(Využijte svou kreativitu a energii k inovacím, které mohou přinést nejen radost, ale i finanční úspěch.)\nOBLAST VZTAHŮ: 💞\nLidé ve Vašem okolí budou hledat pomoc a Vy je nebudete moci odmítnout. Nyní je důležité pomáhat a dávat, ale zároveň nezapomínat na sebe. Milujte sebe a naučte se věnovat nejprve vlastním potřebám, než začnete obdarovávat ostatní.\n(Dbejte na rovnováhu mezi pomocí druhým a péčí o sebe, to Vám zajistí vnitřní harmonii.)\nOBLAST ZDRAVÍ: 🏥\nMůžete se ocitnout ve stavu deprese, kdy budete mít chuť uzavřít se do sebe a utéct od všeho. Aby se Vám ulevilo, věnujte se hlasovým a tělesným cvičením. Ranní zpěv, mantry, jóga a masáže Vám pomohou nastartovat den a obnovit vnitřní energii.","2":"Události v pozitivním projevu:\nMáte příležitost seznámit se s novými lidmi, navázat hodnotné kontakty a získat podporu jak od blízkých, tak od cizích lidí.\n(Tento měsíc si rozšiřujete obzory a budujete cenné vztahy, které mohou obohatit Váš život.)\nUdálosti v negativním projevu:\nMůže dojít k rozvodu, nedorozuměním ve vztazích a zvýšenému stresu. Blízcí Vás mohou zradit a Vy můžete pocítit vnitřní prázdnotu.\n(Při řešení konfliktů postupujte opatrně a snažte se najít vnitřní klid i v náročných situacích.)\nOBLAST FINANCÍ: 🔥\nTento měsíc je měsícem nových začátků a máte možnost vytvořit něco významného pro svět. Hlavní je jednat a nepřestávat se snažit.\n(Investujte svou energii do projektů, které mají potenciál k růstu a inovacím.)\nOBLAST VZTAHŮ: 💞\nPomáhejte ostatním, ale nezapomínejte ani na sebe. Milujte sebe a věnujte si dostatek energie, ať zůstanete v rovnováze.\n(Když o sebe budete dostatečně pečovat, dokážete naplno pomoci i ostatním.)\nOBLAST ZDRAVÍ: 🏥\nVáš zdravotní stav se může zhoršit a můžete pocítit touhu stáhnout se do sebe a trávit čas o samotě. Nezapomínejte, že za své zdraví nesete zodpovědnost, a proto věnujte čas duchovním praktikám, meditacím, sportu, józe či masážím.\n(Péče o tělo i duši je klíčová pro udržení celkové vitality a rovnováhy.)","3":"Události v pozitivním projevu:\nPocítíte podporu od blízkých i od cizích lidí. Bude to období, kdy objevíte sebe sama a otevřou se Vám nové perspektivy.\n(Tento měsíc Vám přinese vnitřní posílení a pocit naplnění, který ovlivní i Vaše další kroky.)\nUdálosti v negativním projevu:\nVaše vztahy s okolím či s partnerem se mohou zkomplikovat, což může vést k rozchodu. Blízcí Vás mohou zradit a vyvolat ve Vás pocit prázdnoty.\n(Dbejte na komunikaci a budování důvěry, předejdete tak nežádoucím konfliktům.)\nOBLAST FINANCÍ: 🔥\nVěnujte se tvořivosti a nebojte se dávat ze sebe maximum, může Vás to přivést k finančnímu úspěchu. Pokud máte v plánu nový projekt, neotálejte a jednejte.\n(Tato energie Vám umožní proměnit nápady ve skutečnost, která může přinést i finanční zisk.)\nOBLAST VZTAHŮ: 💞\nVaši blízcí mohou potřebovat pomoc, nenechávejte je bez podpory. Současně je však důležité nezapomínat na sebe. Milujte sebe a svou energii věnujte nejprve sobě.\n(Péče o sebe je základem schopnosti pomáhat ostatním, udržujte proto zdravou rovnováhu mezi dáváním a přijímáním.)\nOBLAST ZDRAVÍ: 🏥\nDávejte na sebe pozor, dlouhý pobyt o samotě může vést k depresi. Nezapomínejte se věnovat tělesným i hlasovým cvičením, která Vám pomohou udržet si vitalitu.\n(Pravidelná péče o tělo a duši Vám pomůže předcházet negativním stavům a udržet si optimální zdraví.)"},"13":{"1":"Události v pozitivním projevu:\nTento měsíc budete přitahovat transformaci a změny, které přijdou téměř tajemným způsobem. Staré postupně ustoupí novému a pokrokovějšímu. Nemějte obavy, vše se bude odehrávat hladce a v souladu s přírodou.\n(Připravte se na období osobního růstu a nových začátků, kdy se vše posune k lepšímu.)\nUdálosti v negativním projevu:\nVaše plány se mohou úplně zhroutit a budete mít pocit, že se Vám svět vymyká kontrole.\n(I když se může zdát, že se vše hroutí, je to zároveň příležitost znovu objevit sebe sama.)\nOBLAST FINANCÍ: 🔥\nDovolte si projevit se v oblasti, pro kterou máte skutečné nadání a kam Vás táhne srdce. Nebojte se dát o sobě vědět, začít podnikat či navázat obchodní partnerství.\n(Vaše kreativita a odhodlání Vám mohou otevřít nové finanční obzory.)\nOBLAST VZTAHŮ: 💞\nVztahy vstoupí do nové fáze. Je to ideální doba pro upevnění stávajících svazků a rozšíření okruhu přátel a známých. Pokud zatím nejste ve vztahu, máte šanci potkat svého osudového partnera.\n(Otevřete své srdce novým možnostem a vztahy se mohou stát zdrojem velké radosti.)\nOBLAST ZDRAVÍ: 🏥\nTento měsíc máte možnost zlepšit své zdraví. Doporučuje se absolvovat kompletní zdravotní prohlídku, upravit stravování a dbát na pravidelný spánek. Pamatujte, že Vaše tělo je Vaším chrámem. Když se o něj budete pečlivě starat, vrátí Vám to v podobě energie a vitality.\n(Věnujte čas péči o sebe, ať máte sílu na další životní výzvy.)","2":"Události v pozitivním projevu:\nMáte příležitost radikálně změnit svůj život. Tento měsíc ho rozdělí na „před“ a „po“. Čeká Vás velký růst a hluboká proměna, při níž se události budou vyvíjet mystickým, avšak příznivým způsobem.\n(Připravte se na období intenzivních změn, které Vám otevřou nové obzory.)\nUdálosti v negativním projevu:\nPokud se budete bránit změnám a žít s pocitem, že život odkládáte na později, tento měsíc Vám ukáže, kde je třeba zbavit se starého, i když to bude bolet.\n(Někdy se musíte se starým rozloučit, aby bylo místo pro nové, lepší možnosti.)\nOBLAST FINANCÍ: 🔥\nTento měsíc může přinést výrazný příliv peněz a růst bohatství. Zvyšujte svou odbornost, investujte do vlastního rozvoje a nebojte se riskovat. To vše Vám přinese ještě lepší výsledky.\n(Finanční úspěch přichází k těm, kteří se nebojí vyjít ze své komfortní zóny.)\nOBLAST VZTAHŮ: 💞\nVyhněte se konfliktům a agresivitě. Vneste do svých vztahů něco nového, pomůže to posílit Vaše pouta. Pokud zatím nejste ve vztahu, máte šanci na osudové setkání.\n(Klidná a otevřená komunikace Vám pomůže budovat pevné a harmonické vztahy.)\nOBLAST ZDRAVÍ: 🏥\nMůžete se dočkat pozitivních změn, například dlouho očekávaného těhotenství, zlepšení zdravotního stavu nebo úspěšného shození přebytečných kilogramů. Nezapomínejte však na rovnováhu mezi prací a odpočinkem, aby nedošlo k přetížení.\n(Péče o tělo a duši je klíčová. Udržujte rovnováhu a naslouchejte svému organismu.)","3":"Události v pozitivním projevu:\nTento měsíc Vám přinese nové možnosti, pokud se dokážete oprostit od minulosti a otevřít se novým příležitostem. Nebojte se změn, aktivně je podpořte a začněte uskutečňovat plány, které už dlouho nosíte v hlavě.\n(Uvolněte se a nechte prostor novým začátkům, které Vás mohou posunout vpřed.)\nUdálosti v negativním projevu:\nMohou Vás potkat bolestivé změny: ztráty, stagnace, zdravotní problémy a nedostatek financí.\nOBLAST FINANCÍ: 🔥\nOdvažte se vstoupit do nového prostředí. Uvolněte si cestu ke splnění snů tím, že do svého cíle investujete větší částku. Přijímejte nabídky spolupráce a nové projekty, přinese Vám to finanční růst.\n(Investice do sebe a svých projektů se Vám mohou mnohonásobně vrátit.)\nOBLAST VZTAHŮ: 💞\nOtevřete se změnám a při rozhodování nepodléhejte emocím. Zachovejte si nadhled a nechte své vztahy přirozeně růst. Pokud zatím nejste ve vztahu, je to ideální čas na změnu a možná i na osudové setkání.\n(Vztahy se rozvíjejí, když jim věnujeme dostatek pozornosti a péče. Otevřete své srdce novým možnostem.)\nOBLAST ZDRAVÍ: 🏥\nDbejte na své tělesné i duševní zdraví. Pravidelné preventivní prohlídky a dostatek odpočinku Vám pomohou předejít přetížení. Věnujte se tělesným i hlasovým cvičením, pomohou Vám udržet rovnováhu mezi prací a regenerací.\n(Péče o zdraví je investicí do budoucnosti. Naslouchejte signálům svého těla a nezanedbávejte odpočinek.)"},"14":{"1":"Události v pozitivním projevu:\nTento měsíc proběhne přesně podle Vašich plánů. Všechno se Vám podaří bez námahy. Čeká Vás harmonie, klid a duševní pohoda. Může se dokonce objevit něco navíc, co obohatí Váš život a přinese novou inspiraci.\nUdálosti v negativním projevu:\nMůže se Vám zdát, že něco chybí. Ať už do Vašeho života přijde cokoli, vždy budete mít pocit, že to mohlo být lepší. Učte se moudrosti a střídmosti, pomohou Vám tyto drobné nedostatky překonat.\nOBLAST FINANCÍ: 🔥\nPracujte na překonání chamtivosti a přílišného lpění na materiálních hodnotách. Jinak se nemusí dostavit stabilní příjem, který by Vám zajistil pohodlí.\nOBLAST VZTAHŮ: 💞\nUčte se naslouchat, hledat kompromisy a dělat ve vztazích ústupky. Nedovolte, aby Vás ovládaly výkyvy nálad nebo agrese, jinak Vám časté konflikty mohou zkazit radost ze společných chvil.\nOBLAST ZDRAVÍ: 🏥\nNavštivte lékaře a nechte se komplexně vyšetřit. Mohou se objevit onemocnění, která se těžko diagnostikují, a proto je prevence klíčová.","2":"Události v pozitivním projevu:\nPřed Vámi se otevřou nové cesty. Můžete získat vše, co si zasloužíte. Váš anděl strážný Vás bude zvlášť ochraňovat a posílat Vám pozitivní energii. Věřte, že tento měsíc přinese mnoho radostných překvapení, která obohatí Váš každodenní život.\nUdálosti v negativním projevu:\nMůžete uvíznout v minulosti a stále přemítat nad tím, co bylo. Nastal čas pustit vše, co Vám již neslouží, a otevřít se novým možnostem a pozitivním změnám.\nOBLAST FINANCÍ: 🔥\nMáte šanci na kariérní růst a mírné zvýšení příjmu, což by mělo podpořit Vaši finanční stabilitu.\nOBLAST VZTAHŮ: 💞\nMožná se Vám naskytne příležitost navázat nová přátelství, rozvinout dlouhodobé vztahy nebo dosáhnout plného porozumění s partnerem.\nOBLAST ZDRAVÍ: 🏥\nZaměřte se na vyváženou stravu, očistu organismu a dodržování pitného režimu. To vše je důležité pro udržení dobrého zdraví.","3":"Události v pozitivním projevu:\nNehoňte se za penězi. Uvědomte si, jak důležitá je rovnováha mezi duchovním a materiálním životem. Přijměte všechny životní situace a otevře se Vám zcela nová životní cesta, plná překvapení a nových začátků. Nebraňte se změnám a nechte svou intuici, ať Vás vede k lepším zítřkům.\nUdálosti v negativním projevu:\nMěsíc může být poznamenán konflikty, pokud se Vám nepodaří zvládat své emoce. Udržujte si vnitřní klid a vyhýbejte se zbytečným hádkám.\nOBLAST FINANCÍ: 🔥\nOčekávejte plynulý růst financí a stabilitu v práci. Po kariérním žebříčku však můžete v tomto období stoupat pomalu, trpělivost je zde klíčová.\nOBLAST VZTAHŮ: 💞\nZměňte svůj postoj k ostatním i k sobě k lepšímu. Možná potkáte svou pravou lásku, a pokud už ve vztahu jste, bude ještě harmoničtější. Vztahy se mohou dále prohlubovat, když budete věnovat pozornost partnerovým potřebám.\nOBLAST ZDRAVÍ: 🏥\nMeditujte, prospěje to Vašemu fyzickému i emocionálnímu stavu. Zbavujte se škodlivých návyků a dbejte na správnou výživu, aby se Vám dařilo co nejlépe."},"15":{"1":"Události v pozitivním projevu:\nČeká Vás spousta darů od osudu, například kvalitní vztahy, povýšení v práci, vyšší společenské postavení, sláva a dobré finanční vyhlídky. Tento měsíc bude navíc velmi intenzivní a vášnivý i v osobním životě. Připravte se na dny plné energie a radosti!\nUdálosti v negativním projevu:\nMůžete se setkat s komplikacemi, jako je milostný trojúhelník, nedostatek vřelosti ve vztazích, žárlivost, manipulace, pokušení a závislosti. Každá událost se může proměnit ve zkoušku, proto je důležité odolávat pokušením a žít čestně.\nOBLAST FINANCÍ: 🔥\nNyní je ten správný okamžik ukázat, co ve Vás je. Úspěch v jakékoli oblasti, ať už jde o postavení, slávu nebo popularitu, je Vám na dosah. Nebojte se projevit své ambice!\nOBLAST VZTAHŮ: 💞\nVe Vašich vztazích nastává vřelé a romantické období. Pokud máte partnera, pečujte o něj a berte ohled na jeho přání. Vyhněte se hádkám a budujte harmonii, která posílí vzájemné pouto.\nOBLAST ZDRAVÍ: 🏥\nZávislosti, škodlivé návyky a špatná životospráva mohou ohrozit Vaše zdraví. Zaměřte se na zdravý životní styl a podnikněte kroky ke zlepšení fyzického i duševního stavu.","2":"Události v pozitivním projevu:\nTento měsíc bude věnován duchovnímu rozvoji skrze práci na sobě. Překonáte své slabosti a pokušení, což Vám pomůže dostat se na novou úroveň. Duchovní růst Vás posílí a otevře Vám cestu k novým možnostem.\nUdálosti v negativním projevu:\nJe důležité uvědomit si, že duchovní růst je nezbytný, a aktivně na něm pracovat. I když se mohou objevit překážky, Vaše odhodlání Vám pomůže je překonat.\nOBLAST FINANCÍ: 🔥\nJe skvělá doba na větší nákupy a uzavírání důležitých obchodů. Peníze budou přicházet snadno, nepodléhejte však pokušením a zůstaňte na správné cestě.\nOBLAST VZTAHŮ: 💞\nMůžete se těšit na hravou atmosféru ve vztazích, flirt a vášeň. Přesto si dávejte pozor na nedostatek vřelosti a zbytečná pokušení, která by mohla narušit harmonii mezi Vámi a Vaším partnerem.\nOBLAST ZDRAVÍ: 🏥\nVáš zdravotní stav se může zhoršit kvůli nezdravému životnímu stylu a závislostem. Dávejte na sebe pozor a budujte si vyvážený denní režim, který podpoří Vaše zdraví a vitalitu.","3":"Události v pozitivním projevu:\nČeká Vás úspěch v podnikání, tvorbě a vědecké činnosti. Měsíc bude příznivý pro skoncování se závislostmi a intenzivní práci na sobě. Díky přijetí změn a seberozvoji se Vám otevřou nové cesty ke splnění snů.\nUdálosti v negativním projevu:\nTento měsíc může přinést zkoušky a problémy, včetně finančních potíží a skrytého nepřátelství. Buďte ve střehu, čelte výzvám a nedovolte, aby negativní energie ovlivnila Vaše rozhodování.\nOBLAST FINANCÍ: 🔥\nÚspěch je možný, pokud budete pečlivě kontrolovat své finance a nenecháte se svést pokušením. V opačném případě by se mohly objevit problémy s půjčkami a úvěry. Důvěřujte svým schopnostem a jednejte s rozvahou.\nOBLAST VZTAHŮ: 💞\nMěsíc bude plný emocí a vášně. Můžete zažít intenzivní flirty, nové známosti a někdy i milostné trojúhelníky. Snažte se však vyhýbat pokušením, která by mohla ohrozit Vaši současnou harmonii.\nOBLAST ZDRAVÍ: 🏥\nPracujte na rozvoji své sexuality a celkově dbejte na zdravý životní styl. Vyhýbejte se škodlivým návykům a závislostem, ať je Vám co nejlépe fyzicky i duševně. Přistupujte k péči o své zdraví aktivně a nechte pozitivní změny působit na Váš život."},"16":{"1":"Události v pozitivním projevu:\nTento měsíc je příznivý pro koupi nemovitosti nebo zahájení stavby. Také Vás může čekat štěstí v podnikatelských záležitostech, kariérní postup, rozvoj podnikání, konec iluzí, změna hodnot, hlubší duchovní sebepoznání, stěhování, cestování, usmíření ve vztazích či obnovení starých spojenectví. Mějte otevřenou mysl a nechte se překvapit pozitivními změnami!\nUdálosti v negativním projevu:\nMůže dojít ke ztrátě peněz, krachu podnikání či kariéry, rozvodu, rozchodům a hádkám. Mohou se také objevit neúspěšné operace, nehody či neočekávané negativní změny, na které nebudete mít vliv. Dojde k úplné obnově všeho, což může přinést určité emocionální zkoušky.\nOBLAST FINANCÍ: 🔥\nJe důležité přinést do svých projektů a práce něco nového. Stavte vše pečlivě kostku po kostce, investujte do svého rozvoje a nedovolte, aby se vše rozpadlo. Pokud budete postupovat systematicky, vše se pro Vás vyvine velmi příznivě 🙏🏻\nOBLAST VZTAHŮ: 💞\nPokud jste ve vztahu, snažte se ho nenarušovat svými emocemi, jinak by to mohlo mít nepříjemné následky. Nevzdávejte se na půli cesty a naučte se dobře komunikovat se svým partnerem 🙌🏻\nPokud zatím nejste ve vztahu, věnujte pozornost těm, kdo o Vás projevují zájem: komunikujte, choďte na rande a nechte věci přirozeně plynout.\nOBLAST ZDRAVÍ: 🏥\nTento měsíc je ideální čas vyrazit do posilovny, podstoupit komplexní vyšetření a důkladně dbát na své zdraví. Snažte se omezit konzumaci sladkostí a buďte obzvláště opatrní na silnicích 🙏🏻","2":"Události v pozitivním projevu:\nTento měsíc je velmi vhodný pro koupi nemovitosti nebo zahájení stavby. Čeká Vás úspěch v podnikatelských záležitostech a kariérní růst, úspěšný rozvoj podnikání, osobní růst, duchovní rozvoj, cestování, stěhování a usmíření ve vztazích. Využijte tento čas k pozitivním změnám a novým začátkům!\nUdálosti v negativním projevu:\nMůže dojít ke ztrátě peněz, podnikání či kariéry, k rozvodu, rozchodům a hádkám. Navíc hrozí emocionální vyčerpání, neúspěšné operace, nehody a další negativní změny, které může být náročné zvládnout.\nOBLAST FINANCÍ: 🔥\nInvestujte peníze do svého rozvoje, vylepšujte a rozvíjejte své projekty a práci. Pomůže Vám to vytvořit příznivé podmínky pro úspěch 🔥\nOBLAST VZTAHŮ: 💞\nNedovolte, aby přílišné emoce narušily Vaše vztahy. Učte se komunikovat se svým partnerem tak, aby Vaše pouto bylo stále silnější 🙏🏻\nOBLAST ZDRAVÍ: 🏥\nVěnujte se pravidelnému sportu, dbejte na své zdraví, omezte konzumaci sladkostí a buďte obezřetní na silnicích 🙌🏻","3":"Události v pozitivním projevu:\nToto období je velmi vhodné pro koupi bytu či domu nebo zahájení jakékoli stavby. Navíc přeje úspěchu v kariéře, rozvoji podnikání, osobnímu i duchovnímu růstu, cestování, stěhování a urovnání vztahů. Využijte energii tohoto období k posunu vpřed a ke splnění svých snů!\nUdálosti v negativním projevu:\nMějte na paměti, že může dojít ke ztrátě peněz, neúspěchům v podnikání či kariéře, rozvodu, rozchodům, konfliktům a emocionálnímu vyčerpání. Mohou se také objevit negativní změny, které bude těžké emocionálně zvládnout.\nOBLAST FINANCÍ: 🔥\nInvestujte peníze a čas do svého rozvoje, vylepšujte své projekty a práci a nedovolte, aby se rozpadly. Tím si otevřete cestu k očekávanému úspěchu.\nOBLAST VZTAHŮ: 💞\nNaučte se dobře komunikovat se svým partnerem, je to záruka zdravého a harmonického vztahu 🙌🏻\nPokud zatím nejste ve vztahu, ale někdo o Vás projevuje zájem, buďte opatrní. Nejprve spolu jen komunikujte a nenechte se unést předčasnými očekáváními.\nOBLAST ZDRAVÍ: 🏥\nVěnujte se pravidelnému sportu, podstupte kompletní zdravotní prohlídku a začněte aktivně posilovat své zdraví. Buďte také obzvláště opatrní na silnicích, hrozí nehody."},"17":{"1":"Události v pozitivním projevu:\nV tomto měsíci Vás čeká úspěch v činnosti, kterou máte rádi. Navíc je to nádherné období pro Váš tvůrčí a duchovní rozvoj. Více si všímejte znamení osudu a nápověd Vesmíru. Mnohá Vaše přání se mohou velmi rychle splnit.\nUdálosti v negativním projevu:\nMohou se zhroutit Vaše naděje a plány a může přijít krize v tvorbě i v osobním rozvoji, pesimistická nálada, nedostatek energie, lenost, apatie a ztráta vnitřních orientačních bodů: cílů a motivace.\nOBLAST FINANCÍ: 🔥\nJe to nádherné období, kdy můžete začít vydělávat tím, co Vás baví. Koníček se může stát Vaší profesí, díky které se proslavíte.\nŠtěstí Vás bude doprovázet v podnikání, pokud se zaměříte na své jedinečné, netradiční nápady. Buďte odvážnější a projevte se!\nOBLAST VZTAHŮ: 💞\nPro vztahy je toto období časem naděje a radosti. Budujte pevné vztahy plné důvěry se svým partnerem i přáteli. Určitě věnujte maximum pozornosti své druhé polovičce. Trávte více času spolu a uspořádejte si neobvyklá rande.\nPokud zatím nejste ve vztahu, je možné nové romantické seznámení.\nOBLAST ZDRAVÍ: 🏥\nV tomto měsíci Vás čeká zlepšení zdraví, pocit radosti a vnitřní síly, spousta energie a inspirace. Zachovejte si pozitivní přístup a nepřetěžujte se.\nVěnujte čas meditacím a duchovním praktikám, abyste si udrželi klidné rozpoložení. A pokud máte sklony k alergiím, buďte obzvlášť opatrní.","2":"Události v pozitivním projevu:\nPřišel čas zazářit a projevit se! Pokud už dlouho sníte o tom, že se dostanete na novou úroveň, nepromeškejte toto období!\nTento měsíc je nádherný pro jakékoli tvůrčí projevy. Pamatujte: štěstí je na Vaší straně.\nVěnujte čas tomu, co Vás baví: pokud vynaložíte úsilí a zapojíte svou kreativitu, je velmi pravděpodobné, že se Váš koníček promění v profesi. A pokud už ve svém oboru pracujete profesionálně, je čas rozšířit svůj záběr.\nTaké je to nádherné období pro pořádání workshopů a akcí, veřejná vystoupení a spolupráci se známými osobnostmi. Hlavně nepochybujte a věřte si!\nUdálosti v negativním projevu:\nMůže dojít k zablokování Vašeho tvůrčího potenciálu, neúspěchům na cestě k uznání, ztrátě inspirace a nedostatku podpory od přátel a blízkých.\nOBLAST FINANCÍ: 🔥\nV tomto měsíci Vás čeká podpora a pomoc v různých formách, například nečekané dary osudu, nové možnosti a vyhlídky na kariérní postup. Vaše úsilí bude odměněno. Rozvíjejte své talenty, pracujte na sobě a promyslete, jak můžete zpeněžit své znalosti a koníčky.\nOBLAST VZTAHŮ: 💞\nVe vztazích nastává období radosti a romantiky. Je důležité posilovat důvěru ve vztazích s partnerem, přáteli a blízkými.\nVěnujte více pozornosti své druhé polovičce, trávte více času spolu a mluvte spolu upřímně a od srdce. Pokud nejste ve vztahu, je možné nové romantické seznámení.\nOBLAST ZDRAVÍ: 🏥\nV tomto měsíci se zlepší Vaše zdraví, nálada i energie. Získáte spoustu inspirace a sil.\nBuďte aktivnější, ale nepřetěžujte se prací. Potřebujete si uspořádat svůj rozvrh tak, aby v něm byl čas na relaxaci, odpočinek a cestování. Mějte na paměti, že je důležité uvolnit se jak fyzicky, tak psychicky.\nA ještě něco: pokud máte alergii nebo intoleranci na určité potraviny, buďte v tomto měsíci opatrnější.","3":"Události v pozitivním projevu:\nTento měsíc je pro Vás nádherný! Může Vám přinést štěstí, spoustu úspěchů, splnění přání, tvůrčí seberealizaci, veřejná vystoupení a také vnitřní harmonii a prosperitu.\nUdálosti v negativním projevu:\nV tomto měsíci se mohou rozpadnout plány, zhroutit naděje a dostavit neúspěchy. Bude Vám chybět podpora přátel i tvůrčí inspirace a místo toho se setkáte s podvodem, zradou, leností, apatií a nedostatkem energie.\nOBLAST FINANCÍ: 🔥\nVelmi důležitá je upřímnost nejen k ostatním, ale i k sobě. Arogantní chování, chlad a odstup od ostatních či odmítání pomoci, to všechno může vést ke krachu. V žádném případě se nesmíte dopouštět plagiátorství. Bylo by skvělé, kdybyste šli na nějaký tvůrčí kurz.\nOBLAST VZTAHŮ: 💞\nV osobním životě může přijít nový vztah a romantika. Toto je období plné naděje a radosti.\nPokud jste ve vztahu, důvěra mezi Vámi a Vaším partnerem poroste. Přemýšlejte, jak vztah obohatit: můžete například jet na výlet nebo jít na koncert.\nOBLAST ZDRAVÍ: 🏥\nJe to velmi příznivé období pro obnovu energie. Snažte se myslet pozitivně, věnujte se více tvoření a odpočinku.\nA velmi důležité: snažte se omezit potraviny, které způsobují alergii."},"18":{"1":"Události v pozitivním projevu:\nV tomto měsíci Vás mohou čekat nová setkání, založení rodiny, romantické vztahy a rande. Také Vás čekají dobré vztahy s rodiči a jejich podpora. Dokážete si uvědomit své chyby a zbavit se iluzí a strachů. Mnoho Vašich myšlenek se promění ve skutečnost a sny Vám poskytnou řadu důležitých vodítek. Tento proces Vám může otevřít nové obzory a dodat sílu do dalších kroků.\nUdálosti v negativním projevu:\nNení vyloučena zrada ze strany nejbližších ani konflikty s rodiči. Rovněž se mohou objevit pomluvy, intriky, klevety, podvody ze strany okolí a nebezpečí při cestách k vodě či v souvislosti se zvířaty. Mohou vyjít najevo dosud skrytá tajemství a ve snech se Vám mohou zjevovat negativní obrazy. Buďte opatrní a všímejte si varovných signálů, abyste se vyhnuli zbytečným komplikacím.\nOBLAST FINANCÍ: 🔥\nZbavte se všech strachů, protože Vám mohou jen překážet. Směle kráčejte za svými cíli! Ponořte se do spirituality a esoteriky a věnujte se kreativitě. Vaše práce by Vám měla přinášet radost a uspokojení. Pokud však pracujete jen z donucení, přehodnoťte své zaměření a hledejte cestu, která Vás bude skutečně naplňovat.\nOBLAST VZTAHŮ: 💞\nNeseďte doma, vydejte se na rande! Není vyloučeno setkání s dlouho očekávaným partnerem, které může vést k založení rodiny a k životu v pohodlí, blahobytu a útulném domově. Tento měsíc může přinést pocit harmonického propojení, které obohatí Váš osobní život.\nOBLAST ZDRAVÍ: 🏥\nTento měsíc je ideální doba, abyste se začali skutečně starat o své zdraví. Doporučuji absolvovat kompletní lékařskou prohlídku a v případě jakýchkoli potíží se neváhejte obrátit na odborného lékaře. Může dojít také k početí či narození dítěte. Rovněž je velmi důležité zbavit se negativních myšlenek a strachů a neskrývat se před ostatními lidmi. Vstupte do světa spirituality, která je zdrojem Vaší energie a zdraví.","2":"Události v pozitivním projevu:\nMůžete pocítit zvýšenou citlivost a emocionálnost. Tyto vlastnosti Vám pomohou v kreativním vyjádření a podnítí vnitřní práci na sobě. Rozvíjejte pozitivní myšlení a vizualizujte si pouze příznivé okamžiky. Učte se důvěřovat lidem kolem sebe a neuzavírejte se novým kontaktům. Seznamování a nové přátelské vztahy mohou přinést cenné zkušenosti. Může se také projevit Vaše touha po tajném vědění a ve snech se Vám mohou objevit důležité nápovědy. Tato energie Vám může otevřít nové cesty a možnosti.\nUdálosti v negativním projevu:\nMohou se objevit milostné a obchodní trojúhelníky, románky, podvody, nevěry, pokrytecké vztahy, iluze a nevysvětlitelné či nepromyšlené činy. Také může přibýt strachů a zesílit touha uzavřít se do sebe a vyhýbat se lidem, což povede k nervozitě a nejistotě ve vztazích. V tomto období není vhodné dělat důležitá rozhodnutí, aby nedošlo k nevratným následkům. Doporučuji opatrnost a chladnou hlavu.\nOBLAST FINANCÍ: 🔥\nPodnikejte legálně, dodržujte zákony a řádně plaťte daně! Nejsou vyloučeni tajní nepřátelé a skrytá nebezpečí, která mohou ohrozit Vaše finance. Hlídejte si svá slova i činy a pokuste se zbavit všech obav. Neklamte sebe ani ostatní a držte se své pravé cesty, abyste dosáhli svých cílů. Vaše čestnost a zásadovost Vám pomohou překonat případné překážky.\nOBLAST VZTAHŮ: 💞\nPokud zatím nejste ve vztahu, vydejte se na rande, možná potkáte svou druhou polovičku. Pokud již partnera máte, vyrazte společně na procházku, otevřeně si promluvte a nechte se unést romantikou večera. Společný čas může přinést novou sílu a radost do Vašeho vztahu.\nOBLAST ZDRAVÍ: 🏥\nVěnujte zvýšenou pozornost svému zdraví. Doporučuji Vám absolvovat kompletní lékařskou prohlídku. Dejte si také pozor na změny nálad, vyhýbejte se depresivním stavům a nadměrné nervozitě. Pokuste se zpestřit si život a načerpat novou energii, kterou můžete směřovat ke splnění svých cílů. Péče o zdraví je klíčová pro úspěch ve všech oblastech Vašeho života.","3":"Události v pozitivním projevu:\nMůže dojít k vyjasnění vztahů s kolegy a odhalení nepřátel, což Vám umožní čelit komplikacím na pracovišti. V tomto měsíci je velmi vhodné pracovat s psychologem, pomůže Vám to dosáhnout nové úrovně osobního rozvoje. Také se může objevit silná touha věnovat se činnostem, které přinášejí dobro a světlo, a tuto energii můžete nasměrovat na pomoc ostatním. Uvědomte si sílu svých myšlenek a naučte se je správně řídit. Neklamte sebe ani ostatní a otevřete se světu. Tento pozitivní přístup Vám může přinést nečekané příležitosti a nové začátky.\nUdálosti v negativním projevu:\nMůžete se setkat s nepříznivými životními okolnostmi, podvody, intrikami či zradou, zejména ze strany žen. Může dojít k utlumení Vaší intuice a nárůstu úzkosti. Také můžete dostat zvláštní nabídky, které je třeba pečlivě zvážit. Buďte ostražití a naslouchejte svému vnitřnímu hlasu, aby Vás případné nástrahy nezaskočily.\nOBLAST FINANCÍ: 🔥\nHlavní lekcí tohoto měsíce je nepodléhat ani na okamžik strachu a neklamat sami sebe. Mějte pouze pozitivní záměry a věnujte čas své kreativitě, která Vám pomůže načerpat novou energii, a energie jsou přece peníze! Neškoďte ostatním, vyhýbejte se lžím a pastím a držte se svého jasně stanoveného plánu. Pozitivní myšlení Vám pomůže udržet finanční stabilitu a dosáhnout úspěchu.\nOBLAST VZTAHŮ: 💞\nUčte se budovat se svým partnerem harmonický vztah. Snažte se ho nejen slyšet, ale také mu skutečně naslouchat, a vždy k němu přistupujte s pochopením a důvěrou. Pokud zatím partnera nemáte, užívejte si všechno dobré, co se ve Vašem životě děje, a plňte si svá přání. Pracujte na svých slabých stránkách a proměňte je v přednosti. Váš osobní růst je klíčem k harmonii ve vztazích.\nOBLAST ZDRAVÍ: 🏥\nPokud trpíte strachy či fobiemi, pokuste se jich zbavit, protože mohou negativně ovlivnit Vaše zdraví. Pokud máte děti, věnujte zvýšenou pozornost jejich zdravotnímu stavu. V tomto měsíci není vyloučeno ani početí dítěte (za předpokladu, že se energie vyvíjí pozitivně). Snažte se udržet si klid, vyhýbejte se přetížení a nevyčerpávejte svůj organismus. Je velmi důležité rozvíjet pouze pozitivní myšlení. Péče o sebe a své blízké je nyní na prvním místě, proto věnujte zdraví patřičnou pozornost."},"19":{"1":"Události v pozitivním projevu:\nJe možné, že se zlepší Vaše vztahy s blízkými, začnou se utvářet rodinné tradice a budete se s rodinou často setkávat. Dále můžete zažít úspěch v práci a harmonii v rodině, dosáhnout stanovených cílů a těšit se ze šťastného manželství, stability i výchovy dětí. Mohou se objevit nové nápady, příležitost k tvůrčímu sebevyjádření, společenské uznání, úspěch v podnikání a podpora od okolí. Tento měsíc je rovněž příležitostí k osobnímu růstu a k obohacení Vašeho života o nové zážitky, které mohou ovlivnit další směr Vašeho rozvoje.\nUdálosti v negativním projevu:\nMohou nastat konflikty a nedorozumění s příbuznými, problémy s reputací, finanční obtíže a ztráty. Kromě toho hrozí emocionální vyhoření, neschopnost se realizovat, problémy v osobním životě a při výchově dětí, rozpad rodiny, rozvod či potíže s početím. Je důležité mít se na pozoru, aby Vás negativní energie neovlivnila příliš silně a abyste si dokázali udržet nadhled i v náročnějších chvílích.\nOBLAST FINANCÍ: 🔥\nTento měsíc je ideální pro nové nápady a projekty, založení vlastního podnikání a uzavírání obchodních smluv. Energie bude proudit naplno, což Vám může pomoci překonat období stagnace. Pokud se něco nepodaří, nevzdávejte se, situace se brzy obrátí ve Váš prospěch. Hlavní je pracovat se svými emocemi, vyjadřovat je vhodným způsobem a vyvarovat se impulzivních výbuchů, které by mohly narušit Váš další postup.\nOBLAST VZTAHŮ: 💞\nV tomto měsíci se může Váš vztah s partnerem upevnit a přejít na novou úroveň vzájemného porozumění. Neuzavírejte se před ostatními, navštěvujte rodinu a setkávejte se s přáteli, dodá Vám to další energii a pozitivní impulzy. Všechny příležitosti k setkání přijímejte s otevřeným srdcem, a pokud jste dlouho uvažovali o rozšíření rodiny, nyní může nastat ten pravý okamžik pro přirozený rozvoj a posílení rodinných vazeb.\nOBLAST ZDRAVÍ: 🏥\nDbejte na to, abyste se na slunci nepřehřívali a vyvarovali se úpalu a spálení. Sledujte své emocionální rozpoložení a předcházejte přetížení, ochrání Vás to před vyhořením a vyčerpáním organismu. Doporučuje se pravidelně věnovat pozornost vlastnímu zdraví a případně absolvovat preventivní prohlídku, abyste předešli nežádoucím komplikacím.","2":"Události v pozitivním projevu:\nMohou Vás čekat dobré vztahy s příbuznými, posílení rodinných vazeb, zavedení rodinných tradic a časté rodinné oslavy. Dále očekávejte úspěchy v kariéře, práci i osobním životě. Na obzoru je šťastné manželství, pevné rodinné pouto, narození dítěte a jeho úspěšná výchova. Kromě toho můžete získat inspiraci v podobě nových nápadů i možnost tvůrčího sebevyjádření, dosáhnout svých cílů a setkat se se společenským uznáním i podporou v podnikání, což Vám dodá sebevědomí i energii.\nUdálosti v negativním projevu:\nHrozí hádky a rozpory s blízkými, problémy s reputací, finanční těžkosti, ztráta podniku a emocionální vyčerpání. Může dojít také k problémům s dětmi, roztržkám v rodině, rozvodu či komplikacím ve vztahu na dálku, stejně jako k obtížím s početím a výchovou dětí. Nedostatek jasných cílů a plánů Vám může bránit užívat si život, a proto je třeba věnovat zvýšenou pozornost udržení rovnováhy a zdravému přístupu ke všem životním oblastem.\nOBLAST FINANCÍ: 🔥\nRozjíždějte nové projekty, úspěch bude na Vaší straně. Uzavírejte výhodné smlouvy, uvádějte do praxe nové myšlenky a řiďte se přáními svých zákazníků či partnerů. Tento měsíc může být finančně velmi příznivý, pokud si zachováte otevřenost vůči novým příležitostem a budete jednat s optimismem. Nezapomeňte ovládat své emoce a vyhýbat se impulzivním rozhodnutím i zbytečné aroganci, což Vám pomůže udržet si kontrolu nad situací.\nOBLAST VZTAHŮ: 💞\nNeizolujte se od lidí, čas strávený s rodinou a přáteli Vám dodá potřebnou energii a povzbudí Vás na duchu. Zvláštní pozornost věnujte svému partnerovi, právě tento měsíc může přinést zlepšení vzájemných vztahů, případně svatbu, početí nebo narození dítěte. Pokud zatím partnera nemáte, může přijít osudové setkání. Otevřete se novým kontaktům a nebojte se investovat čas do budování kvalitních mezilidských vztahů.\nOBLAST ZDRAVÍ: 🏥\nMějte na paměti, že dlouhodobý pobyt na slunci může být nebezpečný a může vést ke spálení nebo úpalu. Vyhněte se nadměrnému pracovnímu nasazení a dbejte na své emocionální zdraví, abyste předešli vyhoření. Je důležité pravidelně odpočívat a neustále dbát o harmonii mezi tělem a duší.","3":"Události v pozitivním projevu:\nTento měsíc je zaměřen na rozvoj inovativních myšlenek, tvůrčí sebevyjádření, dosažení stanovených cílů, společenské uznání, úspěch a podporu v podnikání i v práci. Současně se očekává posílení rodinných vazeb, zlepšení vztahů se sourozenci či jinými blízkými, zavedení nových rodinných tradic a pořádání společných oslav. Můžete se rovněž těšit na šťastné vztahy, případně uzavření manželství, vzájemnou podporu a možnost početí dítěte. Vaše snaha o harmonii a osobní růst se odrazí v pozitivních změnách ve všech oblastech života.\nUdálosti v negativním projevu:\nPokud budete měsíc prožívat v negativním projevu, mohou Vám chybět jasné plány a cíle i schopnost užívat si život. Hrozí také konflikty a nedorozumění s příbuznými, problémy s reputací, finanční komplikace, ztráty v podnikání a emocionální vyčerpání. Dále může dojít k narušení rodinných vztahů, rozvodu, problémům ve vztahu na dálku nebo obtížím s početím a výchovou dětí. Proto je klíčové udržovat si pozitivní postoj a umět případné problémy konstruktivně řešit, abyste se vyhnuli nepříjemným následkům.\nOBLAST FINANCÍ: 🔥\nTento měsíc je příznivý pro obchodní jednání a kariérní postup. Nebojte se požádat o zvýšení platu či povýšení, pokud cítíte, že si Vaše úsilí zaslouží uznání. Je čas uvést Vaše inovativní nápady do praxe a neodkládat je na později. Pamatujte: síla a tvrdá práce překonají jakékoli překážky. Udržujte si optimismus a vnitřní elán, který Vás bude motivovat ke splnění Vašich cílů, a zároveň hlídejte své emoce, aby nad Vámi nepřevzaly kontrolu.\nOBLAST VZTAHŮ: 💞\nNeuzavírejte se zcela do sebe ani do práce, nyní je ideální čas na setkání s Vaší druhou polovičkou. Pokud již partnera máte, věnujte mu více času, vyvarujte se tvrdých slov a hledejte kompromisy, které obohatí Váš vztah a posunou ho na novou úroveň. Tento měsíc je navíc vhodný pro společné cesty do slunečných zemí s rodinou nebo přáteli, takže se nebojte využít příležitostí, které Vám život nabízí.\nOBLAST ZDRAVÍ: 🏥\nSnažte se trávit více času v přírodě či na slunci, avšak vždy s patřičnou opatrností. Pamatujte, že slunce má velkou sílu: nehledejte v něm pouze zdroj tepla, ale myslete i na rizika spojená s přehřátím či spálením. Rovněž nepřetěžujte organismus prací, neboť zdraví je to nejcennější, co máte. Doporučuje se pravidelně odpočívat a věnovat se aktivitám, jež napomáhají regeneraci těla i mysli."},"20":{"1":"Události v pozitivním projevu:\nČekají Vás události spojené s rodinou, jako jsou setkání, svatby, křtiny a narození dítěte. Možná dostanete pomoc, se kterou jste nepočítali, nebo naopak někomu pomůžete Vy. Seznámení s novými lidmi slibují dobré vyhlídky a mohou otevřít dveře k novým příležitostem.\nUdálosti v negativním projevu:\nMohou se objevit rodinné problémy, konflikty, nepříjemnosti a neshody. Hrozí také právní komplikace, pokuty, tresty, zpoždění a problémy s dodržením termínů, neplánované škrty a nutnost spěchat. Kromě toho můžete pociťovat touhu po větší svobodě, vliv cizích názorů, nedostatek soustředění, zásahy zvenčí, narušení plánů, tlak, nelaskavost či agresivitu v okolí.\nOBLAST FINANCÍ: 🔥\nČeká Vás přechod na další úroveň rozvoje, který může být spojen se změnou zaměstnání nebo oboru. Velmi pravděpodobně se v tomto měsíci zapojíte do významného projektu, který zlepší Vaše profesní vyhlídky.\nOBLAST VZTAHŮ: 💞\nVyvarujte se konfliktů s členy rodiny. Pokud hledáte partnera, potkáte ho ve chvíli, kdy přijmete sebe a pochopíte, co Vám dříve bránilo ve vytváření vztahů. Tento vnitřní posun Vám pomůže pozvednout i Vaše stávající vztahy na novou úroveň, kde převládá vzájemné porozumění a podpora.\nOBLAST ZDRAVÍ: 🏥\nPravidelné lékařské prohlídky Vám pomohou udržet si celkové zdraví a odhalit případné problémy v rané fázi. Dbejte na své fyzické i emocionální zdraví, abyste byli stále ve své síle a plně si užívali krásy života.","2":"Události v pozitivním projevu:\nČeká Vás příjemně strávený čas s matkou a dobré vztahy se ženami z Vašeho rodu, které Vám poskytnou potřebnou podporu. Budete mít štěstí v profesích spojených s krásou a zdravím. Je také možné početí a narození dětí, přičemž spíše se může jednat o dívky. Tento měsíc Vám může přinést novou energii a inspiraci k dalšímu osobnímu růstu.\nUdálosti v negativním projevu:\nVztahy s matkou či dalšími příbuznými mohou být napjaté. U žen v rodu se může projevit špatné zdraví nebo negativní postoj, což může zkomplikovat Vaše záležitosti. Mohou se objevit také zdravotní komplikace, fámy či lži šířené v kolektivu nebo v rodině a občasné výtky, které je však třeba umět odpustit a nechat za sebou.\nOBLAST FINANCÍ: 🔥\nV tomto měsíci si budete výborně rozumět s obchodními partnery, kolegy i nadřízenými. Pocítíte, že Vás ve Vašich záležitostech podporují ženy, ať už z Vašeho rodu (matka, babička apod.), či z řad těch, kdo mají vyšší postavení (učitelka, šéfová apod.). Tato podpora Vám může pomoci uskutečnit Vaše projekty a nápady.\nOBLAST VZTAHŮ: 💞\nZaměřte se na kvalitu vztahů se všemi, kdo Vás obklopují. Vaši blízcí Vám ukážou, na čem je třeba pracovat, což může vést k hlubším a pevnějším vztahům. Věnujte pozornost jemným signálům a snažte se společně budovat harmonické prostředí, kde se každý cítí vyslyšen a oceňován.\nOBLAST ZDRAVÍ: 🏥\nJe možné těhotenství či narození dítěte, přičemž je pravděpodobnější, že to bude dívka. Zaměřte se na své ženské či mužské zdraví a věnujte pozornost také zdravotnímu stavu žen ve Vašem rodu, tedy matky, babičky a dalších blízkých. Pravidelná péče a preventivní prohlídky jsou nyní klíčové pro udržení dobrého zdraví.","3":"Události v pozitivním projevu:\nUvidíte, že se Vaše vztahy s blízkými prohloubí a stanou se vědomějšími. Snažte se s nimi trávit více času a udržovat kvalitní komunikaci. Pokud již delší dobu uvažujete o novém zaměření, nyní je ideální volbou oblast krásy nebo zdraví, kde Vás čekají významné úspěchy. Tento měsíc budete úspěšně vyjednávat, rozšiřovat své pracovní možnosti a uzavírat záležitosti s pozitivním výsledkem, což Vám dodá sebevědomí a motivaci do další práce.\nUdálosti v negativním projevu:\nHrozí silná únava, nemoc nebo dokonce rozchod s někým blízkým, což může vést k pocitu izolace. Mohou nastat také nečekané kontroly, výtky či problémy s řešením otázek spojených s úvěry. Kromě toho se mohou znovu objevit staré záležitosti a rodinné konflikty a může dojít dokonce i ke ztrátě rodinného podniku, pokud se nebudete dostatečně chránit před negativními vlivy.\nOBLAST FINANCÍ: 🔥\nSpolupráce s partnery, nadřízenými a kolegy bude plynulá a pozitivní. V obchodních záležitostech můžete očekávat pomoc od žen ve svém okolí. Doporučuji více naslouchat své intuici, která Vám pomůže při důležitých rozhodnutích a přispěje k Vašemu finančnímu úspěchu.\nOBLAST VZTAHŮ: 💞\nPokud už delší dobu chcete pracovat na svých slabých stránkách, tento měsíc se Vám taková příležitost naskytne. Lidé ve Vašem okolí Vám mohou ukázat Vaše nedostatky, a Vy tak zjistíte, na čem je třeba zapracovat, abyste dosáhli harmonických a vyrovnaných vztahů.\nOBLAST ZDRAVÍ: 🏥\nTento měsíc je příznivý pro početí a narození dítěte. Zároveň obzvlášť pozorně sledujte zdravotní stav žen ve Vašem rodu a pečujte o jejich pohodu. Pravidelný odpočinek a prevence jsou nyní klíčové, abyste si udrželi zdraví a energii potřebnou pro každodenní život."},"21":{"1":"Události v pozitivním projevu:\nV tomto měsíci jsou možné cesty, včetně služebních, stěhování, nová seznámení, neočekávané dárky, rozvoj vlastního projektu, růst a úspěch, početí a narození dítěte, pomoc od podnikavých žen, studium cizích jazyků a také začátek vztahu s někým z ciziny.\nUdálosti v negativním projevu:\nMohou se objevit podvody, nemoci dětí, zhoršení vztahů s matkou a dalšími ženami, omezení, strachy, emocionální nestabilita, neúspěchy na služebních cestách a v zahraničních záležitostech, chaos v podnikání, katastrofy a nehody na silnici.\nOBLAST FINANCÍ: 🔥\nV tomto měsíci Vás čeká úspěch a hojnost. Je možné, že dostanete výhodné nabídky, které byste neměli propásnout. Je to příznivý čas pro zahájení nových rozsáhlých projektů, práci se zahraničními partnery, služební cesty, zapojení do zahraničních projektů a spolupráci se ženami.\nOBLAST VZTAHŮ: 💞\nOpačné pohlaví Vám bude věnovat větší pozornost a projevovat o Vás zájem. Je také možné, že se seznámíte s někým z ciziny a dostanete drahé dárky.\nPamatujte: velmi důležitá je rovnováha mezi kariérou a rodinou.\nTaké se snažte vyhnout konfliktům s matkou a dalšími ženami.\nOBLAST ZDRAVÍ: 🏥\nV tomto měsíci je možné těhotenství, v některých případech se však mohou objevit gynekologické komplikace, problémy s početím či potrat. Může se rovněž projevit alergie.","2":"Události v pozitivním projevu:\nV tomto měsíci se před Vámi otevírají možnosti cestování, služebních cest, stěhování, nových seznámení, rozvoje projektů a dosažení úspěchu. Můžete rovněž počítat s podporou podnikavých žen, studovat cizí jazyky a navázat vztah s někým z ciziny.\nUdálosti v negativním projevu:\nMohou se vyskytnout komplikace s dětmi, zhoršení vztahů s matkou a dalšími ženami, strachy a emocionální nestabilita, vnitřní i vnější omezení a také neúspěchy v zahraničních projektech a na cestách.\nOBLAST FINANCÍ: 🔥\nTento měsíc je příznivý pro zahájení nového rozsáhlého projektu, práci s mezinárodními partnery, služební cesty, plnění zahraničních úkolů a spolupráci se ženami.\nJe také možné, že dostanete výhodné nabídky a navážete úspěšnou spolupráci, proto tyto příležitosti nepropásněte.\nOBLAST VZTAHŮ: 💞\nUdržujte rovnováhu mezi kariérou a rodinou, aby jedna nepřevážila nad druhou. Příjemné je, že se Vám zaručeně dostane větší pozornosti a zájmu ze strany opačného pohlaví, a dokonce je možné, že se seznámíte s cizinci a dostanete cenné dárky.\nOBLAST ZDRAVÍ: 🏥\nPočetí či narození dítěte je velmi pravděpodobné. Mějte však na paměti, že se v některých případech mohou objevit problémy se ženským zdravím, například potíže s početím.\nDále věnujte zvýšenou pozornost své stravě, protože se může objevit alergie.","3":"Události v pozitivním projevu:\nV tomto měsíci můžete cestovat, stěhovat se, studovat cizí jazyky, chodit na rande a zahajovat nové projekty společně se ženami.\nUdálosti v negativním projevu:\nMohou nastat komplikace ve vztazích s dětmi, hádky s matkou a dalšími ženami, výbuchy emocí, stagnace v podnikání a projektech, strachy, zrušení projektů s cizinci a neúspěšné cesty.\nOBLAST FINANCÍ: 🔥\nNebojte se pustit do rozsáhlého projektu a dosáhnout něčeho nového. V tomto měsíci můžete dostat nabídky na spolupráci na mezinárodních projektech nebo se můžete nečekaně vydat na služební cesty.\nOBLAST VZTAHŮ: 💞\nOpačné pohlaví Vás bude těšit dárky a pozorností. Je velmi pravděpodobné, že se seznámíte s někým z ciziny.\nA vždy mějte na paměti: rovnováha mezi kariérou a rodinou je nesmírně důležitá.\nOBLAST ZDRAVÍ: 🏥\nVěnujte maximální pozornost svému zdraví, jinak se může projevit alergie nebo mohou nastat problémy s početím či narozením dětí."},"22":{"1":"Události v pozitivním projevu:\nČeká Vás úspěch v podnikání, dobré příležitosti a vyhlídky v různých oblastech. Možné jsou také cesty a setkání s lidmi, kteří Vám budou užiteční. To vše Vám může otevřít nové obzory a obohatit Váš život.\nUdálosti v negativním projevu:\nMůže se objevit omezení pohybu, a to kvůli práci, nemoci, porušení zákona nebo vlivu blízkých. Možné je také nerozvážné chování, které může vést ke krachu. Mějte na paměti, že mohou nastat i zdravotní komplikace, včetně problémů s reprodukčním systémem.\nOBLAST FINANCÍ: 🔥\nMáte šanci začít s novým podnikatelským záměrem, ale k tomu je třeba být aktivní a usilovat o dosažení svých cílů. Zkuste něco nového a neobvyklého, ale vyhněte se zbytečným rizikům. Využijte svůj talent a schopnost inspirovat ostatní. Může přijít nečekaný finanční příjem.\nOBLAST VZTAHŮ: 💞\nDejte svým vztahům stabilitu, ale zachovejte jim lehkost. Tento měsíc je vhodný pro upevnění vztahu s partnerem a pro kvalitní komunikaci s rodinou. Pokud zatím nejste ve vztahu, máte reálnou šanci, že potkáte svou druhou polovičku.\nOBLAST ZDRAVÍ: 🏥\nVěnujte pozornost svému psychickému stavu a vyhněte se závislostem. Mějte na paměti, že mohou nastat komplikace s reprodukčním systémem, proto se snažte vést uvědomělý a zdravý životní styl.","2":"Události v pozitivním projevu:\nTento měsíc může přinést úspěšný začátek nového projektu, setkání s přáteli, příjemné události a radost. Možná začnete novou práci nebo si osvojíte novou specializaci, což by mohlo obohatit Váš profesní život.\nUdálosti v negativním projevu:\nNekontrolované emoce, úzkost, problémy s dětmi, potíže v domácnosti a konflikty mohou narušit Vaše plány. Snažte se vyhnout nadměrnému napětí, aby se negativní vlivy neprojevily ve Vašem každodenním životě.\nOBLAST FINANCÍ: 🔥\nTento měsíc je ideální pro nové začátky a hledání nové práce. Pusťte to staré, abyste mohli volně postupovat kupředu. Stanovte si jasné cíle a nezapomínejte na odpovědnost nejen za své záležitosti, ale i za své partnery a spolupracovníky.\nOBLAST VZTAHŮ: 💞\nPokud zatím nemáte partnera, je velmi pravděpodobné, že zažijete lásku na první pohled. V rodinném životě Vás čekají příjemné události. Svého partnera neomezujte, dopřejte mu svobodu a respektujte jeho názory.\nOBLAST ZDRAVÍ: 🏥\nHrozí, že začnete své zdraví zanedbávat, což je naprosto nepřijatelné. Zachovejte si pozitivní myšlení a pečlivě sledujte svůj zdravotní stav.","3":"Události v pozitivním projevu:\nČeká Vás měsíc aktivních začátků, práce, cest, nových seznámení a úspěchu. Pocítíte svobodu a budete jednat odvážně. Je možné, že Vám pomohou blízcí, a ve Vaší domácnosti se může objevit i nový mazlíček, což přinese radost a pohodu.\nUdálosti v negativním projevu:\nMožné jsou neočekávané obtíže a zásadní změny v podnikání či osobních záležitostech. Může dojít ke ztrátě peněz, ke konfliktům nebo dokonce k nešťastným událostem, proto buďte opatrní.\nOBLAST FINANCÍ: 🔥\nZačít s novým podnikatelským záměrem je reálné, je však důležité rozhodovat se disciplinovaně a vyhýbat se zbytečným rizikům. Postupujte s lehkostí, ale dbejte na to, abyste volili správně. Mohou přijít nečekané finanční příjmy, které rozšíří Vaše zdroje.\nOBLAST VZTAHŮ: 💞\nTento měsíc je obdobím změn a obnovy. Vztahy mohou skončit, nebo naopak přejít na zcela novou úroveň. Neomezujte sebe ani svého partnera přehnanou kontrolou, klíčová je vzájemná svoboda a respekt.\nOBLAST ZDRAVÍ: 🏥\nPokud budete žít s pozitivním nastavením, pocítíte příliv energie a vitality. V opačném případě se u Vás může objevit nervozita a pokles sil, proto věnujte zvláštní pozornost udržení dobrého zdraví."}};

const dayDescriptions = {"1":{"1":"Dnes Vám mohou přijít na mysl nové nápady: rozhodně si je zapište, ať na ně nezapomenete. Tento den také přeje novým začátkům. Nezapomínejte však naslouchat své intuici: ta Vám ukáže správný směr.\nSnažte se do svých dnů začlenit užitečné návyky nebo každodenní rituály, pomohou Vám výrazně zlepšit život. Dnes také může dojít ke konfliktu se sourozencem, proto se snažte nereagovat agresivně.\n\nDoporučení:\n\t•\tPřekonávejte svou agresivitu a sobeckost, učte se brát ohled na zájmy ostatních a nesoustřeďte se pouze na sebe. Snažte se častěji ustupovat, hledejte s okolím kompromisy a učte se nezištně dávat.\n\t•\tZavolejte sourozenci, setkejte se s ním, zajděte k němu na návštěvu apod.\n\t•\tJednejte rozhodněji a cílevědoměji, neváhejte při rozhodování.\n\t•\tNebojte se jít novou cestou a hledat nové způsoby seberealizace.\n\t•\tNapište si své cíle a sny na nejbližší měsíc a rok.\n\nOblast financí:\nDnes je ideální čas začít nové podnikání! Je čas opustit to staré a pustit se novým směrem. Každý z nás má své poslání. Máte jistotu, že jste na správném místě? Najít to své je opravdu důležité.\nDnešek je také příznivý pro uzavírání nových obchodů a přijímání výhodných nabídek. A ano, je třeba odvážně investovat do vlastního rozvoje a říkat všemu „ANO“!\n\nOblast vztahů:\nDnes Vás čeká nová etapa v oblasti vztahů.\nPokud jste bez partnera, můžete dnes potkat svou druhou polovičku. A pokud už ve vztahu jste, může se Vaše blízkost posunout na novou úroveň.\nMožné je také stěhování, zásnuby nebo svatba.\n\nOblast zdraví:\nMějte na paměti, že do Vás dnes vstupují nové programy, a proto můžete onemocnět bez zjevné příčiny.\nImunitní systém slábne, je třeba pečlivě sledovat svůj stav a nepřetěžovat se v práci.","2":"Dnes je den začátků! Vzpomeňte si, jaké užitečné návyky si už dlouho chcete osvojit, a jednejte. Určitě Vám zpestří život!\nNavíc Vám mohou přijít na mysl nekonvenční myšlenky a nápady, například ohledně Vašich projektů, podnikání či kariéry. Zapište si je a poté je pečlivě analyzujte.\nVáš vnitřní hlas Vám napoví, kam máte směřovat, proto jej neignorujte.\nPokud dnes pocítíte, že hrozí hádky s blízkými, snažte se jim vyhnout.\n\nDoporučení:\n\t•\tZamyslete se nad svými přáními a cíli pro tento rok a zapište si jich nejméně 100.\n\t•\tSnažte se dnes věnovat čas svým sourozencům (pokud nějaké máte).\n\t•\tZbavte se veškerých pochybností, posilujte své sebevědomí a učte se rychle rozhodovat.\n\t•\tNebojte se začínat něco nového a řešit problémy způsoby, které jste dosud nezkusili.\n\t•\tPokud v sobě cítíte agresivitu a sobeckost, snažte se jich zbavit.\n\nOblast financí:\nPokud už dlouho chcete začít se vzděláváním, podnikáním nebo nějakým projektem, dnešní den je pro to ideální, pusťte se do toho!\nJe čas zbavit se všeho, co Vás omezovalo, a vydat se za novými cíli. Důležité je také pochopit, zda jdete správnou cestou.\nMáte jistotu, že se věnujete tomu správnému?\nNavíc Vám dnes mohou přijít skvělé nabídky, nenechte si je ujít.\n\nOblast vztahů:\nV lásce se chystají změny…\nPokud jste bez partnera, možná už dnes potkáte někoho, koho si zamilujete. A pokud už partnera máte, Váš vztah se ještě více upevní.\n\nOblast zdraví:\nDnes se můžete cítit hůř, a to i bez zjevné příčiny, proto o sebe pečujte a nepřetěžujte se.","3":"Dnes Vás čeká skvělý den! Můžete začít nové projekty či vzdělávání, rozjet podnikání atd.\nNejdůležitější ze všeho je naslouchat sobě a jednat podle vnitřního hlasu.\nSnažte se také zachovat maximální klid: dnes Vás mohou lidé provokovat, ale nereagujte na to. Raději se věnujte užitečným činnostem a začněte do svého života zavádět skvělé denní rituály.\n\nDoporučení:\n\t•\tPracujte na negativních rysech své povahy, začněte je odstraňovat (hned se Vám uleví).\n\t•\tUčte se nezištně dávat lidem kolem sebe a pamatujte: čím více dáváte, tím více dostáváte.\n\t•\tNapište nebo zavolejte svému sourozenci a zjistěte, jak se má.\n\t•\tNeváhejte při rozhodování a jednejte cílevědoměji.\n\t•\tPokud ještě nemáte sepsané cíle na tento rok, udělejte to dnes.\n\nOblast financí:\nDnes je ideální den pro začátek něčeho nového. Může to být projekt, podnikání nebo vzdělávání, které Vám v budoucnu přinese slušný zisk.\nZamyslete se hned teď: jdete skutečně po cestě, která je Vám určena? Každý člověk potřebuje najít sám sebe.\n\nOblast vztahů:\nPokud jste stále bez partnera a trápí Vás to, možná dnes potkáte člověka, se kterým navážete pevný vztah.\nA pokud už takového člověka máte, ještě více se s ním sblížíte.\n\nOblast zdraví:\nDnes je den restartu, proto může dojít k oslabení imunity, mějte to na paměti.\nJe velmi důležité sledovat svůj stav, naslouchat sobě a především se nepřetěžovat.","4":"Dnes je den skvělých a kreativních nápadů. Pokud je dokážete uskutečnit ještě dnes, pusťte se do toho!\nA pokud už dlouho chcete začít něco nového (v jakékoli oblasti), dnes je ten nejvhodnější den. Jen nezapomeňte naslouchat svému vnitřnímu hlasu, abyste nesešli ze správné cesty.\nA aby se Vám den vydařil, snažte se s nikým nedostat do konfliktu.\n\nDoporučení:\n\t•\tDnes je vhodný den k tomu, abyste si stanovili cíle na nejbližší dobu.\n\t•\tPamatujte, že na Vaší rozhodnosti záleží, jak se bude Váš život vyvíjet.\n\t•\tNebojte se začít něco nového, sebevědomě si razte cestu.\n\t•\tSnažte se dnes strávit čas se sourozencem.\n\t•\tNepropadejte agresi ani sobeckosti, k ničemu dobrému to nepovede.\n\nOblast financí:\nPokud uvažujete o uzavření nějakých dohod či smluv nebo o zahájení nového vzdělávání, jednejte! Přinese Vám to finanční úspěch.\nDnes je skvělý den pro rozhodné kroky. Můžete zásadně změnit obor, odejít z práce či nastoupit do nové, ale hlavní je, aby to odpovídalo Vašemu poslání.\n\nOblast vztahů:\nVe vztazích se vše začne rychle měnit. Pokud zatím nikoho nemáte, je šance, že svou lásku potkáte.\nA pokud už partnera máte, Váš vztah se prohloubí.\n\nOblast zdraví:\nJe tu riziko onemocnění, protože se Váš organismus nyní přestavuje.\nProto o sebe pečlivě dbejte a nezůstávejte příliš dlouho v práci.","5":"Začněte den klidným ránem: s kávou, chutnou snídaní a svými obvyklými rituály či návyky.\nNehádejte se s nikým, i když se Vás někdo snaží vyvést z rovnováhy. A vždy se řiďte hlasem své intuice, abyste věděli, jak v dané situaci jednat.\n\nDoporučení:\n\t•\tPokud máte sourozence, určitě jim věnujte čas a pozornost.\n\t•\tNezaměřujte se na negativní věci, snažte se k situacím přistupovat s lehkostí.\n\t•\tUčte se dávat nezištně, upřímně a ze srdce.\n\t•\tV žádném případě neváhejte a nepochybujte o sobě!\n\t•\tZamyslete se nad tím, čeho chcete v nejbližší budoucnosti dosáhnout, a začněte si krok za krokem vytvářet plán, jak se k těmto cílům dostat.\n\nOblast financí:\nPokud cítíte, že Vás něco brzdí, zjistěte, co přesně to je. Je čas zbavit se všech svazujících pout, najít svou pravou cestu a začít dosahovat cílů.\nVše, čemu se dnes budete věnovat, bude úspěšné, tak jednejte!\nA ano, kolem Vás je dnes mnoho skvělých příležitostí, chopte se jich bez váhání!\n\nOblast vztahů:\nPokud už dlouho čekáte na změnu v lásce, je blízko!\nNěkdo potká svou lásku a někdo ještě více upevní stávající vztah. Zkrátka vše bude skvělé!\n\nOblast zdraví:\nMožná pocítíte, že Váš imunitní systém slábne, a proto je tu riziko onemocnění. Snažte se více odpočívat.","6":"Den slibuje, že bude skvělý! Snažte se ve všem vidět to pozitivní a nehádejte se s blízkými lidmi (zejména se sourozenci).\nUž dlouho plánujete spustit projekt, začít studovat něco nového nebo si vytvořit užitečný zvyk? Začněte ještě dnes!\nJednoduše řečeno, věnujte se činnostem, které mohou pozitivně ovlivnit Vaši budoucnost.\n\nDoporučení:\n\t•\tPokud cítíte, že je ve Vašem životě hodně negativity, nahlédněte do sebe, pochopte, jakými vlastnostmi ji možná přitahujete, a začněte na nich pracovat.\n\t•\tPamatujte si jednoduché pravidlo: čím více dáváte, tím více dostáváte.\n\t•\tHlavním tajemstvím dnešního úspěchu je cílevědomost.\n\t•\tPokud ještě nemáte sepsané plány, cíle či přání na nejbližší měsíce a rok, je na čase to udělat.\n\nOblast financí:\nUž dlouho chcete začít něco nového? Dnes je ten pravý čas! Může to být cokoli: nový koníček, zvyk, projekt, podnikání atd.\nNejdůležitější je, aby to nebylo v rozporu s Vaším posláním.\n\nOblast vztahů:\nPokud jste už dlouho bez vztahu, dnes můžete potkat toho pravého člověka, s nímž Vám bude opravdu dobře.\nA pokud už takového máte, pocítíte, jak se Váš vztah prohlubuje.\n\nOblast zdraví:\nSnažte se více odpočívat a věnujte čas sobě, svému zdraví a činnostem, které Vás naplňují. Váš stav je dnes důležitější než kdy jindy."},"2":{"1":"Aby byl dnešní den co nejúspěšnější, strávte jej v kruhu přátel a stejně smýšlejících lidí. Můžete si s nimi také popovídat u šálku kávy, ženy mohou zajít i na ženský kruh.\n\nDoporučení:\n\t•\tZačněte pracovat na svém mluveném projevu. Můžete se třeba přihlásit do kurzu rétoriky nebo jednoduše strávit den s přáteli na karaoke.\n\t•\tVěnujte pozornost své matce, sestře či babičce a řekněte jim důležitá slova, která zahřejí u srdce.\n\nOblast financí:\nDnes snadno najdete společnou řeč s obchodními partnery, kolegy i vedením.\nV mnoha záležitostech Vám může pomoci žena, buď z Vaší rodiny (matka, babička atd.), nebo taková, která má vyšší postavení (učitelka, nadřízená atd.).\nKromě toho se dnes začne rozvíjet Vaše intuice, proto jí nezapomeňte naslouchat.\n\nOblast vztahů:\nPřipravte se: dnes Vás čeká práce na vztazích se všemi lidmi. Budou Vás zrcadlit a ukazovat Vám Vaše slabé stránky. Je velmi důležité si jich všimnout a zpracovat je.\nV žádném případě se nenechte vyprovokovat ke konfliktům. Jednejte upřímně se sebou i s ostatními.\nNehádejte se s blízkými ani s lidmi kolem sebe. Zvláštní pozornost věnujte své matce a ženám ve své rodině.\nDnes se také mohou opakovat scénáře z rodu. Hlavní je naučit se odpouštět a nedržet v sobě zášť. A také se domlouvejte se svým partnerem a s lidmi kolem sebe.\n\nOblast zdraví:\nDnes může dojít k početí nebo narození dítěte (častěji dívky).\nVěnujte pozornost svému zdraví i zdraví žen ve své rodině (matky, babičky).\nA pokud jste žena, nezapomeňte dnes ani na gynekologii: zajděte k lékaři a nechte se vyšetřit.","2":"Dnešní den je nejlepší strávit s lidmi, které máte rádi. Může to být rodina i přátelé. Pamatujte: vždy můžete ovlivnit, jak Váš den proběhne.\nSnažte se nebýt zcela závislí na vnějších okolnostech.\n\nDoporučení:\n\t•\tNavštivte ženy ze své rodiny: matku, babičku, sestru (pokud nemáte možnost, určitě jim zavolejte a řekněte jim, co k nim cítíte).\n\t•\tNaučte se vystupovat na veřejnosti, v životě Vám to velmi pomůže (můžete se přihlásit do kurzu).\n\nOblast financí:\nHeslem tohoto dne je pozitivní komunikace. S lidmi si budete skvěle rozumět, zejména s kolegy, partnery a vedoucími.\nMějte na paměti, že v peněžních záležitostech Vám může pomoci žena z Vaší rodiny.\nKromě toho dnes začnete slyšet svůj vnitřní hlas, neignorujte jej.\n\nOblast vztahů:\nDnes Vás čeká práce na vztazích, a to nejen s partnerem, ale i s okolím. Často uvidíte, že Vás lidé zrcadlí a poukazují na Vaše slabé stránky.\nHlavní je neignorovat to, snažte se jich všimnout a zpracovat je.\nLidé Vás také mohou začít provokovat k hádkám nebo konfliktům. Je velmi důležité, abyste se do nich nenechali vtáhnout a sami je nevyvolávali.\nUčte se dnes také odpouštět druhým. Nedržte v sobě zášť a učte se domlouvat, místo abyste se hádali.\n\nOblast zdraví:\nTento den je příznivý pro otěhotnění a narození dětí.\nVěnujte také pozornost ženám ze své rodiny, postarejte se o ně a o jejich zdraví.","3":"Není vhodné trávit dnešní den o samotě. Neuzavírejte se do sebe, raději se setkejte s přáteli, ženy mohou společně vyrazit například na ženský kruh.\n\nDoporučení:\n\t•\tNaučte se projevovat, pro Vaši životní cestu je to velmi důležité (můžete začít tím, že si zazpíváte na karaoke nebo zveřejníte story).\n\t•\tPokud jste dlouho nevolali sestře, matce či babičce, udělejte to dnes a podělte se o to, co máte právě na srdci.\n\nOblast financí:\nVeškerá komunikace s obchodními partnery, nadřízenými a kolegy bude dnes probíhat velmi snadno a v pozitivním duchu.\nS mnoha úkoly (zejména obchodními) Vám může pomoci žena z Vašeho okolí.\nStále častěji budete slyšet hlas své intuice, nezapomeňte mu naslouchat a jednat podle něj.\n\nOblast vztahů:\nPokud už dlouho chcete pracovat na svých slabých stránkách, dnes k tomu budete mít příležitost.\nOkolí Vás dnes doslova zrcadlí, a díky tomu uvidíte, co přesně potřebujete zlepšit. Snažte se to zaznamenat a zpracovat.\nPokud Vás bude někdo vtahovat do hádek nebo konfliktů, držte se od nich dál. Pamatujte, že nejdůležitější je upřímnost k sobě i k ostatním.\nA ano, v žádném případě v sobě nedržte zášť, je velmi důležité ji pustit. Pocítíte, jaké břemeno z Vás spadne.\n\nOblast zdraví:\nDnes je důležité věnovat pozornost svému zdraví (mužskému či ženskému) i zdraví matky, babičky a dalších žen z Vaší rodiny.","4":"Určitě si dnes zajděte na kávu a dejte si něco dobrého. Vezměte s sebou přátele a užijte si společný čas.\n\nDoporučení:\n\t•\tSprávná a krásná řeč je jedním z předpokladů úspěchu. Začněte se jí věnovat doma nebo se přihlaste do speciálního kurzu.\n\t•\tStrávte čas se sestrou, matkou nebo babičkou. A pokud máte možnost, sezvěte je na jedno místo a od srdce si popovídejte.\n\nOblast financí:\nNezapomeňte naslouchat svému vnitřnímu hlasu, napoví Vám, jaké rozhodnutí je nejlepší učinit.\nNeignorujte ženy, zejména ty ze své rodiny, protože právě dnes Vám mohou pomoci v pracovních záležitostech.\n\nOblast vztahů:\nSnažte se analyzovat chování lidí, s nimiž budete dnes komunikovat. Budou Vám ukazovat Vaše slabé stránky, které je třeba zpracovat.\nNenechte sebou manipulovat, protože se Vás lidé budou různými způsoby snažit ovládat.\nPokud máte možnost, strávte čas s matkou nebo s dalšími příbuznými ženami. Ještě jednou jim řekněte, co k nim cítíte.\n\nOblast zdraví:\nVěnujte pečlivou pozornost jak svému zdravotnímu stavu, tak zdraví žen ze své rodiny. A nezapomeňte si nechat zkontrolovat ani své ženské či mužské zdraví.","5":"Strávte tento den s lidmi, kteří jsou pro Vás skutečně důležití. A ať dnes nastanou jakékoli situace, snažte se k nim přistupovat s lehkostí.\nNezapomínejte: vždy můžete ovlivnit, jak Váš den proběhne.\n\nDoporučení:\n\t•\tŽeny z Vaší rodiny si dnes zaslouží vřelá slova jako nikdo jiný. Řekněte jim, co k nim cítíte.\n\t•\tSnažte se pracovat na svém mluveném projevu. Můžete si uspořádat večer jazykolamů: čím rychleji a přesněji, tím lépe.\n\nOblast financí:\nPokud Vaše komunikace s kolegy, nadřízenými nebo obchodními partnery nebyla doposud příliš dobrá, dnes se vše začne měnit k lepšímu.\nCo se týče peněz, bude jich více, ale pouze pokud budete naslouchat radám ženy ze své rodiny.\n\nOblast vztahů:\nPokud už dlouho chcete pracovat na svých slabých stránkách, ale nedaří se Vám je rozpoznat, dnes je ten pravý den. Lidé z Vašeho okolí Vám na ně doslova ukážou. Hlavní je si jich všimnout.\nAť se Vás kdokoli snaží vyvést z míry, snažte se udržet emoční rovnováhu, přinese Vám to jen prospěch.\nA také se dnes pokuste odpustit všechny křivdy, které nosíte v srdci. Uvidíte, že se Vám uleví.\n\nOblast zdraví:\nPokud už dlouho chcete děti, dnes je nejvhodnější den pro početí. Hlavní ale je mít jistotu, že je Váš zdravotní stav v pořádku.","6":"Dnes není den, kdy byste se měli uzavírat. Choďte na procházky, setkávejte se s přáteli, komunikujte se všemi. Otevřete se světu.\n\nDoporučení:\n\t•\tNaučte se uvolnit, v životě Vám to velmi pomůže (můžete začít například lekcemi zpěvu, veřejným čtením básní apod.).\n\t•\tPokud jste už dlouho nemluvili s blízkými, zavolejte jim a znovu jim připomeňte, jak je máte rádi.\n\nOblast financí:\nDnes Vás čeká pozitivní den: vztahy s lidmi kolem Vás budou příjemné a věci (zejména v podnikání) se budou dařit. Hlavní ale je neignorovat rady žen ze svého okolí (matky, příbuzné, mentorky).\nVaše intuice Vás dnes nezklame, proto jí nezapomeňte naslouchat.\n\nOblast vztahů:\nNaučte se odpouštět ostatním. Váš život tak bude mnohem šťastnější.\nMožná se někdo pokusí vyprovokovat spor nebo hádku, ale nestojí za to se do toho zapojovat.\nDnes také budete mít možnost uvidět své slabé stránky a začít na nich pracovat. Věnujte pozornost lidem kolem sebe: ukážou Vám, na čem je třeba zapracovat.\n\nOblast zdraví:\nPostarejte se o zdraví své matky, babičky a dalších příbuzných žen. Můžete jim zavolat, zjistit, jak se mají, objednat je k lékaři nebo koupit léky, pokud je to potřeba."},"3":{"1":"Dnes je nádherný den pro čas strávený s rodinou. Řekněte svému partnerovi či dětem něžná slova, zahrňte je péčí a svým teplem.\nPokud zatím nemáte děti, vydejte se do parku, podívejte se, jak si hrají jiné děti, užijte si tento okamžik a radujte se z bezstarostnosti.\n\nDoporučení:\n\t•\tKromě trávení času s rodinou nezapomínejte na sebe. Obnovte svůj šatník, kupte si něco drahého, třeba šperk či hodinky, případně luxusní doplněk (tašku, pásek, pouzdro apod.). Udělejte si dnes radost.\n\t•\tRiskněte to a překonejte sami sebe: ukažte se na sociálních sítích a potěšte své sledující svou skvělou náladou. Projevujte se a nestyďte se! Není třeba se upejpat, jistě se Vám to podaří.\n\nOblast financí:\nDnes Vás čeká plodnost, hojnost a úspěch v tvořivosti.\nJe vhodné pracovat na nových projektech, podepisovat dlouhodobé smlouvy a začít podnikat se ženami a pro ženy. Právě ony Vám pomohou s realizací.\nMožná je také pomoc od státu: získání rodičovského příspěvku apod.\n\nOblast vztahů:\nMožná dnes dostanete výhodnou nabídku, tak ji nepromeškejte.\nCo se týče vztahů s opačným pohlavím, dnes Vás mohou začít aktivně oslovovat, projevovat o Vás zájem a dávat Vám drahé dárky.\nKromě toho budete mít dobré vztahy s dětmi a je možné těhotenství či porod.\nPamatujte, že mezi kariérou a rodinou by měla být rovnováha. Navazujte kontakty se ženami a nehádejte se s matkou ani tchyní.\n\nOblast zdraví:\nDnes je možné početí i narození dítěte.\nKromě toho však mohou nastat gynekologické potíže: problémy s plodností, potrat.","2":"Rodina je to nejdůležitější, co máme. Snažte se strávit čas s blízkými: s rodiči, partnerem, dětmi.\nPokud zatím nemáte děti, podívejte se, jak si venku hrají jiné děti.\n\nDoporučení:\n\t•\tPokud se na sociálních sítích nijak neprojevujete, začněte s tím dnes. Přidejte story, uspořádejte živé vysílání, napište příspěvek. Hlavně se nebojte.\n\t•\tPokud máte čas a možnost, obnovte svůj šatník nebo si kupte to, o čem už dlouho sníte. Přinese Vám to neuvěřitelnou radost.\n\nOblast financí:\nČeká Vás velmi úspěšný den! Vše, co se týká tvořivosti, nových projektů, smluv či nového podnikání (pokud je se ženami a pro ženy), se bude dařit!\nA ještě se naskytne možnost získat pomoc ve formě státních dávek, nepropásněte ji.\n\nOblast vztahů:\nDnes Vás čeká romantika s opačným pohlavím, připravte se na schůzky.\nPokud máte děti, vztahy s nimi se budou dále zlepšovat. A pokud dítě chcete mít, je možné, že dnes dojde k početí.\nNezapomínejte, že je třeba udržovat rovnováhu mezi rodinou a prací. Nedovolte, aby se misky vah naklonily příliš na jednu stranu.\nVelmi důležité je také navazovat vztahy se ženami ze svého okolí a nehádat se s tchyní ani s matkou.\n\nOblast zdraví:\nDnes je vysoká pravděpodobnost početí nebo narození dítěte.\nPokud jste žena, velmi pozorně sledujte své ženské zdraví, jinak mohou nastat problémy s narozením dítěte, může dojít dokonce i k potratu.","3":"Pokud máte vlastní rodinu, partnera a děti, projevte jim péči a pozornost a podělte se s nimi o své teplo.\n\nDoporučení:\n\t•\tDnes se hýčkejte (zejména pokud to neděláte často). Kupte si to, o čem už dlouho sníte.\n\t•\tPotěšte své přátele a sledující a aktivně se projevujte na sociálních sítích. Někomu to zlepší náladu, a Vám také.\n\nOblast financí:\nPokud dnes zahájíte nový projekt, snažte se ho co nejaktivněji rozvíjet: podepisujte dlouhodobé smlouvy a budujte pevné vztahy s partnery. Bude skvělé, pokud ho spustíte se ženami a pro ženy.\nBude to den hojnosti, zejména co se týče událostí a emocí. Navíc Vám mohou přijít nečekané platby ve formě státní pomoci.\n\nOblast vztahů:\nDnes je den výhodných nabídek od Vašeho okolí. Vaším úkolem je naučit se je vnímat a nepromeškat je.\nPokud jde o vztahy s opačným pohlavím, dnes Vás velmi pravděpodobně čekají schůzky a zvýšená pozornost.\nPokud byly Vaše vztahy s dětmi komplikované, dnes se zlepší. Možné je dnes také otěhotnění nebo narození dítěte.\n\nOblast zdraví:\nVěnujte maximální pozornost svému zdraví (ať už ženskému, či mužskému), dnes je to nejdůležitější. Jinak mohou nastat potíže s početím či narozením dětí.","4":"Dnes je rodinný den. Zahrňte své blízké teplem, péčí a láskou. Tím své vztahy ještě více posílíte.\n\nDoporučení:\n\t•\tVěnujte si čas: odpočiňte si, dopřejte si péči o sebe, vydejte se do obchodu a kupte si to, po čem už dlouho toužíte.\n\t•\tZačněte se projevovat: napište a zveřejněte příspěvek, natočte story. Pokud se bojíte, je čas vystoupit ze své komfortní zóny.\n\nOblast peněz:\nDnes je ten nejvhodnější den na založení podnikání. Je ale třeba založit ho se ženami a pro ženy, to přinese obrovský úspěch.\nA ještě máte dnes šanci získat finanční pomoc od státu, nepropásněte ji.\n\nOblast vztahů:\nDnes je den lásky a zvýšené pozornosti! Připravte se proto na to, že budete dostávat dárky a pozvání na rande.\nNezapomínejte ale udržovat rovnováhu mezi prací a rodinou, jinak se jedna z těchto oblastí nevyhnutelně začne zhoršovat.\nA pokuste se udržovat dobré vztahy s matkou a tchyní, pokud je máte, stejně jako se ženami ve svém okolí.\n\nOblast zdraví:\nDnes je vysoká pravděpodobnost otěhotnění nebo porodu.\nVěnujte ale velkou pozornost svému stavu a zdraví, aby nedošlo k problémům.","5":"Pokuste se dnes sezvat své blízké a strávit s nimi čas.\nPosílíte tím vzájemné pouto a budete moci načerpat síly a znovu se nabít energií.\n\nDoporučení:\n\t•\tProtřiďte si věci: vyhoďte to, co už nenosíte, a sepište si, co ještě potřebujete koupit. A neotálejte s návštěvou obchodu, udělejte si dnes radost.\n\t•\tPokud ve Vás sociální sítě vyvolávají obavy, začněte je překonávat. Uvidíte, že získáte více sebevědomí.\n\nOblast peněz:\nDnes můžete zjistit, jak získat dávky od státu, určitě tuto možnost využijte.\nA celkově bude den maximálně úspěšný! Zvlášť se povedou záležitosti spojené s podnikáním (pokud je založeno se ženami a pro ženy) a s tvořivostí.\n\nOblast vztahů:\nPřišel čas na rande! Pokud Vás na ně někdo pozve, za žádných okolností neodmítejte a užívejte si pozornost opačného pohlaví.\nA pokud máte děti a dosud se Vám nedařilo najít s nimi společnou řeč, vše se začne zlepšovat.\nA pamatujte: pro Vaše blízké je Vaše pozornost důležitá, proto není vhodné věnovat příliš mnoho času práci.\n\nOblast zdraví:\nPokud si už dlouho přejete dítě, dnes je tu šance na těhotenství.\nA nezapomínejte pečovat o své zdraví, není věčné. Pokud se necítíte dobře nebo máte nějaké příznaky, navštivte lékaře.","6":"Dnešní den je jako stvořený pro chvíle v kruhu rodiny.\nUspořádejte příjemné setkání a vyznejte své city každému členu rodiny.\n\nDoporučení:\n\t•\tNezapomínejte se hýčkat! Můžete začít ještě dnes.\n\t•\tPokud se Vám zdá, že Vaše projevy na sociálních sítích nikoho nezajímají, mýlíte se.\n\t•\tSpusťte živé vysílání, napište srdečný příspěvek. Uvidíte, že najdete odezvu v srdcích ostatních lidí.\n\nOblast peněz:\nDnes je den aktivních činů. Pokud máte v plánu začít něco nového, snažte se dnes udělat maximum: najděte prostor (pokud je potřeba), podepište smlouvy, začněte hledat zaměstnance atd.\nNa Vaší cestě se také objeví mnoho výhodných příležitostí, využijte je!\nMimochodem, dnešní den Vás může příjemně překvapit. Například mohou přijít nečekané platby.\n\nOblast vztahů:\nVášeň, romantika, flirtování, to všechno k dnešnímu dni patří. Připravte se.\nA pokud si už dlouho přejete dítě, dnes je vhodný okamžik k otěhotnění.\n\nOblast zdraví:\nDůkladně dbejte na své ženské či mužské zdraví, aby nedošlo k problémům s plodností."},"4":{"1":"Delegujte své úkoly, alespoň pro dnešek. Věřte, že Vaše okolí vše zvládne i bez Vaší pomoci. A co se týče nákupu potravin, cestu do obchodu lze snadno nahradit donáškou.\n\nDoporučení:\n\t•\tPokud dnes pracujete, nezůstávejte v práci nad rámec své pracovní doby. Pamatujte: všechnu práci stejně neuděláte a únava se velmi negativně odráží na vzhledu.\n\t•\tNehádejte se s muži, zejména pokud jde o Vašeho nadřízeného. A dávejte si pozor na emoce: pokud cítíte, že jsou na hranici, udělejte si dechové cvičení.\n\nOblast peněz:\nDnes se Vám naskytne mnoho příležitostí k výdělku, ale nepouštějte se do všeho najednou.\nPřistupujte k věci s rozumem, protože práce na Vašem projektu a investice do něj mohou přinést dlouho očekávané ovoce.\nDnes také můžete směle uzavírat smlouvy a obchody, kupovat a prodávat nemovitosti.\n\nOblast vztahů:\nMějte na paměti, že Vašim blízkým dnes může přijít vhod pomoc a mohou Vás chtít zatížit další prací.\nKvůli silné únavě můžete lidi příliš přímo kritizovat a dávat jim najevo nelibost.\nKromě toho mohou vzniknout konflikty a nedorozumění s otcem. Nezapomínejte se ale ovládat: nestojí za to říkat příliš mnoho a později toho litovat.\n\nOblast zdraví:\nDnes se Vám mohou připomenout chronická onemocnění. Nepřetěžujte se, jinak může Vaše zdraví selhat. Pamatujte, že nejste robot a odpočinek je velmi důležitý.\nNepřepracovávejte se, neberte na sebe cizí úkoly a odpovědnost, nezapomínejte povinnosti delegovat. Sledujte své zdraví a nepouštějte se do věcí, na které nemáte dost sil.","2":"Snažte se dnes uvolnit kontrolu ve všech oblastech života.\nPokud víte, že některé záležitosti můžete svěřit jiným lidem, udělejte to.\n\nDoporučení:\n\t•\tTo hlavní pro dnešek: nepřepracovávejte se a pamatujte, že nelze vydělat všechny peníze.\n\t•\tDnes Vás může někdo provokovat a snažit se Vás vyvést z míry. Nepouštějte se ale do konfliktů (zejména s muži).\n\nOblast peněz:\nJe to den příležitostí! Mohou se objevit různé možnosti výdělku, ale je třeba vše zvážit a rozhodnout se, kterým se budete věnovat. Nejednejte příliš zbrkle a nedělejte všechno najednou.\nPokud máte své vlastní „dítě“, například v podobě firmy, dnes je vysoká pravděpodobnost jeho růstu. Hlavní je přistupovat ke všemu s rozumem a nespěchat.\nA pokud už dlouho chcete koupit či prodat nemovitost, směle se do toho pusťte, vše proběhne úspěšně.\n\nOblast vztahů:\nDnes je velmi důležité naslouchat svému tělu a nepřepracovávat se. Jinak Vás únava může dovést ke konfliktům s okolím.\nNavíc mohou vzniknout nedorozumění s otcem nebo s dalšími členy rodiny. V takových situacích se snažte neříkat nic zbytečného, jinak toho můžete později velmi litovat.\n\nOblast zdraví:\nA znovu: nepřepracovávejte se, jinak se mohou projevit chronické nemoci. Snažte se dnes více odpočívat, práce počká.\nA ještě něco velmi důležitého: neberte na sebe cizí úkoly ani odpovědnost. A pamatujte, že není vhodné plnit úkoly, na které nemáte dostatek sil a zdrojů.","3":"Pokud si myslíte, že někdo bez Vás něco nezvládne, hluboce se mýlíte.\nPřestaňte bdít nade vším a nade všemi. Uvolněte kontrolu a konečně si odpočiňte.\n\nDoporučení:\n\t•\tPokud máte pracovní den, nezůstávejte v práci příliš dlouho. Únava se velmi negativně podepisuje jak na zdraví, tak na vzhledu.\n\t•\tPokud cítíte, že jsou Vaše emoce na hranici a každou chvíli můžete vybuchnout, udělejte si dechové cvičení.\n\nOblast peněz:\nDnes je v práci potřeba maximální pozornost a bdělost. Na tom závisí, jaké ovoce Vaše činy přinesou. Pokud už dlouho plánujete koupi či prodej bytu nebo jiné nemovitosti, začněte jednat dnes, vše dopadne dobře.\nA ještě očekávejte nové nabídky, dnes se na Vás pozvánky ke spolupráci doslova pohrnou. Nespěchejte ale s jejich přijetím, vše důkladně zvažte.\n\nOblast vztahů:\nDnes mohou Vaši blízcí a příbuzní potřebovat Vaši pomoc.\nPomozte, ale nepřetěžujte se.\nNaučte se naslouchat svému tělu: pokud cítíte únavu, snažte se nechat všeho být a odpočinout si. Jinak se to může negativně projevit na Vašich vztazích s rodinou.\n\nOblast zdraví:\nMějte se maximálně na pozoru: dnes se mohou projevit Vaše chronické nemoci. Abyste tomu předešli, nepřepracovávejte se a dbejte na své zdraví.\nA ještě něco: nehrajte roli „zachránce“, není třeba přebírat cizí úkoly a odpovědnost.","4":"Nepřetěžujte se dnes.\nPokud máte úkoly, které je možné svěřit jiným nebo odložit na pozdější den, udělejte to.\n\nDoporučení:\n\t•\tDávejte si pozor na to, co říkáte, jinak hrozí, že se s někým pohádáte.\n\t•\tNezůstávejte v práci příliš dlouho, raději si vyhraďte více času na odpočinek.\n\nOblast peněz:\nHlavní pravidlo dne: netříštěte síly. Ano, možná dnes budete mít spoustu energie a chuť udělat hromadu věcí najednou, ale není třeba se do všeho pouštět zároveň.\nPamatujte, že úspěch projektu, kterým se zabýváte, závisí také na tom, jak se k němu postavíte.\nPokud už dlouho plánujete koupit či prodat nemovitost nebo uzavřít obchod, jednejte, vše půjde jako po másle!\n\nOblast vztahů:\nHrozí, že se na někoho rozčílíte a budete se chovat hrubě. Snažte se však udržet své emoce pod kontrolou a neříkat nic zbytečného, jinak toho můžete později velmi litovat.\nTato reakce je způsobena Vaší únavou.\n\nOblast zdraví:\nMáte chronická onemocnění? Pokud ano, je třeba dbát opatrnosti a pečovat o sebe, protože hrozí, že se tyto nemoci opět projeví.\nSnažte se nepřetěžovat a věnujte více času odpočinku.","5":"Omezte svůj perfekcionismus a přestaňte vše kontrolovat.\nNěkdy je dobré přistupovat k situacím jednodušeji, život pak bude o mnoho snazší.\n\nDoporučení:\n\t•\tNehoňte se za obrovskými penězi, raději věnujte více času svému fyzickému a emocionálnímu stavu.\n\t•\tPokud cítíte, že nemáte dobrou náladu, snažte se stáhnout do ústraní, jinak hrozí, že se s někým pohádáte.\n\nOblast peněz:\nUž dlouho hledáte další zdroj příjmu? Dnes se objeví mnoho příležitostí, jak začít vydělávat více. Je ale lepší rozhodnout se pro jednu věc a vybírat velmi uváženě. Pokud máte vlastní firmu, rozhodujte se pomalu a každý plánovaný krok pečlivě promýšlejte.\n\nOblast vztahů:\nNejdůležitější je nepřepracovávat se. Jinak to může negativně ovlivnit Vaši náladu, pocit pohody a vztahy s okolím.\nHrozí, že se pohádáte s otcem, ale snažte se udržet své emoce co nejvíce pod kontrolou.\n\nOblast zdraví:\nPřestaňte pracovat tak intenzivně, jinak na sebe hromada nemocí nenechá dlouho čekat. Zaměřte veškerou svou pozornost na odpočinek a regeneraci.\nPokud cítíte, že na nějaké úkoly nemáte dostatek sil a energie, odložte je.","6":"Přestaňte se aspoň na jeden den honit za cíli.\nZastavte se, rozhlédněte se kolem sebe a vnímejte život.\nA vzpomeňte si, kdy naposledy přišel na řadu odpočinek. Pokud to bylo dávno, je nejvyšší čas to změnit.\n\nDoporučení:\n\t•\tNezůstávejte v práci příliš dlouho. Pamatujte: příliš mnoho práce může vést k vyhoření.\n\t•\tJakmile pocítíte blížící se agresi, začněte s dechovými cvičeními.\n\nOblast peněz:\nPamatujte: jaká bude Vaše dnešní práce, takových výsledků dosáhnete. Proto se nebojte a jednejte rozhodně!\nTaké je možné, že dostanete několik výhodných pracovních nabídek. Nespěchejte však s jejich přijetím a vše pečlivě promyslete.\n\nOblast vztahů:\nVaši příbuzní a blízcí budou dnes potřebovat Vaši pomoc. Udělejte, co je ve Vašich silách, ale ne na úkor sebe.\nSnažte se dnes uvolnit a dopřát si odpočinek. Jinak budete mít špatnou náladu, což může ovlivnit vztahy s Vašimi blízkými.\n\nOblast zdraví:\nVaším hlavním úkolem je dnes pečovat o sebe a své zdraví. Pokud k němu budete přistupovat povrchně, hrozí onemocnění, mějte to na paměti.\nA ano, nezapomeňte, že nikoho nemusíte zachraňovat! Nepřebírejte cizí odpovědnost."},"5":{"1":"Dnešek je vynikající den pro trénink Vašeho mozku. Proto se uvolněte, vyberte si knihu, kterou jste si dlouho chtěli přečíst, nebo luštěte křížovky či rébusy.\nA pokud máte partnera, můžete si něco zahrát společně.\n\nDoporučení:\n\t•\tPromluvte si s otcem, nebo ještě lépe, strávte s ním čas. Zapomenete tak na všechny nepříjemnosti a vzájemné křivdy. Otcova podpora pro Vás bude dnes velmi důležitá, proto se snažte uznat jeho autoritu.\n\t•\tNaslouchejte názorům okolí, i když se neshodují s Vašimi.\n\nOblast financí:\nVe finanční oblasti to dnes bude dobrý den. Vaše práce bude řádně oceněna a nejasné situace se vyřeší, a to spravedlivě.\nNezapomeňte věnovat čas svému duchovnímu rozvoji, pomůže Vám načerpat sílu a energii k dosahování nových cílů.\n\nOblast vztahů:\nTento den je ideální pro seznamování, komunikaci a novou společnost. Na nové lidi ale nemějte přehnané nároky.\nMůžete najít svého duchovního rádce nebo učitele. Pokud Vás někdo pozve na cesty (a to se může stát), rozhodně řekněte: „ANO“.\nTaké udržujte dobré vztahy s otcem a věnujte mu dnes čas. A za žádných okolností se nehádejte s muži.\n\nOblast zdraví:\nDnes pečlivě sledujte své zdraví. Vaše tělo je Váš chrám. Pokud jíte fast food, snažte se mu vyhnout a stravovat se zdravě.\nA ještě si sestavte denní rozvrh a držte se ho.","2":"Je čas rozhýbat Váš mozek! Pokud se málokdy pouštíte do hádanek, hlavolamů, křížovek a rébusů, dnes je na to ten pravý čas.\n\nDoporučení:\n\t•\tPřijměte fakt, že se názory okolí nemusí vždy shodovat s Vašimi. Vaším úkolem je naučit se naslouchat tomu, co Vám ostatní říkají.\n\t•\tPokud je to možné, strávte čas s otcem. Dnes budete jeho podporu potřebovat více než kdy jindy.\n\nOblast financí:\nDen slibuje úspěch. Vaše práce bude spravedlivě oceněna a dostanete pěknou finanční odměnu.\nNezapomínejte ale věnovat čas duchovnímu rozvoji. Načerpáte tak energii a sílu k dosahování stále nových cílů.\n\nOblast vztahů:\nPokud už dlouho toužíte potkat partnera nebo najít nové přátele, je dnešek ten pravý čas! Mimochodem, díky těmto setkáním můžete najít i svého duchovního rádce.\nDnes je také velmi důležité udržovat dobré vztahy s otcem. Snažte se mu věnovat čas a promluvit si s ním.\n\nOblast zdraví:\nDnes věnujte maximální pozornost svému zdraví. Snažte se jíst zdravě a sledujte svou váhu. Pamatujte, že nadváha je příčinou mnoha nemocí.","3":"Pokud se už dlouho chystáte přečíst nějakou knihu, přestaňte váhat.\nVezměte ji do ruky, kupte si ji nebo stáhněte a příjemně strávte den či večer.\nA pokud jste ve vztahu, můžete si s partnerem naplánovat společnou aktivitu.\n\nDoporučení:\n\t•\tI když stále nedokážete uznat autoritu svého otce, snažte se o to. Uvidíte, jak se začne řešit mnoho Vašich problémů. Setkejte se s ním, a pokud to nepůjde, zavolejte mu a upřímně si s ním promluvte.\n\t•\tNaučte se naslouchat tomu, co říkají ostatní. Neignorujte jejich názory.\n\nOblast financí:\nS financemi bude dnes vše v pořádku. Veškerá Vaše snaha bude řádně odměněna.\nNezapomínejte ale, že je třeba věnovat čas duchovnu: jen tak získáte energii pro rozvoj a další úspěchy.\n\nOblast vztahů:\nTento den je ideální pro navazování nových kontaktů. Můžete tak poznat lidi, kteří jsou Vám duchovně blízcí, a dokonce i někoho, kdo se v budoucnu stane Vaším učitelem.\nA ještě se snažte strávit čas s otcem, Váš vztah se tím upevní. Pokud otce nemáte nebo ho neznáte, spojte se s ním v myšlenkách.\nA ano, dnes se rozhodně nepouštějte do konfliktů s muži.\n\nOblast zdraví:\nPamatujte, že Vaše tělo je Váš chrám. Proto je třeba se o něj pečlivě starat.\nPokud Vás něco trápí, neodkládejte to a nechte se vyšetřit u lékaře. A každý den si sestavte plán a držte se ho.","4":"Nezapomínejte pravidelně trénovat svůj mozek.\nMůžete luštit sudoku nebo hádanky.\n\nDoporučení:\n\t•\tNaučte se přijímat názory okolí, i když s nimi nesouhlasíte.\n\t•\tPokud máte s otcem složitý vztah, zkuste si s ním upřímně promluvit. Uvidíte, že Vás to sblíží.\n\nOblast financí:\nNebojte se o peníze, dnes budou Vaše finance stabilní. Možná dostanete nečekanou prémii.\nNezaměřujte se však pouze na materiální věci a věnujte pozornost také duchovnímu rozvoji. Duchovní praxe, které se dnes budete věnovat, Vám pomůže růst ve všech oblastech.\n\nOblast vztahů:\nOtevřete se novým známostem, buďte aktivnější! Nejenže Vás to nabije energií, ale můžete také potkat lásku, pokud ji zatím nemáte.\nKromě toho se ve Vašem životě možná objeví někdo, kdo se stane Vaším učitelem nebo duchovním rádcem.\nDnes je obzvlášť důležité strávit čas s otcem nebo si s ním popovídat.\n\nOblast zdraví:\nDnes je obzvlášť důležité jíst zdravě. Proto řekněte „ne“ nezdravému jídlu.\nA snažte se každé ráno sestavit plán na den a držet se ho.","5":"Čtěte více, učte se básně, řešte kvízy, aby Váš mozek aktivně pracoval.\nTo bude to nejlepší, co dnes můžete udělat.\n\nDoporučení:\n\t•\tNení třeba se rozčilovat, pokud se něčí názor liší od Vašeho.\n\t•\tNepodceňujte obrovskou roli otce ve Vašem životě. Jeho podpora Vám pomůže získat sílu jít dál.\n\nOblast financí:\nDnešní den bude mimořádně úspěšný! V práci Vás ocení a zasloužíte si to jako nikdo jiný. Nepodceňujte své úspěchy.\nVěnujte čas duchovnu, pomůže Vám to dosahovat stále lepších výsledků.\n\nOblast vztahů:\nPokud už dlouho hledáte duchovního rádce, možná se s ním dnes setkáte.\nA ano, pokud máte s otcem složitý vztah, udělejte první krok a pokuste se ho napravit.\n\nOblast zdraví:\nZdraví je nejdůležitější! Proto ho pečlivě sledujte.\nA také se snažte jíst vyváženě a vynechat fast food.","6":"Pokud máte partnera, zajděte si do restaurace, projděte se nebo si zasportujte.\nV podstatě dělejte cokoliv, hlavně společně.\n\nDoporučení:\n\t•\tNeignorujte slova okolí, mohou pro Vás být velmi důležitá.\n\t•\tPokud se s otcem sblížíte, většina Vašich problémů se vyřeší, uvidíte.\n\nOblast financí:\nUž máte za sebou slušné úspěchy, ale nezastavujte se! Stanovte si cíle, jděte jen vpřed a uskutečňujte to, co si přejete. Duchovno Vám v tom pomůže.\n\nOblast vztahů:\nNeuzavírejte se, seznamujte se s novými lidmi, navazujte nové kontakty. Můžete tak potkat nejen skvělé přátele nebo lásku, ale také duchovního rádce.\nNavštivte svého otce, napište mu nebo zavolejte a upřímně si s ním promluvte. Ještě více Vás to sblíží. Pokud otce nemáte, napište na papír vše, co k němu cítíte.\n\nOblast zdraví:\nNezapomeňte navštívit lékaře, pokud cítíte, že něco se zdravím není v pořádku.\nA sledujte svůj zdravotní stav, ať můžete případným potížím včas předejít."},"6":{"1":"Tento den je jako stvořený pro změnu vzhledu. Pokud tedy máte možnost, vydejte se do salonu krásy a prožijte den v lásce a harmonii se sebou.\n\nDoporučení:\n\t•\tUdělejte si radost: kupte si poukaz do spa, zajděte si na focení.\n\t•\tZařiďte si romantické rande s partnerem, dejte si navzájem lásku, pozornost a něhu.\n\nOblast financí:\nNikdo z nás není dokonalý. Přiznejte si to a dovolte si dělat v práci chyby. Nemějte na sebe přehnané nároky a tolik se nekritizujte. A dnes v okolí nevyvolávejte negativitu a ani jí nepodléhejte.\nTaké nezapomínejte naslouchat svému vnitřnímu hlasu, to je velmi důležité.\nPokud vlastníte firmu, odměňte své podřízené laskavým slovem nebo pěknou prémií. A pokud jste v podřízeném postavení, vyzařujte pozitivitu, navrhněte zajímavé projekty nebo prostě zorganizujte odpočinek pro celý kolektiv, například v přírodě.\n\nOblast vztahů:\nDnes Vás čeká nový pocit: láska.\nNejsou vyloučeny nové známosti, proto neotálejte, domlouvejte si schůzky a choďte na rande. Hlavně se nedostaňte do milostného trojúhelníku! Dávejte proto pozor už od začátku, nenechte se okouzlit pouze krásnými slovy a všímejte si činů.\nPokud už jste ve vztahu, je důležité uznat, že na tomto světě ideál neexistuje, a proto není třeba do partnera zbytečně rýpat kvůli drobnostem. Dívejte se na svět realisticky, a ne přes růžové brýle, jinak můžete zažít zklamání v lásce. Pamatujte, že od lásky k nenávisti je jen krok.\nA také nebuďte závislí na názorech okolí a nestavte na odiv dokonalost svého vztahu.\n\nOblast zdraví:\nDnes se může objevit nervové zhroucení, deprese, vnitřní nepohoda či migréna. Velmi pravděpodobně také dostanete chuť zamyslet se nad svou postavou a začít držet dietu.\nIdeální je vyrazit do spa nebo si posedět v masážním křesle. Dnes je důležité být v harmonii, jak v těle, tak v duši. Hlavně nepodléhejte pokušením a nepropadejte závislostem.\nPečlivě sledujte své zdraví: mohou se objevit alergie a obyčejné nachlazení může skončit angínou.\nDnes je tu také šance na těhotenství nebo na to, že se o něm dozvíte.","2":"Toužíte už dlouho po změně vzhledu? Odvažte se. Tento den se k tomu skvěle hodí.\n\nDoporučení:\n\t•\tNešetřete peníze, dopřejte si radost. Můžete si zaplatit nějakou službu nebo si koupit věc, která Vás potěší.\n\t•\tPokud máte partnera, zahrňte ho láskou a něhou.\n\nOblast financí:\nOdložte přehnaný perfekcionismus a dovolte si konečně dělat chyby. Přiznejte si, že chyby v práci nejsou tak děsivé, jak se občas zdají.\nDnes Vás může někdo provokovat k negativitě či konfliktům.\nHlavně tomu nepodléhejte a ani Vy nikoho neprovokujte.\nPokud vlastníte firmu a máte tým, pracujte na jeho soudržnosti. A pokud jste v zaměstnání, snažte se co nejvíce zlepšit vztahy s kolegy.\n\nOblast vztahů:\nPokud zatím partnera nemáte, myslete na to, že Vaše láska může být velmi blízko. Aktivně se dnes seznamujte a choďte na rande! Hezkým slovům ale nepřikládejte příliš velkou váhu a sledujte činy.\nA pokud už partnera máte, pamatujte: není třeba zbytečně rýpat kvůli drobnostem, každý má své nedostatky. Dívejte se na svět střízlivě, a ne přes růžové brýle, jinak hrozí zklamání.\n\nOblast zdraví:\nVěnujte dnes pozornost svému zdraví a nepřetěžujte se. Jinak hrozí nervové zhroucení, alergie nebo nachlazení a mohou se objevit i bolesti hlavy.\nSnažte se více odpočívat a být v harmonii, jak v těle, tak v duši. Hlavně nepodléhejte pokušením, kterých bude dost.\nDnes je také velmi pravděpodobné těhotenství nebo to, že se o něm dozvíte.","3":"Věnujte čas sobě a své náladě. Pokud si přejete změnit image nebo účes, udělejte to. Budete pak mít sami sebe ještě raději.\n\nDoporučení:\n\t•\tDnes se můžete vydat do spa, do bazénu, na focení, zkrátka tam, kam se Vám opravdu chce. Prospěje Vám to.\n\t•\tPokud máte partnera, strávte s ním čas a ukažte mu, jak je pro Vás důležitý.\n\nOblast financí:\nKaždý z nás má své nedostatky a je načase to uznat. Nekritizujte se příliš a pochopte, že dělat něco špatně je normální. Neberte některé záležitosti tak vážně, i Vy máte právo na chybu.\nDnes se nezapojujte do konfliktů s okolím a snažte se nevšímat si jeho negativity.\nA vězte, že Vaše intuice Vám vždy ukáže, kterým směrem jít, jen jí důvěřujte.\nTaké vyzařujte pozitivitu a radost a snažte se zlepšovat vztahy s těmi, s nimiž každý den pracujete.\n\nOblast vztahů:\nPokud jste ve vztahu, snažte se dnes s partnerem více a upřímněji mluvit a neodsuzujte ho za jeho myšlenky či činy. Pochopte, že ideální lidé neexistují.\nA pokud zatím partnera nemáte, choďte aktivně na rande. Hlavně dávejte pozor a vyhněte se milostnému trojúhelníku.\nA ano, pamatujte: předvádět na veřejnosti dokonalý vztah se nevyplácí. Záviset na názorech společnosti je špatný nápad.\n\nOblast zdraví:\nTento den může být náročný, proto věnujte pozornost svému zdraví. Nepřetěžujte se, mohlo by to zhoršit Váš stav a vést až k nervovému zhroucení, migrénám apod.\nTaké Vás dnes čeká mnoho pokušení a Vaším úkolem je nepodlehnout jim.\nPokud máte možnost, vydejte se na masáž, uvolněte se a nechte napětí za sebou.\nA pokud už dlouho toužíte po dítěti, je tu dnes šance na těhotenství nebo na to, že se o něm dozvíte.","4":"Dnes je nejvhodnější čas pro zásadní změny!\nZměně image i obnově šatníku bude tento den maximálně přát.\n\nDoporučení:\n\t•\tJe to skvělý den na uvolňující masáž.\n\t•\tPokud Vás někdo pozve na rande, neodmítejte! Bude to velmi srdečné setkání.\n\nOblast financí:\nNemá smysl idealizovat vše a všechny. Každý člověk dělá chyby a není na tom nic špatného. Přestaňte mít na sebe přehnané nároky a dovolte si chybovat.\nPokud máte firmu, zamyslete se nad tím, zda svým zaměstnancům nedáte prémie. Ještě více je to motivuje.\n\nOblast vztahů:\nPokud zatím nemáte partnera, klidně choďte na rande a nebojte se seznamovat. U nových známých ale buďte pozorní: nenechte se svést krásnými slovy a sledujte jejich činy.\nA pokud partnera máte, přestaňte ho přehnaně kritizovat. Každý má své nedostatky, a když někoho milujete, musíte ho umět přijmout (samozřejmě pokud jde o drobnosti).\n\nOblast zdraví:\nPečlivě sledujte své emoční rozpoložení, je tu riziko nervového zhroucení.\nSnažte se více odpočívat: vyspěte se, jděte na masáž nebo si prostě lehněte. A oblékejte se tepleji, jinak se můžete nachladit.\nA pokud už si dlouho přejete děti, je tu dnes šance na těhotenství, nepropásněte ji.","5":"Věnujte pozornost svému vzhledu. Pokud cítíte, že se Vám na něm něco nelíbí, začněte to měnit.\n\nDoporučení:\n\t•\tDnes rozhodně nemá smysl šetřit. Utrácejte peníze za věci, které Vás určitě potěší.\n\t•\tVěnujte zvláštní pozornost partnerovi (pokud ho máte). Posílí to Vaše pouto.\n\nOblast financí:\nJe možné, že se s Vámi někdo z okolí pokusí pohádat nebo Vás začne provokovat. Snažte se tomu nevěnovat pozornost a nezapojovat se do hádek.\nPokud máte svůj tým, je třeba s ním úzce spolupracovat. Můžete uspořádat školení zaměřené na posílení soudržnosti nebo společně strávit čas v neformální atmosféře.\n\nOblast vztahů:\nNevěřte příliš „sladkým“ slovům svého protějšku.\nJinak to může vést k vážným chybám v osobním životě.\nA snažte se dívat na život realisticky: ideální lidé neexistují. Ať už je Váš partner jakýkoli, bude mít své nedostatky. Proto si o vztazích nedělejte iluze.\n\nOblast zdraví:\nHlavní dnes je nepřetěžovat se, jinak si můžete přivodit celou řadu nemocí.\nPokud se necítíte dobře, odložte všechny záležitosti a věnujte čas odpočinku.\nA ano, dnes může přijít velmi mnoho pokušení a svodů. Nenechte se jimi unést, nic dobrého z toho nevzejde.","6":"Abyste měli sami sebe ještě raději, někdy stačí jen změnit účes. Pokud po tom už dlouho toužíte, pusťte se do toho.\n\nDoporučení:\n\t•\tPokud už dlouho toužíte po skvělém focení, je nejvhodnější čas si ho dopřát. Velmi Vás to naplní.\n\t•\tNeuzavírejte se do sebe. Pokud máte partnera, věnujte mu veškerou pozornost a péči.\n\nOblast financí:\nPlňte dnešní úkoly postupně a nechtějte od sebe více, než kolik zvládnete. Je načase uznat, že jsme všichni jen lidé a každý z nás má své slabé stránky. Můžete projevit slabost a není na tom nic špatného.\nDnes rozhodně naslouchejte svému vnitřnímu hlasu, ten Vám v důležité situaci ukáže správnou cestu.\n\nOblast vztahů:\nJak často si s partnerem upřímně povídáte?\nPokud se to stává jen zřídka, promluvte si s ním dnes. Uvidíte, že Vás to sblíží.\nA pokud nejste ve vztahu a někdo Vás pozve na rande, řekněte ano. Hlavně se nezaplétejte s neupřímnými lidmi.\n\nOblast zdraví:\nNezůstávejte příliš dlouho v práci, jinak se to může negativně podepsat na Vašem zdraví. Mohou se objevit bolesti hlavy, zhoršení nálady atd.\nPokud máte čas a možnost, objednejte se na spa procedury, pomohou Vám uvolnit napětí nahromaděné v těle.\nPro Vás a Vašeho partnera je tu dnes také šance na těhotenství nebo na to, že se o něm dozvíte."},"7":{"1":"Ve všech situacích dnes naslouchejte své intuici! Díky ní odhalíte jakoukoliv lež.\nNa silnici jezděte opatrně a nezapomínejte dodržovat pravidla silničního provozu.\nDnes je celkově skvělý den pro cestování nebo přestěhování do jiné země. Buďte neustále v pohybu, na cestách, a za žádných okolností nepijte alkohol.\n\nDoporučení:\n\t•\tSepište si seznam úkolů na den.\n\t•\tVěnujte se sportu, zatančete si, projeďte se na kole, zaběhejte si.\n\t•\tStřídejte aktivitu a odpočinek, učte se uvolňovat mysl i tělo.\n\t•\tNaslouchejte sobě a více důvěřujte svým pocitům.\n\t•\tPřekonejte pasivitu a lenost.\n\t•\tMeditujte pro zklidnění mysli a věnujte se duchovním praktikám.\n\t•\tOdpočívejte a cestujte.\n\nOblast financí:\nProjevte dnes rozhodnost a sebevědomí, ale nepouštějte se do extrémů, jinak to může skončit zbytečným hrdinstvím. Konečně si přiznejte, že o místo na slunci není třeba bojovat. Důležité je také soustředit se na své cíle, zachovat ostražitost a nezapomínat na dochvilnost.\nJednejte rychle a rozhodně a nad nabídkami, které Vám přinesou prospěch a užitek, dlouho neváhejte.\nSnažte se ale vyhnout nadměrnému pracovnímu nasazení a pracujte podle stanoveného plánu. Je velmi důležité, aby Vám zbyly síly na další velké cíle.\n\nOblast vztahů:\nPokud jste ve vztahu, nedělejte dnes unáhlené závěry. S důležitými rozhodnutími nespěchejte a netlačte do nich ani partnera.\nKvůli nedostatku času se dnes také můžete partnerovi vzdálit nebo může komunikace mezi Vámi váznout. Nejlepším řešením bude odjet spolu někam na konec světa.\nA pokud zatím ve vztahu nejste, hledání partnera neuspěchejte a nevybírejte hned prvního, kdo projeví zájem. Zachovejte si zdrženlivost.\n\nOblast zdraví:\nDbejte dnes na své stravování i na to, jak mluvíte, a zřekněte se škodlivých návyků.\nBylo by skvělé pořídit si roční permanentku do posilovny a začít se věnovat sportu.\nMějte se na pozoru: dnes se mohou objevit problémy s klouby, zhoršit bolesti páteře nebo Vás může začít bolet zub.","2":"Dnes je skvělý den pro cestování. Nemusí to být nutně daleká cesta, můžete se jednoduše vydat na krátký výlet za město a hned se budete cítit lépe.\nNa silnicích jezděte opatrně, ať se nedostanete do nepříjemné situace.\nVáš vnitřní hlas Vám bude napovídat, co je třeba dělat a co ne. Neignorujte ho.\n\nDoporučení:\n\t•\tSepište si plán na den a držte se ho.\n\t•\tNelenošte: věnujte se sportu nebo jiným fyzickým aktivitám.\n\t•\tPokud cítíte úzkost či napětí, věnujte se meditaci.\n\t•\tSnažte se naučit uvolňovat svou mysl (pomocí meditací a praktik) i své tělo.\n\nOblast financí:\nNejdůležitější dnes je nepouštět se do extrémů. Nemusíte nic dobývat, nechte věci plynout svým tempem. Veškerou pozornost věnujte svým cílům a krok za krokem jich dosahujte.\nPokud se Vám naskytne výhodná příležitost, nerozmýšlejte nad ní příliš dlouho. Zvažte všechna „pro“ a „proti“.\nTaké se nepřetěžujte: neprodlužujte si pracovní dobu, jinak Vám nezbudou síly na další velké cíle.\n\nOblast vztahů:\nPokud jste bez partnera, nespěchejte a neupínejte se k prvnímu, kdo Vám projeví sympatie. Dnešní den není pro budování vztahů ideální.\nA pokud partnera máte, nedělejte unáhlené závěry, ať se dnes stane cokoli. Ve vztahu mohou nastat komplikace, ale snažte se projevit moudrost a pochopení.\n\nOblast zdraví:\nDnes je velmi důležité začít se zbavovat škodlivých návyků. Veškerou pozornost věnujte také svému zdraví: bylo by skvělé pořídit si permanentku do posilovny a začít se věnovat sportu.","3":"Tento den je mimořádně příznivý pro cesty a stěhování, a to dokonce i do jiné země.\nPokud budete na cestách, dbejte opatrnosti. Dodržujte pravidla silničního provozu a nejezděte příliš rychle.\nA pokud potřebujete učinit důležité rozhodnutí, naslouchejte svému vnitřnímu hlasu.\n\nDoporučení:\n\t•\tVěnujte se duchovním praktikám.\n\t•\tNepřetěžujte se, snažte se více odpočívat.\n\t•\tJděte si zatančit, projeďte se na kole nebo si vymyslete jinou příjemnou aktivitu.\n\t•\tPokud máte možnost, vydejte se na cestu.\n\nOblast financí:\nNěkterým událostem v práci dnes nepřikládejte přílišný význam a snažte se nepřetěžovat, jinak hrozí, že nebudete mít síly ani energii k dosažení svých cílů.\nPřestaňte s hrdinstvím, soustřeďte se na to, co je třeba udělat, a začněte jednat. Pokud dostanete výhodnou nabídku, nerozvažujte nad ní příliš dlouho, je to den rychlých rozhodnutí.\n\nOblast vztahů:\nPokud máte partnera, neklaďte na něj příliš vysoké nároky a důležitá rozhodnutí o Vašem vztahu zatím odložte.\nJestliže ho skutečně milujete, věnujte dnes veškerou svou pozornost rozvoji a prohloubení vztahu.\nA pokud jste zatím bez partnera, s hledáním nových známostí nespěchejte a zachovejte si zdrženlivost. Dnes není nejlepší čas na začátek nového vztahu.\n\nOblast zdraví:\nPokud se zatím nevěnujete sportu, začněte s ním dnes, osvojte si zdravé návyky a dbejte na své stravování.\nDnes se také mohou objevit problémy, jako jsou bolesti zubů, kloubů či krku, proto je začněte řešit při prvním náznaku nepohodlí.","4":"Vaše intuice Vás dnes nezklame. Ihned Vám pomůže odhalit neupřímné lidi.\nA pokud se rozhodujete, zda se dnes vydat na cestu, či nikoli, pak jednoznačně ano! Hlavní je jezdit po silnicích opatrně.\n\nDoporučení:\n\t•\tNelenošte, buďte neustále v pohybu;\n\t•\tZačněte den cvičením, dodá Vám energii na celý den;\n\t•\tStřídejte aktivitu a odpočinek, učte se uvolňovat mysl i tělo;\n\t•\tPokud se nemůžete zbavit úzkosti, věnujte se duchovním praktikám.\n\nOblast financí:\nDnes je třeba aktivně směřovat k cíli, který je pro Vás nyní nejdůležitější. Hlavně neváhejte a projevte více rozhodnosti! Uvidíte, že Vám to pomůže rychleji dosáhnout požadovaného výsledku.\nZároveň se ale snažte nepřetěžovat, jinak nebudete mít síly prorazit svůj finanční strop.\n\nOblast vztahů:\nJe dost možné, že dojde k hádce s partnerem. Aby se tak nestalo, snažte se nebrat si vše příliš osobně. Raději mu připravte překvapení a strávte čas jen ve dvou. Pokud zatím nikoho nemáte, uvolněte se. Dnes není ten den, kdy je dobré vrhat se do aktivního hledání.\n\nOblast zdraví:\nObzvlášť pečlivě dbejte na své stravování. Pamatujte: jsme to, co jíme.\nPokud nesportujete, zamyslete se nad tím, zda nezačít, ať své tělo udržíte v kondici a cítíte se lépe.\nDnes Vás také může začít zlobit zub. Neotálejte a ihned se objednejte k lékaři.","5":"Už dlouho Vás láká někam vyrazit? Sbalte si věci a vydejte se alespoň na krátkou cestu, velmi Vás to nabije energií.\nA pokud sedíte za volantem, nenechte se na silnicích rozptylovat a dodržujte pravidla silničního provozu.\n\nDoporučení:\n\t•\tZvykněte si sestavovat plán dne už předchozí večer;\n\t•\tNaslouchejte svému vnitřnímu hlasu, poradí Vám, jak postupovat v různých situacích;\n\t•\tRáno si dopřejte meditaci a věnujte se oblíbeným duchovním praktikám;\n\t•\tDnes se rozhodně nevyplatí lenošit, buďte maximálně aktivní.\n\nOblast financí:\nNic neuspěchejte. Všechno se děje tak, jak má, a v ten správný čas.\nRozepište si jasné kroky na cestě ke svému cíli a začněte je realizovat.\nDnes Vám také mohou přicházet lákavé nabídky, nerozmýšlejte nad nimi příliš dlouho.\n\nOblast vztahů:\nS budováním vztahů nespěchejte a dnes se tím příliš netrapte.\nA pokud jste ve vztahu, snažte se v rozhovoru svého partnera pochopit a projevit moudrost.\n\nOblast zdraví:\nJe čas zbavit se škodlivých návyků! Začněte se věnovat sportu. Není nutné kupovat si permanentku do posilovny, cvičit můžete i doma. Hlavní je nelenošit.","6":"Pokud plánujete stěhování, začněte už dnes balit věci. A pokud potřebujete učinit nějaké rozhodnutí, řiďte se hlasem své intuice.\n\nDoporučení:\n\t•\tPonořte se do duchovna, uvidíte, jak výrazně se Váš život změní;\n\t•\tNezdržujte se v práci, snažte se více odpočívat;\n\t•\tJakákoliv fyzická aktivita je dnes vítaná, vyberte si tu, která Vám nejvíce vyhovuje;\n\t•\tJakékoliv cestování, i kdyby jen za město, Vám přinese maximální užitek.\n\nOblast financí:\nVeškerou pozornost zaměřte na úkoly, které je třeba dnes splnit. Pokud to bude obtížné, rozdělte si úkol na několik menších. Uvidíte, že to tak půjde mnohem snadněji a rychleji.\nA pokud Vám přijde skvělá nabídka, rozhodněte se rychle. Neváhejte, bude to správné rozhodnutí.\n\nOblast vztahů:\nPokud máte partnera a vidíte s ním šťastnou společnou budoucnost, začněte na vztahu pracovat: zamyslete se nad tím, co by ho mohlo učinit ještě harmoničtějším.\nA pokud zatím nikoho takového nemáte, nespěchejte s domlouváním schůzek. Všechno má svůj čas.\n\nOblast zdraví:\nZačněte den s novými návyky: přečtěte si něco z knihy, věnujte se sportu, vypijte sklenici teplé vody s citronem apod.\nPokud Vás začnou trápit bolesti kloubů nebo krku, ihned se objednejte k lékaři a vyšetření neodkládejte."},"8":{"1":"Dnes mohou vyjít najevo některé podrobnosti starých tajemství. Riziko podvodu je velmi vysoké, proto se mějte na pozoru.\n\nKromě toho můžete mít dnes pocit, že se s Vámi zacházelo nespravedlivě, nebo zatoužit někoho odsoudit. Jakýchkoli soudů se ale vzdejte. Pamatujte, že ve vesmíru platí zákon rovnováhy: nic není ani špatné, ani dobré.\n\nV práci Vám mohou nabídnout povýšení nebo udělit prémii. Dnes je celkově skvělý den pro založení podnikání, otevření bankovního účtu nebo nástup do oficiálního zaměstnání.\n\nPokud na tento den připadne soudní rozhodnutí, čekejte, že bude ve Váš prospěch. A nakonec pamatujte na karmu: dělejte dobro a ono se k Vám vrátí.\n\nDoporučení:\n\n\t•\tRozepište si své plány na příští týden.\n\t•\tSledujte své myšlenky a úmysly, zvažujte a posuzujte důsledky svých činů.\n\t•\tJednejte čestně v každé situaci. Spravedlnost je nade vše! Nepodléhejte pokušením a dodržujte všechna pravidla.\n\t•\tVěnujte čas finanční gramotnosti, nepromrhávejte peníze a naplánujte si výdaje na aktuální měsíc.\n\t•\tZahrajte si strategické deskové hry, ve kterých je třeba myslet dopředu.\n\t•\tNevměšujte se bez nutnosti do sporů a rozepří.\n\nOblast financí:\nDnes je třeba začít budovat svou autoritu a nedovolit ostatním, aby Vás využívali.\n\nNepoužívejte svou sílu a moc na úkor ostatních. Je důležité jednat čestně a otevřeně, začít žít podle pravidel a dodržovat je.\n\nBylo by skvělé přihlásit se dnes na kurzy rozvoje finančního myšlení. Je to také nejvhodnější den k založení podnikání nebo k jeho oficiální registraci.\nOblast vztahů:\nPokud jste ve vztahu, je na čase dát mu oficiální podobu.\nDnes také nešetřete na sobě a na svých přáních.\nJe to doba změn. Važte si svého času i času svého partnera. A pamatujte, že spolehlivost, čestnost a otevřenost jsou zárukou úspěšných vztahů.\nPokud zatím nejste ve vztahu, je to skvělý den pro sebereflexi a ujasnění priorit.\nOblast zdraví:\nDnes ovládejte své emoce, nepropadejte sebemrskačství a pusťte z hlavy negativní myšlenky. Jinak to může vést k oslabení imunity nebo ke střevním potížím.\nNení také dobré trávit příliš mnoho času u počítače nebo telefonu, může to vyvolat problémy se zrakem.","2":"Dnes se ve Vašem okolí mohou vyskytnout situace, kdy budete mít chuť někoho odsoudit. Nedělejte to, ať si nepřivoláte negativitu.\nVaše úsilí může být dnes odměněno: možná Vám nabídnou povýšení nebo vyplatí prémii.\nPokud máte dnes naplánované nějaké soudní řízení, je velmi pravděpodobné, že se vše rozhodne ve Váš prospěch.\n\nDoporučení:\n\t•\tZaměřte se na své finance: začněte si zapisovat příjmy a výdaje. Pomůže Vám to lépe hospodařit.\n\t•\tVečer strávte s přáteli, zahrajte si strategické deskové hry.\n\t•\tPečlivě sledujte své myšlenky a úmysly, analyzujte je.\n\t•\tNikoho nepodvádějte, dodržujte zákony a nenechte se svést pokušením (a ta dnes přijdou).\n\t•\tNevměšujte se do konfliktů, zejména pokud se Vás netýkají.\n\nOblast financí:\nDnes je velmi důležité jednat čestně a žít podle pravidel, podle zákona. Nedovolte ostatním, aby Vás využívali, a budujte svou autoritu.\nPokud už dlouho chcete začít podnikat, dnes je na to nejvhodnější čas. Předtím ale zapracujte na své finanční gramotnosti, ať peníze správně investujete.\n\nOblast vztahů:\nPokud máte partnera, je na čase zamyslet se nad tím, jak dát svému vztahu oficiální podobu.\nA pamatujte, že důvěra, čestnost a otevřenost ho ještě více posílí.\nPokud jste zatím bez partnera, dnes je nejlepší den na sebereflexi a na ujasnění životních priorit.\n\nOblast zdraví:\nPokud se Vám v hlavě neustále vracejí negativní myšlenky, pokuste se jich dnes zbavit. Jinak Vám hrozí zdravotní problémy.\nOmezte také čas, který trávíte u počítače a telefonu, protože zrak je důležitější.","3":"Dnes bude dobrý den, hlavní je držet se doporučení.\nMožná vyjdou najevo podrobnosti situací, které se odehrály v minulosti.\nLidé z Vašeho okolí Vás mohou oklamat, proto zachovejte ostražitost.\nMožná se Vám zdá, že k Vám celý svět a lidé nejsou spravedliví. Nepropadejte ale negativitě a rozhodně se nepouštějte do pomsty.\nPamatujte na zákon rovnováhy ve vesmíru.\nDobré zprávy: mohou Vám nečekaně přijít peníze (například prémie) a je možný i kariérní postup.\nDnes také můžete klidně začít podnikat: bude se Vám dařit, pokud budete pamatovat na karmu.\nDoporučení:\n\t•\tSepište si své příjmy a výdaje na tento měsíc.\n\t•\tNaplánujte si celý následující týden.\n\t•\tJednejte dnes v každé situaci čestně a spravedlivě.\n\t•\tNevměšujte se do potyček a konfliktů, snažte se jim co nejvíce vyhnout.\nOblast financí:\nPamatujte: všechny peníze světa vydělat nejde. Proto nemá smysl pracovat ve dne v noci, raději se starejte o sebe a své zdraví.\nNenechte dnes ostatní, aby s Vámi manipulovali, a budujte svou autoritu. Nepoužívejte k tomu ale sílu.\nPokud cítíte, že Vaše finanční myšlení pokulhává, dnes je nejvhodnější čas přihlásit se na kurzy. A potom můžete klidně začít podnikat.\nOblast vztahů:\nDnes je velmi důležité nešetřit na sobě. Pamatujte, že jste nejdůležitější osobou ve svém životě, a snažte se plnit si svá materiální přání.\nNastal čas změn, a ty by měly být pouze k lepšímu, a to jak ve vztahu k sobě, tak ve vztahu s partnerem.\nPokud Váš vztah stále nemá oficiální podobu, je na čase to vážně zvážit.\nA pokud jste zatím bez partnera, s navazováním vztahů nespěchejte, dnes je nejlepší čas na sebereflexi.\nOblast zdraví:\nHlavní dnes je nepropadat sebemrskačství. Nesoustřeďte se na negativní věci, jinak si můžete přivodit nemoc.\nA neseďte příliš dlouho u počítače nebo telefonu, může Vám to zhoršit zrak.","4":"Dnes je opravdu skvělý den! Pokud v práci dlouhodobě ukazujete své schopnosti, může přijít povýšení nebo solidní prémie.\nHrozí také, že Vás dnes někdo oklame, proto se mějte na pozoru a nevěřte všemu, co lidé kolem Vás říkají.\nA pokud už dlouho toužíte spustit svůj projekt či podnikání nebo získat novou práci, pusťte se do toho, vše se podaří!\nA pamatujte na zákon karmy: čiňte dobro a ono se k Vám vrátí.\nDoporučení:\n\t•\tNež cokoli řeknete, dobře si to promyslete.\n\t•\tDodržujte zákony a nikoho neklamte. Čestnost je dnes důležitá jako nikdy předtím!\n\t•\tNaučte se správně hospodařit se svými penězi, nepromrhávejte je.\n\t•\tStrávte příjemný večer v kruhu blízkých a zahrajte si strategické deskové hry.\n\t•\tPokud uvidíte, že se někdo hádá, projděte kolem a nezapojujte se.\n\nOblast financí:\nLidé kolem Vás se budou snažit s Vámi manipulovat, ale nedovolte jim to.\nA pokud máte v rukou nějakou moc, používejte ji pouze k dobrým věcem.\nDnes je také skvělý den k založení podnikání nebo ke studiu financí. Pokud po tom už dlouho toužíte, pusťte se do toho!\n\nOblast vztahů:\nV žádném případě na sobě nešetřete! Kupte si to, co si už dlouho přejete, a udělejte si radost.\nPokud máte partnera, je velmi pravděpodobné, že se právě dnes Váš vztah posune na novou úroveň.\nA pokud ho zatím nemáte, věnujte se sebereflexi a zjistěte, co je pro Vás nyní důležitější: vztahy, nebo jiná oblast života.\n\nOblast zdraví:\nNezlehčujte své úspěchy, ve skutečnosti toho máte za sebou hodně!\nŠpatná nálada může vést k nepříjemným nemocem, proto se jí nepoddávejte.\nHrozí zhoršení zraku, proto se pokuste odložit všechna elektronická zařízení minimálně 1 hodinu před spaním.","5":"Je možné, že dnes vyjde najevo nějaké tajemství z Vaší minulosti. Nikomu nevěřte, lidé se Vám mohou snadno vloudit do důvěry a oklamat Vás.\nNikoho nesuďte a neúčastněte se řečí o druhých, jinak můžete být dalším, koho odsoudí.\n\nDoporučení:\n\t•\tZačněte se učit finanční gramotnosti (můžete se zapsat na kurzy).\n\t•\tNež učiníte jakékoli rozhodnutí, analyzujte své myšlenky. Může Vám to pomoci vyhnout se chybám.\n\t•\tDodržujte zákony a nesnažte se nikoho oklamat. Jinak hned přijdou následky.\n\t•\tNeprojevujte zbytečnou zvědavost a nevměšujte se do cizích konfliktů.\n\nOblast financí:\nDnes nesmíte nikoho oklamat, jinak hrozí, že utrpí Vaše autorita.\nA pokud už dlouho toužíte spustit svůj projekt nebo podnikání, přestaňte to odkládat a začněte jednat.\n\nOblast vztahů:\nPokud jste ve šťastném vztahu, važte si svého partnera a ukazujte mu, jak je Vám drahý, je to pro něj velmi důležité.\nA pokud nejste ve vztahu, věnujte se sebereflexi a ujasněte si, co je pro Vás v životě nejdůležitější.\n\nOblast zdraví:\nNezaměřujte se na negativní věci, jinak to může vést k problémům se zdravím.\nSnažte se ve všem vidět to dobré a sami si „vybarvujte“ svůj život.","6":"Pokud má dnes padnout rozhodnutí v nějakém Vašem soudním sporu, výhru máte zajištěnou.\nBuďte maximálně ve střehu a věnujte pozornost každému detailu, ať se nechytíte do pasti podvodníků.\nPamatujte také na zákon rovnováhy ve vesmíru. Pokud Vám tedy někdo nějak ublížil, s pomstou nespěchejte.\nPříjemná zpráva: dnes Vám mohou přijít peníze, se kterými vůbec nepočítáte.\n\nDoporučení:\n\t•\tNapište si plán činností na následující týden a důsledně se jím řiďte.\n\t•\tVěnujte se finanční gramotnosti a zjistěte, za co nejvíce utrácíte. Jak opodstatněné jsou tyto nákupy?\n\t•\tNejdůležitější dnes je jednat čestně. Pamatujte na to.\n\t•\tSnažte se vyhýbat všem hádkám, se kterými se dnes setkáte.\n\nOblast financí:\nNení třeba honit se za penězi, pokud to jde na úkor ostatních oblastí života. Snažte se ve všem udržovat rovnováhu, tak zažijete skutečné štěstí.\nA pokud máte problémy s penězi, začněte pracovat na svém finančním myšlení. Uvidíte, jak se změní Váš vztah k penězům a jak jinak s nimi budete nakládat.\n\nOblast vztahů:\nPokud s partnerem ještě nejste manželé, dnes je den, kdy to lze snadno napravit. Zamyslete se nad tím.\nA pokud zatím partnera nemáte, vychutnejte si svou svobodu.\nA určitě si dnes nezapomeňte dopřát něco hezkého. Víte přece, že nejdůležitější osobou ve Vašem životě jste Vy.\n\nOblast zdraví:\nNekritizujte se a snažte se vnímat pouze své přednosti. Zlepší se tak Vaše nálada i celková pohoda a samozřejmě vzroste i Vaše motivace pokračovat vpřed.\nA nepoužívejte dnes elektronická zařízení příliš dlouho, ať si nepoškodíte zrak."},"9":{"1":"Dnes budete mít chuť vyhledat ústraní. Dopřejte si spa, masáž nebo koupel se solí. Hlavně se nebojte samoty: právě v ústraní Vás čekají objevy a vhledy. Příliš dlouho se ale společnosti nestraňte.\nTaké Vás dnes mohou požádat o pomoc: buďte štědří.\n\nDoporučení:\n\t•\tZkuste navštívit někoho ze starší generace.\n\t•\tOdpusťte křivdy a nebojte se někomu otevřít svou duši.\n\t•\tVěnujte se duchovním praktikám.\n\t•\tSpojte se s přírodou: obejměte stromy, vyjděte na procházku (můžete i se svým domácím mazlíčkem).\n\t•\tOtevřete se rozhovorům.\n\t•\tPomáhejte lidem, věnujte se charitě a dobrým skutkům.\n\t•\tNeodmítejte pomoc od okolí, přijímejte ji.\n\t•\tPusťte se do úklidu: udělejte si pořádek doma, v telefonu i ve svých myšlenkách. Vyhoďte vše nepotřebné a to, co Vám už přestalo sloužit.\n\t•\tVyzkoušejte si toto cvičení: určete si počet dní, po které se vzdáte telefonu a sociálních sítí.\n\t•\tPozorujte, zda Vám vyhovuje trávit čas o samotě v naprostém tichu.\n\nOblast financí:\nDnes je nejlepší čas začít pracovat na sebe, nebo požádat vedení o individuální projekt.\nMějte také na paměti: než se dnes pustíte do jakékoli práce, důkladně si ji promyslete.\nKromě toho není vhodné rozdávat nevyžádané rady. Buďte moudří a trpěliví. Vnímejte život jako příležitost, nikoli jako omezení.\nA pokud Vás někdo pochválí, není vhodné dívat se na ostatní povýšeně a domnívat se, že jste chytřejší.\n\nOblast vztahů:\nDnes je třeba svému partnerovi obzvlášť důvěřovat. Učte se mu rozumět beze slov a být v harmonii, když jste spolu o samotě.\nNavíc se u Vás pravděpodobně objeví touha nastavit si osobní hranice.\nPokud zatím nejste ve vztahu, je dnes nejlepší den užívat si svobody a času pro sebe. Plňte si proto svá přání, pracujte se svými komplexy a trávte více času s přáteli.\n\nOblast zdraví:\nDnes je nejlepší den k tomu, abyste se věnovali svému zdraví! Nechte si udělat kompletní zdravotní prohlídku a neodkládejte léčbu, pokud Vás něco trápí.\nTaké dnes není vhodné brát si vše příliš k srdci a vnímat cizí bolest jako svou vlastní. Věnujte čas péči o své vlasy, zajděte na kosmetiku.\nA pokud máte to štěstí být rodičem, věnujte pozornost zdraví svých dětí, není totiž vyloučeno, že dnes onemocní.","2":"S největší pravděpodobností budete mít dnes chuť být o samotě. Pokud cítíte, že to potřebujete, určitě si na sebe udělejte čas.\nOdpočiňte si, požádejte ostatní, aby Vás nerušili. V takovém stavu k Vám přijdou důležité myšlenky.\nPokud Vás někdo požádá o pomoc, podejte mu pomocnou ruku bez ohledu na to, kdo to bude.\n\nDoporučení:\n\t•\tBuďte otevření rozhovorům.\n\t•\tVěnujte se duchovním praktikám.\n\t•\tPokud máte babičky a dědečky, vydejte se k nim, nebo jim alespoň zavolejte.\n\t•\tAlespoň se trochu projděte, spojte se s přírodou.\n\t•\tVyhoďte vše, co dlouho nepoužíváte, a udělejte si pořádek v telefonu a ve svých myšlenkách.\n\t•\tPokud k někomu chováte zášť, pusťte ji, uleví se Vám.\n\nOblast financí:\nDnes je nejvhodnější čas ukázat svůj profesionální přístup. Pokud jste zaměstnaní, požádejte svého nadřízeného, aby Vám přidělil individuální projekt nebo úkol. Máte šanci se prosadit.\nMějte také na paměti, že je třeba projevovat moudrost a trpělivost. Pokud Vás nikdo o rady nepožádá, nedávejte je.\nA pokud v sobě cítíte příliš pýchy, je třeba ji mírnit. Myslet si po pochvale, že jste chytřejší než ostatní, není správné.\n\nOblast vztahů:\nPokud jste zatím sami, nespěchejte, užívejte si svobody a věnujte čas sobě.\nDnes je nejvhodnější den pro sebepoznání. Plňte si svá přání, trávte více času s přáteli a povídejte si s nimi.\nA pokud jste ve vztahu, snažte se svému partnerovi ještě více důvěřovat a budovat harmonický vztah.\n\nOblast zdraví:\nPokud se dnes někomu z Vašeho okolí stane něco nepříjemného, snažte se nebrat si to příliš k srdci, jinak to může ovlivnit Vaši pohodu.\nVěnujte pozornost svému zdraví. Bylo by výborné, kdybyste si nechali udělat kompletní zdravotní prohlídku.\nA pokud máte děti, sledujte jejich zdraví, je možné, že dnes onemocní.","3":"Možná Vás dnes požádají o pomoc lidé, od kterých to nečekáte. Pokud je ve Vašich silách pomoci, neodmítejte.\nA také si udělejte čas na sebe: zajděte na masáž nebo si dejte koupel, uvolněte se. Ale neponořujte se do sebe příliš hluboko.\n\nDoporučení:\n\t•\tNeuzavírejte se do sebe, snažte se komunikovat s lidmi s otevřeným srdcem.\n\t•\tVěnujte se dobrým skutkům, ale zároveň přijímejte pomoc od lidí kolem sebe.\n\t•\tSnažte se trávit o něco více času sami, bez telefonu a dalších zařízení.\n\t•\tNaslouchejte svým pocitům: jak příjemné to pro Vás je?\n\t•\tVyhoďte vše, co už dávno nepotřebujete. Otevřete se novému životu.\n\t•\tVěnujte se meditaci a dalším duchovním praktikám.\n\t•\tPokud máte možnost, navštivte příbuzné ze starší generace.\n\nOblast financí:\nHlavní lekcí tohoto dne je nemyslet si, že jste chytřejší než ostatní. Pokud jste zaměstnaní, požádejte dnes svého nadřízeného o individuální zadání nebo projekt. A pokud ho zvládnete na výbornou, může Vám to pomoci postoupit na kariérním žebříčku.\nA vnímejte život jako příležitost, nikoli jako omezení. V takovém případě je Váš růst nevyhnutelný.\n\nOblast vztahů:\nDnes je důležité učit se budovat harmonický vztah s partnerem: snažte se ho slyšet a naslouchat mu, přistupujte k němu s porozuměním a důvěrou.\nA pokud zatím nemáte partnera, užívejte si všeho, co se ve Vašem životě děje. Plňte si přání, pracujte na svých slabých stránkách a proměňujte je v silné.\n\nOblast zdraví:\nPokud jste dosud nevěnovali svému zdraví dostatečnou pozornost, je na čase to změnit.\nZajděte dnes k lékaři na prohlídku, a pokud Vás něco trápí, neotálejte a léčte se.\nA pokud máte děti, pečlivě sledujte i jejich zdraví. Hrozí, že jim oslabne imunita a onemocní.","4":"Nejlepší, co dnes můžete udělat, je strávit čas o samotě.\nVěnujte se tomu, na co máte chuť: nakupování, čtení, sportu, čemukoliv.\nPrávě dnes Vám mohou přijít myšlenky, které Vám v budoucnu pomohou.\n\nDoporučení:\n\t•\tRáno si udělejte meditaci, nabije Vás energií na celý den.\n\t•\tNechovejte vůči nikomu zášť, pocítíte, jak se Vám uleví.\n\t•\tZkuste navštívit své příbuzné ze starší generace.\n\t•\tNebojte se otevírat lidem, není to tak děsivé, jak se Vám zdá.\n\t•\tNepřehlížejte ty, kteří potřebují pomoc. Pokud máte možnost, pomozte.\n\t•\tUdělejte si pořádek v šatníku, v telefonu i ve svých myšlenkách. A rozlučte se s tím, co už nepotřebujete.\n\nOblast financí:\nNedívejte se na ostatní povýšeně, i když víte, že jste dosáhli více než oni.\nPokud už dlouho přemýšlíte o tom, že byste pracovali na sebe, je dnes ten pravý čas.\nA ještě něco: pokud Vás nikdo nepožádá o radu, nedávejte ji. Buďte moudřejší, jinak hrozí, že si pokazíte vztahy s lidmi kolem sebe.\n\nOblast vztahů:\nPokud jste ve vztahu, je dnes den, kdy si s partnerem můžete být ještě bližší. Hlavní je plně mu důvěřovat.\nA pokud zatím nemáte partnera, je dnes ten nejlepší den k tomu, abyste si naplno vychutnali svobodu.\n\nOblast zdraví:\nAbyste předešli zdravotním problémům, nechte si udělat kompletní vyšetření. A pokud dnes nastanou nepříjemné situace, snažte se nepouštět si je k tělu a nebrat si je příliš k srdci.\nRaději si zajděte do salonu, postarejte se o svou pleť a vlasy a konečně si odpočiňte.","5":"Pokud máte chuť být o samotě, neodpírejte si to.\nOdpočiňte si a pobuďte chvíli se svými myšlenkami, občas to člověku tak chybí.\nA ještě něco: ať už Vás dnes o pomoc požádá kdokoli, pomozte. Váš čin se Vám vrátí v dobrém.\n\nDoporučení:\n\t•\tStrávte čas na čerstvém vzduchu.\n\t•\tUdělejte si svou oblíbenou meditaci.\n\t•\tUdělejte si pořádek v telefonu: smažte všechny nepotřebné fotografie.\n\t•\tOdpusťte všem, vůči kterým cítíte zášť, a sami požádejte o odpuštění ty, kterým jste ublížili.\n\nOblast financí:\nPokud už dlouho toužíte po kariérním postupu, máte dnes šanci posunout se o úroveň výš. Můžete směle požádat svého nadřízeného o povýšení nebo převzít odpovědnost za projekt, do kterého se vložíte na sto procent a ve kterém ukážete svou hodnotu.\nA snažte se trochu krotit svou pýchu a nedívejte se na lidi povýšeně, není to správné.\n\nOblast vztahů:\nDnes je den, kdy je třeba plnit si svá přání, dělat to, co Vám přináší radost, a trávit čas s blízkými a rodinou.\nPokud jste ve vztahu, pomůže Vám ho ještě více prohloubit bezpodmínečná důvěra a vzájemný respekt.\nA pokud vztah nemáte, zatím není vhodné ho budovat, užívejte si čas strávený o samotě.\n\nOblast zdraví:\nDávejte pozor na své zdraví. Nejlepší je nechat si udělat kompletní zdravotní prohlídku.\nA pokud máte děti, věnujte pozornost i jejich zdraví. Při sebemenších příznacích nemoci začněte hned jednat.","6":"Dnes je nádherný den k tomu, abyste se věnovali dobročinnosti.\nPamatujte, že dobročinnost není jen o penězích, ale také o slovní podpoře.\nA snažte se nepřetěžovat, potřebujete odpočinek.\n\nDoporučení:\n\t•\tAktivně komunikujte i s neznámými lidmi: bude to pro Vás skvělá zkušenost.\n\t•\tNebojte se přijímat pomoc od ostatních lidí.\n\t•\tSnažte se trávit méně času s mobilem a další elektronikou.\n\t•\tPokud máte možnost, navštivte babičku a dědečka.\n\nOblast financí:\nNemyslete si, že jste chytřejší než ostatní. Takové myšlenky Vás mohou zničit a hrozí, že nakonec přestanete růst a rozvíjet se. Ke všemu přistupujte jako žák a vstřebávejte cenné informace, které získáváte.\n\nOblast vztahů:\nSnažte se věnovat více pozornosti svému partnerovi, je to pro něj nyní velmi důležité. Učte se ho slyšet a naslouchat mu, Váš vztah to velmi posílí.\nA pokud zatím nemáte partnera, pracujte na svých nedostatcích a proměňujte je v přednosti.\n\nOblast zdraví:\nNepodceňujte své zdraví: pokud se necítíte dobře, zajděte k lékaři, neotálejte.\nTotéž platí i pro děti: pokud je máte, věnujte maximální pozornost jejich zdravotnímu stavu."},"10":{"1":"Dnes následujte znamení, která Vám posílá vesmír, a nepropásněte příležitosti. Může Vás čekat výlet nebo jiná událost. Hlavní je, abyste na všechno říkali „ano!“.\nKromě toho Vám dnes mohou nabídnout výhodný obchod. Proto je důležité být maximálně aktivní.\nA také se dnes může objevit nepřekonatelná touha kontrolovat každý krok Vašich blízkých. Povolte kontrolu a jednoduše si den užijte. A pamatujte: vděčnost za každý okamžik je dnes velmi důležitá.\n\nDoporučení:\n\t•\tBojujte se svým perfekcionismem! Heslo dnešního dne: „Když je něco hotové dokonale, je to hotové příliš pozdě.“\n\t•\tNenaleťte podvodníkům, odmítejte pochybné obchody a nepodléhejte finančním pokušením!\n\t•\tSeznamujte se s novými lidmi, choďte na veřejné oslavy, navštěvujte různá setkání a místa.\n\t•\tUspokojte své duchovní, emocionální a fyzické potřeby. Odpovězte si na otázky: „Co mi přinese radost, potěšení, štěstí? Co je třeba změnit? S čím teď potřebuju pomoct?“\n\t•\tSepište si všechny své dlouhodobé sny.\n\nOblast financí:\nBylo by dobré přehodnotit svůj rozvrh: měl by být co nejflexibilnější a přizpůsobený Vašim potřebám. Nejlepší bude vzít si dnes volno a svěřit všechny nedokončené záležitosti kolegovi.\nPamatujte, že nadměrná kontrola nevylučuje chyby.\nTento den je také velmi vhodný k tomu, abyste požádali o povýšení. A pokud podnikáte, spusťte nový projekt, úspěch máte zaručený.\n\nOblast vztahů:\nDnes budete mít chuť vznášet se nad zemí, cítit lehkost a uvolněnost, zapomenout na každodenní rutinu a jednoduše vyzařovat radost. Objeví se u Vás touha nečekaně odjet někam daleko k moři.\nVáš dnešní stav může přitáhnout nová setkání a z lehkého flirtu může být buď šťastný a pevný svazek, nebo krátký prázdninový románek.\nA pokud už jste ve vztahu, staňte se dnes pro svého partnera opravdovou inspirací a múzou, posuňte svůj vztah na novou úroveň. Uspořádejte romantickou večeři, vymyslete zajímavé nápady na společné trávení času.\n\nOblast zdraví:\nZdravotní problémy se mohou objevit i u těch nejšťastnějších.\nDnes berte ohled na roční období: pokud je teplo, neseďte dlouho pod klimatizací, a pokud je zima, oblékejte se tepleji, jinak mohou vzniknout problémy s dýcháním.\nTaké byste to neměli přehánět s různými nápoji, mohlo by to způsobit otoky a problémy s trávením.\nA snažte se nesedět příliš dlouho, jinak se mohou objevit problémy s krevním oběhem, které povedou ke křečovým žilám.","2":"Možná budete mít dnes silnou touhu kontrolovat vše, včetně toho, co dělají Vaši blízcí. Snažte se této touhy zbavit, k ničemu dobrému to nepovede.\nVesmír Vám může posílat mnoho znamení, buďte otevření všem příležitostem, které se objeví.\n\nDoporučení:\n\t•\tSepište si své sny, a to nejen na tento rok, ale i na mnoho let dopředu.\n\t•\tBuďte opatrní: hrozí, že narazíte na podvodníky!\n\t•\tPamatujte, že nadměrný perfekcionismus v životě spíše škodí, než pomáhá. Pokud ho v sobě máte, bojujte s ním.\n\t•\tBuďte otevření novým setkáním, choďte častěji na akce.\n\nOblast financí:\nJe na čase, abyste mysleli na odpočinek. Proto bude nejlepším řešením upravit si pracovní rozvrh a vzít si alespoň týdenní dovolenou. Dodá Vám to mnoho síly a energie k uskutečnění důležitých věcí.\nA pokud jste zaměstnaní a nedaří se Vám dosáhnout povýšení, je dnes ideální čas oslovit svého nadřízeného a probrat to s ním.\nPokud jste chtěli začít podnikat, udělejte dnes první kroky tímto směrem.\n\nOblast vztahů:\nPokud jste ve vztahu, staňte se pro svého partnera opravdovou múzou. Můžete mu dnes připravit nečekané příjemné překvapení, které Váš vztah posílí.\nBudete se cítit lehce a uvolněně, a takové rozpoložení obvykle přitahuje nová setkání. Pokud jste sami, buďte otevření novým seznámením, v budoucnu to může vést k pevnému svazku.\n\nOblast zdraví:\nDnes neexperimentujte s různými nápoji, může to vést k problémům s trávicím traktem.\nTaké se snažte více hýbat, tepleji se oblékat a nesedět příliš dlouho, aby se Vám neobjevily křečové žíly.","3":"Dnes je den příležitostí! Může jich být velmi mnoho, hlavní je, abyste nepropásli ty výhodné!\nKaždou nabídku, která Vám přijde, zvažte a co nejdříve se rozhodněte.\nPokud cítíte touhu převzít kontrolu nad vším, co se ve Vašem životě děje, snažte se s tím bojovat a prostě si den užívejte.\n\nDoporučení:\n\t•\tSnažte se uspokojit fyzické, emocionální a duchovní potřeby, které se u Vás dnes objeví.\n\t•\tVypněte přehnaný perfekcionismus, dnes Vám nijak nepomůže.\n\t•\tDnes mohou přijít různá pokušení, včetně finančních. Buďte opatrní: mohou za nimi stát podvodníci.\n\t•\tNavštivte zajímavou akci nebo místo, kam jste se už dlouho chtěli podívat.\n\nOblast financí:\nDnes si přiznejte, že jste si už dlouho pořádně neodpočinuli. Vezměte si týdenní dovolenou, vyrazte někam nebo prostě strávte čas o samotě. To Vás naplní a dodá Vám síly pro další kroky.\nA vypněte nadměrnou kontrolu, k ničemu dobrému to nevede.\nJakmile si odpočinete, můžete přemýšlet o tom, že začnete podnikat, nebo požádat o vyšší pozici v práci.\n\nOblast vztahů:\nDnes budete prožívat lehkost, naplněnost a radost. Pokud jste sami, čekejte zajímavá setkání, která mohou vést k něčemu velmi vážnému.\nA pokud jste ve vztahu, věnujte dnes svému partnerovi maximum času a pozornosti. Uvidíte, že se Váš vztah ještě více posílí.\n\nOblast zdraví:\nDnes se rozhodně oblékejte podle počasí: pokud je zima, noste teplé věci, a pokud je teplo, neseďte pod klimatizací, jinak se můžete snadno nachladit.\nVíce se hýbejte: běhejte, choďte. Hlavní je nesedět na místě, aby se Vám neobjevily křečové žíly.","4":"Dnes můžete dostat znamení shůry, které Vám ukáže, jak postupovat v konkrétní situaci.\nA také Vám dnes může přijít velmi lákavá nabídka. Přijměte ji.\nPřestaňte všechny kontrolovat a naučte se jednoduše užívat si každý okamžik života.\n\nDoporučení:\n\t•\tNěkdy je mnohem lepší udělat něco „aspoň nějak“ než čekat, až to uděláte „perfektně“.\n\t•\tOdmítejte pochybné obchody, hrozí, že skončíte v rukou podvodníků.\n\t•\tBuďte otevření novým setkáním, aktivně navštěvujte akce.\n\t•\tSnažte se pochopit, co Vám teď konkrétně chybí. A zkuste to doplnit.\n\t•\tNebojte se snít! Zapisujte si všechna svá přání, i ta nejodvážnější.\n\nOblast financí:\nNeměli byste si plnit rozvrh zbytečnými záležitostmi. Přehodnoťte ho a vzdejte se dnes toho, co lze odložit nebo zrušit. Netříštěte svou pozornost mezi obrovské množství věcí. A ještě lepší bude vydat se na krátkou dovolenou, alespoň na několik dní.\nA pokud jste zaměstnaní, je dnes také vhodný den k tomu, abyste se svým nadřízeným probrali možnost povýšení nebo zvýšení platu.\n\nOblast vztahů:\nDnešní den bude naprosto lehký, dokonce vzdušný, užívejte si to!\nJe dost možné, že se dnes seznámíte se zajímavým člověkem opačného pohlaví, se kterým může vzniknout vážný vztah.\nA pokud máte partnera, připravte mu příjemné překvapení, Váš vztah se tím ještě více posílí.\n\nOblast zdraví:\nOblékejte se podle počasí, jinak hrozí, že onemocníte. A snažte se nepít mnoho různých nápojů, může to vést k problémům s trávicím traktem.\nSnažte se více chodit na procházky. Hlavní je nesedět, jinak si můžete přivodit křečové žíly.","5":"Pokud teď máte nějaké potíže, zeptejte se vesmíru, co dělat. Určitě Vám dá odpověď. Hlavní je, abyste mu pozorně naslouchali.\n\nDoporučení:\n\t•\tSněte ve velkém a věřte, že vše je možné!\n\t•\tPokud Vás dnes někdo pozve na akci, neodmítejte tuto příležitost.\n\t•\tDnes Vás může vesmír prověřovat, snažte se v těchto zkouškách obstát.\n\t•\tSnažte se brát věci jednodušeji.\n\nOblast financí:\nPracujete příliš mnoho. Zamyslete se nad tím, že byste si odpočinuli. Pokud máte možnost, vezměte si dovolenou a někam se vydejte, skvěle tak načerpáte síly.\nA pokud už dlouho toužíte po vlastním podnikání, je čas se tímto směrem posunout. Nebojte se, všechno se podaří.\n\nOblast vztahů:\nInspirujte svého partnera (způsob si zvolte sami), pomůže Vám to ještě více se sblížit a Váš vztah bude ještě vřelejší.\nDnes máte šanci seznámit se s někým, s kým prožijete vášnivý románek. Zda ovšem přeroste v něco vážnějšího, bude do značné míry záviset na Vás.\n\nOblast zdraví:\nSnažte se dnes jíst čerstvé domácí jídlo, více se hýbat a oblékat se podle počasí, abyste si nezpůsobili zdravotní problémy.","6":"Dnes budete mít tisíc a jednu možnost k růstu, využijte je!\nMůžete dostat velmi lákavé nabídky, dobře je promyslete.\nA snažte se neobtěžovat své blízké přehnanou kontrolou, věnujte se pouze svému životu.\n\nDoporučení:\n\t•\tBuďte opatrní a snažte se odlišit pokušení od skutečných nabídek.\n\t•\tNeodkládejte věci na později jen proto, že je chcete dovést k dokonalosti. Hrozí, že je nikdy nedokončíte.\n\t•\tNeseďte doma, vydejte se mezi lidi a navazujte nová přátelství.\n\nOblast financí:\nVěnujte čas sami sobě. Pobuďte v tichu, dělejte to, co Vás těší. To Vám pomůže načerpat síly a energii.\nPřestaňte všechno a všechny kontrolovat a pocítíte, jak moc se Vám uleví.\nA pokud už dlouho chcete požádat o zvýšení platu, ale bojíte se to udělat, rozhodněte se a jednejte! Dnes je ten pravý čas.\n\nOblast vztahů:\nVáš den bude naplněný pozitivní energií. Možná Vás čeká příjemné setkání s člověkem opačného pohlaví, z něhož může vzejít velmi pevné a upřímné spojení.\nA pokud máte partnera, snažte se s ním strávit co nejvíce času. Pro Váš vztah to bude velkým přínosem.\n\nOblast zdraví:\nAbyste předešli křečovým žilám, snažte se více hýbat (zejména pokud máte převážně sedavý způsob života).\nA snažte se nesedět pod klimatizací, abyste se nenachladili."},"11":{"1":"Dnešní den je dobré zahájit cvičením. Naladí Vás na správnou vlnu a stabilizuje Vaše psychické rozpoložení.\nPokud dnes pocítíte úbytek sil, všimněte si, kam Vaše energie odchází. Je třeba naučit se relaxovat a dovolit si odpočinek. Skvěle k tomu poslouží návštěva fitness klubu, masáže, jóga a další praktiky pro rozvoj těla a úplné uvolnění.\n\nDoporučení:\n\t•\tOvládejte své emoce, neprojevujte agresi! Učte se uznávat své CHYBY.\n\t•\tVěnujte se duchovním praktikám: meditaci, stání na hřebících, mantrám, dechovým cvičením.\n\t•\tZbavujte se úzkostných myšlenek, k ničemu dobrému Vás nevedou.\n\t•\tVyhýbejte se konfliktům, aby den proběhl co nejpříznivěji.\n\t•\tNasměrujte svou energii na různé podoby pomoci lidem: poskytujte podporu, pomáhejte jim dostat se ze složitých situací, věnujte se charitě, účastněte se společenských projektů apod.\n\t•\tUdělejte to, co už dlouho odkládáte.\n\t•\tSepište si pracovní plán na následující měsíc.\n\t•\tZpracujte své potlačené emoce. Můžete sportovat, zakřičet si v lese, tančit, dupat nohama, trhat papír, uklízet, umývat nádobí, třídit a vyhazovat nepotřebné věci apod.\n\t•\tDo ničeho se nenuťte násilím. Pokud máte úkol, který „je třeba“ splnit, ale nechce se Vám do něj, vymyslete si motivaci a po splnění se něčím odměňte. Úkol si také rozdělte na etapy.\n\nOblast financí:\nDnes můžete pracovat velmi intenzivně, budete mít spoustu energie a síly.\nČeká Vás také úspěch v kariéře i v podnikání. Pokud půjdete za svými cíli, dosáhnete jich, ale nezapomínejte na odpočinek.\nDnes je také vhodné věnovat se charitě. Čím více dáte, tím více dostanete.\n\nOblast vztahů:\nDnes se u Vás může projevit ego. Zbavte se pýchy a netrpělivosti vůči ostatním.\nNasměrujte svou energii na pomoc a tvoření, nikoli na destrukci. Učte se zdravě projevovat své emoce, a pak k Vám přijde soucit.\nDnes také můžete svému okolí přinést mnoho užitku, tak jednejte!\n\nOblast zdraví:\nDnes se u Vás může projevit agresivita. Může dojít ke rvačkám, a dokonce i k napadení lidí ve Vašem okolí!\nZkroťte svůj temperament a učte se ovládat své emoce. Věnujte se sportu a pohybu, choďte více na procházky, provádějte tělesné a duchovní praktiky. Obnovujte svou psychiku i tělo, ať máte vždy dostatek sil.\nPokud se doporučeními nebudete řídit, může dojít ke zlomeninám, otřesům mozku a zraněním. Mohou se objevit nepříjemní lidé, kteří Vás budou chtít vyvést z míry.\nV tento den také není vhodné podstupovat operace.","2":"Dnes se mohou objevit zdravotní potíže a hlavní je vycítit jejich příčinu. Snažte se více odpočívat, učte se relaxovat.\nDen je nejlepší začít sportem (když ne intenzivním, tak alespoň lehkým protažením). Pomůže Vám to naladit se na celý den.\n\nDoporučení:\n\t•\tNenechte se vyprovokovat.\n\t•\tPokud cítíte nervozitu, věnujte se meditaci.\n\t•\tSnažte se neprojevovat agresi.\n\t•\tNasměrujte svou energii na dobré skutky pro okolí.\n\t•\tDo ničeho se nenuťte. Pokud je ale něco třeba udělat, udělejte si z toho hru a slibte si za splnění úkolu odměnu.\n\nOblast financí:\nDnes budete mít hodně síly a energie na práci, ale nepřetěžujte se!\nPokud podnikáte nebo budujete kariéru, čeká Vás úspěch. Jít za svými cíli bude dnes snazší než obvykle, tak do toho.\nA pamatujte: čím více dáváte, tím více dostáváte.\n\nOblast vztahů:\nNejdůležitější je dnes snažit se zbavit pýchy, jinak by Vás mohla zničit.\nPokud cítíte, že můžete pomoci svému okolí, jednejte rozhodně!\n\nOblast zdraví:\nVšechny negativní emoce dnes nasměrujte do sportu. Věnujte se také duchovním praktikám, pomohou Vám zůstat v kondici.\nV tento den může dojít ke zraněním a zlomeninám, dávejte na sebe pozor.\nJe také velmi pravděpodobné, že se objeví lidé, kteří si to s Vámi budou chtít vyřídit. Nenechte se vyprovokovat a především nevstupujte do sporů a konfliktů.","3":"Učte se relaxovat a nepřikládat některým událostem přílišnou důležitost. Pomohou Vám v tom relaxační praktiky, masáže, jóga a další.\nDen začněte sportem, a to cviky, které Vás nejvíce nabijí.\n\nDoporučení:\n\t•\tSnažte se nasměrovat svou energii na dobré skutky a pomoc druhým. Jistě se Vám to vrátí.\n\t•\tDnes Vám velmi prospěje postavit se na hřebíky a udělat si dechová cvičení.\n\t•\tUčte se uznávat své chyby, je to velmi důležité pro Vaši další cestu.\n\t•\tPokud máte úkol, který dlouho odkládáte, splňte ho dnes.\n\t•\tSepište si pracovní plán na následující měsíc. Nezapomeňte si vyhradit dostatek času na odpočinek.\n\t•\tPokud cítíte, že v sobě máte potlačenou emoci, pracujte s ní. Můžete si zakřičet, dupat, tančit apod.\n\nOblast financí:\nTento den věnujte charitě. Pamatujte na jedno jednoduché pravidlo: čím více dáte, tím více dostanete.\nDnes také budete snadno dosahovat svých cílů, ale především nezapomínejte na odpočinek.\n\nOblast vztahů:\nDnes se může projevit Vaše ego. Snažte se být k ostatním tolerantní a nasměrujte svou pozornost a energii na tvoření, nikoli na destrukci.\nPokud cítíte, že Vaši blízcí potřebují Vaši pomoc, jednejte, bude Vám to odměněno!\n\nOblast zdraví:\nNejdůležitější je dnes učit se ovládat své emoce. Snažte se nevylévat si je na svých blízkých a buďte k nim tolerantnější.\nRaději se věnujte duchovním praktikám a meditacím, dodají Vám energii a pocit naplnění.\nPokud se doporučeními nebudete řídit, může to mít nepříjemné následky, například zlomeniny, otřesy mozku nebo zranění.","4":"Den je nejlepší začít během nebo alespoň ranní rozcvičkou. Nabije Vás to energií na celý den.\nA důležitý úkol na dnešek: učte se relaxovat a nepřikládejte tomu, co se děje, přílišnou důležitost. Pomohou Vám relaxační praktiky, po kterých pocítíte úlevu.\n\nDoporučení:\n\t•\tNeodkládejte důležité záležitosti na jiný den.\n\t•\tNepoddávejte se negativním emocím.\n\t•\tRáno i večer určitě meditujte.\n\t•\tPomáhejte svému okolí, ať už slovem, či skutkem.\n\t•\tNaplánujte si pracovní dobu na týden, nebo dokonce na měsíc. Nepřetěžujte se.\n\t•\tZkuste rozpoznat emoci, kterou potlačujete. Můžete přitom bouchat do polštáře, křičet, dupat nohama atd.\n\nOblast financí:\nDnes budete mít nesmírné množství energie, jen ji správně nasměrujte.\nV práci i v podnikání se Vám bude ve všem dařit. Snažte se nepřetěžovat a nezapomínejte na odpočinek.\nNezapomeňte se dnes také zapojit do charity. V dobrém se Vám to vrátí, a to několikanásobně.\n\nOblast vztahů:\nMějte se svým okolím více trpělivosti a neprojevujte agresi, vyhnete se tak konfliktům.\nPamatujte, že lidem kolem sebe můžete přinést mnoho dobra a užitku. Udělejte vše, co je ve Vaší moci.\n\nOblast zdraví:\nSnažte se ovládat své emoce a zbavit se negativity. Nebude to jednoduché, ale vše je ve Vašich rukou. Uklidnit se Vám pomůže sport nebo meditace.\nA ano, neignorujte doporučení, jinak Vám hrozí zranění.","5":"Pokud Vám nebude dobře, odložte práci i jiné činnosti. Dopřejte si odpočinek a zotavení.\nObecně je dobré věnovat se ráno sportu. Pokud nemáte možnost či chuť intenzivně trénovat, zvolte raději jógu.\n\nDoporučení:\n\t•\tAť Vás provokuje kdokoli, zachovejte klid.\n\t•\tSnažte se neprojevovat negativní emoce, jinak to může ovlivnit Váš stav.\n\t•\tPokud cítíte napětí nebo zlost, udělejte si dechové cvičení.\n\t•\tPokud potřebujete něco udělat, ale opravdu se Vám nechce, slibte si za splněný úkol odměnu.\n\t•\tKonejte dobro.\n\nOblast financí:\nDnes budete mít obrovskou chuť pracovat, a to velmi intenzivně. Snažte se však ve správný okamžik zastavit, ať se nepřetížíte.\nNavíc Vám všechno půjde velmi snadno. Pokud tedy máte velké cíle, začněte dnes podnikat kroky k jejich dosažení.\n\nOblast vztahů:\nSnažte se krotit svou pýchu, nic dobrého Vám nepřinese.\nA pomáhejte těm, kteří to potřebují. Nebojte se, vycítíte, komu je třeba věnovat zvláštní pozornost.\n\nOblast zdraví:\nDnes ve Vás pravděpodobně bude mnoho negativních emocí. Věnujte se duchovním i tělesným praktikám, pomohou Vám zbavit se negativity.\nJinak hrozí, že se vážně pohádáte s okolím. Snažte se držet emoce pod kontrolou a pamatujte: nevstupujte do konfliktů, ať Vás provokuje kdokoli.","6":"Začněte ráno duchovními praktikami. Pomohou Vám nabít se na celý den a zbavit se úzkostných myšlenek. Které si vyberete, je na Vás.\n\nDoporučení:\n\t•\tPokud je to možné, zajděte si na stání na hřebících. Po něm pocítíte lehkost a naplnění.\n\t•\tPřílišná tvrdohlavost a pýcha k ničemu dobrému nevedou. Přiznejte si, že i Vy se občas mýlíte.\n\t•\tDělejte si v práci přestávky, ať se nepřetížíte.\n\t•\tPracujte se svými emocemi. Pokud v sobě máte neprožitou emoci, například hněv, zuřivost nebo smutek, snažte se ji prožít, ať se Vám uleví.\n\nOblast financí:\nVěnujte dnešní den dobrým skutkům. Nepochybujte o tom, že se Vám dobro vrátí.\nPokud už dlouho toužíte dosáhnout nějakého cíle, udělejte dnes vše, co je ve Vašich silách. Uvidíte, že budete svému přání mnohem blíže.\n\nOblast vztahů:\nSnažte se tvořit, nikoli ničit. Ničit může právě Vaše ego a pýcha. Proto se je pokuste zmírnit a přistupujte k okolí i ke všemu, co se děje, s trpělivostí a hlubokým porozuměním.\n\nOblast zdraví:\nPřílišné projevování emocí Vám může uškodit. Snažte se nevylévat si je na nikom, zejména na rodině a blízkých.\nHrozí také zranění a otřes mozku, proto buďte ve střehu a dávejte pozor, kam šlapete."},"12":{"1":"Dnes se u Vás může objevit pocit prázdnoty a sklíčenosti. Je to ta situace, kdy se zdá, že je vše v pořádku, ale v určitém okamžiku si uvědomíte, že nemáte žádné konkrétní plány či cíle ani sílu, pocity či touhu něco dělat.\nAby Vás tento stav nepohltil, začněte den pozitivním myšlením: vyslovujte si afirmace, věnujte se praktikám vděčnosti a vizualizaci.\nNapište si také seznam úkolů, které dnes splníte sobě pro radost, a určitě je uskutečněte. Dnes možná dostanete chuť tvořit, tak si to neodpírejte. Navíc se pravděpodobně začnete na mnohé věci dívat z jiného úhlu.\n\nDoporučení:\n\t•\tNeobětujte se pro nikoho ani kvůli okolnostem.\n\t•\tPřistupujte s pochopením ke všemu, co se kolem Vás děje.\n\t•\tZavolejte své mamince, strávte s ní čas. Můžete se také setkat s přáteli, ženy mohou zajít na ženský kruh.\n\t•\tSprávně si určujte priority a neobětujte přitom sebe.\n\t•\tNebojte se říct si za svou práci o peníze a učte se říkat „ne“.\n\t•\tUčte se dostávat se z úzkosti a apatie. Pomůže Vám v tom jóga, nové tvůrčí záliby (od péče o bonsaje až po malování) či cestování.\n\t•\tVečer si pusťte motivační filmy, především příběhy o úspěchu, o snaze nepropadat sklíčenosti a o lidech, kteří se nebojí těžkostí. Vhodné jsou také filmy o zakladatelích korporací nebo o velkých sportovcích.\n\nOblast financí:\nDnes k Vám mohou peníze přicházet prostřednictvím tvořivosti, nového pohledu na svět, dávání a služby druhým.\nV tento den můžete vytvořit něco nového: projekt, nový přístup, umělecké dílo či akci. Hlavně neváhejte a jednejte.\n\nOblast vztahů:\nV tento den Vás budou lidé kolem prosit o pomoc a Vy je nebudete moci odmítnout.\nDnes je pro Vás velmi důležité dávat a pomáhat, ale nezapomínejte na sebe a pamatujte, že Vy jste to nejdůležitější, co máte. Proto se nejprve naučte milovat sebe a věnovat se sobě a teprve potom ostatním.\n\nOblast zdraví:\nDnes se u Vás může objevit depresivní stav. Možná budete chtít utéct do ústraní a skrýt se před světem.\nAby se Vám ulevilo, věnujte se během dne hlasovým a tělesným cvičením. Ráno Vám skvěle poslouží rozcvička, mantry, jóga a masáže.","2":"Pamatujte, že to, jak Váš den proběhne, závisí na Vás. Snažte se dělat si co největší radost. Pokud budete mít chuť se něčemu věnovat či si něco koupit, neodpírejte si to.\nAby Vás nepřemohla sklíčenost, vyslovujte si afirmace a na konci dne věnujte chvíli praxi vděčnosti.\n\nDoporučení:\n\t•\tVěnujte čas své mamince: zavolejte jí, napište jí nebo se s ní setkejte.\n\t•\tV žádném případě se neobětujte.\n\t•\tSnažte se přistupovat s pochopením ke každé situaci, která dnes nastane.\n\t•\tUčte se říkat „ne“.\n\t•\tPusťte si motivační film o lidech, kteří se nebojí těžkostí, a zamyslete se nad ním. Pomůže Vám to nabrat odvahu a lépe se rozhodovat v nejednoznačných situacích.\n\nOblast financí:\nTento den je dnem nových začátků: můžete vytvořit něco, co přinese světu dobro.\nHlavně jednejte a nezastavujte se.\n\nOblast vztahů:\nV tento den je potřeba pomáhat ostatním, ale zároveň nezapomínat na sebe.\nJe také velmi důležité naučit se nejprve milovat sebe a věnovat se sobě, a teprve potom ostatním.\n\nOblast zdraví:\nZdraví a celkový stav se dnes mohou zhoršit. Možná se budete chtít přede všemi schovat a být o samotě. Pamatujte, že si můžete pomoci: věnujte se během dne duchovním praktikám a meditacím.\nMůžete si také zasportovat, zacvičit jógu nebo zajít na masáž.","3":"Dnešní den může být psychicky náročný. Může Vás přepadnout apatie a sklíčenost, kdy máte pocit, že nevíte, jak dál žít, a že nemáte žádné cíle ani plány do budoucna.\nPokud to tak cítíte, nezapomínejte si vyslovovat afirmace a učte se všímat si toho dobrého, co se během dne už stalo.\nA nezapomeňte si napsat seznam důležitých a příjemných činností, které dnes pro sebe bezpodmínečně uděláte.\n\nDoporučení:\n\t•\tUčte se správně si určovat priority.\n\t•\tNebojte se říct si za svou práci o peníze.\n\t•\tSetkejte se s přáteli, můžete si společně vyzkoušet nějakou duchovní praktiku.\n\t•\tNepodléhejte sklonu k sebeobětování.\n\t•\tPusťte si motivační film a nechte se jím nabít.\n\t•\tNajděte si nové záliby: jógu, malování apod.\n\nOblast financí:\nChcete-li vydělat více peněz, věnujte se dnes tvořivosti a více ze sebe dávejte.\nPokud máte v úmyslu spustit nový projekt, neseďte se založenýma rukama a jednejte.\n\nOblast vztahů:\nVaši blízcí dnes mohou potřebovat pomoc, nenechávejte je v těžké situaci. V tento den je velmi důležité pomáhat ostatním, ale zároveň nezapomínat na sebe.\nMějte se rádi a věnujte se sobě, pak budete mít dostatek sil dávat dál.\n\nOblast zdraví:\nDnes je třeba dávat na sebe pozor a věnovat si více času, jinak hrozí, že se u Vás rozvine depresivní stav.\nNezapomeňte na tělesná a hlasová cvičení, pocítíte po nich úlevu.","4":"Začněte ráno pozitivně: věnujte se praxi vděčnosti, vyslovte si afirmace.\nNaplánujte si den a zařaďte do něj činnosti, které Vás potěší. Určitě je pak také uskutečněte.\n\nDoporučení:\n\t•\tNepřijímejte roli oběti, dávejte přednost sobě a učte se ostatní odmítat.\n\t•\tPokud si vyděláváte peníze poctivou prací, nebojte se je přijímat.\n\t•\tVěnujte čas své mamince, setkejte se s přáteli.\n\t•\tUspořádejte si filmový večer a vyberte si film o úspěchu nějaké slavné osobnosti.\n\t•\tNeberte si to, co se děje, příliš osobně.\n\nOblast financí:\nVěnujte se tvořivosti, právě díky ní k Vám dnes mohou přicházet peníze.\nPokud už dlouho chcete rozjet projekt, založit firmu, uspořádat akci apod., neodkládejte to na později a jednejte!\n\nOblast vztahů:\nVaši blízcí mohou potřebovat Vaši pomoc. Pokud je ve Vašich silách pomoci, snažte se je neodmítat.\nNezapomínejte ale ani na sebe. Vždy nejprve pečujte o sebe a teprve potom o ostatní. Ať je to Vaše pravidlo.\n\nOblast zdraví:\nZačněte ráno jógou, masáží a dalšími oblíbenými praktikami. Naladí Vás to na celý den.\nMůže se však stát, že nebudete mít zrovna nejlepší náladu a budete chtít být o samotě. Nic si nevyčítejte a dopřejte si to.","5":"Dnes si rozhodně udělejte radost. Pusťte se do toho, co už dlouho chcete udělat, ale neustále to odkládáte.\nA aby Vám dobrá nálada vydržela po celý den, vyslovujte si afirmace.\n\nDoporučení:\n\t•\tPromluvte si od srdce se svou maminkou, sblíží Vás to.\n\t•\tVečer můžete věnovat motivačnímu filmu o lidech, kteří dosáhli ve svém oboru obrovských úspěchů. Velmi Vás to nabije energií.\n\t•\tPamatujte, že Vy jste tou nejdůležitější osobou ve svém životě.\n\t•\tSnažte se přistupovat s pochopením ke všemu, co se dnes stane.\n\nOblast financí:\nVšechno nové, do čeho se dnes pustíte, bude mít úspěch. Hlavní je, aby to přinášelo světu dobro.\nVšechno je ve Vašich rukou, tak jednejte.\n\nOblast vztahů:\nNeodmítejte ostatním pomoc, ale nezapomínejte ani na sebe.\nJe naprosto zásadní naučit se milovat sebe a věnovat se sobě, a teprve potom ostatním.\n\nOblast zdraví:\nVaše zdraví dnes nemusí být v nejlepším stavu, ale cítit se lépe Vám pomohou meditace a duchovní praktiky.\nPokud máte chuť, zajděte na masáž nebo na jógu. Pozitivní účinek ucítíte okamžitě.","6":"Den může být náročný, počítejte s tím. Může se objevit špatná nálada a nedostatek sil se do čehokoli pustit.\nPokud Vás tento stav přepadne, věnujte se meditaci a snažte se hledat něco pozitivního v maličkostech.\nA ještě si udělejte radost a kupte si to, co si už dlouho přejete. Velmi Vám to zvedne náladu.\n\nDoporučení:\n\t•\tUčte se dávat přednost sobě, neobětujte se pro ostatní.\n\t•\tNebojte se říct cenu své práce.\n\t•\tŽenám skvěle poslouží účast na ženském kruhu.\n\t•\tUčte se rozlišovat mezi tím, co je důležitější, a tím, co je méně důležité.\n\t•\tVyberte si film, který Vás nabije energií k činům, a pusťte si ho.\n\t•\tZačněte si osvojovat nové užitečné návyky, například vypít každé ráno sklenici vody, věnovat se józe apod.\n\nOblast financí:\nČím více dáváte, tím více získáváte. To by mělo být Vaše dnešní motto.\nA ano, vše, co dnes začnete, je předurčeno k úspěchu, tak neváhejte a jednejte.\n\nOblast vztahů:\nNenechávejte své blízké v těžkých situacích, ale zároveň nezapomínejte na sebe. Především se postarejte o sebe a o své blaho. Pamatujte: můžete pomoci a podpořit, ale nemusíte řešit cizí problémy.\n\nOblast zdraví:\nDnes se snažte strávit čas o samotě a odpočinout si, jinak to může dojít až k vyhoření.\nVěnujte se hlasovým či tělesným cvičením a ucítíte, jak je Vám stále lépe."},"13":{"1":"Dnes Vám mohou přijít nové nabídky, které přinesou změny do Vašeho života. Tento den přeje očistě a proměně, vnitřní i vnější. Snažte se ke všemu přistupovat s lehkostí a postavte se svým strachům, právě v tom spočívá Váš růst.\n\nDoporučení:\n\t•\tSestavte si plán, díky kterému budete měnit svůj život k lepšímu.\n\t•\tUdělejte si pořádek v zápisníku, ve fotkách a videích.\n\t•\tVěnujte se sportu.\n\t•\tVyhýbejte se nerozhodnosti a nezodpovědnosti.\n\nOblast financí:\nDnes je ideální den pro zahájení nového projektu. Je čas opustit staré a dát prostor i těm nejbláznivějším nápadům.\nDen přeje také uzavírání nových dohod i rušení těch starých. A je to také správný čas opustit práci, která Vás nebaví.\n\nOblast vztahů:\nDnes se mohou objevit zkoušky, ale Vaším úkolem je nenechat se vyprovokovat a nepouštět se do konfliktů. Pokud zatím nejste ve vztahu, je možné, že dojde k osudovému seznámení a potkáte svou druhou polovičku. A pokud už vztah máte, může se dostat na novou úroveň blízkosti.\n\nOblast zdraví:\nDnes je důležité udržovat rovnováhu mezi prací a odpočinkem, nepřetěžujte se.\nVyhýbejte se také intenzivní fyzické zátěži a nezvedejte těžká břemena, jinak hrozí úraz nebo poranění zad.","2":"Dnes je den očisty a transformace. Přistupujte ke změnám s lehkostí a nechte odejít vše staré a nepotřebné. Nastal čas změn, otevřete své srdce novému. Dnes je dobré se přestěhovat, změnit práci nebo se vydat na cestu.\n\nDoporučení:\n\t•\tPřistupujte ke změnám s lehkostí.\n\t•\tUdělejte si doma pořádek.\n\t•\tZajděte si na masáž.\n\t•\tOdstraňte z telefonu zbytečné chaty a aplikace.\n\nOblast financí:\nDnes je ideální den pro zahájení nového projektu. Je čas opustit staré a dát prostor i těm nejbláznivějším nápadům.\nDen přeje také uzavírání nových dohod i rušení těch starých. A je to také správný čas opustit práci, která Vás nebaví.\n\nOblast vztahů:\nDnes se mohou objevit zkoušky, ale Vaším úkolem je nenechat se vyprovokovat a nepouštět se do konfliktů. Pokud zatím nejste ve vztahu, je možné, že dojde k osudovému seznámení a potkáte svou druhou polovičku. A pokud už vztah máte, může se dostat na novou úroveň blízkosti.\n\nOblast zdraví:\nDnes je důležité udržovat rovnováhu mezi prací a odpočinkem, nepřetěžujte se.\nVyhýbejte se také intenzivní fyzické zátěži a nezvedejte těžká břemena, jinak hrozí úraz nebo poranění zad.","3":"Toto je den vnitřních a vnějších změn. Nastal čas, kdy se budete muset rozhodnout a ujasnit si, jaký život chcete. Stanovte si úkoly a cíle, které přinesou změny. Vykročte ze své komfortní zóny a přijměte, že jako dřív už to nebude a že je čas pustit to staré.\n\nDoporučení:\n\t•\tUdělejte si svou oblíbenou meditaci.\n\t•\tDopřejte si koupel se solí.\n\t•\tVyhoďte z domu 100 věcí (například 1 sponka = 1 věc).\n\t•\tZačněte výzvu „30 dní ranního cvičení“.\n\nOblast financí:\nDnes stojíte na prahu mezi starým a novým a jen Vy rozhodujete, jaká bude Vaše budoucnost. Všechna dnešní rozhodnutí přinesou transformaci.\nNastal čas opustit práci, která Vás nebaví, nebo si zaplatit vzdělání, po kterém dlouho toužíte, ale bojíte se za něj utratit peníze. Nastal čas vyjít do světa a dát o sobě vědět. Pokud chcete začít podnikat, sestavte si dnes podnikatelský plán.\n\nOblast vztahů:\nDnes se vztahy mohou dostat na novou úroveň: ty konstruktivní se promění a ještě více se upevní, zatímco ty destruktivní mohou skončit.\nPokud zatím nejste ve vztahu, dnes můžete potkat osudového člověka. Hlavní je nebát se pustit to staré a přijmout to nové.\n\nOblast zdraví:\nDnes se nedoporučuje riskovat a vystavovat svůj život nebezpečí. Dejte svému tělu možnost odpočinout si, zajděte si na masáž, zaplavejte si v bazénu nebo prostě jen relaxujte.\nDen je vhodný i pro kompletní zdravotní prohlídku, zvláštní pozornost věnujte zádům a štítné žláze.","4":"Energie čísla 13 symbolizuje radikální změny, znovuzrození a proměnu života. Dnešní den může přinést změnu zaměstnání, činnosti i okolností.\nPřipravte se na jakékoliv změny. Dnes Vás čekají nová seznámení a také příjemné i nepříjemné situace.\nA pamatujte: změna prostředí otevírá nové možnosti.\nKdyž se osvobodíte od minulosti, získáte něco nového.\n\nDoporučení:\n\t•\tVyhýbejte se váhání, nezodpovědnosti a konfliktům.\n\t•\tNaučte se přijímat závazky.\n\t•\tProjevujte soucit s lidmi kolem sebe.\n\t•\tOpusťte zastaralé myšlenky, nápady a vztahy.\n\t•\tRiskantní nápady je lepší odložit na příznivější okamžik.\n\nOblast financí:\nPokud Vás už dávno napadla myšlenka začít podnikat, dnes je na to nejvhodnější čas. Nejdřív je ale potřeba zapracovat na svých finančních znalostech, ať své peníze investujete správně.\n\nOblast vztahů:\nV osobním životě může dnešek znamenat změnu partnera, ukončení toxických vztahů nebo radostnou událost, například narození dítěte. Tento den také přispívá k duchovnímu růstu a osobní proměně, zejména při práci na vnitřních problémech.\n\nOblast zdraví:\nZačněte se starat o své zdraví, zbavte se škodlivých návyků a dbejte na svou stravu. Je důležité nechat odejít to, co už je zastaralé, nepřináší nic nového a neposouvá Vás vpřed. Pomůže Vám to přinést do života čerstvou energii a vytvořit základ pro úspěšnou budoucnost.","5":"Dnes není vhodné riskovat a volit extrémní druhy zábavy. Je to čas zásadních změn a prudkých zvratů osudu. Mohou nastat události, po nichž Váš život už nebude stejný. Některé mohou být pozitivní, jiné méně příjemné. Je důležité je přijmout, ať už jsou jakékoliv.\nPamatujte, že Vaší rolí je přijímání, připravenost na změny a moudrost při rozhodování.\n\nDoporučení:\n\t•\tOsvoboďte se od věcí, které už dávno ztratily svou hodnotu, a rozlučte se s tím, co Vás neoslovuje a nenabíjí.\n\t•\tOtevřete se změnám, které mohou vyvolat intenzivní, ale pozitivní pocity.\n\t•\tPozitivní přístup je důležitý: zbavte se znepokojivých myšlenek, nic dobrého Vám nepřinesou.\n\t•\tZměňte celkově svůj životní styl, včetně oblečení, myšlenek, činností, cestování a koníčků.\n\nOblast financí:\nDnes je na místě opatrnost: každé rozhodnutí si předem promyslete a zvažte. Důležité obchodní dohody je lepší plánovat důkladně a s dostatečným předstihem. Neriskujte, pokud rozhodnutí nemáte promyšlené. Celkově může den proběhnout úspěšně a bez rizika, pokud nic neuspěcháte.\n\nOblast vztahů:\nDávejte si pozor na své činy a slova, nedělejte unáhlená rozhodnutí.\nCelkově mohou dnes nastat pozitivní změny, nečekané dary osudu a příznivé proměny, díky kterým bude Váš život rozmanitější a plnější.\n\nOblast zdraví:\nPokud Vás neustále trápí negativní myšlenky, zkuste se jich dnes zbavit. Jinak mohou nastat zdravotní problémy.\nA nezapomínejte omezovat čas strávený u obrazovek, protože zrak je velmi důležitý!","6":"Osvoboďte se od všeho starého, nepotřebného a přežitého: od práce a vztahů, které Vás už neuspokojují, až po různé věci.\nDnes se budete muset doslova přizpůsobovat rychle se měnící situaci, jít s proudem událostí a neotálet s rozhodnutím. Prospěje Vám naučit se rozhodovat rychle a strategicky správně.\nPokud ale budete lpět na minulosti, riskujete, že přijdete o příležitost zlepšit svůj život.\n\nDoporučení:\n\t•\tPřipravte se na změny a otevřete se novému, aby tyto změny vedly k lepšímu životu.\n\t•\tOvládejte své emoce, vyhýbejte se agresi a učte se přiznávat své CHYBY.\n\t•\tZbavte se znepokojivých myšlenek, k ničemu dobrému Vás nevedou.\n\t•\tZpracujte své potlačené emoce. Můžete sportovat, zakřičet si v lese, tančit, dupat nohama, trhat papír, uklízet, mýt nádobí, vyhazovat nepotřebné věci atd.\n\nOblast financí:\nDnes je důležité zachovat rovnováhu. Nechte vše plynout svým tempem, soustřeďte se na své cíle a postupně se k nim posouvejte.\nPokud dostanete výhodnou nabídku, neotálejte s rozhodnutím. Zvažte všechna pro a proti.\nJe také důležité se nepřetěžovat: nezůstávejte v práci dlouho, jinak nebudete mít energii na nové úspěchy.\n\nOblast vztahů:\nVyhýbejte se váhání i unáhleným činům a naučte se přijímat odpovědnost. Chovejte se ohleduplně k ostatním lidem a důstojně projděte zkouškami tohoto dne, aby se ve Vašem životě objevily nové příležitosti.\nPamatujte: je důležité neulpívat na minulosti, je třeba ji pustit.\n\nOblast zdraví:\nDnešní den je dobré začít cvičením. Dodá Vám správný náboj a stabilizuje Váš psychický stav.\nPokud dnes pocítíte úbytek sil, sledujte, kam Vaše energie odchází. Je třeba se naučit uvolnit a dopřát si odpočinek. Vhodné je cvičení ve fitness centru, masáže, jóga a další techniky pro rozvoj těla a úplné uvolnění."},"14":{"1":"Dnes je skvělý den pro to, abyste našli vnitřní stabilitu a harmonii.\nVěnujte pozornost činnostem, které Vám přinášejí duševní pohodu a naplňují Vás pozitivními emocemi. Trávte více času u vody.\nZachovejte také umírněnost a trpělivost, netříštěte pozornost mezi mnoho věcí a vyhněte se dnes spěchu.\nA navíc neprojevujte agresivitu ani chamtivost a nevyvolávejte konflikty, k ničemu dobrému to nevede.\n\nDoporučení:\n\t•\tVěnujte čas sobě a udělejte to, co Vám přináší duševní harmonii.\n\t•\tZachovejte klid, vyhýbejte se projevům negativních emocí: ostrosti a podrážděnosti.\n\t•\tNepouštějte se do konfliktů, projevte toleranci.\n\t•\tDejte si koupel s mořskou solí nebo zajděte do spa, naplní Vás to energií.\n\t•\tNezapomeňte věnovat čas a pozornost otci.\n\t•\tVyhněte se škodlivým návykům a přejídání.\n\t•\tNetříštěte síly mezi mnoho úkolů: soustřeďte se na jednu hlavní věc, která je pro Vás důležitá.\n\nOblast financí:\nDnes Vás čeká stabilita v pracovních záležitostech. Uzavírejte obchody a navazujte spolupráci, vše proběhne úspěšně a bude pro Vás výhodné. Při řešení různých otázek jednejte diplomaticky.\n\nOblast vztahů:\nTento den je určen k prohloubení duševní blízkosti s partnerem a rodinou. Čekají Vás dnes také nová seznámení, která mohou přerůst v dlouhodobé vazby. Otevírejte se lidem a vstřícně je přijímejte.\n\nOblast zdraví:\nDnes je velmi důležité udržet si stabilní emoční stav, proto se snažte mít své emoce pod kontrolou. Vhodné je také vzdát se škodlivých návyků a nepřejídat se.","2":"Rovnováha, soulad a klid jsou dnes pro Vás nejdůležitější. Věnujte čas svému duševnímu rozpoložení a vzpomeňte si, co Vás těší a naplňuje energií a klidem. Dnes je ten nejlepší den na to, abyste se podívali do sebe a pochopili potřeby svého hlubokého „Já“.\n\nDoporučení:\n\t•\tNepřecházejte z jedné krajnosti do druhé, udržujte rovnováhu a klid.\n\t•\tProjděte se u vody, naplní Vás to energií.\n\t•\tProjevte svůj talent v tvoření a umění, vzpomeňte si, co už dlouho chcete uskutečnit, a pusťte se do toho.\n\t•\tVěnujte se technikám pro harmonizaci svého vnitřního stavu.\n\t•\tStrávte čas se svou rodinou.\n\t•\tVzdejte se těžkého a škodlivého jídla a dejte přednost prospěšným a zdravým potravinám.\n\nOblast financí:\nNaplánované pracovní záležitosti se dnes vyřeší v klidu a snadno. Je to příznivý den pro nový projekt, obchody a výhodná partnerství.\nA pamatujte: dnes je třeba jednat se všemi taktně.\n\nOblast vztahů:\nDnešní den je ideální pro upřímné rozhovory o intimních věcech s lidmi, které milujete a kteří pro Vás hodně znamenají. Nebojte se jim otevřít, posílí to Vaše vztahy.\nČekají Vás také nová seznámení s lidmi, kteří ve Vašem životě zůstanou nadlouho. Můžete například potkat duchovního vůdce či učitele, který Vám pomůže rozvinout Váš talent.\n\nOblast zdraví:\nDnes je lepší omezit se v jídle. Snažte se jíst zdravě, jinak mohou vzniknout problémy se žaludkem a střevy.\nVaším hlavním úkolem je dnes udržet si duševní klid a nepropadat při komunikaci s lidmi negativním emocím.","3":"Dnes je ideální čas k tomu, abyste se vnitřně zklidnili a dosáhli harmonie.\nVěnujte pozornost činnostem, které Vám přinášejí potěšení a radost. Trávte více času u vody, zachovejte umírněnost a trpělivost, nepřetěžujte se povinnostmi a odložte spěch a shon na jiný den. Snažte se vyhýbat agresivitě, chamtivosti a konfliktům.\n\nDoporučení:\n\t•\tZachovejte si rovnováhu a klid, vyhýbejte se emočním výkyvům a negativním emocím.\n\t•\tKontakt s vodou Vám pomůže načerpat energii. Můžete proto zajít do spa, dát si koupel s mořskou solí nebo se projít u vody.\n\t•\tProjevte svůj talent a emoce v tvoření a umění.\n\t•\tVěnujte čas technikám pro vnitřní harmonii.\n\t•\tStrávte čas se svou rodinou.\n\t•\tDejte přednost prospěšnému a zdravému jídlu a vyhýbejte se přejídání.\n\nOblast financí:\nNaplánované obchodní záležitosti se dnes vyřeší bez napětí a s lehkostí. Můžete uzavírat dohody a vstupovat do partnerství, bude to pro Vás výhodné.\nPamatujte: obzvlášť důležité je jednat taktně a diplomaticky a kontrolovat své emoce.\n\nOblast vztahů:\nToto je den pro nová seznámení, ale také pro hluboké rozhovory s blízkými a milovanými lidmi. Snažte se ostatním více otevírat a zároveň přijímejte jejich otevřenost.\n\nOblast zdraví:\nDnes je třeba důkladně dbát na svou stravu a nepřejídat se. Snažte se také udržovat si emoční klid, zajistí Vám to dobré zdraví.","4":"Dnes je důležité neupadat do krajností, zachovávat rovnováhu a neztrácet klid.\n\nDoporučení:\n\t•\tZačněte den meditací.\n\t•\tDnes se vyhýbejte škodlivému jídlu a nápojům.\n\t•\tDodržujte pitný režim.\n\t•\tNenechte se unést emočními výkyvy, zachovejte klid.\n\nOblast financí:\nDnes je velmi vhodný den pro jednání a navazování nových obchodních kontaktů. Nečekejte však rychlý růst ani okamžité výsledky.\n\nOblast vztahů:\nPokud máte partnera, projevte mu něhu a péči. Hlavní však je nenechat se ovládnout emocemi.\n\nOblast zdraví:\nDnes Vám bude zdraví sloužit, a pokud Vás trápily nějaké zdravotní potíže, může dojít i k uzdravení. V každém případě naslouchejte signálům svého těla. Pokud cítíte, že něco není v pořádku, obraťte se na lékaře.","5":"Dnes je velmi důležité věnovat čas sobě a činnostem, které Vám přinášejí potěšení. Zamyslete se, co to může být, a pusťte se do toho! Nic neuspěchejte, vše dělejte v klidu, netříštěte síly mezi mnoho úkolů a s nikým se nehádejte, je zbytečné ztrácet tím energii.\n\nDoporučení:\n\t•\tTrávte více času v kontaktu s vodou: dejte si sprchu, koupel nebo zajděte do bazénu.\n\t•\tVěnujte se činnostem, které Vám přinášejí radost a do kterých se z nějakého důvodu dlouho neodvažujete pustit.\n\t•\tNepouštějte se do hádek ani sporů.\n\t•\tBuďte v kontaktu se svým otcem: zavolejte mu nebo ho navštivte. Pokud se s ním setkat nemůžete nebo už není mezi živými, promluvte si s ním v myšlenkách.\n\t•\tSnažte se dnes jíst méně.\n\t•\tNespěchejte, každé své činnosti vdechněte smysl a mějte z ní radost.\n\nOblast financí:\nDnes je vynikající den pro uzavírání smluv a obchodních dohod a pro navazování partnerství. Všechno proběhne snadno a úspěšně.\n\nOblast vztahů:\nOtevřete se novým seznámením, je pravděpodobné, že přerostou v dlouhodobé vztahy. Nezapomeňte také věnovat čas svým blízkým a rodině, ucítíte, jak moc Vás to naplní.\n\nOblast zdraví:\nSnažte se nepropadat úzkosti a neprojevovat agresi, mohlo by Vás to vyvést z rovnováhy. Dnes je velmi důležité mít své emoce pod kontrolou.","6":"Věnujte zvláštní pozornost dětem. Pokud je zatím nemáte, zaměřte se na synovce, neteře či děti přátel nebo známých. Nespěchejte, spěch může dnešní den zkazit. Snažte se také nepřeskakovat neustále z jedné činnosti na druhou. Je lepší dokončit jednu věc než jich několik dělat povrchně.\n\nDoporučení:\n\t•\tUdělejte to, co Vás baví: jděte nakupovat, zajděte do spa, sejděte se s přáteli, věnujte se tvoření, jednoduše dělejte to, co Vám přináší opravdové potěšení.\n\t•\tVěnujte zvláštní pozornost a čas svému otci, dnes je to obzvlášť důležité.\n\t•\tSnažte se vzdát škodlivého jídla a přejít na zdravou, vyváženou stravu.\n\t•\tTrávte více času v kontaktu s vodou, pocítíte, že se Vaše energie výrazně zvýší.\n\nOblast financí:\nVšechny záležitosti spojené s obchodními dohodami, smlouvami a partnerstvími budou úspěšné. Pusťte se do toho a jednejte rozhodněji!\n\nOblast vztahů:\nSnažte se strávit den či večer s partnerem a s rodinou. A pokud zatím nejste ve vztahu, je docela pravděpodobné, že právě dnes potkáte toho pravého člověka.\n\nOblast zdraví:\nSnažte se ovládat sebe i své emoce. Není vhodné prudce reagovat na slova nebo návrhy, k ničemu dobrému to nevede."},"15":{"1":"Prožijte dnešní den naplno. Pokud jste si přáli změnit vzhled a styl, pusťte se do toho! Dodejte svému vzhledu jiskru, kupte si nové krásné šaty nebo košili a vyrazte v nich do restaurace v příjemné společnosti.\nUvědomte si svou hodnotu, nebojte se flirtovat. Dnes ale nedopusťte žárlivost ani konflikty.\n\nDoporučení:\n\t•\tDovolte si s radostí utratit peníze za to, co jste si už dlouho přáli.\n\t•\tPřipravte něco romantického pro někoho, koho milujete.\n\t•\tDnes se vzdejte kávy, cigaret, alkoholu a hazardních her.\n\t•\tOvládejte své emoce.\n\nOblast financí:\nDnes se může objevit výhodná nabídka v oblasti podnikání, zvažte ji. V pracovním kolektivu vytvářejte přátelskou atmosféru. Ostatní Vás ale dnes mohou provokovat ke konfliktům, nenechte se do nich vtáhnout.\nPokud objevíte chybu v práci, neobviňujte se, analyzujte situaci, najděte řešení a načrtněte plán postupu.\n\nOblast vztahů:\nPokud jste ve vztahu, nehledejte na partnerovi nedostatky a neprovokujte konflikty, naopak svou energii využijte v dobrém: přidejte vztahu jiskru, projevte lehkost a hravost.\nPokud jste zatím bez vztahu, máte dnes velkou šanci se seznámit. Buďte ale na pozoru: snažte se vidět, co se skrývá za krásnými slovy a vzhledem. A hlavně nevstupujte do milostných trojúhelníků.\n\nOblast zdraví:\nZaveďte do svého života správné návyky: vstávejte dříve, věnujte se meditaci zaměřené na sebevyjádření, přehodnoťte svůj životní styl. Dodržujte režim spánku, práce a odpočinku. Zbavte se návyků, které škodí Vašemu zdraví, zajděte si na masáž a navštivte lékaře, pokud Vás něco trápí.","2":"Dnešní den pro Vás rozhodně nebude všední! Pečlivě sledujte, kam směřujete svou energii, měla by „téct“ tím směrem, který potřebujete.\n\nDoporučení:\n\t•\tBuďte dnes aktivnější: komunikujte, seznamujte se, dělejte to, co Vám přináší pozitivní emoce!\n\t•\tVyhněte se toxickým projevům.\n\t•\tDnes se můžete zamilovat, vybírejte ale opatrně.\n\t•\tNavštivte stylistu, přidejte do svého vzhledu špetku originality.\n\t•\tVnímejte sebe, ostatní a život.\n\t•\tBuďte odvážnější, projevujte se, ale pamatujte: konflikty dnes nevedou k ničemu dobrému, proto ovládejte své emoce a nikoho neprovokujte.\n\t•\tJe vhodné navštívit chrám nebo jiné duchovní místo.\n\nOblast financí:\nDnes můžete dosáhnout velkého úspěchu, hlavní je jednat s obchodními partnery co nejpoctivěji a nejotevřeněji. Může se objevit zajímavá nabídka v oblasti podnikání, nenechte si ji ujít. A pokud pracujete jako zaměstnanec, je pravděpodobné povýšení nebo bonus.\nJe velmi důležité vytvořit v kolektivu přátelskou atmosféru: pohostěte kolegy nebo podřízené, poděkujte jim za spolupráci a dobře odvedenou společnou práci.\n\nOblast vztahů:\nPozorujte, co se dnes odhalí: možná se dočkáte vyznání. Může také dojít k zajímavému seznámení a vzniku sympatií, ale nepodléhejte pokušení.\nPokud máte partnera, pozvěte ho na rande. Vašemu vztahu to dodá novost, vášeň a romantiku.\nA pokud zatím nejste ve vztahu, máte velkou šanci na úspěch, hlavně nezůstávejte doma. Vyberte si krásné oblečení, vylaďte svůj vzhled a nebude možné Vás přehlédnout.\n\nOblast zdraví:\nDnes je vynikající den k tomu, abyste se vzdali škodlivých návyků. Hýčkejte své tělo: věnujte se sportu, zajděte si na masáž a nezapomínejte na zdravou stravu.\nMůže ožít Váš intimní život, dokonce je tu i šance na těhotenství.","3":"Energie dne je plná svodů a silných dojmů! Přijměte ji, ale neztrácejte hlavu.\nDnes mohou přijít také nová seznámení, obchodní nabídky, dobrodružství a pokušení. Nebojte se, Vaše uvědomělost Vás povede správnou cestou.\nBuďte otevřenější a projevujte se, odhoďte ostych stranou, věřte si!\n\nDoporučení:\n\t•\tPřidejte krásu do interiéru a nejen tam. Udělejte si radost: kupte si něco luxusního, po čem toužíte.\n\t•\tOživte svůj dnešní vzhled nebo jej změňte, pokud jste si změnu už dlouho přáli.\n\t•\tStrávte večer v příjemné společnosti a prostředí.\n\t•\tPamatujte: je důležité vyhýbat se provokacím a konfliktům.\n\nOblast financí:\nDnes je možný postup na vyšší pozici nebo bonus.\nVěnujte pozornost nabídkám, které k Vám přicházejí, jednejte poctivě a nenechte se oklamat.\nSnažte se také vytvořit v kolektivu přátelskou atmosféru, uspořádejte akci pro sblížení týmu.\n\nOblast vztahů:\nHeslem dnešního dne je vášeň a uvolněnost. Je ale důležité pamatovat na to, aby Vaše činy nikomu neubližovaly!\nPokud jste ve vztahu, nebojte se do něj vnést nové pocity! Pozvěte partnera na rande na nečekané místo a oblečte se tak, abyste ho ohromili. Váš vztah to ještě posílí.\nA osamělým srdcím dnešek slibuje seznámení. Nebude to úplně jednoduché, ale nudit se rozhodně nebudete. Hlavně se ujistěte, že nevstupujete do milostného trojúhelníku.\n\nOblast zdraví:\nVěnujte pozornost svému tělu, zařaďte do svého režimu léčebné procedury, snažte se zbavit škodlivých návyků.\nPostarejte se také o potravu pro mysl a duši: přidejte do svého života duchovní praktiky, navštivte chrám, poděkujte Stvořiteli za vše.","4":"Den může být zářivý a nezapomenutelný. Dnes Vám budou lidé obzvlášť naslouchat, proto můžete dosáhnout mnohého! Mohou Vám nabídnout něco lákavého, výhodného či velmi svůdného. Nenechte se ale zlákat a zvažte, zda nabídka nepoškozuje něčí čest a důstojnost.\n\nDoporučení:\n\t•\tNemanipulujte s lidmi, neprojevujte vůči nim agresi ani negativitu.\n\t•\tNenechte se zlákat pokušením, nevstupujte do milostných trojúhelníků, nepodléhejte závislostem. Naopak, dnes je nejvhodnější den, abyste se jich zbavili.\n\t•\tVěnujte se praktice zaměřené na odhalení a přijetí své sexuality a stinných stránek.\n\nOblast financí:\nDnes mohou peníze přijít z nečekaných zdrojů, z Vašeho okolí. Buďte ale ve střehu, abyste se nezapletli do podvodu.\n\nOblast vztahů:\nDnes může ve vztahu vzplanout vášeň! Zaměřte se na svého partnera a vyzkoušejte spolu různé nové a neobvyklé věci, abyste mezi sebou rozdmýchali jiskru.\nPokud nejste ve vztahu, může se dnes ve Vaší blízkosti objevit někdo svůdný.\n\nOblast zdraví:\nDnes můžete pociťovat silnou únavu. Je to znamení, že je načase vzdát se škodlivých návyků, abyste získali silný příliv energie.","5":"Dnes bude Vaše osobnost pro okolí obzvlášť výrazná, což může vést k významným úspěchům.\nMohou se objevit lákavé a výhodné nabídky, ale je důležité nenechat se svést pokušením a pečlivě zvážit každou situaci, aby neutrpěla Vaše čest a důstojnost.\nDen může být zářivý, vášnivý a nezapomenutelný!\n\nDoporučení:\n\t•\tVyhýbejte se manipulacím, agresi a negativitě ve vztazích s ostatními lidmi.\n\t•\tPozor na pokušení, vyhýbejte se komplikovaným milostným situacím a snažte se nepodléhat závislostem. Dnes je příznivý den k tomu, abyste se jich zbavili.\n\t•\tVěnujte čas sebepoznání a přijetí svých stinných stránek, zejména v sexuální oblasti.\n\t•\tChoďte na rande.\n\nOblast financí:\nProjevte se a peníze si Vás samy najdou. Dnes je možný nečekaný finanční příjem od někoho z Vašeho okolí. Mějte se ale na pozoru, abyste se nestali obětí podvodu.\n\nOblast vztahů:\nDnes může ve vztahu vzniknout vášnivá přitažlivost. Zaměřte se na svého partnera, vyzkoušejte něco nového a neobvyklého, abyste vášeň rozdmýchali.\nPokud partnera nemáte, je velmi možné, že se objeví právě dnes.\n\nOblast zdraví:\nV intimní oblasti byste se měli obzvlášť důkladně chránit. Dnes také není vhodné podléhat škodlivým návykům a závislostem, může Vás to vyčerpat, ubrat Vám energii a vést k nemocem.","6":"Dnes se můžete setkat se stinnou stránkou své povahy. Může se projevit v nutkání jednat nečestně nebo ustoupit od vlastních principů. Možná Vás k tomu podnítí náhlý vnitřní impuls v podobě závisti, žárlivosti, chamtivosti či dokonce touhy po moci.\nJe důležité se za to neodsuzovat, nepřenášet odpovědnost na jiné a tyto pocity nepotlačovat. Raději využijte tento okamžik k sebepoznání: pochopte a analyzujte příčiny tohoto impulzu, abyste je mohli zpracovat a stát se ještě lepším člověkem.\n\nDoporučení:\n\t•\tPracujte na svém přístupu k okolí, projevujte laskavost, upřímnost a soucit.\n\t•\tPomáhejte těm, kdo potřebují Vaši podporu.\n\t•\tZdržte se agrese a manipulací vůči ostatním.\n\t•\tVyhýbejte se závislostem a černé magii.\n\nOblast financí:\nDnes Vás může čekat úspěch v podnikání, tvorbě a vědě. Kolem Vás se spouští řada pozitivních procesů, které nakonec povedou k materiálnímu blahobytu. Nejdůležitější je jednat čestně a ve prospěch druhých.\n\nOblast vztahů:\nHeslem dnešního dne je vášeň. Nasměrujte ji pozitivně a rozdmýchejte v sobě jiskru: svou sexualitu a přitažlivost.\n\nOblast zdraví:\nDnes je vynikající den k tomu, abyste se zbavili jakékoli závislosti. Využijte toho!"},"16":{"1":"Dnes nejspíš budete mít chuť vytvořit něco nového! A navíc Vás napadnou skvělé nápady, jak zlepšit svůj byznys nebo vztahy. Hlavně se nezastavujte a uskutečněte je.\nA co je velmi důležité: věřte si, sledujte své emoce a nedovolte, aby Vás ovládla negativita (jinak hrozí, že se uchýlíte k agresi a zničíte vše, co Vám přijde do cesty).\n\nDoporučení:\n\t•\tVěnujte se sportu, fitness nebo józe.\n\t•\tVzdejte se sladkostí.\n\t•\tStanovte si cíle a plány na následující měsíce.\n\t•\tZpracujte své křivdy: napište dopis vděčnosti, požádejte o odpuštění, přečtěte si knihu C. Tippinga „Radikální odpuštění“.\n\t•\tSepište si seznam nedokončených záležitostí, které Vám v myšlenkách ubírají energii, a buď je dokončete, nebo se jich vzdejte, pokud už nejsou aktuální.\n\t•\tNepřikládejte přílišnou váhu materiálním věcem, zapojte se do dobročinnosti.\n\t•\tNavštivte duchovní akci, například gongovou meditaci, ženy mohou zajít na ženský kruh.\n\t•\tPokud cítíte negativitu, strávte chvíli o samotě, meditujte, projděte se, odpočiňte si.\n\nOblast financí:\nV práci projevte kreativitu a inovativní přístup, realizujte všechny své geniální nápady. Také vytvořte něco hmotného, opravte či zmodernizujte nějaký předmět nebo mu dejte druhý život, přinese Vám to úspěch.\n\nOblast vztahů:\nPokud jste ve vztahu, mohou nastat konflikty: naučte se vztahy udržovat, nikoliv je ničit. Sestavte si s partnerem plány na následujících 3 až 5 let. A abyste měli emoce pod kontrolou, vymyslete si stop slovo.\nA rozhodně se s partnerem věnujte činnostem, které Vás spojují: zajděte například do keramické dílny nebo na společné focení.\n\nOblast zdraví:\nVěnujte se sportu, častěji meditujte. Pokud jste dlouho nebyli na lékařském vyšetření, bylo by vhodné ho absolvovat dnes.\nA také dávejte pozor na silnici, může dojít k nehodě.","2":"Dnes pravděpodobně pocítíte inspiraci k tvoření a novým začátkům, ať už v podnikání, nebo v osobním životě. Je důležité nezastavovat se, ale realizovat své nápady! Věřte si, vše se Vám podaří.\nKontrolujte ale své emoce, abyste se vyhnuli negativním následkům.\n\nDoporučení:\n\t•\tVěnujte se sportu, józe nebo fitness.\n\t•\tVynechte ze svého jídelníčku sladké.\n\t•\tSestavte si plány do budoucna.\n\t•\tZpracujte své křivdy a pracujte na odpuštění.\n\t•\tVěnujte se nedokončeným záležitostem, které Vám odebírají energii.\n\t•\tPomozte ostatním tím, že se zapojíte do dobročinnosti.\n\t•\tNavštivte duchovní akci pro relaxaci.\n\nOblast financí:\nVe finanční oblasti věnujte větší pozornost svým emocím, abyste neohrozili to, čeho jste již dosáhli. Projevujte kreativitu v práci a realizujte své nápady.\n\nOblast vztahů:\nNaučte se udržovat a rozvíjet vztah tím, že budete s partnerem vytvářet plány do budoucna. Najděte si společné aktivity, které posílí Vaši lásku.\nPokud jste zatím bez partnera, nespěchejte do vztahu, prozatím se jen seznamujte.\n\nOblast zdraví:\nPečujte o své zdraví, věnujte se sportu, meditujte. Pokud jste dlouho nebyli na lékařské prohlídce, určitě ji absolvujte.\nA ano, dávejte dnes pozor na silnicích!","3":"Hlavně se dnes nezastavujte a splňte vše, co jste si na den naplánovali. Možná pocítíte inspiraci a budete mít chuť tvořit, neodpírejte si to. Věřte si a kontrolujte své emoce, pomůže Vám to vyhnout se negativním následkům.\n\nDoporučení:\n\t•\tNavštivte duchovní akci, na kterou jste si už dlouho přáli jít.\n\t•\tVěnujte se dobročinnosti.\n\t•\tUčte se odpouštět lidem, nedržte v sobě křivdy.\n\t•\tSepište si plány na nejbližší budoucnost.\n\t•\tSnažte se jíst méně sladkostí.\n\t•\tBuďte aktivnější: věnujte se sportu, józe atd.\n\nOblast financí:\nHlavní je dnes projevit v práci kreativitu. A brzy uvidíte, že to přináší pozitivní výsledky.\n\nOblast vztahů:\nSnažte se vnést do vztahu s partnerem více rozmanitosti: najděte si společný koníček a věnujte se mu, ještě více Vás to sblíží.\nA pokud jste zatím bez partnera, nespěchejte do vztahu a užijte si, že jste sami.\n\nOblast zdraví:\nPokud jste dlouho nebyli na kompletní lékařské prohlídce, navštivte lékaře a nechte se vyšetřit, je to velmi důležité.","4":"Dnes se Vám otevřou možnosti k úspěchu ve všech oblastech. Nastal čas změn, kdy je důležité přehodnotit svůj život, vzdát se starých přesvědčení a nebát se pustit do něčeho nového.\nPokud máte konflikty se svými blízkými, je dnes ideální čas k usmíření. Situace by se mohla zhoršit, proto ji raději vyřešte bez prodlení.\n\nDoporučení:\n\t•\tK obnovení energie nezbytně potřebujete odpočinek.\n\t•\tPomáhejte lidem ve svém okolí s jejich „probuzením“.\n\t•\tZbavte svůj prostor nepotřebných věcí.\n\t•\tPřijímejte změny v životě s vděčností.\n\t•\tVěnujte se duchovním praktikám, modlitbě nebo meditaci.\n\nOblast financí:\nDnes je dobrý den k tomu, abyste začali něco nového a opustili staré. Je důležité najít své poslání a usilovat o sebezdokonalování.\nDnešek je také vhodný pro nákup nemovitosti, rozšíření podnikání nebo změnu bydliště. Mohou vzniknout dlouhodobé a perspektivní obchodní vztahy, proto všemu směle řekněte „ano“!\n\nOblast vztahů:\nSnažte se vnášet do vztahů stabilitu, klid a harmonii. Neprojevujte agresi, hledejte společnou řeč s lidmi kolem sebe. Podělte se s nimi o to, co máte, ale nezapomínejte na své hranice a potřeby.\nPamatujte, že ochota podpořit druhé a bezpodmínečná láska jsou klíčové pro vytváření pevných vztahů plných důvěry.\n\nOblast zdraví:\nPro udržení zdraví je třeba vyjadřovat emoce, odpočívat a věnovat se fyzickému cvičení.","5":"Dnes je příznivý čas pro duchovní probuzení, a proto je to vhodný den k opuštění starých zvyků.\n\nDoporučení:\n\t•\tSoustřeďte se na duchovní rozvoj a sebepoznání.\n\t•\tZačněte si vést deník vděčnosti.\n\t•\tDnes je třeba studovat hluboké poznatky o světě, počínaje psychologií a konče numerologií.\n\t•\tŽijte přítomností, snažte se děkovat za všechny maličkosti v životě.\n\t•\tDnes můžete začít praktikovat askezi.\n\nOblast financí:\nDnes je třeba zbourat staré modely a zavést zcela nové přístupy, dosáhnete tak rychleji svých cílů.\nBuďte odvážnější a vytrvalejší, spouštějte projekty, i když riskujete! Schopnost vzdát se zavedených schémat, přicházet s novými nápady a úspěšně je realizovat Vám otevře nové finanční možnosti.\n\nOblast vztahů:\nPokud dojde ke konfliktům s Vaším okolím, je třeba je vyřešit ještě dnes, jinak se mohou zhoršit.\nInspirujte ostatní svým příkladem a sdílejte duchovní znalosti. Usilujte o vytváření a posilování vztahů, nikoliv o jejich ničení.\nPokud jste bez partnera, možná nastal čas přehodnotit své představy o lásce a pochopit její pravý význam.\n\nOblast zdraví:\nDnes je den pro restart. Proto je důležité dbát na své zdraví, naslouchat svému tělu a nepřetěžovat se, abyste udrželi imunitu v pořádku.","6":"Dnes je vynikající den pro rozvoj optimismu a hledání příležitostí k osobnímu a duchovnímu růstu.\nJe také třeba rychle se rozhodovat a změnit svůj přístup k vnějším okolnostem.\n\nDoporučení:\n\t•\tVěnujte se sportu.\n\t•\tMeditujte, věnujte se józe, navštivte chrám nebo své místo síly.\n\t•\tVěnujte čas úklidu a zbavte svůj prostor nepotřebných věcí.\n\t•\tStudujte architekturu, design nebo stavebnictví.\n\t•\tPřijímejte jakékoliv změny s vděčností.\n\nOblast financí:\nDnes je důležité vystoupit z komfortní zóny a nepochybovat o svých schopnostech.\nŘešte náročné úkoly, nebojte se vynaložit úsilí, překonávat překážky a postupovat vpřed.\n\nOblast vztahů:\nDnes je důležité kontrolovat své emoce: pečlivě vybírejte slova a vyhýbejte se konfliktům. Přinášejte změny do života lidí kolem sebe a pomáhejte jim vykročit na novou cestu.\nVyhýbejte se pýše, ponižování druhých a agresi, jednejte se všemi jako se sobě rovnými.\n\nOblast zdraví:\nNezapomínejte dbát na své zdraví a na prevenci.\nDnes je příznivý den pro zdravotní prohlídku a laboratorní vyšetření. Máte velkou šanci obnovit a posílit své zdraví."},"17":{"1":"Tento den je ideální pro kreativní a výrazné osobnosti. Nebojte se dnes dát o sobě vědět, ukažte světu své talenty a jedinečnost.\nPokud obvykle nebýváte středem pozornosti, je to skvělá příležitost konečně se projevit a získat pozornost a uznání od lidí. Odvažte se.\n\nDoporučení:\n\t•\tUspořádejte dnes na sociálních sítích živé vysílání na jakékoliv téma.\n\t•\tNavštivte kreativní workshop.\n\t•\tObjednejte se na profesionální focení.\n\t•\tPodívejte se na motivační film.\n\t•\tSnažte se zkrotit svou pýchu.\n\t•\tProžijte den s otevřeným srdcem.\n\nOblast financí:\nDnes můžete počítat s podporou a pomocí v různých formách, jako jsou peníze, dárky nebo kariérní postup. Vaše úsilí přinese zisk a také otevře nové příležitosti.\n\nOblast vztahů:\nVěnujte čas své polovičce. Pozvěte ji na hezké rande. Nezapomeňte zapojit fantazii a vymyslet něco neobvyklého, kreativního.\nPokud zatím nikoho nemáte, prospěje Vám dnes návštěva akcí a setkání s přáteli.\n\nOblast zdraví:\nVaše zdraví bude dnes na vzestupu, pocítíte příliv sil a energie.\nPokud ale máte sklony k alergiím a nesnášenlivosti některých potravin, dávejte si pozor.","2":"Dnes potřebujete sebevědomí na sto procent!\nSdílejte svůj vnitřní svět s ostatními lidmi. Pokud Vás pozvou na veřejnou akci, rozhodně to přijměte. Zvolte elegantní oblečení, dejte si záležet na účesu a celkové úpravě, ať se cítíte jako skutečná hvězda.\n\nDoporučení:\n\t•\tVěnujte čas své oblíbené činnosti.\n\t•\tZamyslete se, v čem spočívá Vaše jedinečnost a autentičnost.\n\t•\tProzraďte sledujícím na svém blogu něco zajímavého o sobě.\n\t•\tDejte si záležet na působivém vzhledu.\n\t•\tNavštivte veřejnou akci.\n\nOblast financí:\nDnes se může Váš koníček posunout na novou úroveň. Pracujte na sobě, rozvíjejte své talenty a zamyslete se, jak můžete svou oblíbenou činnost zpeněžit.\nCelkově je den z finančního hlediska velmi příznivý: mohou přijít nečekané dárky, výhodné nabídky i kariérní postup. Hlavně o sobě nepochybujte!\n\nOblast vztahů:\nDnes je skvělý den na navazování nových kontaktů. Mohou být perspektivní, a to jak v obchodním, tak i v romantickém smyslu.\nPokud již máte partnera, nezapomeňte mu věnovat čas. Promluvte si s ním upřímně, posílí to Vaše vzájemné pouto.\n\nOblast zdraví:\nDnes se Váš fyzický stav zlepší, pocítíte spoustu sil a energie.\nNepřetěžujte se ale prací. Pokud je to možné, dopřejte si volno a prožijte den podle svého.","3":"Věřte dnes tomu, že jste opravdová hvězda.\nZaměřte se na rozvoj svých talentů a charismatu. Pamatujte, že v sobě od narození nosíte jedinečné kvality.\nA navíc je to nádherný den na to, abyste se začali projevovat a dali o sobě světu vědět.\n\nDoporučení:\n\t•\tBuďte dnes zářivější a nápadnější.\n\t•\tNavštivte akci na téma, které Vás inspiruje.\n\t•\tSdílejte na sociálních sítích odborný příspěvek.\n\t•\tNapište si dopis o sobě jako o hlavní postavě filmu: Kdo jste? Jaké máte vlastnosti? Jak vypadá Váš ideální život?\n\nOblast financí:\nStrávte dnes více času na veřejných místech, kde můžete načerpat další dávku energie a inspirace.\nMožná se Váš koníček stane profesí a cestou k úspěchu a hmotnému blahobytu. Využijte k tomu své dovednosti a znalosti.\n\nOblast vztahů:\nVymyslete pro svou polovičku kreativní rande. Určitě se Vám podaří ji překvapit! A samozřejmě to pozitivně ovlivní Váš vztah.\nBuďte v komunikaci s lidmi otevření, neklamte je ani v drobnostech.\n\nOblast zdraví:\nDnes je skvělý den, budete přímo sršet energií, ale je důležité správně ji nasměrovat.\nNepřetěžujte se a nesoustřeďte se příliš na práci. Dnes je lepší věnovat pozornost sobě a tomu, jak se cítíte.","4":"Dnes je skvělý den pro tvořivost. Můžete jít na workshop a uskutečnit všechny své kreativní nápady. Také se u Vás může rozvinout romance, ale pokud jste ve vztahu, v žádném případě nepodlehněte pokušení.\n\nDnešní den je vhodný i k tomu, abyste začali něco nového, co zatím jen odkládáte. A dopřejte si neplánovaný odpočinek: můžete se projít před spaním nebo si pustit svůj oblíbený film.\n\nDoporučení:\n\t•\tDnes můžete strávit příjemný večer v kruhu přátel.\n\t•\tNavštivte kreativní workshop.\n\t•\tUdělejte to, co už dlouho odkládáte.\n\t•\tDovolte si dnes zazářit.\n\nOblast financí:\nDnes se Vás může někdo pokusit podvést, tak buďte ve střehu. Můžete ale také dostat příjemnou zprávu, bonus nebo nečekané peníze z jiných zdrojů.\n\nOblast vztahů:\nUdělejte si dnes čas na svou polovičku a připravte pro ni něco neobvyklého, třeba romantickou večeři. Promluvte si spolu upřímně, posílí to Vaše vzájemné pouto.\nPokud zatím nikoho nemáte, prospěje Vám dnes návštěva akcí a setkání s přáteli.\n\nOblast zdraví:\nDnes pocítíte příliv sil a energie, je ale důležité správně ji nasměrovat.\nNepřetěžujte se prací, vyhněte se alergenním potravinám a najděte si čas na odpočinek.","5":"Zdá se, že Vás čeká den plný různorodých událostí a možností k sebevyjádření! Věnujte se tvořivosti, opravdu Vás nabije energií.\n\nDoporučení:\n\t•\tNavštivte kreativní workshop nebo kurz, může to být vynikající způsob, jak odhalit svůj potenciál a užít si nové zkušenosti.\n\nOblast financí:\nBuďte ve střehu a zacházejte s penězi opatrně: dnes se Vás může někdo pokusit podvést. Zároveň se ale neuzavírejte před možnostmi: je to vynikající čas začít něco nového, k čemu se zatím nedokážete odhodlat.\n\nOblast vztahů:\nPozvěte svou polovičku na romantický večer nebo večeři, vytvoříte tak výjimečnou atmosféru a posílíte svůj vztah.\n\nOblast zdraví:\nDnes pečlivě sledujte své zdraví. Vyhněte se alergenním potravinám, najděte si čas na odpočinek a péči o sebe. Procházka před spaním nebo Váš oblíbený film Vám pomohou uvolnit se a načerpat energii.","6":"Dnes je Váš den! Rozvíjejte se, projevujte se, užívejte si každý okamžik. Máte vynikající příležitost ukázat své talenty.\nProjevte své jedinečné kvality a zazařte jako jasná hvězda.\nNíže najdete několik dalších doporučení, díky kterým bude Váš den ještě bohatší a zajímavější!\n\nDoporučení:\n\t•\tVyzkoušejte nového koníčka nebo aktivitu, která Vás vždy přitahovala. Může to být tvůrčí činnost, sport, hudba nebo něco jiného.\n\t•\tStrávte čas v kruhu lidí, kteří Vás inspirují a podporují.\n\nOblast financí:\nNapište na sociální sítě o svých úspěších, zajímavých projektech nebo znalostech. Pomůže Vám to rozvíjet osobní značku.\n\nOblast vztahů:\nPřipravte pro svou polovičku něco zvláštního: romantickou večeři, neobvyklou akci nebo dobrodružství. Udělejte si čas na opravdový společný rozhovor.\n\nOblast zdraví:\nNajděte si čas na cvičení, které Vás baví. Dbejte na stravu a odpočinek, ať si udržíte dostatek energie."},"18":{"1":"Dnes budete mít chuť stáhnout se do ústraní a vytvořit si doma útulno a pohodlí.\nKlidně si to dovolte, ale zároveň se před společností neuzavírejte příliš dlouho.\nA také Vás dnes mohou pozvat na schůzku, určitě na ni jděte!\n\nDoporučení:\n\t•\tVěnujte se práci na sobě: odpusťte křivdy a nebojte se otevřít někomu svou duši.\n\t•\tVěnujte se duchovním praktikám.\n\t•\tBuďte ve spojení s přírodou, vydejte se na procházku a načerpejte energii z vody.\n\t•\tZavolejte rodičům.\n\t•\tPomáhejte lidem, věnujte se dobročinnosti a dobrým skutkům.\n\t•\tJednejte ve všem čestně a neklamte.\n\t•\tRozvíjejte intuici.\n\nOblast financí:\nPozor: nejsou vyloučeny intriky ze strany kolegů.\nPracujte s potěšením, zůstaňte věrni sobě a svým přáním, nevyhýbejte se novým nabídkám a setkáním.\nKromě toho nedávejte nevyžádané rady. Buďte moudřejší a trpělivější, vnímejte život jako příležitost, nikoli jako omezení.\n\nOblast vztahů:\nDnes je obzvláště třeba důvěřovat partnerovi. Učte se vzájemnému porozumění a harmonii ve vztahu.\nPokud zatím nejste ve vztahu, vydejte se na rande a seznamujte se s novými lidmi. Je dost možné, že potkáte svou lásku.\n\nOblast zdraví:\nDnes je ten nejlepší den postarat se o své zdraví! Nechte si udělat kompletní prohlídku a nevyhýbejte se léčbě, pokud Vás něco trápí. Snažte se uvolnit, pusťte si meditaci a určitě věnujte pozornost i zdraví svých dětí.","2":"Dnes nejspíš budete mít chuť pročistit svůj prostor od všeho starého. Pokud cítíte, že je to potřeba, rozhodně se zbavte všeho nepotřebného.\nVydejte se na procházku, ideálně k vodě, a nemyslete na nic. V takovém stavu k Vám mohou přijít důležité myšlenky.\nPokud Vás někdo požádá o pomoc, neodmítejte, a pokud pomůžete, nečekejte nic na oplátku.\n\nDoporučení:\n\t•\tZajděte si na setkání s přáteli.\n\t•\tVěnujte se duchovním praktikám a meditacím.\n\t•\tPromluvte si s matkou.\n\t•\tVěnujte se tvořivosti.\n\t•\tVyhoďte vše, co už dlouho nepoužíváte, a udělejte si pořádek v telefonu i v myšlenkách.\n\t•\tPokud vůči někomu chováte zášť, odpusťte mu, uleví se Vám.\n\nOblast financí:\nDnes je nejvhodnější čas ukázat svůj profesionální přístup. Věřte si! Neodbočujte z vytyčené cesty.\nTaké mějte na paměti, že je třeba projevit moudrost a trpělivost.\nPokud Vás nikdo o radu nežádá, nedávejte ji.\nA také nekritizujte ostatní a nezaměřujte se na negativní věci.\n\nOblast vztahů:\nPokud zatím nikoho nemáte, představte si svého budoucího partnera: vykreslete si jeho siluetu, popište si v duchu jeho povahové rysy. Zkrátka si v představách vytvořte svůj ideální vztah. A pamatujte: Vaše myšlenky se zhmotňují!\nA pokud ve vztahu jste, snažte se svému partnerovi ještě více důvěřovat a projevte mu péči.\n\nOblast zdraví:\nDnes není vyloučeno početí dítěte.\nMyslete jen na to dobré, myslete pozitivně! Zamyslete se, zda byste se neměli začít věnovat duchovnu, je to Váš zdroj energie!\nVěnujte větší pozornost svému zdraví, bude skvělé, pokud absolvujete kompletní prohlídku.\nA pokud máte děti, dbejte na jejich zdraví: není vyloučeno, že dnes onemocní.","3":"Možná si dnes uvědomíte své chyby a pochopíte, že je na čase začít pracovat se svými strachy.\nPokud se rozhodnete vydat na cestu, vyberte si místa u jezer, řek nebo moře.\n\nDoporučení:\n\t•\tNeuzavírejte se do sebe, snažte se komunikovat s lidmi.\n\t•\tVěnujte se dobrým skutkům, ale zároveň přijímejte pomoc od ostatních.\n\t•\tZapracujte na svých myšlenkách.\n\t•\tPovídejte si dnes se ženami.\n\t•\tNeutíkejte z reality do svého iluzorního světa, věnujte se meditacím a dalším duchovním praktikám.\n\t•\tZkuste si vzpomenout na svůj sen a rozebrat ho, mohou v něm být nápovědy k Vašim otázkám.\n\nOblast financí:\nHlavní lekcí tohoto dne je neuzavírat se před vnějším světem a nepodléhat stresu.\nA ano, vnímejte život jako příležitost, nikoli jako omezení, v takovém případě je Váš růst nevyhnutelný.\n\nOblast vztahů:\nDnes je důležité učit se budovat s partnerem vztah založený na důvěře: snažte se ho pochopit a chovat se k němu s péčí a úctou.\nA pokud zatím partnera nemáte, věnujte se práci na sobě a nalaďte se na nejlepší možný výsledek. Vytvořte si obraz své ideální druhé polovičky.\n\nOblast zdraví:\nPokud svému zdraví nevěnujete dostatečnou pozornost, napravte to dnes.\nSledujte výkyvy své nálady, snažte se myslet jen pozitivně, vyhýbejte se negativním myšlenkám. A pokud máte děti, pozorně sledujte i jejich zdraví. Může se jim oslabit imunita a mohly by onemocnět.","4":"Věnujte čas sobě a vytvoření útulného prostředí u sebe doma. A večer může být velmi zajímavý: možná dostanete pozvání na rande. Pokud se tak stane, neodmítejte a vydejte se na něj!\n\nDoporučení:\n\t•\tNaučte se odpouštět a nechat všechny křivdy odejít.\n\t•\tMeditujte, věnujte se duchovním praktikám.\n\t•\tBuďte v kontaktu se svými rodiči, neboť jsou Vaší silou.\n\t•\tUrčitě pomozte těm, kteří pomoc potřebují.\n\t•\tRozvíjejte svou intuici.\n\t•\tSnažte se neklamat ani v maličkostech.\n\nOblast financí:\nDnes se mohou objevit nové obchodní nabídky, nevyhýbejte se jim. Snažte se vkládat smysl do všeho, co v práci děláte, a vnímat, jak je to příjemné. A pokud Vás dnes nikdo nepožádá o radu, nedávejte ji.\n\nOblast vztahů:\nPokud máte partnera, naučte se mu důvěřovat, ještě více to posílí Váš vztah.\nA pokud zatím nejste ve vztahu, nebraňte se rande.\n\nOblast zdraví:\nJe na čase začít se věnovat svému zdraví! Pokud máte poslední preventivní prohlídku dávno za sebou, je nejvyšší čas to napravit.\nA pokud máte děti, vezměte na vyšetření i je. Pečujte důkladně o zdraví své i svých blízkých.","5":"Pokud dnes pocítíte, že Vás strachy zcela ovládají, je to signál, že je na čase začít s nimi pracovat.\nA pokud plánujete někam vyrazit, vyberte si raději místo poblíž vody: u řeky, jezera nebo moře.\n\nDoporučení:\n\t•\tPonořte se do sebe, ale neuzavírejte se před okolím.\n\t•\tNaučte se nabízet pomoc, pokud cítíte, že ji někdo potřebuje.\n\t•\tNezapomínejte na reálný svět, nezdržujte se v tom iluzorním.\n\t•\tPovídejte si více se ženami, dodá Vám to energii a přivede Vás to ke správným myšlenkám.\n\t•\tVzpomeňte si, zda se Vám něco zdálo, a pokud ano, zkuste sen rozebrat, mohou v něm být nápovědy k Vašim otázkám.\n\nOblast financí:\nAť se dnes děje cokoli, pamatujte, že Vás to nemůže svést z Vaší cesty. Mějte také na paměti, že život je vždy o příležitostech. Pokud k němu budete takto přistupovat, Váš růst bude nevyhnutelný.\n\nOblast vztahů:\nPokud máte partnera, snažte se o něj dnes více pečovat.\nA pokud ho zatím nemáte, zkuste si svou druhou polovičku představit.\n\nOblast zdraví:\nPečlivě sledujte zdraví svých dětí, je tu riziko onemocnění! Nezapomínejte ani na své zdraví: podstupte potřebná vyšetření a ujistěte se, že je vše v pořádku.","6":"Dnes je vhodný den na to, abyste doma přestavěli nábytek nebo pořídili nový kousek či roztomilé drobnosti, které zkrášlí interiér.\n\nDoporučení:\n\t•\tMeditujte, věnujte se oblíbeným praktikám, které Vás uklidňují a dodávají Vám energii.\n\t•\tSnažte se více procházet v přírodě.\n\t•\tOtevřete se lidem, nebojte se jim ukázat svou duši.\n\t•\tZavolejte svým rodičům a zjistěte, jak se mají.\n\t•\tVěnujte se charitě a pamatujte, že nejde vždy jen o peníze, ale také o laskavé skutky a slova.\n\nOblast financí:\nZa žádných okolností nezrazujte sami sebe, nesklánějte se před ostatními, pamatujte na své cíle a jděte za nimi.\nKolegové se dnes mohou zaplést do intrik, ale nepouštějte se s nimi do hádek, povzneste se nad to. A také se snažte vnímat příležitosti, které Vám pomohou růst.\n\nOblast vztahů:\nDnes je velmi důležité mít více trpělivosti a také projevovat svému partnerovi úctu a péči. Uvidíte, že to ocení.\nA pokud zatím nejste ve vztahu, neváhejte se seznamovat, možná potkáte lásku.\n\nOblast zdraví:\nNeignorujte své zdraví! Je na čase převzít odpovědnost za svůj stav a začít se o sebe aktivně starat. Podstupte kompletní zdravotní prohlídku, a pokud se objeví nějaké problémy, okamžitě je řešte."},"19":{"1":"Dnes je nádherný den pro zahájení nových projektů. Důvěřujte své intuici a výsledky na sebe nenechají dlouho čekat.\nA zkuste se obejít bez agrese a tlaku na lidi, „nespalte“ sebe ani ostatní.\n\nDoporučení:\n\t•\tStrávte čas ve společnosti podobně smýšlejících lidí.\n\t•\tDnes je skvělý den pro služební cesty a veřejná vystoupení, nebojte se projevit.\n\t•\tInspirujte své okolí a kolegy svými nápady, podporujte je.\n\t•\tNebojte se pustit do něčeho nového.\n\t•\tPokud pochybujete o svých úspěších, pracujte na svém sebevědomí a víře v sebe.\n\nOblast financí:\nBěhem dne Vám mohou přijít skvělé nabídky. Nenechte si je ujít, jsou přesně tím, co teď potřebujete! Pokud jste v zaměstnání, můžete dnes také postoupit na kariérním žebříčku. A pokud podnikáte, je dnešní den velmi vhodný pro uzavírání výhodných obchodů.\nAgresivním naladěním a egoismem si ale můžete všechno pokazit. Mohou přijít intriky ze strany kolegů, nebo dokonce ztráta dobré pověsti.\n\nOblast vztahů:\nPokud nejste ve vztahu, je velká šance, že se dnes s někým seznámíte.\nA pokud partnera máte, bude den plný silných emocí.\nJe to také skvělý den na usmíření se sourozenci, pokud nějaké máte.\n\nOblast zdraví:\nPozor, dnes se mohou objevit zdravotní problémy!\nPokud je právě léto nebo pobýváte v horkých krajích, můžete si přivodit popáleniny nebo úpal, buďte proto na slunci opatrní. Také se Vám mohou ozvat záda.","2":"Dnešní den pro Vás může být velmi světlý, radostný, úspěšný a šťastný a může Vám přinést hojnost. Čeká Vás možná spousta nezapomenutelných emocí a nadšení ve všech oblastech, hlavní je naučit se naslouchat svému vnitřnímu hlasu a řídit se jím.\nMůže se u Vás také objevit touha mít všechno přehnaně pod kontrolou, ale to Vám nedoporučuji.\n\nDoporučení:\n\t•\tRozmazlujte své vnitřní dítě. Zamyslete se, jaký dětský sen se Vám nesplnil. Dnes je skvělý den to napravit a nezáleží na tom, kolik Vám je let.\n\t•\tJe na čase ukázat se v celé své kráse: vyjděte na pódium, vystupte před publikem.\n\t•\tPokud nastanou problémy, zamyslete se, co se ještě dá pro vyřešení situace udělat. Odpověď existuje, stačí přestat klást odpor.\n\t•\tVěřte sobě, svým projektům i novým začátkům a jednoduše jednejte.\n\nOblast financí:\nDnes je skvělý den, který Vám může přinést nečekaný zisk, povýšení, úspěch a slávu. Budete v centru pozornosti a získáte uznání od kolegů.\n\nOblast vztahů:\nJe to skvělý den pro svatbu. A pokud jste bez partnera, můžete dnes potkat svou druhou polovičku. Takže neseďte doma, vyjděte ven nebo se alespoň zaregistrujte na seznamce.\n\nOblast zdraví:\nJe možné, že se Vám dnes v těle začnou rozvíjet akutní záněty. Také se nevystavujte dlouho slunci, jinak Vám hrozí úžeh nebo úpal.","3":"Váš den může být plný silných emocí a radosti ve všech oblastech života, pokud se naučíte naslouchat svému vnitřnímu „já“ a řídit se jím. Zkuste polevit v kontrole a jednoduše důvěřovat vnitřnímu proudu.\n\nDoporučení:\n\t•\tStrávte čas ve společnosti podobně smýšlejících lidí.\n\t•\tDnes je pro Vás důležité dát o sobě světu vědět.\n\t•\tRaději se vyhněte konfliktům a nedorozuměním s lidmi kolem sebe.\n\t•\tStrávte den s užitkem. Mohou k Vám přijít nové nápady, uskutečněte je hned dnes.\n\nOblast financí:\nMůžete získat výhodný projekt, uzavřít ziskovou smlouvu, dočkat se uznání ve společnosti a nejen to. A ano, to vše je rozhodně ve Vašich silách. Také se Vám dnes může splnit přání.\n\nOblast vztahů:\nVe vztazích bude dnes panovat vřelost, pohoda a útulná atmosféra. Pokud máte partnera a ještě nejste svoji, zamyslete se, jestli už není na čase to změnit.\nTento den připravil něco nového a zajímavého i pro ty, kdo jsou sami. Nesmutněte, rozhlédněte se kolem sebe, zařte a šance potkat svou lásku se výrazně zvýší.\n\nOblast zdraví:\nDnes můžete cítit úbytek sil. Zajděte do posilovny nebo si jděte zaběhat, dodá Vám to energii a budete zase v plné síle. Dejte si ale pozor při zvedání těžkých břemen, mohli byste si namoct záda.","4":"V tento den můžete bez obav jít za svými sny a uskutečňovat své nejbláznivější nápady, protože je příznivý pro nové objevy a začátky. Uvidíte, že Vás čeká úspěch a hojnost.\n\nDoporučení:\n\t•\tNechlubte se tím, co ještě nemáte, raději se soustřeďte na realizaci svého projektu.\n\t•\tNetlačte na lidi kolem sebe, buďte laskavější a trpělivější.\n\t•\tPolevte v přehnané kontrole a perfekcionismu, k výsledku Vás nevedou.\n\t•\tNepouštějte se dnes do sebedestrukce, zaměřte svou energii na rozvoj.\n\nOblast financí:\nPokud jste si už dlouho neodpočinuli, je nejvyšší čas vzít si dovolenou a vydat se na cestu. Bude to pro Vás skvělý restart a nové nápady na sebe nenechají dlouho čekat. Zapisujte si všechno, co Vás napadne, ať to později můžete uskutečnit.\nDen také naznačuje, že můžete dostat peněžní odměnu či prémii.\n\nOblast vztahů:\nDnes to nepřehánějte a nenuťte všechny, aby se podřídili Vaší vůli. Nemějte na okolí přehnané a nesplnitelné nároky, zejména na své nejbližší (partnera, děti), a den se Vám ukáže v těch nejživějších barvách.\nVáš vztah s partnerem se může dostat na zcela novou úroveň: může dojít k žádosti o ruku, svatbě nebo narození dítěte. Možné je také stěhování do jiného města či nového bydlení.\n\nOblast zdraví:\nDnes můžete pociťovat útlum, který souvisí s leností a pesimismem. Hrozí úpal a popáleniny, a to nejen od slunce, proto buďte opatrní i s ohněm.","5":"Je to nádherný den pro všechno nové. Určitě máte nápady, které zatím čekají na ten správný okamžik. Tak právě dnes je ten pravý den. Důvěřujte sobě, světu i vesmíru, stačí jen začít a všechno se pro Vás začne neuvěřitelně rozvíjet!\nDnes je štěstí na Vaší straně, nenechte si tuto příležitost ujít.\n\nDoporučení:\n\t•\tDnes je třeba pořádně rozhýbat tělo a zajít do posilovny.\n\t•\tPřemýšlejte o svých přáních a cílech na tento rok a napište si je (co nejvíce).\n\t•\tPřekonávejte pochybnosti, rozvíjejte sebevědomí a učte se rychle se rozhodovat.\n\t•\tNebojte se experimentovat.\n\t•\tPokud u sebe pocítíte agresi a egoismus, snažte se jich zbavit.\n\nOblast financí:\nPráce Vám dnes přinese radost a uspokojení. Čekají Vás přátelské vztahy v kolektivu, získáte uznání a respekt a Vaše úspěchy budou náležitě oceněny. Můžete také dostat prémii nebo povýšení.\n\nOblast vztahů:\nVe vztazích půjde všechno hladce a s partnerem se můžete ještě víc sblížit. Možná Vás čeká společná dovolená s Vaší druhou polovičkou nebo s rodinou.\nA pokud lásku teprve hledáte, dnes je skvělý den pro nová setkání. Hlavně neseďte doma a vydejte se mezi lidi: do divadla, do zábavního centra, na nějakou oslavu.\n\nOblast zdraví:\nNadměrná úzkost může vést k onemocnění srdce, proto se učte relaxovat a věnujte se meditacím a dechovým cvičením, která Vám pomohou zklidnit úzkostnou mysl. Vyhýbejte se ale kontaktu s ohněm, hrozí popáleniny.","6":"Jak často voláte svým rodičům, jen abyste se zeptali, jak se mají?\nNezapomeňte jim dnes zavolat. Co když potřebují Vaši pomoc? Pokud máte možnost, bylo by hezké je navštívit.\nDnes je navíc nádherný den pro povýšení v práci (včetně zvýšení příjmu). Pokud jste v zaměstnání, příliš se nepřetěžujte. Je nutné najít rovnováhu, abyste si nezpůsobili zdravotní problémy.\n\nDoporučení:\n\t•\tNebojte se myslet ve velkém, sepište si své cíle a přání.\n\t•\tNeodkládejte věci na neurčito, rozdělte velké úkoly na menší a nebojte se delegovat.\n\t•\tDnes je nádherný den začít s něčím novým. Určitě máte chuť něco udělat, ale dosud Vás něco zdržovalo. Dnes Vás Vaše okolí podpoří.\n\t•\tJe to dobrý den začít se učit něco nového.\n\t•\tNezapomínejte na přátele a rodinu, je nejvyšší čas strávit s nimi večer.\n\t•\tSnažte se dávat své emoce najevo ohleduplně.\n\nOblast financí:\nJe nejvyšší čas představit své nápady v kolektivu, spustit svůj projekt a konečně se projevit. Vaše okolí Vám s tím hodně pomůže, jen se vyvarujte pýchy a arogance.\n\nOblast vztahů:\nNebuďte lakomí, buďte k lidem štědří a otevření, zejména pokud potřebují Vaši pomoc.\nPokud jste ve vztahu, je to dobrý den k odpočinku nebo prostě k tomu, abyste strávili čas se svou drahou polovičkou. Když bude venku špatné počasí, pozvěte k sobě domů rodiče nebo se sejděte s přáteli.\nA pokud je Vaše srdce volné, neuzavírejte se před ostatními. Buďte otevření, vyjděte z domu a nenechte se pohltit prací, možná právě dnes dojde k osudovému setkání.\n\nOblast zdraví:\nStanovte si pro tento den reálné cíle a nepřehánějte to s prací, abyste si nepřivodili emoční vyhoření.\nNebuďte na sebe přísní a nepropadejte přehnané sebekritice. Raději věnujte pozornost svým skutečným přáním, jinak můžete své tělo dovést k vyčerpání."},"20":{"1":"Dnes se Vám mohou ozvat příbuzní nebo rodiče.\nVaše intuice je v tento den také velmi zostřená, důvěřujte jí. Může se Vám zdát prorocký sen, zejména o Vašich příbuzných. Je to určitá nápověda, ze které byste měli pochopit, co dělat.\n\nDoporučení:\n\t•\tBude skvělé, pokud se Vám podaří navštívit své blízké, popovídat si s nimi a strávit spolu čas.\n\t•\tNapište poděkování svému rodu.\n\t•\tVěnujte se praxi poklon rodičům, naplní Vás silnou energií.\n\nOblast financí:\nSituace, které se dnes v práci odehrají, pomohou stmelit kolektiv.\nTaké Vás může vyslyšet vedení: zkuste za ním zajít se svým nápadem nebo návrhem, je šance, že se dohodnete.\nPokud máte s partnerem rodinnou firmu, buďte opatrní. Vaše neshody mohou vést k tomu, že o ni přijdete.\n\nOblast vztahů:\nVěnujte čas své rodině: projděte se v parku, zajděte do kina, buďte spolu.\nA pokud mezi Vámi vzniknou nějaké sporné otázky, zkuste je vyřešit.\nČastěji se také ptejte sami sebe: „Chci žít šťastně, nebo mít pravdu?“ Odpověď mnohé vyjasní.\nA ještě něco: dnes je nejlepší den pro svatbu nebo církevní obřad.\n\nOblast zdraví:\nJe důležité pochopit, že nemoci u Vás mohou souviset s pocitem křivdy vůči rodině nebo jiným lidem, a proto je třeba odpustit.\nDnes se může projevit chronická únava a genetická či dědičná onemocnění.","2":"Dnešní den slibuje, že bude velmi útulný a laskavý: v duši se Vám rozlije teplo a radost a rod Vás naplní energií. Poděkujte mu za pomoc.\n\nDoporučení:\n\t•\tPromluvte si s příbuznými, velmi Vás to nabije a zlepší Vám to náladu.\n\t•\tNavštivte rodná místa a načerpejte tam energii.\n\t•\tPamatujte: rodina je Vaší silou a oporou.\n\nOblast financí:\nŘečnické umění Vám může v práci výrazně pomoci. Proto ho určitě využijte.\nDnes je velmi příznivý den pro práci s lidmi, právě v ní můžete hodně vyrůst.\nInvestujte také peníze do své rodiny. A pamatujte: práce, která je Vaším posláním, Vám pomůže překonat všechny finanční obtíže.\n\nOblast vztahů:\nDnes je velká šance, že potkáte partnera, který je o mnoho starší než Vy.\nA pokud už ve vztahu jste, ale máte s partnerem problémy, obraťte se na rodinného psychologa.\nA co je nejdůležitější, snažte se svého partnera nebo jiného blízkého člověka vždy slyšet, a ne jen poslouchat.\n\nOblast zdraví:\nSnažte se nechat křivdy za sebou a pochopte, že Vám jen škodí.\nDnes je vynikající den pro prevenci chronických onemocnění.\nZeptejte se také rodičů na genetická onemocnění v rodině a nechte se vyšetřit u odborníka.","3":"Dnes Vám pomáhá energie Vašeho rodu. Právě díky ní se těšíte výbornému zdraví a máte tolik energie, že z Vás přetéká a pomáhá Vám zvládat řadu úkolů.\nRod je silným zdrojem hojnosti a prostředků.\n\nDoporučení:\n\t•\tVěnujte se praxi vděčnosti svému rodu.\n\t•\tDnes je výborný den začít s poklonami rodičům.\n\t•\tNapište dopis „Odpuštění rodu“.\n\nOblast financí:\nPráce ve velkém kolektivu se dnes bude výborně dařit.\nSkvělým řešením bude také založit rodinnou firmu a pokračovat v řemesle svého rodu, přinese to velký příjem.\n\nOblast vztahů:\nDnes může někdo z Vašich příbuzných potřebovat pomoc. Neodmítejte, pokud na to máte sílu a prostředky. Dnes je také třeba jednat s lidmi upřímně, nedržet v sobě křivdy a řešit vztahy ohleduplně.\nPokud máte děti, strávte s nimi čas: můžete si s celou rodinou zahrát stolní hry nebo uspořádat piknik.\n\nOblast zdraví:\nDnes se mohou zhoršit chronická onemocnění, proto pečlivě sledujte svůj stav.\nA zamyslete se, kolik toho víte o genetických onemocněních ve svém rodu. Nastal čas zeptat se na to starší generace.","4":"Dnes je nádherný den ke zpracování programů a přesvědčení ve Vašem rodu i pocitů křivdy a výčitek, které máte vůči rodičům. Rodina je Vaším zdrojem energie, prostředků a hojnosti.\n\nDoporučení:\n\t•\tZjistěte, jaké negativní programy máte ze svého rodu, a přeprogramujte je pomocí praktik.\n\t•\tSepište poděkování svému rodu a rodičům.\n\t•\tSnažte se zbavit negativních přesvědčení a zvyků, které Vám brání v dospělém životě.\n\t•\tPozvěte své rodiče či příbuzné na rodinnou večeři.\n\nOblast financí:\nOživte rodinné řemeslo, přinese Vám to dobrý příjem! Vhodná je i práce ve velké společnosti, ale může Vás dráždit, pokud nebude odpovídat úrovni Vašich znalostí či dovedností.\nDnes je také skvělý den pro pořádání konferencí či konzultací.\n\nOblast vztahů:\nDnes budete mít chuť si popovídat: bude skvělé setkat se s maminkou nebo s přáteli. Hlavně se ale vyhněte pomluvám. Také se dnes mohou nečekaně objevit příbuzní, přivítejte je srdečně.\n\nOblast zdraví:\nJe velmi důležité znát genetická onemocnění ve své rodině. Pokud o nich nevíte, zeptejte se starší generace.\nA pamatujte, že z pocitů křivdy vůči rodičům a příbuzným mohou vzniknout nemoci, proto se učte odpouštět.","5":"Dnešní den je bohatý na události, může se stát mnoho zázračných věcí. Vnímejte svou intuici, vždy Vám ukáže správnou cestu. Užívejte si den a každý okamžik, nic neuspěchejte.\n\nDoporučení:\n\t•\tSnažte se udržet si dobrou náladu po celý den.\n\t•\tPoděkujte svému rodu a rodičům.\n\t•\tVěnujte se praxi odpuštění rodičům.\n\nOblast financí:\nSnažte se zpracovat přesvědčení, že nelze vydělat velké peníze. Máte silnou intuici a víte, jaké činnosti se máte věnovat, aby Vám už peníze nechyběly. Zkuste si představit a popsat práci svých snů.\n\nOblast vztahů:\nZpracujte své pocity křivdy vůči okolním lidem, zejména vůči ženám ze svého rodu.\nVěnujte čas dětem: popovídejte si s nimi a hrajte si, je to cennější než jakékoliv dárky.\nPokud ještě nemáte vztah, je možné, že potkáte partnera, který je mnohem starší než Vy.\n\nOblast zdraví:\nPokud trpíte chronickou únavou, může to být znamení, že je třeba odpustit někomu blízkému. Vzpomeňte si, čí chování či slova ve Vás vyvolala odsouzení či pocit křivdy.\nPokud máte děti, věnujte pozornost jejich zdraví. A nezapomeňte se zeptat starších příbuzných, jaká onemocnění se v rodině vyskytovala, a věnujte se prevenci.","6":"Dnes je nádherný den pro komunikaci s příbuznými, zejména se ženami. Pokud jste s někým z příbuzných v konfliktu, je to příležitost napravit vztahy a udělat první krok. Pamatujte, že Váš rod je nevyčerpatelným zdrojem energie.\n\nDoporučení:\n\t•\tMějte s blízkými trpělivost, zmírňujte napětí.\n\t•\tDůvěřujte svým pocitům, intuice Vás nezklame.\n\t•\tVěnujte pozornost snům, mohou být prorocké.\n\nOblast financí:\nDnes je výborný den pro prezentaci Vašeho projektu, využijte k tomu své řečnické schopnosti. Budujte s kolegy zdravé vztahy a nezapojujte se do intrik.\nDnes je také dobré zahajovat projekty spojené se ženami.\n\nOblast vztahů:\nSnažte se dnes navštívit příbuzné nebo sami zorganizujte setkání. Je čas oživit dobré rodinné tradice nebo vymyslet nové.\nNezapojujte se do pomluv a odsuzování, zejména mezi blízkými lidmi.\n\nOblast zdraví:\nVěnujte pozornost onemocněním, která se v rodině dědí, a dbejte na prevenci.\nPokud neznáte genetická onemocnění v rodině, zeptejte se starších příbuzných.\nA nezapomeňte sledovat své emoční rozpoložení: zbavte se agrese a pocitů křivdy vůči blízkým, škodí Vašemu zdraví."},"21":{"1":"Dnes je nádherný den na výlet s rodinou. Můžete také vyzkoušet něco nového, například se začít učit cizí jazyk.\n\nDoporučení:\n\t•\tDopřejte si více svobody: udělejte to, co jste si už dlouho přáli, ale odkládali jste to kvůli obavám nebo názoru okolí.\n\t•\tBuďte trpěliví a vyhýbejte se konfliktům, zejména se ženami.\n\nOblast financí:\nDnes Vás čekají úspěch a hojnost.\nVšechno, co souvisí s novými projekty, seznamováním, výlety a cestováním, se bude dařit.\n\nOblast vztahů:\nDnes Vám může přijít výhodná nabídka, nepropásněte ji. Opačné pohlaví Vám začne věnovat více pozornosti a zájmu, možná se seznámíte s cizincem nebo dostanete drahý dárek. A ano, snažte se nehádat s matkou ani s jinými ženami.\n\nOblast zdraví:\nPokud den prožíváte „v plusu“, je možné úspěšné otěhotnění nebo porod.\nPokud ho však prožíváte „v minusu“, mohou se objevit gynekologické potíže: problémy s otěhotněním, potraty.","2":"Dnes je skvělý den na to, abyste ho strávili v kruhu rodiny.\nNaplánujte společný minivýlet a vydejte se objevovat tento nádherný svět.\n\nDoporučení:\n\t•\tPřekonejte sami sebe a udělejte to, co jste si už dlouho přáli. Pociťte, že si můžete dovolit vše, co budete chtít.\n\t•\tDnes je velmi důležité ovládat své emoce a nepouštět se do konfliktů, zejména se ženami.\n\nOblast financí:\nDnes je příznivý den pro zahájení nového velkého projektu, práci s mezinárodními partnery, služební cesty, plnění zahraničních úkolů a spolupráci se ženami.\n\nOblast vztahů:\nMožná dnes dostanete výhodnou nabídku, která povede k úspěšné spolupráci, tak ji nepropásněte. Opačné pohlaví Vám může projevovat zvýšený zájem a pozornost, možná se seznámíte s cizinci a dostanete cenné dárky.\n\nOblast zdraví:\nDnes je velmi vysoká pravděpodobnost otěhotnění nebo narození dítěte. Pro ženy je také důležité věnovat pozornost svému ženskému zdraví, jinak mohou nastat problémy s otěhotněním a těhotenstvím.\nSledujte své stravování, mohou se objevit alergie.","3":"Zkuste dnes dát dohromady šest blízkých lidí a vydejte se na malý výlet do přírody. Posílí to Vaše vzájemné pouto a společně načerpáte nové síly.\n\nDoporučení:\n\t•\tNebojte se dnes projevit a uskutečnit to, co jste si už dlouho přáli. Vnímejte svou jedinečnost a pociťte svobodu.\n\t•\tSnažte se nepouštět do konfliktů a hádek, zejména se ženami.\n\nOblast financí:\nDnes můžete klidně začít tvořit rozsáhlý projekt, rozšiřovat svou činnost a dosahovat nových úspěchů. Mohou Vám přijít nabídky na spolupráci s mezinárodními projekty nebo na služební cestu.\n\nOblast vztahů:\nNepropásněte nabídky, které dnes budou přicházet, jsou předurčeny k úspěchu.\nOpačné pohlaví Vás potěší svou pozorností a dárky, možná se dokonce seznámíte s cizincem.\nDnes je také obzvlášť důležité udržovat rovnováhu mezi kariérou a rodinou.\n\nOblast zdraví:\nVěnujte maximální pozornost svému zdraví, jinak se může projevit alergie nebo se mohou objevit problémy s otěhotněním či porodem.","4":"Dnešní den je jako stvořený k rozšíření obzorů. Buďte svobodnější ve svých myšlenkách a názorech.\nDnes je také velmi vhodné vydat se na cestu do nových míst.\n\nDoporučení:\n\t•\tUskutečněte všechny své rozsáhlé projekty a zapojte se do společenského dění, čeká Vás úspěch.\n\t•\tNení vhodné projevovat pýchu a kohokoliv odsuzovat.\n\nOblast financí:\n\t•\tSměle začněte rozvíjet svůj projekt, rozšiřujte svou činnost a dosahujte nových úspěchů. Přijímejte také nabídky na spolupráci s mezinárodními společnostmi.\n\nOblast vztahů:\nDnes je důležité udržovat rovnováhu mezi kariérou a vztahy.\nNezapomeňte také projevit svým blízkým pochopení a péči. Tento den je rovněž velmi vhodný k setkání se svou láskou.\nS budoucím partnerem se můžete seznámit přes internet nebo na cestách.\n\nOblast zdraví:\nPokud se budete řídit dnešními doporučeními, budete mít spoustu energie.\nPokud však budete lenošit, může se oslabit Váš imunitní systém.","5":"Podívejte se na možnosti dnešního dne jako na něco rozsáhlého a velkolepého. Nejsou Vám stanoveny žádné hranice, existují pouze možnosti pro ten nejšťastnější život.\n\nDoporučení:\n\t•\tBuďte více vidět, nebojte se realizovat své projekty a mluvte nahlas o svých myšlenkách.\n\t•\tBuďte opatrnější: dnes Vám může pýcha zakalit zrak.\n\nOblast financí:\nTento den Vám může přinést uznání a slávu. Plánujte spuštění velkých projektů, zejména ve společenské oblasti a v nových internetových technologiích, tam se můžete výborně realizovat.\n\nOblast vztahů:\nPamatujte: harmonie je důležitá ve všech oblastech života.\nDnes je den, kdy může dojít k otěhotnění nebo se můžete stát rodičem. Také je velmi důležité postarat se o ženy, které jsou Vám blízké.\n\nOblast zdraví:\nO své zdraví se bát nemusíte, dnes budete mít spoustu energie.\nHlavní je obejít se bez zlozvyků.","6":"Snažte se překonat omezení svého myšlení, dovolte si fantazírovat a přemýšlet ve velkém, až ve vesmírných rozměrech.\n\nDoporučení:\n\t•\tSnažte se svými dobrými skutky předávat ostatním myšlenku blízkosti a rovnosti všech lidí.\n\t•\tBuďte ochotni lidem pomáhat, ale nevnucujte se.\n\nOblast financí:\nPřemýšlejte v globálním měřítku a usilujte o účast ve velkých iniciativách. Snažte se přitom neztratit kontakt s každodenní realitou a uvědomte si, jak důležité jsou postupné kroky k úspěchu.\n\nOblast vztahů:\nDnes můžete potkat partnera s globálním myšlením, a dokonce i cizince!\nDnes je také dobrý den na svatbu.\n\nOblast zdraví:\nDnes budete mít hodně energie. Zaměřte se zejména na to, abyste se zbavili zlozvyků.\nPečujte přitom o své zdraví, abyste se vyhnuli možným alergiím a problémům s otěhotněním či těhotenstvím."},"22":{"1":"Dnes máte skvělou příležitost objevit v sobě potenciál duchovního učitele a mentora a projevit se prostřednictvím svého hlasu. Výborným krokem bude vystoupit na veřejnosti. Je to také den, kdy byste měli převzít odpovědnost za svůj život a své činy, aniž byste ztratili lehkost. Skvělým nápadem je vydat se na cestu, i kdyby to měl být jen výlet na několik hodin do přírody nebo do sousedního města. Možné je dnes i setkání s přáteli nebo příjemné seznámení.\n\nDoporučení:\n\t•\tProjevujte lehkost, optimismus a pozitivitu.\n\t•\tOtevřete se světu a buďte ochotni přijmout nové výzvy.\n\t•\tProjevte se v řečnickém umění a v tvořivosti, vystupte na veřejnosti.\n\t•\tOdložte své obavy a nebojte se vkročit do nového a neprobádaného.\n\t•\tVyhněte se jakýmkoli závislostem, nelpěte na materiálních věcech.\n\t•\tPřestaňte kontrolovat své blízké, neomezujte jejich přání a svobodu.\n\nOblast financí:\nZacházejte s penězi lehce: čím méně pozornosti jim budete věnovat, tím snadněji Vám přijdou. Možná jste si už dlouho přáli splnit si svůj dětský sen? Splňte si ho dnes! Kupte si tu věc, o které jste v dětství snili. Udělejte radost svému vnitřnímu dítěti, ale nepropadněte plýtvání a marnotratnosti.\n\nOblast vztahů:\nJe možné, že dnes potkáte budoucího partnera, ale mějte na paměti, že nemusí mít v úmyslu vážný vztah. Proto se zatím jednoduše otevřete komunikaci a pozorujte ho.\nA pokud partnera máte, nekontrolujte ho a nežárlete. Mohlo by to Váš vztah poškodit.\n\nOblast zdraví:\nDnes je třeba pečlivě sledovat svůj psychický stav a nepropadat závislostem. Chraňte své zdraví: mohou nastat problémy s reprodukčním systémem.","2":"Dnes je nádherný den pro objevení Vašeho tvůrčího a duchovního potenciálu. Vystupte na veřejnosti, ukažte se.\nProjevte dnes lehkost ve všem: ve vztazích i v pracovních záležitostech. Pokud máte možnost, udělejte si netradiční pracovní den. Večer se pak vydejte na setkání s přáteli nebo strávte romantické chvíle se svou druhou polovičkou u ohně pod hvězdami.\nProspěje Vám také strávit den s mládeží a dětmi. Nabijí Vás svou energií a bezstarostností.\n\nDoporučení:\n\t•\tProjevujte lehkost, optimismus a pozitivitu.\n\t•\tNavštivte zábavnou akci, ale vyhněte se jakýmkoli závislostem.\n\t•\tBuďte ochotni přijmout nové výzvy.\n\t•\tProjevte se v tvořivosti, vystupte na veřejnosti.\n\t•\tNelpěte na materiálních věcech.\n\t•\tPřestaňte kontrolovat své blízké, neomezujte jejich přání a svobodu.\n\nOblast financí:\nČím jednodušeji přistupujete k penězům, tím lépe pro Vás. Je ale důležité udržovat rovnováhu a nepropadnout plýtvání.\nPozor na podvodníky: je velmi pravděpodobné, že se dostanete do nepříjemné situace.\n\nOblast vztahů:\nDnes je nádherný den pro komunikaci s rodinou a dětmi i pro duchovní blízkost s partnerem.\nPokud nejste ve vztahu, můžete potkat svou druhou polovičku.\nA pokud plánujete dítě, možná dnes dostanete příjemnou zprávu.\n\nOblast zdraví:\nVěnujte více pozornosti svému zdraví a celkovému stavu, a to i emocionálnímu a psychickému. Projevujte více optimismu.","3":"Dnes je výborný den na to, abyste ho strávili mezi dětmi a mládeží, nabijete se tak pozitivní energií.\nPokud máte den plně naplánovaný, přistupujte ke všemu uvolněněji. Nadměrná kontrola může narušit Vaše vnitřní rozpoložení.\nA pokud Vás dnes někdo pozval, abyste strávili čas v dobré společnosti, klidně souhlaste, je to skvělá příležitost setkat se s přáteli a navázat nové známosti.\n\nDoporučení:\n\t•\tOchotněji přijímejte návrhy přátel a blízkých.\n\t•\tSnažte se vyzařovat optimismus.\n\t•\tStrávte den s mládeží a dětmi, snažte se pozitivně ovlivnit jejich myšlení.\n\t•\tNaplánujte si setkání s lidmi, kteří jsou Vám příjemní.\n\t•\tPřestaňte kontrolovat své blízké, neomezujte jejich přání a svobodu.\n\nOblast financí:\nDnes Vám mohou nečekaně přijít peníze, ale nesoustřeďte se na to.\nJe velmi důležité na sobě nešetřit, ale také neutratit během dne vše, co jste dlouho vydělávali.\n\nOblast vztahů:\nDnes je nádherný den pro komunikaci s rodinou a dětmi. Vydejte se s rodinou a blízkými na cestu, nabijte se pozitivní energií a příjemnými emocemi.\nPokud nejste ve vztahu, možná potkáte partnera, ale ten nemusí mít v úmyslu vážný vztah.\n\nOblast zdraví:\nV „plusu“ pocítíte příliv energie, svěžesti a síly. V „minusu“ je však velká pravděpodobnost nervozity a rozrušení.\nNalaďte se na pozitivní myšlení a naučte se všímat si dobrého v maličkostech.","4":"I když se Vám zdálo, že nemůžete být duchovním učitelem, dnes máte šanci tento potenciál v sobě objevit. Pokud máte možnost, vystupte na veřejnosti. Seberte odvahu, bude to první krok k Vašemu neuvěřitelnému růstu.\n\nDoporučení:\n\t•\tNezapomínejte na své vnitřní dítě, hýčkejte ho.\n\t•\tSnažte se vidět krásu v maličkostech, buďte pozitivnější. Otevřete se světu a přijímejte nové výzvy s lehkostí.\n\t•\tVystupte na veřejnosti.\n\t•\tOdvážně se pusťte do něčeho nového, bude to první krok k Vašemu úspěchu.\n\t•\tNeomezujte své blízké, nesnažte se kontrolovat každý jejich krok.\n\nOblast financí:\nPamatujte: čím méně se soustředíte na peníze, tím rychleji a snáze k Vám přicházejí.\nPokud máte dětský sen, který si teď můžete splnit, udělejte to hned dnes. Pokud jde o nějakou věc, kupte si ji a udělejte radost svému vnitřnímu dítěti.\n\nOblast vztahů:\nPokud zatím nemáte vztah, ale velmi si ho přejete, buďte opatrní: dnes můžete potkat někoho, komu stačí jen nezávazný románek.\nA pokud vztah máte, snažte se zmírnit svou žárlivost a nadměrnou kontrolu. Vašemu vztahu to jen prospěje.\n\nOblast zdraví:\nVaše psychické zdraví je dnes velmi důležité! Pečlivě ho sledujte a snažte se nebrat si to, co se děje, příliš osobně. A buďte opatrní: mohou se objevit problémy s reprodukčním systémem.","5":"Je na čase převzít odpovědnost za svůj život a své činy. Přílišná vážnost Vám však může bránit, proto se snažte zachovat si vnitřní lehkost.\nMáte dar duchovního učitele a dnes ho v sobě můžete objevit, tak tu příležitost nepropásněte.\n\nDoporučení:\n\t•\tSnažte se s blízkými vybudovat vztahy založené na důvěře.\n\t•\tNeberte to, co se děje, příliš vážně, projevte lehkost a pozitivitu.\n\t•\tNemějte strach otevírat se ostatním lidem.\n\t•\tNeupínejte se pouze k materiálním věcem, pamatujte na duchovno.\n\t•\tPokud máte možnost, vystupte na veřejnosti.\n\t•\tSnažte se zbavit strachu a pustit se do něčeho nového.\n\nOblast financí:\nJaký byl Váš materiální sen z dětství? Vzpomeňte si na ten, který se dosud nesplnil, a uskutečněte ho dnes. Pro Vaše vnitřní dítě je to velmi důležité. Neutraťte za to ale příliš velkou částku.\n\nOblast vztahů:\nMožná potkáte někoho, kdo nestojí o vážný vztah. Pokud Vám to vyhovuje, není to problém. A pokud ne, s budováním vztahu nespěchejte, raději dotyčného člověka pozorujte a jednoduše si s ním popovídejte.\nA pokud máte partnera, snažte se mu zcela důvěřovat.\n\nOblast zdraví:\nDnes v žádném případě nesmíte propadnout závislostem, jinak se jich budete obtížně zbavovat. Také je vhodné navštívit lékaře a nechat si zkontrolovat ženské či mužské zdraví, zejména pokud v nejbližší době plánujete početí.","6":"Váš dar duchovního učitele se dnes může plně projevit, tak této příležitosti využijte.\nSkvělé bude vyrazit dnes alespoň na minivýlet. Změna prostředí Vám jen prospěje. Večer může být velmi příjemný, pokud se setkáte s přáteli. Kromě toho Vás může čekat nové seznámení.\n\nDoporučení:\n\t•\tNepodléhejte závislostem.\n\t•\tProjevte se v řečnickém umění.\n\t•\tBuďte optimističtější a přistupujte k situacím s lehkostí, bude to k Vám přitahovat ty správné lidi a příležitosti.\n\t•\tOdvážně se pusťte do něčeho nového, tam je Váš růst.\n\t•\tPokud máte sklon své blízké přehnaně kontrolovat, začněte na tom pracovat, jinak to může vést k hádkám a vzájemnému odcizení.\n\nOblast financí:\nNení třeba se nad penězi „třást“. Čím více to budete dělat, tím hůře k Vám budou přicházet.\nA ano, pokud jste od dětství snili o tom, že si něco koupíte, a teď tu možnost máte, kupte si to hned dnes, přestaňte váhat.\n\nOblast vztahů:\nPokud se na obzoru objeví někdo, kdo je Vám příjemný, nespěchejte s budováním vztahu, dejte tomu nějaký čas.\nA pokud máte partnera, přestaňte žárlit a kontrolovat ho, může to vztah zničit.\n\nOblast zdraví:\nVěnujte více pozornosti svému ženskému či mužskému zdraví, mohou se objevit problémy s reprodukčním systémem.\nA také pečlivě sledujte svůj psychický stav, protože dnes může zakolísat."}};

// ===== DAY SYMBOLS =====
const daySymbols = {
  1: { icon: "✨", label: "nové možnosti / inspirace" },
  2: { icon: "🌙", label: "intuice / vnitřní stav / klid" },
  3: { icon: "💞", label: "vztahy / rodina / láska" },
  4: { icon: "➕", label: "zdraví / tělo / rovnováha" },
  5: { icon: "📚", label: "učení / znalosti / autority" },
  6: { icon: "💞", label: "vztahy / rodina / láska" },
  7: { icon: "🚗", label: "cesty / pohyb / změny" },
  8: { icon: "💰", label: "finance / práce / úspěch" },
  9: { icon: "🌙", label: "intuice / vnitřní stav / klid" },
  10: { icon: "✨", label: "nové možnosti / inspirace" },
  11: { icon: "🔥", label: "silná energie / napětí / pokušení" },
  12: { icon: "🌙", label: "intuice / vnitřní stav / klid" },
  13: { icon: "⚠️", label: "opatrnost / transformace" },
  14: { icon: "➕", label: "zdraví / tělo / rovnováha" },
  15: { icon: "🔥", label: "silná energie / napětí / pokušení" },
  16: { icon: "⚠️", label: "opatrnost / transformace" },
  17: { icon: "✨", label: "nové možnosti / inspirace" },
  18: { icon: "🌙", label: "intuice / vnitřní stav / klid" },
  19: { icon: "💰", label: "finance / práce / úspěch" },
  20: { icon: "💞", label: "vztahy / rodina / láska" },
  21: { icon: "🚗", label: "cesty / pohyb / změny" },
  22: { icon: "✨", label: "nové možnosti / inspirace" }
};

// ===== CALCULATIONS =====
function reduceEnergy(n) {
  if (n === 22) return 22;
  if (n <= 22) return n;

  const sum = String(n)
    .split("")
    .reduce((total, digit) => total + Number(digit), 0);

  if (sum === 22) return 22;
  if (sum > 22) return sum - 22;

  return sum;
}

function calcYearEnergy(dob, year) {
  const date = new Date(dob);

  const day = date.getDate();
  const month = date.getMonth() + 1;
  const yearSum = String(year)
    .split("")
    .reduce((total, digit) => total + Number(digit), 0);

  return reduceEnergy(day + month + yearSum);
}

function calcMonthEnergy(yearEnergy, monthIndex) {
  return reduceEnergy(yearEnergy + monthIndex + 1);
}

function calcDayEnergy(dayNumber, monthEnergy) {
  return reduceEnergy(dayNumber + monthEnergy);
}
function getForecastMonths(startYear, startMonthIndex) {
  const monthNames = [
    "leden", "únor", "březen", "duben", "květen", "červen",
    "červenec", "srpen", "září", "říjen", "listopad", "prosinec"
  ];

  const months = [];

  for (let i = 0; i <= 12; i++) {
    const date = new Date(startYear, startMonthIndex + i, 1);

    months.push({
      name: monthNames[date.getMonth()],
      monthIndex: date.getMonth(),
      year: date.getFullYear()
    });
  }

  return months;
}

function daysInMonth(year, monthIndex) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

function getMonthDays(year, monthIndex, monthEnergy) {
  const dayNames = [
    "neděle", "pondělí", "úterý", "středa", "čtvrtek", "pátek", "sobota"
  ];

  const daysCount = daysInMonth(year, monthIndex);
  const days = [];

  for (let day = 1; day <= daysCount; day++) {
    const date = new Date(year, monthIndex, day);

    days.push({
      day,
      weekday: dayNames[date.getDay()],
      energy: calcDayEnergy(day, monthEnergy)
    });
  }

  return days;
}

// ===== HTML TEMPLATE =====
function buildCalendarRows(days, mi) {
  const weekdayIndex = {
    "pondělí": 0,
    "úterý": 1,
    "středa": 2,
    "čtvrtek": 3,
    "pátek": 4,
    "sobota": 5,
    "neděle": 6
  };

  const firstDayIndex = weekdayIndex[days[0].weekday];

  const cells = [];

  for (let i = 0; i < firstDayIndex; i++) {
    cells.push("<td></td>");
  }

  days.forEach(day => {
    cells.push(`
<td><a class="cal-link" href="#m${mi}-e${day.energy}">
  <div class="day-number">${day.day}</div>
  <div class="day-energy">energie ${day.energy}</div>
  <div class="day-symbol">${day.symbol}</div>
</a></td>
    `);
  });

  while (cells.length % 7 !== 0) {
    cells.push("<td></td>");
  }

  let rows = "";

  for (let i = 0; i < cells.length; i += 7) {
    rows += `
      <tr>
        ${cells.slice(i, i + 7).join("")}
      </tr>
    `;
  }

  return rows;
}

// Pomocná funkce - obaluje bloky "Oblast X:" a "Doporučení:" do designových plašek.
// Nemění zdrojový text, jen vizualizuje strukturu.
function cleanForecastText(rawText) {
  if (!rawText) return "";

  return rawText
    .replace(/\r\n/g, "\n")
    .replace(
      /^VAŠE ČÍSLO MĚSÍCE\s*[—-]\s*\d+\s*!?\s*(PŘEČTĚTE SI SVOU PROGNÓZU.*)$/gim,
      "$1"
    )
    .replace(/^ČÍSLO MĚSÍCE\s*[—-]\s*\d+\s*$/gim, "")
    .replace(/^VAŠE ČÍSLO ROKU\s*[—-]\s*\d+\s*$/gim, "")
    .replace(/^Varianta\s*\d+\.?\s*$/gim, "")

    .split("\n")
    .map(line => line.trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[—–]/g, "-")
    .trim();
}

function decorateForecastText(rawText, options = {}) {
  if (!rawText) return "";

  const text = cleanForecastText(rawText);

  const sectionHeaders = [
      "PŘEČTĚTE SI SVOU PROGNÓZU",
    "Doporučení",
    "Události v pozitivním projevu",
    "Události v negativním projevu",
    "Oblast financí",
    "Oblast peněz",
    "Oblast vztahů",
    "Oblast zdraví",
    "Oblast práce",
    "Oblast rodiny",
    "Oblast lásky",
    "Oblast kariéry",
    "DŮLEŽITÉ"
  ];

  const escapedHeaders = sectionHeaders.map(h =>
    h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );

  const headerRegex = new RegExp(
    "^\\s*(" + escapedHeaders.join("|") + ")\\s*:?\\s*(.*)$",
    "i"
  );

  function blockClass(header) {
    const h = header.toLowerCase();
if (h.includes("přečtěte")) return "block-read";
    if (h.includes("doporučení")) return "block-doporuceni";
    if (h.includes("pozitivním")) return "block-positive";
    if (h.includes("negativním")) return "block-negative";
    if (h.includes("důležité")) return "block-important";
    if (h.includes("financí") || h.includes("peněz")) return "block-finance";
    if (h.includes("vztahů") || h.includes("lásky") || h.includes("rodiny")) return "block-vztahy";
    if (h.includes("zdraví")) return "block-zdravi";
    if (h.includes("práce") || h.includes("kariéry")) return "block-prace";

    return "block-default";
  }

  const normalized = text
    .split("\n")
    .map(line => {
      const trimmed = line.trim();

      for (const header of sectionHeaders) {
        const re = new RegExp("^" + header.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*:", "i");
        if (re.test(trimmed)) {
          return "\n" + trimmed;
        }
      }

      return line;
    })
    .join("\n")
    .replace(/\n{3,}/g, "\n\n");

  const blocks = normalized.split(/\n\s*\n/);

  const result = [];
  let currentBlock = null;

  blocks.forEach(rawBlock => {
    const block = rawBlock.trim();
    if (!block) return;

    const lines = block.split("\n");
    const firstLine = lines[0].trim();
    const headerMatch = firstLine.match(headerRegex);

    if (headerMatch) {
      if (currentBlock) result.push(currentBlock);

      const headerText = headerMatch[1].trim();
      let restOnSameLine = (headerMatch[2] || "").trim();
      let headerIcon = "";
      if (restOnSameLine && !/[\p{L}\d]/u.test(restOnSameLine)) {
        headerIcon = " " + restOnSameLine;
        restOnSameLine = "";
      }
      const restLines = lines.slice(1).join("\n").trim();

      const body = [restOnSameLine, restLines].filter(Boolean).join("\n");

      currentBlock = {
        header: headerText + headerIcon,
        cls: blockClass(headerText),
        bodyParts: body ? [body] : []
      };
    } else if (currentBlock) {
      currentBlock.bodyParts.push(block);
    } else {
      result.push({
        type: "para",
        body: block
      });
    }
  });

  if (currentBlock) result.push(currentBlock);

  function renderItem(item) {
    if (item.type === "para") {
      return `<p class="forecast-para">${item.body.replace(/\n/g, "<br>")}</p>`;
    }

    const bodyHtml = item.bodyParts.join("\n\n").replace(/\n/g, "<br>");

    return `
      <div class="forecast-block ${item.cls}">
        <div class="forecast-block-title">${item.header}</div>
        <div class="forecast-block-body">${bodyHtml}</div>
      </div>
    `;
  }

  const normalParts = [];
  const domainParts = [];

  result.forEach(item => {
    const isDomainBlock =
      item.cls === "block-finance" ||
      item.cls === "block-vztahy" ||
      item.cls === "block-zdravi";

    if (options.onlyDomains) {
      if (isDomainBlock) domainParts.push(renderItem(item));
      return;
    }

    if (options.withoutDomains) {
      if (!isDomainBlock) normalParts.push(renderItem(item));
      return;
    }

    normalParts.push(renderItem(item));
  });

  if (options.onlyDomains) return domainParts.join("");
  if (options.withoutDomains) return normalParts.join("");

  return normalParts.join("");
}

// Vrací CSS třídu pro automatické zmenšení písma podle délky textu.
// Cíl: vše se vejde na jednu stránku, plašky se nezalamují.
function forecastDensityClass(rawText) {
  if (!rawText) return "";
  const len = rawText.length;
  if (len > 2300) return "is-tiny";
  if (len > 1800) return "is-dense";
  if (len > 1300) return "is-compact";
  return "";
}

function buildHtml(data) {
  return `
    <!DOCTYPE html>
    <html lang="cs">
    <head>
      <meta charset="UTF-8">
      <title>Roční prognóza</title>
      <style>
${data.noFonts ? "" : fontFaces()}
/* ======================================================
   PALETA
   ====================================================== */
:root {
  --c-bg: #faf6ee;
  --c-bg-soft: #f4ecdc;
  --c-ink: #2a1f1a;
  --c-ink-soft: #4a3b32;
  --c-bordo: #7a1f2b;
  --c-bordo-deep: #5c1620;
  --c-bordo-soft: #a8606c;
  --c-gold: #b8860b;
  --c-gold-light: #d4af37;
  --c-gold-pale: #e8d5a0;
  --c-line: #c9b890;

  --c-finance: #fdf4e3;
  --c-finance-border: #d4af37;
  --c-vztahy: #fbeef0;
  --c-vztahy-border: #a8606c;
  --c-zdravi: #eef5ee;
  --c-zdravi-border: #6b8e6e;
  --c-doporuceni: #f9efe5;
  --c-doporuceni-border: #b8860b;
  --c-prace: #f0ece4;
  --c-prace-border: #8c7a4d;
}

* { box-sizing: border-box; }

@page {
  size: A4;
  margin: 0;
}

body {
  font-family: "EB Garamond", "Cormorant Garamond", Georgia, serif;
  margin: 0;
  padding: 0;
  color: var(--c-ink);
  background: var(--c-bg);
  font-size: 13pt;
  line-height: 1.7;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}

p {
  margin: 0 0 14px 0;
  text-align: justify;
  hyphens: manual;
}

/* ======================================================
   STRÁNKA - vertikální centrování obsahu
   ====================================================== */
.page {
  min-height: 1122px;
  width: 100%;
  padding: 70px 75px 75px 75px;
  page-break-after: always;
  box-sizing: border-box;
  position: relative;
  background: var(--c-bg);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* Pouze druhá stránka planetárního roku začíná shora,
   protože je to pokračování dlouhého textu. */

.page > * { width: 100%; }
.page > .corner-bl,
.page > .corner-br { width: 55px; }

/* Rohové ornamenty */
.page::before,
.page::after {
  content: "";
  position: absolute;
  width: 55px;
  height: 55px;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'><g fill='none' stroke='%23d4af37' stroke-width='0.8' opacity='0.55'><path d='M5 5 L5 25 M5 5 L25 5'/><circle cx='5' cy='5' r='2' fill='%23d4af37' opacity='0.7'/><path d='M12 12 L20 20' stroke-dasharray='1 2'/></g></svg>");
  background-repeat: no-repeat;
  background-size: contain;
  pointer-events: none;
}
.page::before { top: 25px; left: 25px; }
.page::after  { top: 25px; right: 25px; transform: scaleX(-1); }

.page .corner-bl,
.page .corner-br {
  position: absolute;
  bottom: 25px;
  width: 55px;
  height: 55px;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'><g fill='none' stroke='%23d4af37' stroke-width='0.8' opacity='0.55'><path d='M5 5 L5 25 M5 5 L25 5'/><circle cx='5' cy='5' r='2' fill='%23d4af37' opacity='0.7'/><path d='M12 12 L20 20' stroke-dasharray='1 2'/></g></svg>");
  background-repeat: no-repeat;
  background-size: contain;
}
.page .corner-bl { left: 25px; transform: scaleY(-1); }
.page .corner-br { right: 25px; transform: scale(-1, -1); }

/* ======================================================
   NADPISY
   ====================================================== */
h1 {
  font-family: "Cinzel", "Cormorant Garamond", serif;
  font-weight: 600;
  font-size: 24pt;
  text-align: center;
  color: var(--c-bordo-deep);
  letter-spacing: 0.04em;
  margin: 0 0 0 0;
  line-height: 1.25;
}

h1::after {
  content: "✦ ❋ ✦";
  display: block;
  font-family: "Cormorant Garamond", serif;
  font-size: 11pt;
  color: var(--c-gold);
  letter-spacing: 0.8em;
  margin: 14px 0 28px 0;
  font-weight: 400;
}

h2 {
  font-family: "Cinzel", serif;
  font-weight: 500;
  font-size: 17pt;
  color: var(--c-bordo);
  letter-spacing: 0.06em;
  text-align: center;
  margin: 6px 0;
}

h3 {
  font-family: "Cormorant Garamond", serif;
  font-weight: 600;
  font-size: 15pt;
  color: var(--c-bordo);
  margin: 0 0 6px 0;
  letter-spacing: 0.02em;
}

.center { text-align: center; }

/* ======================================================
   OBÁLKA
   ====================================================== */
.cover-page {
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 0;
  background: var(--c-bg);
}

.cover-page::before,
.cover-page::after { display: none; }

.cover-inner {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cover-svg {
  display: block;
  width: 100%;
  height: auto;
  max-width: 100%;
}

/* ======================================================
   OBSAH
   ====================================================== */
.toc-list {
  margin-top: 14px;
  font-family: "Cormorant Garamond", serif;
  font-size: 14pt;
}

.toc-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 9px 4px;
  gap: 16px;
  border-bottom: 1px dotted var(--c-line);
}

.toc-row:last-child { border-bottom: none; }

/* Když je v obsahu hodně položek (listopad, prosinec s dalším rokem), zmenšíme řádky, aby se obsah vešel na jednu stránku */
.toc-compact { margin-top: 6px; font-size: 12.5pt; }
.toc-compact .toc-row { padding: 5px 4px; }
.toc-compact .toc-row span:last-child { font-size: 11pt; }

.toc-row span:first-child {
  max-width: 80%;
  color: var(--c-ink);
  font-weight: 500;
}

.toc-row span:last-child {
  color: var(--c-bordo);
  font-family: "Cinzel", serif;
  font-weight: 500;
  font-size: 12pt;
}

/* ======================================================
   ÚVOD
   ====================================================== */
section[data-toc-title="Úvod"] p:first-of-type {
  text-align: center;
  font-family: "Cormorant Garamond", serif;
  font-style: italic;
  font-size: 17pt;
  color: var(--c-bordo);
  margin-bottom: 24px;
  letter-spacing: 0.02em;
}

/* ======================================================
   PĚTILETÝ PŘEHLED - kompaktní, vše na jedné stránce
   ====================================================== */
.year-preview-item {
  margin-bottom: 11px;
  padding: 11px 18px 9px 18px;
  background: linear-gradient(180deg, #fdfaf2 0%, var(--c-bg-soft) 100%);
  border: 1px solid var(--c-gold-pale);
  border-left: 3px solid var(--c-gold);
  box-shadow: 0 1px 3px rgba(122,31,43,0.05);
  page-break-inside: avoid;
  position: relative;
}

.year-preview-item:last-child { margin-bottom: 0; }

.year-preview-item::before {
  content: "✦";
  position: absolute;
  top: 10px;
  right: 14px;
  color: var(--c-gold);
  font-size: 11pt;
  opacity: 0.5;
}

.year-preview-item h3 {
  margin: 0 0 3px 0;
  font-size: 13pt;
  color: var(--c-bordo-deep);
  font-family: "Cinzel", serif;
  font-weight: 500;
  letter-spacing: 0.02em;
}

.year-preview-item p {
  margin: 0;
  font-size: 10.2pt;
  line-height: 1.5;
  color: var(--c-ink-soft);
  text-align: justify;
}

/* ======================================================
   PLANETÁRNÍ ČÍSLO ROKU - dvě fyzické stránky
   ====================================================== */
.planet-year-page p {
  font-size: 12pt;
  line-height: 1.7;
  text-align: justify;
  margin: 0 0 14px 0;
}

.planet-year-page p:last-of-type {
  margin-bottom: 0;
}

/* Druhá stránka - bez nadpisu, jen pokračování textu */
.planet-year-page-2 {
  /* horní rohové ornamenty zachovány přes .page::before/::after */
}

.planet-year-page-2 .first-letter {
  font-family: "Cinzel", serif;
  font-size: 1.6em;
  color: var(--c-bordo);
  font-weight: 600;
  margin-right: 2px;
}

/* ======================================================
   STRÁNKY ČÍSLA ROKU (osobní)
   ====================================================== */
.year-energy-page h1 { font-size: 22pt; }

.year-energy-page > p {
  text-align: center;
  font-style: italic;
  color: var(--c-bordo);
  font-size: 12pt;
  margin-bottom: 24px;
}

.year-full-text {
  font-size: 12pt;
  line-height: 1.7;
  text-align: justify;
  color: var(--c-ink);
}

/* ======================================================
   TITULNÍ STRANA MĚSÍCE - velký nadpis v centru
   ====================================================== */
.month-title-page {
  align-items: center;
  text-align: center;
}

.month-title-page h1 {
  font-size: 32pt;
  margin: 0;
}

.month-title-page h1::after {
  content: "✦ ❋ ✦";
  font-size: 13pt;
  letter-spacing: 0.7em;
  margin-top: 22px;
  margin-bottom: 32px;
}

.month-title-page > p {
  text-align: center;
  font-family: "Cormorant Garamond", serif;
  font-size: 18pt;
  color: var(--c-bordo);
  margin: 0;
  letter-spacing: 0.02em;
}

.month-title-page > p strong {
  font-family: "Cinzel", serif;
  font-weight: 500;
  color: var(--c-gold);
  letter-spacing: 0.1em;
}

/* ======================================================
   KALENDÁŘ - celý bordó
   ====================================================== */
.month-calendar-page h1 { font-size: 22pt; }

.month-calendar-page > p {
  text-align: center;
  font-family: "Cormorant Garamond", serif;
  font-size: 14pt;
  color: var(--c-ink-soft);
  margin-bottom: 18px;
}

.month-calendar-page > p strong {
  color: var(--c-bordo);
  font-weight: 600;
}

.calendar-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin: 14px 0 24px 0;
  background: var(--c-bordo-deep);
  border: 2px solid var(--c-gold);
  box-shadow: 0 3px 10px rgba(92,22,32,0.15);
}

.calendar-table th,
.calendar-table td {
  width: 14.28%;
  height: 64px;
  text-align: center;
  vertical-align: middle;
  font-family: "Cormorant Garamond", serif;
  font-size: 11pt;
  background: var(--c-bordo);
  color: var(--c-bg);
  border: 1px solid var(--c-bordo-deep);
}

.calendar-table th {
  background: var(--c-bordo-deep);
  color: var(--c-gold-pale);
  font-family: "Cinzel", serif;
  font-weight: 500;
  font-size: 10pt;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  height: 34px;
  padding: 6px 0;
  border-bottom: 1px solid var(--c-gold);
}

.calendar-table td:empty {
  background: var(--c-bordo-deep);
  opacity: 0.65;
}

.day-number {
  font-family: "Cinzel", serif;
  font-weight: 600;
  font-size: 14pt;
  color: var(--c-gold-pale);
  line-height: 1.1;
}

.day-energy {

  font-size: 10.5pt;

  color: var(--c-bg);

  font-style: italic;

  margin-top: 2px;

  letter-spacing: 0.02em;

  opacity: 0.95;

}

.day-symbol {

  font-size: 10pt;

  margin-top: 1px;

  line-height: 1;

}

.legend {
  font-family: "Cormorant Garamond", serif;
  font-size: 10.5pt;
  padding: 12px 16px;
  background: linear-gradient(180deg, #fdfaf2 0%, var(--c-bg-soft) 100%);
  border: 1px solid var(--c-gold-pale);
  border-left: 3px solid var(--c-gold);
  line-height: 1.85;
  color: var(--c-ink-soft);
}

.legend strong {
  color: var(--c-bordo);
  font-family: "Cinzel", serif;
  font-weight: 500;
  font-size: 10pt;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  display: inline-block;
  margin-right: 8px;
}

/* ======================================================
   POPIS MĚSÍCE
   ====================================================== */
.month-description-page h1 { font-size: 22pt; }

.month-description {
  font-size: 12pt;
  line-height: 1.7;
  color: var(--c-ink);
  text-align: justify;
}

/* ======================================================
   ÚVOD DENNÍCH PROGNÓZ
   ====================================================== */
.daily-intro-page {
  align-items: center;
  text-align: center;
}

.daily-intro-inner {
  width: auto;
  max-width: 480px;
  margin: 0 auto;
  padding: 36px 40px;
  background: linear-gradient(180deg, #fdfaf2 0%, var(--c-bg-soft) 100%);
  border: 1px solid var(--c-gold-pale);
  position: relative;
}

.daily-intro-page p {
  font-family: "Cormorant Garamond", serif;
  font-size: 15pt;
  line-height: 1.8;
  font-style: italic;
  color: var(--c-ink);
  text-align: center;
  margin: 0;
}

.daily-intro-inner::before,
.daily-intro-inner::after {
  content: "✦";
  position: absolute;
  color: var(--c-gold);
  font-size: 16pt;
  left: 50%;
  transform: translateX(-50%);
}
.daily-intro-inner::before { top: 10px; }
.daily-intro-inner::after  { bottom: 10px; }

.daily-intro-page p strong {
  font-family: "Cinzel", serif;
  font-style: normal;
  color: var(--c-bordo);
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-size: 12pt;
  display: block;
  margin-bottom: 12px;
}

/* ======================================================
   JESTLIŽE
   ====================================================== */
.day-forecast-page h1 {
  font-family: "Cinzel", serif;
  font-size: 28pt;
  color: var(--c-bordo-deep);
  letter-spacing: 0.08em;
  margin: 0;
}

.day-forecast-page h1::after {
  content: "✦ ❋ ✦";
  font-size: 12pt;
  letter-spacing: 0.8em;
  margin-top: 16px;
  margin-bottom: 28px;
}

.day-description {
  font-size: 11.4pt;
  line-height: 1.55;
  color: var(--c-ink);
  text-align: justify;
}

/* ======================================================
   AUTOMATICKÉ ZHUŠTĚNÍ pro dlouhé texty
   - vše musí zůstat na JEDNÉ stránce
   ====================================================== */

/* COMPACT: středně dlouhé texty */
.day-forecast-page.is-compact h1,
.month-description-page.is-compact h1 {
  font-size: 24pt;
  margin-bottom: 0;
}
.day-forecast-page.is-compact h1::after,
.month-description-page.is-compact h1::after {
  margin-top: 12px;
  margin-bottom: 18px;
}
.is-compact .day-description,
.is-compact .month-description,
.is-compact .forecast-block-body {
  font-size: 10.4pt;
  line-height: 1.45;
}
.is-compact .forecast-para {
  margin-bottom: 7px;
}
.is-compact .forecast-block {
  margin: 7px 0;
  padding: 9px 14px 7px 14px;
}
.is-compact .forecast-block-title {
  font-size: 10.4pt;
  margin-bottom: 5px;
}

/* DENSE: hodně dlouhé texty */
.is-dense h1 {
  font-size: 22pt !important;
  margin-bottom: 0;
}
.is-dense h1::after {
  margin-top: 10px !important;
  margin-bottom: 14px !important;
  font-size: 10pt !important;
}
.is-dense .day-description,
.is-dense .month-description,
.is-dense .forecast-block-body {
  font-size: 9.6pt;
  line-height: 1.4;
}
.is-dense .forecast-para {
  margin-bottom: 5px;
}
.is-dense .forecast-block {
  margin: 5px 0;
  padding: 7px 12px 5px 12px;
}
.is-dense .forecast-block-title {
  font-size: 9.8pt;
  margin-bottom: 3px;
  letter-spacing: 0.06em;
}

/* TINY: extrémně dlouhé texty - poslední záchrana */
.is-tiny h1 {
  font-size: 20pt !important;
  margin-bottom: 0;
}
.is-tiny h1::after {
  margin-top: 8px !important;
  margin-bottom: 10px !important;
  font-size: 9pt !important;
  letter-spacing: 0.5em !important;
}
.is-tiny .day-description,
.is-tiny .month-description,
.is-tiny .forecast-block-body {
  font-size: 8.8pt;
  line-height: 1.35;
}
.is-tiny .forecast-para {
  margin-bottom: 4px;
}
.is-tiny .forecast-block {
  margin: 4px 0;
  padding: 6px 11px 4px 11px;
}
.is-tiny .forecast-block-title {
  font-size: 9pt;
  margin-bottom: 2px;
  letter-spacing: 0.05em;
}
.is-tiny.day-forecast-page,
.is-tiny.month-description-page {
  padding-top: 50px;
  padding-bottom: 50px;
}

/* ======================================================
   PLAŠKY OBLASTÍ
   ====================================================== */
.forecast-para {
  margin: 0 0 9px 0;
  text-align: justify;
}

.forecast-block {
  margin: 10px 0;
  padding: 11px 16px 9px 16px;
  border: 1px solid;
  border-left-width: 4px;
  background: var(--c-bg-soft);
  page-break-inside: avoid;
  break-inside: avoid;
}

.forecast-block-title {
  font-family: "Cinzel", serif;
  font-weight: 700;
  color: var(--c-bordo-deep);
  font-size: 11pt;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin: 0 0 6px 0;
  padding: 0;
  border: none;
  text-align: left;
}

.forecast-block-body {
  font-family: "EB Garamond", serif;
  font-size: 10.8pt;
  line-height: 1.5;
  color: var(--c-ink);
  text-align: justify;
}

.forecast-block.block-doporuceni {
  background: var(--c-doporuceni);
  border-color: var(--c-doporuceni-border);
}
.forecast-block.block-doporuceni .forecast-block-body {
  font-weight: 600;
}

.forecast-block.block-finance {
  background: var(--c-finance);
  border-color: var(--c-finance-border);
}

.forecast-block.block-vztahy {
  background: var(--c-vztahy);
  border-color: var(--c-vztahy-border);
}

.forecast-block.block-zdravi {
  background: var(--c-zdravi);
  border-color: var(--c-zdravi-border);
}

.forecast-block.block-prace {
  background: var(--c-prace);
  border-color: var(--c-prace-border);
}

.forecast-block.block-default {
  background: var(--c-bg-soft);
  border-color: var(--c-gold-pale);
}
  .block-positive {
  background: #f7f3e8;
  border-color: var(--c-gold-pale);
  border-left-color: var(--c-gold);
}

.block-negative {
  background: #f7eeee;
  border-color: #d8b8b8;
  border-left-color: var(--c-bordo-soft);
}

.block-important {
  background: #fff8e8;
  border-color: var(--c-gold);
  border-left-color: var(--c-bordo);
}

.block-important .forecast-block-title {
  color: var(--c-bordo-deep);
}

.block-read {
  background: #fff8e8;
  border-color: var(--c-gold-pale);
  border-left-color: var(--c-gold);
}

.block-read .forecast-block-title {
  color: var(--c-bordo-deep);
  text-align: center;
}



/* ======================================================
   BAREVNÁ VERZE
   ====================================================== */
:root {
  --c-bg: #4A0F1D;
  --c-bg-soft: #5B1828;
  --c-ink: #F7EFE6;
  --c-ink-soft: #EADCCB;
  --c-bordo: #E2C27D;
  --c-bordo-deep: #F0D899;
  --c-bordo-soft: #D495A1;
  --c-gold: #D4AF37;
  --c-gold-light: #E6C766;
  --c-gold-pale: #B8975A;
  --c-line: rgba(226, 194, 125, 0.35);

  --c-finance: rgba(212, 175, 55, 0.12);
  --c-finance-border: #D4AF37;
  --c-vztahy: rgba(212, 149, 161, 0.14);
  --c-vztahy-border: #D495A1;
  --c-zdravi: rgba(141, 181, 146, 0.14);
  --c-zdravi-border: #8DB592;
  --c-doporuceni: rgba(230, 199, 102, 0.16);
  --c-doporuceni-border: #E6C766;
  --c-prace: rgba(184, 163, 110, 0.15);
  --c-prace-border: #C9B27A;
}

html, body { background: var(--c-bg); }

/* Bez bílých okrajů: stránka přesně A4 a pozadí až do kraje */
@page { size: 210mm 297mm; margin: 0; }
html { background: var(--c-bg); width: 210mm; }
body { width: 210mm; }

.year-preview-item,
.legend,
.daily-intro-inner {
  background: rgba(255, 248, 235, 0.06) !important;
  border-color: rgba(226, 194, 125, 0.45) !important;
  box-shadow: none !important;
}
.year-preview-item,
.legend { border-left-color: var(--c-gold) !important; }

.forecast-block { background: rgba(255, 248, 235, 0.06); }
.forecast-block-title { color: var(--c-gold-light); }

.block-positive {
  background: rgba(230, 199, 102, 0.10);
  border-color: rgba(226, 194, 125, 0.45);
  border-left-color: var(--c-gold);
}
.block-negative {
  background: rgba(212, 149, 161, 0.12);
  border-color: rgba(212, 149, 161, 0.45);
  border-left-color: #D495A1;
}
.block-important {
  background: rgba(240, 216, 153, 0.14);
  border-color: var(--c-gold);
  border-left-color: #F0D899;
}
.block-read {
  background: rgba(240, 216, 153, 0.10);
  border-color: rgba(226, 194, 125, 0.45);
  border-left-color: var(--c-gold);
}
.block-important .forecast-block-title,
.block-read .forecast-block-title { color: #F0D899; }

/* Kalendář: tmavší bordó buňky se zlatým rámem */
.calendar-table {
  background: #2E0711;
  border-color: var(--c-gold);
  box-shadow: none;
}
.calendar-table th,
.calendar-table td {
  background: #641A2B;
  color: #F7EFE6;
  border-color: #2E0711;
}
.calendar-table th {
  background: #2E0711;
  color: #E6C766;
  border-bottom-color: var(--c-gold);
}
.calendar-table td:empty { background: #3A0B16; opacity: 0.8; }
.day-number { color: #F0D899; }
.day-energy { color: #F7EFE6; }

.toc-row span:first-child { color: #F7EFE6; }
.toc-row span:last-child { color: var(--c-gold-light); }

strong, b { color: #FFF8EE; }
.month-title-page > p strong { color: var(--c-gold-light); }

a.toc-row, a.toc-row:visited { color: inherit; text-decoration: none; }
a.cal-link { display: block; color: inherit; text-decoration: none; }
.nav-back { margin-top: 26px; display: flex; justify-content: center; gap: 34px; font-family: "Cinzel", serif; font-size: 10.5pt; letter-spacing: 2px; text-transform: uppercase; }
.nav-back a { color: #F0D899; text-decoration: none; border-bottom: 1px solid rgba(240,216,153,.5); padding-bottom: 3px; }
.nav-month { margin-top: 40px; }
/* Měsíc, který zasahuje do šesti týdnů, se musí vejít na jednu stranu */
.calendar-table.six-weeks td { height: 50px; padding: 0; }
.six-weeks .day-energy { line-height: 1.2; margin-top: 0; }
.six-weeks + .legend { line-height: 1.65; }
.cal-hint { text-align: center; font-style: italic; color: #F0D899; margin: 14px 0 0; font-size: 12pt; }
.guide-page ol, .guide-page ul { margin: 6px 0 14px; padding-left: 22px; }
.guide-page li { margin-bottom: 7px; line-height: 1.45; }
.guide-page h2 { font-family: "Cinzel", serif; color: #F0D899; font-size: 15pt; letter-spacing: 1px; margin: 22px 0 10px; font-weight: 600; }
.guide-page b { color: #F0D899; font-weight: 600; }
.guide-box { border: 1px solid rgba(240,216,153,.55); border-radius: 14px; padding: 16px 22px 6px; margin: 16px 0; background: rgba(255,255,255,.04); }
.guide-box .lbl { font-family: "Cinzel", serif; letter-spacing: 3px; font-size: 10pt; color: #F0D899; margin-bottom: 6px; }
      
/* Každá část prognózy je přesně jedna strana A4 */
.page { width: 210mm; height: 297mm; min-height: 297mm; overflow: hidden; }
.page.fit-measure { height: auto; }
.calendar-table.six-weeks td { height: 52px; }
.six-weeks + .legend { line-height: 1.7; }
* { font-variant-ligatures: none; }
${data.bw ? blackWhiteStyle() : ""}
      </style>
    </head>
    <body>
      <section class="page cover-page">
        <div class="cover-inner">
          ${coverColors(`<svg class="cover-svg" viewBox="0 0 680 900" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
            <defs>
              <radialGradient id="moonGrad" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stop-color="#fdfaf2"/>
                <stop offset="60%" stop-color="#e8d5a0"/>
                <stop offset="100%" stop-color="#D4AF37"/>
              </radialGradient>
              <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.14"/>
                <stop offset="60%" stop-color="#8A2438" stop-opacity="0.10"/>
                <stop offset="100%" stop-color="#4A0F1D" stop-opacity="0"/>
              </radialGradient>
            </defs>

            <rect width="680" height="900" fill="#4A0F1D"/>
            <circle cx="340" cy="430" r="320" fill="url(#bgGlow)"/>

            <!-- Title -->
            <text x="340" y="100" text-anchor="middle" font-family="Cinzel, serif" font-size="20" font-weight="500" fill="#E6C766" letter-spacing="6">ROČNÍ PROGNÓZA</text>
            <line x1="280" y1="118" x2="400" y2="118" stroke="#D4AF37" stroke-width="0.8"/>
            <circle cx="340" cy="118" r="2.5" fill="#D4AF37"/>

            <g transform="translate(340 430)">
              <!-- Outer zodiac ring -->
              <circle cx="0" cy="0" r="240" fill="none" stroke="#D4AF37" stroke-width="0.8" opacity="0.55"/>
              <circle cx="0" cy="0" r="232" fill="none" stroke="#D4AF37" stroke-width="0.4" opacity="0.35"/>

              <!-- 12 zodiac division ticks -->
              <g stroke="#D4AF37" stroke-width="0.6" opacity="0.7">
                <line x1="0" y1="-240" x2="0" y2="-225"/>
                <line x1="120" y1="-207.85" x2="112.5" y2="-194.86"/>
                <line x1="207.85" y1="-120" x2="194.86" y2="-112.5"/>
                <line x1="240" y1="0" x2="225" y2="0"/>
                <line x1="207.85" y1="120" x2="194.86" y2="112.5"/>
                <line x1="120" y1="207.85" x2="112.5" y2="194.86"/>
                <line x1="0" y1="240" x2="0" y2="225"/>
                <line x1="-120" y1="207.85" x2="-112.5" y2="194.86"/>
                <line x1="-207.85" y1="120" x2="-194.86" y2="112.5"/>
                <line x1="-240" y1="0" x2="-225" y2="0"/>
                <line x1="-207.85" y1="-120" x2="-194.86" y2="-112.5"/>
                <line x1="-120" y1="-207.85" x2="-112.5" y2="-194.86"/>
              </g>

              <g fill="#D4AF37" opacity="0.5">
                <circle cx="0" cy="-236" r="1.8"/>
                <circle cx="118" cy="-204.4" r="1.8"/>
                <circle cx="204.4" cy="-118" r="1.8"/>
                <circle cx="236" cy="0" r="1.8"/>
                <circle cx="204.4" cy="118" r="1.8"/>
                <circle cx="118" cy="204.4" r="1.8"/>
                <circle cx="0" cy="236" r="1.8"/>
                <circle cx="-118" cy="204.4" r="1.8"/>
                <circle cx="-204.4" cy="118" r="1.8"/>
                <circle cx="-236" cy="0" r="1.8"/>
                <circle cx="-204.4" cy="-118" r="1.8"/>
                <circle cx="-118" cy="-204.4" r="1.8"/>
              </g>

              <!-- Tilted orbits -->
              <ellipse cx="0" cy="0" rx="195" ry="185" fill="none" stroke="#D4AF37" stroke-width="0.4" opacity="0.35"/>
              <ellipse cx="0" cy="0" rx="155" ry="148" fill="none" stroke="#D4AF37" stroke-width="0.4" opacity="0.3" transform="rotate(25)"/>

              <!-- MATRIX OF DESTINY - geometric core -->
              <circle cx="0" cy="0" r="130" fill="none" stroke="#F3E3C4" stroke-width="0.9" opacity="0.7"/>
              <polygon points="0,-130 130,0 0,130 -130,0" fill="none" stroke="#F3E3C4" stroke-width="0.8" opacity="0.65"/>
              <polygon points="-91.92,-91.92 91.92,-91.92 91.92,91.92 -91.92,91.92" fill="none" stroke="#F3E3C4" stroke-width="0.8" opacity="0.65"/>

              <g stroke="#F3E3C4" stroke-width="0.6" opacity="0.55">
                <line x1="0" y1="-130" x2="0" y2="130"/>
                <line x1="-130" y1="0" x2="130" y2="0"/>
                <line x1="-91.92" y1="-91.92" x2="91.92" y2="91.92"/>
                <line x1="91.92" y1="-91.92" x2="-91.92" y2="91.92"/>
              </g>

              <!-- 8 vertex points -->
              <g fill="#D4AF37" opacity="0.9">
                <circle cx="0" cy="-130" r="3.5"/>
                <circle cx="91.92" cy="-91.92" r="3.5"/>
                <circle cx="130" cy="0" r="3.5"/>
                <circle cx="91.92" cy="91.92" r="3.5"/>
                <circle cx="0" cy="130" r="3.5"/>
                <circle cx="-91.92" cy="91.92" r="3.5"/>
                <circle cx="-130" cy="0" r="3.5"/>
                <circle cx="-91.92" cy="-91.92" r="3.5"/>
              </g>

              <!-- Inner midpoint dots -->
              <g fill="#D4AF37" opacity="0.7">
                <circle cx="65" cy="-65" r="2"/>
                <circle cx="65" cy="65" r="2"/>
                <circle cx="-65" cy="65" r="2"/>
                <circle cx="-65" cy="-65" r="2"/>
              </g>

              <g fill="#D4AF37" opacity="0.55">
                <circle cx="0" cy="-91.92" r="1.5"/>
                <circle cx="91.92" cy="0" r="1.5"/>
                <circle cx="0" cy="91.92" r="1.5"/>
                <circle cx="-91.92" cy="0" r="1.5"/>
              </g>

              <!-- Central sun -->
              <circle cx="0" cy="0" r="14" fill="url(#moonGrad)" stroke="#D4AF37" stroke-width="0.6"/>
              <g fill="#D4AF37" opacity="0.75">
                <polygon points="0,-24 1.5,-16 0,-13 -1.5,-16"/>
                <polygon points="0,24 1.5,16 0,13 -1.5,16"/>
                <polygon points="24,0 16,1.5 13,0 16,-1.5"/>
                <polygon points="-24,0 -16,1.5 -13,0 -16,-1.5"/>
              </g>

              <!-- Orbital planets -->
              <circle cx="170" cy="-90" r="3" fill="#F3E3C4" opacity="0.8"/>
              <circle cx="-160" cy="100" r="2.6" fill="#D4AF37" opacity="0.85"/>
              <circle cx="80" cy="180" r="2.4" fill="#F3E3C4" opacity="0.75"/>
              <circle cx="-180" cy="-60" r="2.2" fill="#D4AF37" opacity="0.7"/>

              <!-- Moon phases below sphere -->
              <g transform="translate(0 285)">
                <circle cx="-130" cy="0" r="9" fill="#4A0F1D" stroke="#D4AF37" stroke-width="0.7"/>
                <g transform="translate(-65 0)">
                  <circle cx="0" cy="0" r="9" fill="url(#moonGrad)" opacity="0.4" stroke="#D4AF37" stroke-width="0.6"/>
                  <path d="M -3 -8 A 9 9 0 0 1 -3 8 A 6 6 0 0 0 -3 -8 Z" fill="url(#moonGrad)" stroke="#D4AF37" stroke-width="0.6"/>
                </g>
                <circle cx="0" cy="0" r="11" fill="url(#moonGrad)" stroke="#D4AF37" stroke-width="0.7"/>
                <circle cx="-2" cy="-2" r="1.5" fill="#D4AF37" opacity="0.2"/>
                <circle cx="3" cy="2" r="1" fill="#D4AF37" opacity="0.18"/>
                <g transform="translate(65 0)">
                  <circle cx="0" cy="0" r="9" fill="url(#moonGrad)" opacity="0.4" stroke="#D4AF37" stroke-width="0.6"/>
                  <path d="M 3 -8 A 9 9 0 0 0 3 8 A 6 6 0 0 1 3 -8 Z" fill="url(#moonGrad)" stroke="#D4AF37" stroke-width="0.6"/>
                </g>
                <circle cx="130" cy="0" r="9" fill="#4A0F1D" stroke="#D4AF37" stroke-width="0.7"/>
              </g>
            </g>

            <!-- Stars around -->
            <g fill="#D4AF37" font-family="serif">
              <text x="80" y="220" font-size="14" opacity="0.7">✦</text>
              <text x="580" y="260" font-size="12" opacity="0.65">✦</text>
              <text x="60" y="480" font-size="10" opacity="0.6">✧</text>
              <text x="610" y="440" font-size="14" opacity="0.7">✦</text>
              <text x="100" y="640" font-size="10" opacity="0.6">✧</text>
              <text x="585" y="640" font-size="12" opacity="0.65">✦</text>
              <text x="40" y="380" font-size="9" opacity="0.55">✧</text>
              <text x="635" y="370" font-size="9" opacity="0.55">✧</text>
              <text x="55" y="160" font-size="10" opacity="0.5">✧</text>
              <text x="615" y="180" font-size="8" opacity="0.5">✧</text>
            </g>

            <!-- Name and date -->
            <text x="340" y="780" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="32" font-style="italic" fill="#F7EFE6">${planetEscape(data.name)}</text>
            <text x="340" y="828" text-anchor="middle" font-family="Cinzel, serif" font-size="14" fill="#D4AF37" letter-spacing="8">${data.birthDate}</text>

            <g transform="translate(340 860)">
              <line x1="-50" y1="0" x2="-12" y2="0" stroke="#D4AF37" stroke-width="0.6"/>
              <line x1="12" y1="0" x2="50" y2="0" stroke="#D4AF37" stroke-width="0.6"/>
              <circle cx="0" cy="0" r="3" fill="#D4AF37" opacity="0.7"/>
              <circle cx="0" cy="0" r="1" fill="#4A0F1D"/>
            </g>
          </svg>`, data.bw)}
        </div>
      </section>

<section class="page" id="obsah">
  <h1>Obsah</h1>

  <div class="toc-list${data.tocItems && data.tocItems.length > 17 ? " toc-compact" : ""}">
    ${
      data.tocItems
        ? data.tocItems.map(item => `
          <a class="toc-row" href="#${item.id}">
            <span>${item.title}</span>
            <span>${item.page}</span>
          </a>
        `).join("")
        : `
          <p>Obsah se dopočítává automaticky.</p>
        `
    }
  </div>
  <div class="corner-bl"></div><div class="corner-br"></div>
</section>

<section class="page" data-toc-title="Úvod">
  <p>
    Než začnete číst svou prognózu
        </p>

        <p>
          Osud neexistuje, jen Vy sami tvoříte svůj život. Nikdo kromě Vás nerozhoduje o tom, co se
          Vám stane, protože se můžeme pohybovat mezi různými větvemi této reality. Právě
          Vaše činy otevírají různé cesty a jen Vy si volíte, kterou z nich se vydáte. Každý nový den
          nese svou vlastní energii a jen Vy rozhodujete, jaké dary Vám přinese.
        </p>

        <p>
          Všechno záleží na Vás, žádný předurčený osud nemůže ovládat Vaši budoucnost. Díky
          informacím v této prognóze se snadno zorientujete ve své energetické mapě a můžete si
          sami vybrat, co je pro Vás důležité. Velmi často vypadneme z vědomého stavu a energie
          ovládá nás, místo abychom my ovládali ji. Pokud jste zažili špatný den nebo těžké období, vraťte
          se k prognóze a podívejte se, co jste mohli udělat, aby bylo toto období co nejpříjemnější.
          Není nic špatného na tom, že se to stalo, každá zkušenost je cenná. Díky
          prognóze ale můžete pochopit, jak v budoucnu prožívat jen tu realitu, která je pro Vás
          nejlepší.
        </p>

        <div class="corner-bl"></div><div class="corner-br"></div>
      </section>

<section class="page guide-page" data-toc-title="Jak s prognózou pracovat">
  <h1>Jak s prognózou pracovat</h1>
  <p>Vaše prognóza má několik stovek stran, ale nemusíte ji číst celou najednou. Je to průvodce, ke kterému se vracíte: jednou na začátku roku, jednou na začátku každého měsíce a pár minut každé ráno.</p>
  <div class="guide-box"><div class="lbl">PROGNÓZA JE KLIKACÍ</div>
  <p><b>V obsahu</b> stačí kliknout na název kapitoly nebo měsíce a prognóza Vás přenese přímo na danou stránku.</p>
  <p><b>Na úvodní straně každého měsíce</b> klikněte na odkaz „Otevřít kalendář měsíce“. <b>V kalendáři</b> pak klikněte na kterýkoli den a otevře se Vám rozbor jeho energie.</p>
  <p><b>Na konci každého rozboru dne</b> najdete odkazy „Zpět na kalendář“ a „Obsah“, takže se kdykoli jedním klepnutím vrátíte zpět.</p></div>
  <h2>Co ve své prognóze najdete</h2>
  <ol>
    <li><b>Obsah.</b> Seznam všech částí i měsíců s čísly stran. Odtud se dostanete kamkoli.</li>
    <li><b>Než začnete číst svou prognózu.</b> Úvod, který je dobré přečíst jako první.</li>
    <li><b>Malá prognóza na pět let.</b> Krátký pohled na energie nadcházejících let.</li>
    <li><b>Číslo roku pro celou planetu.</b> Jaká energie působí na všechny lidi kolem Vás.</li>
    <li><b>Vaše osobní číslo roku.</b> Energie minulého, letošního i příštího roku pro Vás osobně. To je základ celé prognózy.</li>
    <li><b>Každý měsíc zvlášť.</b> Úvodní strana s energií měsíce, kalendář měsíce, velká předpověď na měsíc a potom rozbory všech energií dne.</li>
  </ol>
  <div class="corner-bl"></div><div class="corner-br"></div>
</section>

<section class="page guide-page">
  <h2>Jak vypadá jeden měsíc</h2>
  <p><b>Kalendář.</b> U každého data vidíte energii dne (například „energie 14“) a malý symbol. Podle symbolu hned poznáte, čeho se den týká. Vysvětlení symbolů je přímo pod kalendářem.</p>
  <p><b>Číslo měsíce.</b> Velká předpověď na celý měsíc: co se může dít v pozitivním projevu, na co si dát pozor v negativním projevu, a zvlášť oblasti financí, vztahů a zdraví.</p>
  <p><b>Energie dne 1 až 22.</b> Rozbory jednotlivých energií dne. Když je u data v kalendáři „energie 14“, otevře se Vám po kliknutí na tento den část „Energie dne 14“ a přečtete si, co Vám ten den může přinést.</p>
  <div class="guide-box"><div class="lbl">PŘÍKLAD</div><p>Chcete vědět, jaký bude 9. prosinec. V obsahu kliknete na prosinec, na úvodní straně měsíce otevřete kalendář a u 9. prosince vidíte „energie 15“ a symbol 🔥. Kliknete na tento den a hned čtete „Energie dne 15“, celé to trvá pár vteřin.</p></div>
  <h2>Na začátku roku (asi 30 minut)</h2>
  <ul>
    <li>Přečtěte si úvod, malou prognózu na pět let, číslo roku pro planetu a hlavně své osobní číslo roku.</li>
    <li>Napište si na papír nebo do poznámek v telefonu tři věci: co Vám tento rok nabízí, na co si dát pozor a co si chcete do konce roku splnit.</li>
    <li>Papír nebo poznámku si dejte někam, kde ji budete mít na očích, a během roku se k ní vracejte.</li>
  </ul>
  <div class="corner-bl"></div><div class="corner-br"></div>
</section>

<section class="page guide-page">
  <h2>Na začátku každého měsíce (10 až 15 minut)</h2>
  <ul>
    <li>Otevřete úvodní stranu měsíce a přečtěte si velkou předpověď. Čtěte pozitivní i negativní projev, obě strany patří k sobě.</li>
    <li>Pro každou oblast (finance, vztahy a zdraví) si zapište jednu věc, kterou v tomto měsíci uděláte vědomě.</li>
    <li>Projděte si kalendář a poznamenejte si dny se symboly 💰, 💞 a ✨, třeba do kalendáře v telefonu. To jsou dobré dny pro důležité rozhovory, nové začátky, nákupy nebo jednání.</li>
    <li>Dny se symbolem ⚠️ si poznamenejte také. V tyto dny je dobré zpomalit, víc se hlídat a reagovat vědomě.</li>
  </ul>
  <h2>Každé ráno (2 minuty)</h2>
  <ul>
    <li>Otevřete kalendář aktuálního měsíce a klikněte na dnešní datum.</li>
    <li>Přečtěte si rozbor energie dne.</li>
    <li>Vyberte si z něj jednu větu, kterou si během dne budete připomínat.</li>
  </ul>
  <h2>Večer, pokud chcete (2 minuty)</h2>
  <p>Zapište si jednou větou, co se ten den opravdu stalo. Po dvou nebo třech měsících uvidíte, jak se jednotlivé energie projevují právě u Vás, a budete svou prognózu umět číst mnohem přesněji.</p>
  <div class="corner-bl"></div><div class="corner-br"></div>
</section>

<section class="page guide-page">
  <h2>Aby byla prognóza vždy po ruce</h2>
  <ul>
    <li><b>Uložte si PDF do telefonu</b> (na iPhonu do aplikace Knihy nebo Soubory, na Androidu do Souborů). Otevřete ho tak kdykoli i bez internetu a odkazy v něm budou fungovat. Pokud by se Vám v náhledu e-mailu neotevíraly, otevřete PDF v aplikaci Knihy, Soubory nebo Adobe Acrobat Reader.</li>
    <li><b>Udělejte si snímek obrazovky kalendáře</b> aktuálního měsíce a uložte si ho do oblíbených fotek. Energii dne pak uvidíte během pár vteřin.</li>
    <li><b>Nastavte si v telefonu připomínku</b> na první den každého měsíce: „Přečíst prognózu na nový měsíc“.</li>
    <li>Pokud máte raději papír, vytiskněte si kalendáře všech měsíců a pověste si je na lednici nebo k pracovnímu stolu.</li>
  </ul>
  <h2>Jak prognózu číst správně</h2>
  <p>Prognóza ukazuje energie a možnosti, které daný měsíc nebo den nese. Co z toho opravdu prožijete, záleží hlavně na Vás a na Vašich volbách. Pozitivní i negativní projev jsou dvě strany téže energie. Negativní projev berte jako upozornění, na co si dát pozor, abyste energii prožili v jejím pozitivním projevu.</p>
  <p>Když Vám nějaký den nevychází tak, jak jste čekali, vraťte se k rozboru energie dne a podívejte se, kterou její stranu právě prožíváte. Často stačí trochu změnit svůj přístup a den může dopadnout úplně jinak.</p>
  <div class="guide-box"><div class="lbl">NEJDŮLEŽITĚJŠÍ RADA</div><p>Nesnažte se přečíst všechno. Stačí úvod na začátku roku, předpověď na začátku měsíce a dvě minuty každé ráno. Nejvíc Vám prognóza dá, když s ní budete pracovat pravidelně.</p></div>
  <p>Kdybyste se v prognóze kdykoli ztratili nebo měli otázku, napište mi.</p>
  <div class="corner-bl"></div><div class="corner-br"></div>
</section>


<section class="page" data-toc-title="Malá prognóza na pět let">
  <h1>Malá prognóza na pět let</h1>
        <div>
${data.nextFiveYears.map(item => `
  <div class="year-preview-item">
    <h3>Rok ${item.year} - energie ${item.energy} (${item.title})</h3>
    <p>${item.text.replace(/[—–]/g, "-")}</p>
  </div>
`).join("")}
        </div>
        <div class="corner-bl"></div><div class="corner-br"></div>
      </section>

${renderPlanetYearPages(data.year, data.planetYearText)}

${data.includeNextYear ? renderPlanetYearPages(data.year + 1, data.nextPlanetYearText) : ""}

<section class="page" data-toc-title="Vaše osobní číslo roku">
  <h1>Vaše osobní číslo roku ${data.includeNextYear ? `${data.year} a ${data.year + 1}` : data.year}</h1>        <p>
          Pozor! Jsme zvyklí vnímat čas lineárně, ale v prognózování je to trochu složitější.
          Vaše číslo roku ${data.year} začíná působit 1. ledna ${data.year},
          ale ještě ne v plné síle. Plně aktivní bude až v den Vašich narozenin
          a v plné síle zůstane až do Vašich dalších narozenin.
          Do dne narozenin na Vás proto stále působí ještě číslo z minulého roku.
          Uvádím ho v prognóze, protože jeho vliv budete před narozeninami cítit.
        </p>
        <div class="corner-bl"></div><div class="corner-br"></div>
      </section>

      <section class="page year-energy-page">
        <h1>Vaše číslo roku ${data.previousYear} - ${data.previousYearEnergy}</h1>

        <p>
          (Vliv tohoto čísla skončí v den Vašich narozenin v roce ${data.year})
        </p>

        <div class="year-full-text">
          ${decorateForecastText(data.previousYearText || "")}
        </div>
        <div class="corner-bl"></div><div class="corner-br"></div>
      </section>

      <section class="page year-energy-page">
        <h1>Vaše číslo roku ${data.year} - ${data.yearEnergy}</h1>

        <p>
          (Tato energie na Vás začne působit 1. ledna ${data.year}.
          Do Vašich narozenin je stoprocentně pozitivní a v den narozenin začne působit
          naplno, a to až do Vašich narozenin v roce ${data.year + 1})
        </p>

        <div class="year-full-text">
          ${decorateForecastText(data.yearText || "")}
        </div>
        <div class="corner-bl"></div><div class="corner-br"></div>
      </section>

      ${data.includeNextYear ? `
      <section class="page year-energy-page">
        <h1>Vaše číslo roku ${data.nextYear} - ${data.nextYearEnergy}</h1>

        <p>
          (Tato energie na Vás začne působit 1. ledna ${data.nextYear}.
          Do Vašich narozenin je stoprocentně pozitivní a v den narozenin začne působit
          naplno, a to až do Vašich narozenin v roce ${data.nextYear + 1})
        </p>

        <div class="year-full-text">
          ${decorateForecastText(data.nextYearText || "")}
        </div>
        <div class="corner-bl"></div><div class="corner-br"></div>
      </section>` : ""}

      <div class="months-list">
        ${data.forecastMonths.map((month, mi) => `
<section class="page month-title-page" id="m${mi}" data-toc-title="Předpověď na ${month.name} ${month.year}">
  <h1>Předpověď na ${month.name} ${month.year}</h1>
            <p><strong>Energie měsíce:</strong> ${month.energy}</p>
            <div class="nav-back nav-month"><a href="#m${mi}-cal">Otevřít kalendář měsíce</a></div>
            <div class="corner-bl"></div><div class="corner-br"></div>
          </section>

          <section class="page month-calendar-page" id="m${mi}-cal">
            <h1>Kalendář na ${month.name} ${month.year}</h1>
            <p><strong>Energie měsíce:</strong> ${month.energy}</p>

            <table class="calendar-table${(buildCalendarRows(month.days, mi).match(/<tr>/g) || []).length > 5 ? " six-weeks" : ""}">
              <thead>
                <tr>
                  <th>Po</th>
                  <th>Út</th>
                  <th>St</th>
                  <th>Čt</th>
                  <th>Pá</th>
                  <th>So</th>
                  <th>Ne</th>
                </tr>
              </thead>
              <tbody>
                ${buildCalendarRows(month.days, mi)}
              </tbody>
            </table>

            <div class="legend">
             <div class="legend">
  <strong>Co znamenají symboly:</strong><br>
  ✨ nové možnosti, nové začátky nebo důležité impulzy<br>
  💞 vztahy, láska, sebeláska nebo témata blízkosti<br>
  💰 finanční otázky, příležitosti k růstu nebo práce s hodnotou<br>
  ➕ zdraví, tělo, regenerace nebo potřeba větší péče o sebe<br>
  🔥 silná energie dne, aktivita, vášeň nebo výrazný posun<br>
  ⚠️ opatrnost, zkoušky, napětí nebo potřeba vědomé reakce<br>
  🌙 intuice, vnitřní hlas, sny nebo práce s podvědomím<br>
  🚗 pohyb, cesty, změny, přesuny nebo nový směr<br>
  📚 učení, poznání, komunikace nebo důležité informace
</div>
            </div>
            <p class="cal-hint">Klikněte na kterýkoli den v kalendáři a otevře se Vám jeho rozbor.</p>
            <div class="nav-back"><a href="#obsah">Obsah</a></div>
            <div class="corner-bl"></div><div class="corner-br"></div>
          </section>

          <section class="page month-description-page ${forecastDensityClass(month.monthText || "")}">
            <h1>Číslo měsíce ${month.energy}</h1>

            <div class="month-description">
              ${decorateForecastText(month.monthText || "")}
            </div>
            <div class="corner-bl"></div><div class="corner-br"></div>
          </section>

          <section class="page daily-intro-page">
            <div class="daily-intro-inner">
              <p>
                <strong>Pozor!</strong> Nyní přecházíme k denní prognóze. Připravila jsem pro Vás 22 rozborů na
                ${month.name}.
                Podívejte se do kalendáře, u každého dne je uvedena jeho energie.
                Níže si pak najděte energii daného dne a přečtěte si jeho rozbor.
              </p>
            </div>
            <div class="corner-bl"></div><div class="corner-br"></div>
          </section>

          ${month.dayForecasts.map(item => `
            <section class="page day-forecast-page ${forecastDensityClass(item.text || "")}" id="m${mi}-e${item.energy}">
              <h1>Energie dne ${item.energy}</h1>

              <div class="day-description">
                ${decorateForecastText(item.text || "")}
              </div>
              <div class="nav-back"><a href="#m${mi}-cal">Zpět na kalendář</a><a href="#obsah">Obsah</a></div>
              <div class="corner-bl"></div><div class="corner-br"></div>
            </section>
          `).join("")}
        `).join("")}
        
      </div>
    </body>
    </html>
  `;
}

function selectVariant(dataObj, key, variantNumber) {
  const data = dataObj[String(key)];
  if (typeof data === "string") return data;
  if (Array.isArray(data)) return data[Number(variantNumber) - 1] || "";
  if (data) {
    return data[variantNumber] ||
      data[`variant${variantNumber}`] ||
      data[`varianta${variantNumber}`] ||
      data[`VARIANTA ${variantNumber}`] ||
      "";
  }
  return "";
}

function buildForecastData(name, dobForCalc, year) {
  const birthDateParts = dobForCalc.split("-");
  const birthDate = `${birthDateParts[2]}.${birthDateParts[1]}.${birthDateParts[0]}`;
  const nextFiveYears = [];

  for (let i = 1; i <= 5; i++) {
    const forecastYear = year + i;
    const energy = calcYearEnergy(dobForCalc, forecastYear);
    const textData = shortYearForecastTexts[energy];

    nextFiveYears.push({
      year: forecastYear,
      energy,
      title: textData?.title || "",
      text: textData?.text || ""
    });
  }

  const previousYear = year - 1;
  const previousYearEnergy = calcYearEnergy(dobForCalc, previousYear);
  const previousYearText = fullYearDescriptions[previousYearEnergy] || "";

  const yearEnergy = calcYearEnergy(dobForCalc, year);
  const yearTextTitle = "";
  const yearText = fullYearDescriptions[yearEnergy] || "";

  const monthEnergy = calcMonthEnergy(yearEnergy, 4);
  const dayEnergy = calcDayEnergy(1, monthEnergy);

  const today = new Date();
  // Prognóza na aktuální rok začíná aktuálním měsícem, prognóza na jiný rok začíná lednem.
  const startMonthIndex = year === today.getFullYear() ? today.getMonth() : 0;
  const includeNextYear = includesNextYear(year);
  const nextYear = year + 1;
  const nextYearEnergy = calcYearEnergy(dobForCalc, nextYear);
  const nextYearText = fullYearDescriptions[nextYearEnergy] || "";

  const forecastMonths = getForecastMonths(year, startMonthIndex).map((month, index) => {
    const monthYearEnergy = calcYearEnergy(dobForCalc, month.year);
    const energy = calcMonthEnergy(monthYearEnergy, month.monthIndex);

    const variantNumber = String((index % 3) + 1);
    const monthText = selectVariant(monthDescriptions, energy, variantNumber);

    const days = getMonthDays(month.year, month.monthIndex, energy).map(day => ({
      ...day,
      symbol: daySymbols[day.energy]?.icon || "",
      symbolLabel: daySymbols[day.energy]?.label || ""
    }));

    const dayForecasts = Array.from({ length: 22 }, (_, i) => {
      const dayEnergy = i + 1;
      const dayVariantNumber = String(((dayEnergy + index - 1) % 6) + 1);
      const dayText = selectVariant(dayDescriptions, dayEnergy, dayVariantNumber);

      return {
        energy: dayEnergy,
        variantNumber: dayVariantNumber,
        text: dayText
      };
    });

    return {
      ...month,
      energy,
      variantNumber,
      monthText,
      days,
      dayForecasts
    };
  });

  return {
    name,
    birthDate,
    year,
    previousYear,
    previousYearEnergy,
    previousYearText,
    yearEnergy,
    yearTextTitle,
    yearText,
    includeNextYear,
    nextYear,
    nextYearEnergy,
    nextYearText,
    nextFiveYears,
    monthEnergy,
    dayEnergy,
    forecastMonths
  };
}

// ===== VZHLED: PÍSMA A ČERNOBÍLÁ VERZE =====
// Soubory pro PDF se berou z hlavní adresy, a když neodpovídá, ze záložní.
const PDF_BASES = window.FORECAST_PDF_BASE ? [window.FORECAST_PDF_BASE] : [
  "https://cdn.jsdelivr.net/gh/nirrystyle-del/generator@633133ad68a876894605f17da4861fdef3d47234/pdf/",
  "https://raw.githubusercontent.com/nirrystyle-del/generator/633133ad68a876894605f17da4861fdef3d47234/pdf/"
];

function fontFaces() {
  const list = [
    ["EB Garamond", 400, "normal", "EBGaramond-400"], ["EB Garamond", 600, "normal", "EBGaramond-600"],
    ["EB Garamond", 400, "italic", "EBGaramond-Italic-400"], ["EB Garamond", 600, "italic", "EBGaramond-Italic-600"],
    ["Cormorant Garamond", 400, "normal", "CormorantGaramond-400"], ["Cormorant Garamond", 500, "normal", "CormorantGaramond-500"],
    ["Cormorant Garamond", 600, "normal", "CormorantGaramond-600"], ["Cormorant Garamond", 400, "italic", "CormorantGaramond-Italic-400"],
    ["Cinzel", 500, "normal", "Cinzel-500"], ["Cinzel", 600, "normal", "Cinzel-600"], ["Cinzel", 700, "normal", "Cinzel-700"]
  ];
  return list.map(f => `@font-face { font-family: "${f[0]}"; font-weight: ${f[1]}; font-style: ${f[2]}; src: ${PDF_BASES.map(b => `url("${b}${f[3]}.ttf")`).join(", ")}; }`).join("\n");
}

function coverColors(svg, bw) {
  if (!bw) return svg;
  const map = {
    "#4A0F1D": "#ffffff", "#8A2438": "#ffffff", "#D4AF37": "#555555", "#E6C766": "#111111",
    "#F3E3C4": "#222222", "#F7EFE6": "#000000", "#fdfaf2": "#ffffff", "#e8d5a0": "#dddddd"
  };
  return svg.replace(/#[0-9a-f]{6}/gi, c => {
    const key = Object.keys(map).find(k => k.toLowerCase() === c.toLowerCase());
    return key ? map[key] : c;
  });
}

function blackWhiteStyle() {
  return `
:root {
  --c-bg: #ffffff; --c-bg-soft: #ffffff; --c-ink: #000000; --c-ink-soft: #000000;
  --c-bordo: #000000; --c-bordo-deep: #000000; --c-bordo-soft: #777777;
  --c-gold: #555555; --c-gold-light: #000000; --c-gold-pale: #888888; --c-line: #999999;
  --c-finance: #ffffff; --c-finance-border: #777777; --c-vztahy: #ffffff; --c-vztahy-border: #777777;
  --c-zdravi: #ffffff; --c-zdravi-border: #777777; --c-doporuceni: #ffffff; --c-doporuceni-border: #333333;
  --c-prace: #ffffff; --c-prace-border: #777777;
}
.year-preview-item, .legend, .daily-intro-inner { background: #ffffff !important; border-color: #888888 !important; }
.year-preview-item, .legend { border-left-color: #333333 !important; }
.forecast-block, .block-positive, .block-negative, .block-important, .block-read { background: #ffffff; border-color: #888888; border-left-color: #333333; }
.forecast-block .forecast-block-title { color: #000000; }
.calendar-table { background: #ffffff; border-color: #333333; }
.calendar-table th { background: #eeeeee; color: #000000; border-color: #999999; }
.calendar-table td { background: #ffffff; color: #000000; border-color: #999999; }
.calendar-table td:empty { background: #f4f4f4; opacity: 1; }
.day-number, .day-energy, strong, b, .month-title-page > p strong { color: #000000; }
.toc-row span:first-child, .toc-row span:last-child { color: #000000; }
.nav-back a { color: #000000; border-bottom-color: #888888; }
.cal-hint, .guide-page h2, .guide-page b, .guide-box .lbl { color: #000000; }
.guide-box { background: #ffffff; border-color: #888888; }
.day-symbol, .legend { filter: grayscale(1); }
`;
}

// ===== NÁHLED A STAŽENÍ =====
function setIframeHtml(iframe, html) {
  return new Promise(resolve => {
    iframe.onload = () => resolve(iframe);
    iframe.srcdoc = html;
  });
}

function setStatus(text) {
  document.getElementById("status").textContent = text;
}

function readForecastForm() {
  const name = document.getElementById("clientName").value.trim();
  const dob = document.getElementById("clientDob").value;
  const year = Number(document.getElementById("forecastYear").value);
  if (!name || !dob || !year) {
    setStatus("Vyplňte jméno, datum narození a rok prognózy.");
    return null;
  }
  const data = buildForecastData(name, dob, year);
  const area = document.getElementById("planetYearText");
  data.planetYearText = area ? area.value : undefined;
  const next = planetStoreGet(year + 1);
  data.nextPlanetYearText = next === null ? undefined : next;
  return data;
}

// Každá kapitola má svou stranu, čísla v obsahu odpovídají pořadí stran.
function forecastHtml(data, bw) {
  const parse = html => new DOMParser().parseFromString(html, "text/html");
  const first = parse(buildHtml(data));
  const pages = Array.from(first.querySelectorAll("section.page"));
  const tocItems = Array.from(first.querySelectorAll("[data-toc-title]")).map((element, i) => ({
    id: element.id || "kap-" + i,
    title: element.getAttribute("data-toc-title"),
    page: pages.indexOf(element) + 1
  }));
  const doc = parse(buildHtml({ ...data, tocItems, bw }));
  doc.querySelectorAll("[data-toc-title]").forEach((element, i) => { if (!element.id) element.id = "kap-" + i; });
  doc.querySelectorAll(".calendar-table").forEach(table => {
    if (table.tBodies[0].rows.length > 5) table.classList.add("six-weeks");
  });
  return "<!DOCTYPE html>" + doc.documentElement.outerHTML;
}

// Když se text na stranu nevejde, jemně se zmenší písmo jen na této straně.
function fitForecastPages(doc) {
  const win = doc.defaultView;
  const pages = Array.from(doc.querySelectorAll("section.page:not(.cover-page)"));
  const limit = doc.querySelector("section.page").getBoundingClientRect().height + 1;
  pages.forEach(page => page.classList.add("fit-measure"));
  const long = pages.filter(page => page.getBoundingClientRect().height > limit);
  long.forEach(page => {
    const items = Array.from(page.querySelectorAll("*")).map(el => [el, parseFloat(win.getComputedStyle(el).fontSize)]);
    for (let f = 0.97; f > 0.6 && page.getBoundingClientRect().height > limit; f -= 0.03) {
      items.forEach(([el, size]) => { el.style.setProperty("font-size", size * f + "px", "important"); });
    }
  });
  pages.forEach(page => page.classList.remove("fit-measure"));
  return long.length;
}

async function generateForecast() {
  const data = readForecastForm();
  if (!data) return;
  setStatus("Skládám prognózu…");
  const iframe = await setIframeHtml(document.getElementById("previewFrame"), forecastHtml(data, false));
  await iframe.contentDocument.fonts.ready;
  fitForecastPages(iframe.contentDocument);
  setStatus("Prognóza je hotová. Můžete ji zkontrolovat a stáhnout.");
}

async function getPdfFile(name) {
  let error;
  for (let round = 0; round < 3; round++) {
    for (const base of PDF_BASES) {
      try {
        const res = await fetch(base + name);
        if (res.ok) return await res.arrayBuffer();
        error = new Error(name + ": " + res.status);
      } catch (e) { error = e; }
    }
    await new Promise(ok => setTimeout(ok, 1500));
  }
  throw error;
}

async function loadPdfTools() {
  const tools = [["PDFLib", "pdf-lib.min.js"], ["fontkit", "fontkit.min.js"], ["fflate", "fflate.min.js"], ["PrognozaPdf", "export.js"]];
  for (const [key, file] of tools) {
    if (window[key]) continue;
    const el = document.createElement("script");
    el.textContent = new TextDecoder().decode(await getPdfFile(file));
    document.head.appendChild(el);
    if (!window[key]) throw new Error("Nepodařilo se spustit " + file);
  }
}

async function makeForecastPdf(data, bw, label) {
  const iframe = document.createElement("iframe");
  iframe.id = "pdfFrame";
  document.body.appendChild(iframe);
  try {
    await setIframeHtml(iframe, forecastHtml({ ...data, noFonts: true }, bw));
    return await window.PrognozaPdf.makePdf(iframe, "Roční prognóza " + data.year + " - " + data.name, {
      getFile: getPdfFile,
      gray: bw,
      layout: fitForecastPages,
      progress: (done, all) => setStatus(label + ": strana " + done + " z " + all + ". Nechte prosím tuto stránku otevřenou.")
    });
  } finally {
    iframe.remove();
  }
}

async function downloadForecast() {
  const data = readForecastForm();
  if (!data) return;
  const buttons = ["forecastPreview", "forecastDownload"].map(id => document.getElementById(id)).filter(Boolean);
  buttons.forEach(b => { b.disabled = true; });
  try {
    setStatus("Připravuji soubory…");
    await loadPdfTools();
    const color = await makeForecastPdf(data, false, "Barevná verze (1 ze 2)");
    const bw = await makeForecastPdf(data, true, "Černobílá verze (2 ze 2)");
    const folder = data.name.replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").trim() || "klient";
    const file = "Roční prognóza " + data.year + " - " + folder + ".pdf";
    const zip = window.fflate.zipSync({
      [folder + "/" + file]: [color, { level: 0 }],
      [folder + "/TISK - " + file]: [bw, { level: 0 }]
    });
    const url = URL.createObjectURL(new Blob([zip], { type: "application/zip" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = folder + " - roční prognóza " + data.year + ".zip";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    setStatus("Hotovo. Ve stažených souborech je složka se jménem klienta, v ní barevná prognóza a verze pro tisk (TISK).");
  } catch (e) {
    console.error(e);
    setStatus("Soubory se nepodařilo připravit. Obnovte stránku a zkuste to znovu.");
  } finally {
    buttons.forEach(b => { b.disabled = false; });
  }
}

window.generateForecast = generateForecast;
window.downloadForecast = downloadForecast;
