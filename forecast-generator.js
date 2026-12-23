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
      "Rok 2026 je velmi neobvyklý, protože v sobě nese hned dvě energie: energii 1 a 10.",
      "Proto půjde o období neuvěřitelně silné, výjimečné a nepodobné tomu předchozímu. Co je vlastně Jednička? Je to nová etapa. Předchozí cyklus uzavírá Devítka. Rok 2025 byl posledním rokem předchozího cyklu. Jednička nám přináší zcela nový životní cyklus pro celé lidstvo. Očistily jsme se. Uzavřely jsme všechny nepotřebné vztahy, události, přátelství i práci. A teď je pro nás důležité zasít semínka ve všech oblastech života a začít něco nového. Opět platí, že by měly být zapojeny všechny sféry života.",
      "V práci by se mělo objevit něco nového. Vztahy by měly znovu ožít a Vy do nich máte něco přinést - případně se stát v těchto vztazích novým člověkem. Totéž platí pro nová partnerství, nové lidi, nové peníze i nové zdroje příjmů. Také nová, výjimečná péče o zdraví. Pokud už máte pevný vztah s partnerem, měl by alespoň přejít na vyšší úroveň. Pokud máte stabilní podnikání, i ono by mělo povyrůst na další stupeň. Vstoupit do toho všeho lze pouze skrze vlastní rozvoj a učení.",
      "V roce Jedničky je nesmírně důležité nesedět na místě, zapisovat si cíle a plány. A pokud se Vám na cestě přestanou líbit a vymyslíte něco nového, můžete se od původního směle odklonit. Hlavní je v Jedničce položit základ pro nový cyklus a prostě se rozvíjet a růst jako osobnost. To je velmi, velmi důležité. Pokud budete zaměřená jen na jednu oblast života, pak se zbylých osm let budete buď popasovávat pouze s ní, nebo se rozvíjet jen v ní. Proto je klíčové dotknout se všeho, co je pro Vás v životě podstatné."
    ],
    [
      "Stejně tak je v roce Jedničky důležité se nepřetěžovat, udržovat rovnováhu mezi zátěží a odpočinkem a nezahlcovat se problémy. Zároveň však vstupujeme do Desítky. Tomuto číslu se říká Štěstí nebo Kolo štěstí. Současně je to ale velmi karmické číslo, které může udeřit zcela nečekaným způsobem. Máte-li nějaké karmické záležitosti, které se Vám rok co rok či cyklus co cyklus opakují, pokud jste se v něčem zasekla, můžete být nečekaně „otočena“. Dostane se Vám šance z toho vystoupit - možná i přes bolest. To však platí pouze tehdy, pokud u Vás takové děje skutečně jsou.",
      "U Desítky je po celý rok zásadní důvěřovat proměnám. Umět důvěřovat, nekontrolovat, umět se uvolnit a své nápady realizovat hned. To je velmi důležité. Jinak Desítka umí „trestat“ ve chvíli, kdy propadáme úzkosti, nedůvěřujeme dění a snažíme se tlačit na vnější okolnosti místo toho, abychom důvěřovaly vnitřnímu vedení. Hlavní lekcí Desítky je proto naučit se důvěřovat sobě i Vyšším Silám a vše přijímat s obrovskou vděčností.",
      "Prožíváte-li to v důvěře, přináší to neuvěřitelný úspěch. Události se budou skládat ve Váš prospěch. A i když se na první pohled může zdát, že se vše hroutí, nakonec Desítka daruje ty nejcennější dary. Pokud se však žije „v minusu“, může být obtíží opravdu hodně - doslova boj s větrnými mlýny: nekonečný, bezvýchodný a zcela zbytečný.",
      "Využívejte tedy všechny příležitosti, které Vám život v tomto období nabízí. Nedržte se starého a buďte otevřená změnám, protože k Vám přicházejí s maximální péčí."
    ]
  ],
  "2027": [
    [
      "Rok 2027 v sobě opět nese dvě energie: energii 11 a 2. Jedenáctka vzniká součtem všech číslic roku (2 + 0 + 2 + 7) a když ji sečteme ještě jednou (1 + 1), dostaneme Dvojku. Je to tedy rok síly a zároveň rok spojení.",
      "V roce 2026 jsme jako celé lidstvo vstoupili do nového devítiletého cyklu. Jednička nás učila začínat, zasévat semínka a stavět nový základ. Rok 2027 je druhým rokem tohoto cyklu a Dvojka je párová energie. Je to pár v lásce, pár v přátelství, pár v práci. Dvojka přišla na tento svět proto, aby všechno vyrovnávala, harmonizovala a uhlazovala ostré hrany. Proto se celý rok bude točit kolem vztahů, spolupráce a lidí, kteří jsou nám rovnocenní duchem, cíli a hodnotami.",
      "Je to rok vztahů, manželství a dětí. Kdo je zatím bez partnera, má velkou šanci ho potkat. Ve vztazích, které už máte, může být hodně konfliktů, ale právě ony Vás posunou na novou úroveň. A tam, kde dítě zatím není, je velká šance, že přijde.",
      "A teď to nejdůležitější. Hlavním klíčem Dvojky je upřímnost, a to v první řadě upřímnost k sobě samým. Přiznat si, co opravdu cítíte, co chcete a jaké vlastnosti v sobě máte, ty dobré i ty horší. Dvojka v negativu má takzvané dvojité dno: navenek říkáme jedno, uvnitř cítíme druhé, slibujeme a nedodržujeme, chceme dvě úplně opačné věci najednou. Právě tohle v roce Dvojky rozhodí vztahy nejrychleji. Lepší hořká pravda než sladká lež, a v roce 2027 to bude platit doslova."
    ],
    [
      "Mohou přijít hádky s přáteli, konflikty s matkou nebo ztráta některých blízkých přátel. Zároveň do Vašeho života může vstoupit nová společnost a lidé s podobným myšlením. Dvojka přímo odpovídá za spojení s duší, proto je velmi, velmi důležité neustále si volit svůj stav. Chodit do přírody, obklopovat se přirozenými věcmi a naslouchat své intuici. Nebýt agresivní, netrávit rok o samotě, učit se odpouštět a nebát se. Strachy jsou většinou jen iluze mozku, kterým odevzdáváme svou energii. A ať se děje cokoliv, vyberte si sami sebe.",
      "Nad tím vším stojí Jedenáctka, energie síly a potenciálu. Je to rok důležitých rozhodnutí, odvahy a inspirace. Jedenáctka je jako baterka, která neustále vyrábí energii, a tato energie potřebuje jít do činů. Hlavní lekcí roku je jednat a dosahovat stanovených cílů. Pro Dvojku, která umí být pasivní a nerozhodná, je to velmi důležitá kombinace: tento rok se budeme učit činit rozhodnutí a nést za ně odpovědnost.",
      "Pokud rok prožíváte správně, čeká Vás úspěch v podnikání a kariéře, zisk, vítězství ve sporech, sebevědomí a dobré zdraví. V negativu se Jedenáctka projevuje agresí, tlakem a snahou všechno prorazit silou. Pak přichází nedostatek sil, prohry, vnitřní deprese, slabost, skrytí nepřátelé a konkurenti, a také problémy se zdravím a lékařské omyly. Jedenáctka totiž umí sílu dát i vzít. Kdo ji používá k tlaku a jde všude přes odpor, ten ji ztrácí.",
      "Proto je v roce 2027 důležité starat se o své tělo. Sport, plavání, procházky, meditace, cokoliv, co Vám pomůže uvolnit nahromaděnou energii, aby se neproměnila v agresi uvnitř Vás. Učte se odpočívat, i když Jedenáctka nechce nic čekat a chce všechno hned. A tam, kde by se chtělo zatlačit, zkuste se domluvit. Zaměřte svou sílu na to, co je pro Vás skutečně důležité, a pomáhejte světu. Pokud spojíte upřímnost Dvojky se silou Jedenáctky, může Vám rok 2027 dát opravdu hodně."
    ]
  ],
  "2028": [
    [
      "Rok 2028 nese energie 12 a 3. Součet číslic roku (2 + 0 + 2 + 8) dává Dvanáctku a když ji sečteme ještě jednou (1 + 2), dostaneme Trojku. Je to rok tvořivosti, projevu a nového pohledu na sebe.",
      "Je to třetí rok devítiletého cyklu, který začal v roce 2026. V Jedničce jsme zasévali semínka, ve Dvojce jsme se učili spojení a upřímnosti. A teď přichází Trojka, energie Císařovny. Je to energie tvorby, hojnosti, růstu a rození. Rození dětí, ale také projektů, produktů a všeho, co vytváříme vlastníma rukama. V Trojce dostáváme druhý dech a projekty, které vznikly na začátku cyklu, se mohou rozšiřovat a růst.",
      "Hlavní lekcí Trojky je projev a rozsah. Proto jednejte a ukažte se. Tento rok odměňuje ty, kdo se nebojí být vidět, tvořit a nabízet světu to, co umí. Pokud prožíváte rok správně, přináší růst, pověst, rozpoznatelnost a zlepšení materiální situace. Mohou přijít noví přátelé, stěhování a cestování. A je to také rok, kdy je vysoká pravděpodobnost narození dítěte.",
      "Trojka je energie matky. Proto se v tomto roce může hodně ukázat ve vztahu s matkou a se ženami kolem nás. Pokud v sobě nesete vůči matce odmítání nebo křivdu, tento rok Vám to připomene a úkolem je přijmout ji takovou, jaká je. V negativu se Trojka projevuje kontrolou. Kontrolou partnera, dětí, všeho kolem, a s tím přichází neklid, hysterie a nervové vyčerpání. Jediné, co je opravdu potřeba kontrolovat, jsme my sami a naše činy."
    ],
    [
      "Zároveň nad celým rokem stojí Dvanáctka. Je to energie služby, pomoci, tvořivosti a pokory. Dvanáctka učí vážit si sebe a své práce a dívat se na obvyklé věci novýma očima. Lidé s touto energií vidí věci z jiného úhlu a nacházejí ta nejneobvyklejší řešení. V roce 2028 tuto schopnost dostáváme všichni, proto je to skvělý čas na tvořivost, nové nápady a přehodnocení toho, co už nám neslouží.",
      "Dvanáctka má ale i svou stinnou stránku, a tou je role oběti. Pomáháme všem kolem, zapomínáme na sebe a pak se cítíme využívaní, vysátí a bez energie. Proto se v tomto roce budeme učit říkat „ne“ tomu, co nechceme, bránit své osobní hranice a pomáhat jen tehdy, když to opravdu chceme a máme z čeho dávat. Pomoc by měla být nezištná, bez výčitek a bez vyvolávání pocitu viny. Dobro se určitě vrátí, ale ne nutně od toho, komu jsme ho dali.",
      "Pokud se rok prožívá správně, přináší tvořivý vzlet, nalezení sebe sama, duchovní růst, uzdravení po nemoci a vstup na novou úroveň. Pokud se žije v negativu, může přinést nejistotu, strach, situace, kdy se ocitáme v roli oběti, ztrátu peněz, rozvody a vyčerpání.",
      "Proto chraňte svou energii a rozšiřujte oblasti své činnosti. Tvořte, ukazujte se a dovolte si růst. A pamatujte, že sami pro sebe musíte být na prvním místě. Teprve když se postaráte o sebe, můžete dávat ostatním z hojnosti, a přesně v tom je síla roku 2028. Každý problém má řešení a nic Vás nemusí zlomit, pokud budete znát svou hodnotu."
    ]
  ],
  "2029": [
    [
      "Rok 2029 nese energie 13 a 4. Součet číslic roku (2 + 0 + 2 + 9) dává Třináctku a když ji sečteme ještě jednou (1 + 3), dostaneme Čtyřku. Je to rok těla, opory a hlubokých proměn.",
      "Je to čtvrtý rok devítiletého cyklu. Po Jedničce, která zasévala, Dvojce, která spojovala, a Trojce, která nechala všechno růst, přichází Čtyřka, energie Císaře. Je to energie pevného základu, odpovědnosti, řádu a práce. Čtyřka je o zemi pod nohama: o těle, domově, penězích a stabilitě. Všechno, co jsme za první tři roky cyklu vytvořili, teď potřebuje pevnou strukturu.",
      "Hlavní lekcí roku je tělo. Tělo ztělesňuje zemi a oporu, proto je v roce 2029 nesmírně důležité volit své tělo a pečovat o své zdraví a svůj stav. Pokud se rok prožívá pozitivně, přináší silné, pevné, zdravé tělo, velké peníze, nový domov, prodej nebo nákup nemovitosti. Pokud negativně, mohou se aktivovat chronická onemocnění, stresy, přetížení a vyčerpání a hrozí i ztráta bydlení nebo kapitálu.",
      "Je to rok usilovné a pečlivé práce. Mohou přijít stěhování i rozvody. Pro muže je to často rok, kdy se stávají otci a přebírají více odpovědnosti. Čtyřka se dotýká také vztahu s otcem. Pokud v sobě vůči otci nesete křivdu, tento rok je čas mu odpustit. V negativu se Čtyřka projevuje kontrolou, diktátem, soupeřením a snahou mít všechno a všechny pod svou mocí. A čím víc kontrolujeme, tím víc sil ztrácíme."
    ],
    [
      "Důležité je neběžet a neuspěchat věci. Čtyřka nemá ráda chaos a ukvapenost. Je to rok, kdy dotahujeme, upevňujeme a stavíme pevně to, co už máme, a s novým podnikáním je lepší nespěchat. Mohou přijít zkoušky v přátelství a bariéry spojené s rodinou a je důležité projít jimi důstojně.",
      "Nad celým rokem zároveň stojí Třináctka, energie proměny a nového zrození. V Matici osudu smrt nikdy neznamená konec. Znamená, že něco starého odchází, aby mohlo přijít nové. Hlavní lekcí Třináctky je naučit se pustit staré a neulpívat na minulosti. Práci, která už nenaplňuje, vztahy, které už nepřinášejí štěstí, věci a přesvědčení, které nás jen zatěžují. Abychom se dostali výš, potřebujeme se zbavit přebytečného břemene.",
      "V negativu nás Třináctka drží v minulosti s heslem „lepší špatně, ale stabilně“. Kdo se v roce 2029 bude křečovitě držet starého, může zažít krizové situace v práci a ve vztazích, zdravotní problémy, prudké změny k horšímu a závislosti. Kdo se proměnám otevře, toho čeká transformace, kariérní růst, výrazné pozitivní změny a setkání s novými lidmi.",
      "Proto se v tomto roce nebojte měnit. Projevujte vděčnost v jakýchkoli situacích, dodržujte rovnováhu mezi prací a odpočinkem a nepřetěžujte se. Dopřejte si i silné emoce, protože Třináctka potřebuje cítit, že žije. Čtyřka dává pevnou půdu pod nohama a Třináctka odvahu pustit to, co už k Vám nepatří. Když je spojíte, může být rok 2029 rokem, kdy postavíte svůj život na nový, pevný základ."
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
      return `<section class="page planet-year-page" data-toc-title="Číslo roku pro celou planetu - rok ${year}">
  <h1>Číslo roku pro celou planetu pro rok ${year}</h1>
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
const shortYearForecastTexts = {"3":{"title":"Kreativita a komunikace","text":"Tento rok pro vás bude obdobím kreativity, sebevyjádření a rozvoje komunikačních dovedností. Bude důležité využít své nápady a sdílet je s ostatními. Můžete se ocitnout v situacích, které vás budou motivovat k větší otevřenosti a spontánnosti. Tento rok je ideální pro navazování nových kontaktů, učení se novým věcem a rozvíjení talentů."},"4":{"title":"Stabilita a práce","text":"Pro vás bude tento rok obdobím tvrdé práce a budování pevného základu pro budoucí úspěchy. Bude nutné soustředit se na projekty, které vyžadují strukturu a disciplínu. Toto období je ideální pro vytváření dlouhodobých plánů a posílení životní stability."},"5":{"title":"Svoboda a změny","text":"Pro vás to bude rok změn, cestování a touhy po svobodě. Životní okolnosti se mohou výrazně měnit. Bude třeba zůstat flexibilní a připravený se přizpůsobit. Můžete narazit na nečekané příležitosti, které bude nutné rychle využít. Je důležité nesetrvávat na jednom místě a hledat nové perspektivy."},"6":{"title":"Láska a vztahy","text":"Pro vás bude tento rok časem lásky k sobě samému, upevnění partnerských vztahů a možného manželství. Budete se zaměřovat na osobní život, harmonii a pohodlí. Toto období podporuje budování stabilních a pevných vztahů s ostatními."},"7":{"title":"Duchovní růst a poznání","text":"Pro vás bude tento rok obdobím zaměření na sebe a hledání pravdy. Budete se více věnovat seberozvoji, vzdělávání a duchovnímu životu. Možná budete potřebovat více samoty, abyste se mohla zamyslet nad důležitými životními otázkami. Vaše intuice se posílí a budete usilovat o vnitřní rovnováhu."},"8":{"title":"Rovnováha a finanční příležitosti","text":"Tento rok vás čekají velké příležitosti, zejména v oblasti financí. Bude důležité najít rovnováhu mezi dáváním a přijímáním, mezi prací a osobním životem. Budete se učit přijímat peníze a úspěch s vědomím, že si to zasloužíte. Pokud správně využijete své zdroje a energii, může se vaše finanční situace výrazně zlepšit."},"9":{"title":"Moudrost a uzavření","text":"Pro vás bude tento rok obdobím dokončení starých záležitostí a uzavírání kapitol. Bude důležité pustit vše, co již neslouží vašemu rozvoji. Tento rok od vás vyžaduje hluboké pochopení vašich životních lekcí a získání nové moudrosti. Mohou se uzavřít vztahy, projekty nebo situace, které již splnily svůj účel. Je to čas uvolnění a přípravy na nový životní cyklus."},"10":{"title":"Síla a realizace","text":"Pro vás bude tento rok časem velkých příležitostí k dosažení nových cílů. Budete mít možnost projevit svou vnitřní sílu a vůdcovské schopnosti. Můžete uskutečnit ambiciózní projekty a upevnit svou pozici ve společnosti. Tento rok od vás vyžaduje sebevědomí a aktivní přístup. Úspěch vás čeká, pokud se budete rozhodně pohybovat směrem ke svým cílům."},"11":{"title":"Duchovní růst a poznání","text":"Pro vás bude tento rok časem duchovního rozvoje a důležitých uvědomění. Vaše intuice se výrazně posílí a bude hrát klíčovou roli při rozhodování. Mohou se objevit významné události, které vám otevřou nové perspektivy a pomohou pochopit vaše životní poslání. Bude důležité být otevřená novým poznatkům a duchovnímu růstu."},"12":{"title":"Služba a pokora","text":"Pro vás bude tento rok časem, kdy je důležité přijímat události takové, jaké jsou. Možná budete muset čelit situacím, které si vyžádají trpělivost, podporu druhých a službu svým blízkým. Úspěch k vám přijde prostřednictvím pomoci ostatním a schopnosti pokorně přijmout životní lekce."},"13":{"title":"Transformace a znovuzrození","text":"Pro vás bude tento rok časem hluboké transformace. Čekají vás důležité změny, které se mohou zdát náročné, ale pomohou vám zbavit se starých vzorců a přesvědčení. Tento rok bude vyžadovat hodně úsilí a ochotu přijmout změny, ale zároveň vám přinese vnitřní obnovu a nové příležitosti."},"14":{"title":"Svoboda a rovnováha","text":"Pro vás bude tento rok obdobím hledání rovnováhy mezi svobodou a povinnostmi. Budete se učit, jak spravovat svou energii a rozdělovat síly mezi různé oblasti života. Je důležité najít harmonii mezi osobní nezávislostí a zodpovědností vůči ostatním. Tento rok vám otevře nové obzory, pokud dokážete udržet vnitřní a vnější rovnováhu."},"15":{"title":"Síla a pokušení","text":"Pro vás bude tento rok obdobím zkoušky vaší vnitřní síly a morálních hodnot. Setkáte se se situacemi, které budou vyžadovat pevnou vůli a odolnost vůči vnějším vlivům. Mohou se objevit pokušení, která prověří vaši stabilitu. Je důležité zaměřit svou energii na pozitivní cíle, jinak hrozí ztráta kontroly nad situací."},"16":{"title":"Transformace","text":"Tento rok bude časem hluboké transformace a očisty. Mohou přijít krizové situace, které vás přimějí přehodnotit vaše hodnoty a přesvědčení. Staré vazby a iluze se mohou rozpadnout. Je to období vnitřního růstu a obnovy. Překonáním těžkostí získáte novou sílu a jasnost ve svém životě."},"17":{"title":"Popularita","text":"Tento rok přinese úspěch, uznání a nové příležitosti. Je čas ukázat své schopnosti, být vidět a inspirovat ostatní. Kreativita a odvaha vám otevřou nové dveře. Sledujte intuici a neváhejte zářit – tento rok je o expanzi a seberealizaci."},"18":{"title":"Iluze a intuice","text":"Pro vás bude tento rok časem práce s vnitřními strachy a iluzemi. Bude důležité naučit se rozlišovat mezi pravdou a klamem. Tento rok od vás bude vyžadovat rozvoj intuice a hlubší analýzu situací kolem vás. Pokud budete důvěřovat svému vnitřnímu hlasu, můžete se vyhnout chybám a posílit své duchovní vnímání."},"19":{"title":"Úspěch a vůdcovství","text":"Pro vás bude tento rok obdobím příležitostí k dosažení nového úspěchu a uznání. Budete mít možnost projevit svou sílu, charisma a vůdcovské schopnosti. Lidé si vás začnou více všímat a můžete je inspirovat svým příkladem. Je však důležité zachovat pokoru a nepodléhat egocentrismu, abyste si udržela rovnováhu a harmonii."},"20":{"title":"Poslání a služba světu","text":"Pro vás bude tento rok časem duchovního růstu a naplňování vašeho životního poslání. Budete mít příležitost pochopit svou roli ve světě a začít sdílet své zkušenosti a poznatky s ostatními. Mohou nastat důležité události, které přinesou zásadní změny ve vašem životě. Tento rok vám umožní hluboké pochopení sebe sama a vašeho místa ve velkém světě."},"21":{"title":"Celistvost","text":"Pro vás bude tento rok časem sjednocení a harmonie. Mohou nastat významné události, které vám pomohou pochopit své místo v životě a propojit všechny dosavadní zkušenosti a znalosti. Budete mít silnou touhu po dosažení velkých cílů a spolupráci s ostatními. Úspěch přijde díky moudrosti a schopnosti jednat v souladu se sebou i okolním světem."},"22":{"title":"Mistrovství","text":"Tento rok vám přináší obrovský potenciál k realizaci ambiciózních projektů. Bude od vás vyžadovat zodpovědnost a mistrovství ve zvolené oblasti. Můžete dostat příležitost stát se lídrem a projevit své jedinečné schopnosti. Důležité však bude kontrolovat své touhy a nezneužívat svou sílu."}};

const fullYearDescriptions = {"1":"VAŠE ČÍSLO ROKU — 1\n\nToto číslo představuje změnu, novou etapu v životě skrze očistu karmy. Vaše hlavní lekce v tomto roce je zasadit semena ve všech oblastech (nevybírat pouze jednu) a začít něco nového.\n\nMůžete založit vlastní podnik, začít nové podnikání, vztah. Pokud máte pevný vztah s partnerem, měl by se posunout na novou úroveň. Totéž platí pro podnikání: pokud váš podnik prosperuje — měl by se rovněž posunout na novou úroveň.\n\nA dosáhnout toho lze pouze skrze rozvoj a vzdělávání.\n\nDŮLEŽITÉ:\n\n• Nesedět na místě, stanovovat si cíle a plány pro VŠECHNY oblasti života a měnit je, neomezovat se pouze na jednu.\n\n• Pokud se zaměříte na finance, všech osm let se to bude týkat pouze financí.\n\n• Pokud zanedbáte osobní vztahy, během osmi let se nic dobrého nedostaví.\n\n• Není možné se přetěžovat: musí existovat rovnováha mezi zátěží a odpočinkem, nelze se zahlcovat problémy.","2":"VAŠE ČÍSLO ROKU — 2\n\nToto číslo se týká sjednocení s ostatními lidmi, kteří jsou vám rovnocenní duchem, cíli a hodnotami.\n\nJe to také rok dětí, manželství a vztahů.\n\n• Pokud ještě nemáte partnera — v tomto roce je vysoká pravděpodobnost, že ho potkáte.\n\n• Pokud máte milovanou osobu — čeká vás mnoho konfliktů, ale ty pomohou posunout vztah na novou úroveň.\n\n• Pokud s partnerem nemáte dítě, je velká šance, že se objeví.\n\nHlavní věcí v tomto roce, abyste jej prožili co nejpříznivěji, je neustále dávat přednost své energii a stavu. Protože dvojka přímo odpovídá za spojení s duší.\n\nV tomto roce se můžete potýkat s hádkami s přátelkyněmi, konflikty s matkou, ztrátou blízkých přátel. Do vašeho života může vstoupit nový okruh přátel nebo lidé s podobným myšlením.\n\nAle ať se děje cokoliv — nezapomeňte si vybrat sami sebe.\n\nDŮLEŽITÉ:\n\n• Nebýt agresivní, nestrávit rok o samotě, učit se odpouštět, chránit svou psychiku.","3":"VAŠE ČÍSLO ROKU — 3\n\nToto je rok tvořivosti a kreativity. Hlavní lekce roku je sebevyjádření a rozmach. Proto jednejte, ukažte se! Uvidíte, to přinese své ovoce!\n\nV tomto roce je také vysoká pravděpodobnost, že porodíte dítě a zrealizujete skvělé tvůrčí projekty.\n\n• Pokud prožíváte své lekce správně, získáte růst, pověst, věhlas, zlepšení materiální situace. Možná se vám objeví noví přátelé, dojde k přestěhování, cestování, rozšíření projektů z prvního cyklu.\n\n• Pokud tento rok prožijete negativně, čekají vás hysterické záchvaty, nervové zhroucení, špatné vztahy s matkou, zkoušky prostřednictvím dětí.\n\nJedná se o období, kdy dostáváte druhý dech. A kterou cestou půjdete: negativní nebo pozitivní — rozhodujete se pouze vy.\n\nDŮLEŽITÉ:\n\n• Chraňte svou energii a rozšiřujte oblasti své činnosti.","4":"VAŠE ČÍSLO ROKU — 4\n\nTento rok se týká zdraví a stavu. Hlavní lekcí roku je tělo.\n\n• Pokud tento rok prožijete negativně, mohou se aktivovat chronická onemocnění, stresy, těžká fyzická zátěž, přetížení a vyčerpání.\n\n• Tělo ztělesňuje zemi, oporu. Proto při negativním přístupu můžete přijít o své bydlení, kapitál.\n\n• Při pozitivním přístupu to znamená silné, pevné, zdravé tělo, velké peníze. A také nový byt, prodej/nákup nemovitosti.\n\nAby byl rok prožíván pozitivně, je důležité dávat přednost svému tělu a pečovat o svůj stav.\n\nTaké v tomto roce mohou být zkoušky spojené s přátelstvím, snažte se jimi projít důstojně. Muži se v tomto roce stávají otci, mají více zodpovědnosti.\n\nJe to také rok usilovné, pečlivé práce, často dochází k rozvodům, mohou nastat stěhování.\n\nDŮLEŽITÉ:\n\n• Neběžte a neuspěchejte věci, nespouštějte podnikání, je třeba čekat na narození dětí, překonávat bariéry spojené s rodinou.","5":"VAŠE ČÍSLO ROKU — 5\n\nToto číslo představuje rychlé změny: cestování, výlety, stěhování, totální změny v životě člověka.\n\nHlavní lekcí roku je říkat všemu „Ano!“. Zapamatujte si to a odpovídejte správně na všechny nabídky a příležitosti, které posílá Vesmír.\n\nJe důležité být v čemkoli první, neustále se otevírat. Toto je rok velkých a skvělých emocí!\n\n• Pokud tento rok prožijete pozitivně, čeká vás: nové vzdělávání, mentorství, spousta nových objevů, seznámení a přátelství, návštěvy skvělých výstav, workshopů atd. Je třeba žít lehce a hravě.\n\n• Pokud však prožijete rok negativně — očekávejte stagnaci a změny skrze bolest.\n\nDŮLEŽITÉ:\n\nChraňte si nervy, vytvářejte sami pohyb, abyste se nedostali pod vliv negativity.","6":"VAŠE ČÍSLO ROKU — 6\n\nTento rok je rokem manželství, rodiny a zkoušek lásky.\n\n• Pokud tento rok prožijete pozitivně, čeká vás: neuvěřitelná láska, manželství, pevné vztahy, těhotenství, narození dítěte a vše, co se pojí se slovem „láska“.\n\nDokonce i podnikání, například rodinné nebo jakékoliv jiné (založené na lásce), vzlétne.\n\n• Pokud však prožijete rok negativně, uvidíte, že sami sebe nemáte rádi. Vztahy se mohou zhroutit, komunikace s okolím se může zhoršit.\n\nA to vše vám bude ukazovat pouze jednu věc — nedostatek lásky k sobě samým.\n\nDŮLEŽITÉ:\n\nAby bylo možné prožít rok pozitivně, je třeba se naučit milovat, přijímat sami sebe a věnovat se právě sobě, a ne někomu jinému.","7":"VAŠE ČÍSLO ROKU — 7\n\nToto je rok globálních změn a jen na Vás záleží, jak proběhne. Snažte se ponořit do sebe, věnovat čas sebepoznání, častěji se stahovat do ústraní.\n\n• V pozitivním případě to znamená kvantový skok, rychlý růst, duchovní transformaci, stěhování, rozmach, nová města a země.\n\n• Pokud však tento rok prožijete negativně, čekají Vás časté rozchody, samota a rozpad.\n\nAby se tomu zabránilo, je nutné věnovat zvláštní pozornost práci a nikoli jiným oblastem.\n\nDŮLEŽITÉ:\n\nDohlížet na všechny oblasti života a pamatovat, že v tomto roce se nebudou konat svatby.","8":"VAŠE ČÍSLO ROKU — 8\n\nPokud tento rok prožijete pozitivně, čeká Vás vzlet a rozšíření toho, co již dříve začalo.\n\nHlavní v tomto roce je být upřímný: pracovat poctivě, nelhat sobě ani ostatním.\n\nPředevším je třeba sejmout masky, přestat se snažit být někým jiným a stát se opravdovým.\n\nNikoho nesuďte, buďte opatrní. Respektujte cizí hranice, neberte si cizí věci. Víc se věnujte dávání a investování do sebe a do ostatních.\n\nMůžete začít nový projekt, ale malý a krátkodobý, aby stihl během roku „vystřelit“.\n\nNELZE:\n\nPůjčovat nebo si půjčovat. V průběhu roku může být několik kontrol.\n\nDŮLEŽITÉ:\n\nDodržujte své sliby, sdílejte.","9":"VAŠE ČÍSLO ROKU — 9\n\nToto je rok očisty a uzavření: projektů, vztahů, partnerství a mnohého dalšího.\n\nHlavní lekce tohoto roku je pustit vše, co má odejít.\n\nDůležité pravidlo zde zní – nesnažte se držet starého a vracet něco zpět. A také přestaňte kontrolovat vše kolem sebe.\n\nPokud to neuděláte dobrovolně, vše, co je třeba, Vám bude odebráno silou. 🙏\n\nTakže ukliďte byt, vyhoďte vše nepotřebné, vyhýbejte se nepotřebným lidem, vzdejte se nelibé práce. A hlavně mějte na paměti, že svět nám není nepřítel. On bere to, co s Vámi již nemá zůstat.\n\nDŮLEŽITÉ:\n\nZačínejte nové projekty, investujte peníze do něčeho.","10":"VAŠE ČÍSLO ROKU — 10\n\nToto číslo se týká štěstí, osudu, důvěry a změn.\n\nVaší hlavní lekcí roku je naučit se věřit sobě a Vyšším silám, přijímat vše, co vám je dáno, s vděčností. 🙌\n\n• Pokud prožíváte své lekce správně, čeká vás úspěch v oblasti financí: výhry, výhodné obchody, splnění snu, úspěch v podnikání/obchodu, výhodný nákup a prodej. Všechno se vyvine tím nejlepším způsobem.\n\n• Pokud však rok prožíváte negativně, čekají vás ztráty, finanční obtíže, krádeže, pochybnosti, nejistota a podezíravost. Vznikne pocit, jako by se život zastavoval.\n\nDŮLEŽITÉ:\n\nVyužívejte příležitosti, které vám život nabízí. Nezůstávejte připoutáni k minulosti a věřte změnám.","11":"VAŠE ČÍSLO ROKU — 11\n\nJe to rok důležitých rozhodnutí, odvahy a inspirace. ✨\n\nHlavní lekcí roku je být aktivní, jednat a dosahovat stanovených cílů. 🙌\n\n• Pokud prožíváte své lekce správně, čeká vás úspěch v podnikání a kariéře, zisk, vítězství v každém sporu, sebevědomí a dobré zdraví.\n\n• Pokud však rok prožíváte negativně, čeká vás nedostatek sil, prohry, vnitřní deprese, slabost, skrytí nepřátelé a konkurenti. Mohou nastat také problémy se zdravím a lékařské omyly.\n\nDŮLEŽITÉ:\n\nZaměřte svou sílu a energii na skutečně důležité věci. A také se věnujte sportu, meditujte a pomáhejte světu. 🤍","12":"VAŠE ČÍSLO ROKU — 12\n\nToto číslo je o tvořivosti, pokornosti a přehodnocení názorů.\n\nHlavní lekcí roku je naučit se vážit si sebe sama a své práce, věnovat se tvořivosti a začít nahlížet na obvyklé věci z nového úhlu. 🙌\n\n• Pokud prožíváte své lekce správně, čeká vás tvořivý vzlet, nalezení sebe sama, duchovní růst, uzdravení po nemoci, přehodnocení hodnot, schopnost opustit zastaralé a vstup na novou úroveň.\n\n• Pokud však rok prožíváte negativně, čeká vás nejistota v životě, strach, různé situace, kdy se ocitnete v roli oběti; zkoušky, ztráta peněz, rozvod a vyčerpání.\n\nDŮLEŽITÉ:\n\nNedovolte, aby vás negativní emoce a strach zlomily a proměnily v oběť. Vždy si pamatujte, že pro každý problém existuje řešení a naučte se říkat „ne“ tomu, co se vám nelíbí. 🤍","13":"VAŠE ČÍSLO ROKU — 13\n\nToto číslo je o transformacích a změnách. 🔄\n\nHlavní lekcí roku je naučit se pustit staré a neulpívat na minulosti. Pamatujte: abyste dosáhli výšky, je třeba zbavit se „přebytečného břemene“.\n\n• Pokud prožíváte své lekce správně, čekají vás transformace, kariérní růst, výrazné pozitivní změny v životě, setkání s novými lidmi.\n\n• Pokud však rok prožíváte negativně a neprojdete své lekce, mohou vás čekat krizové situace v práci, ve vztazích, zdravotní problémy, prudké změny k horšímu a závislosti.\n\nDŮLEŽITÉ:\n\nNezůstávejte připoutáni ke starému, naučte se pustit. Projevujte vděčnost v jakýchkoli situacích a dodržujte rovnováhu mezi prací a odpočinkem, nepřetěžujte se. 🤍","14":"VAŠE ČÍSLO ROKU — 14\n\nJe to rok bilancování, revize toho, co zbylo po uplynulém roce.\n\nNení třeba spěchat: je třeba přemýšlet, vše zvážit a počkat, protože rozhodnutí učiněná v tomto roce budou hrát důležitou roli v životě. 🙌\n\nHlavní je pro vás rozlišit mezi vašimi touhami a přáními, která jsou důležitá, a těmi, která jsou opravdu důležitá.\n\nVíc než kdy jindy je třeba zachovat vnější klid a vnitřní pokoj. 🙏\n\nDŮLEŽITÉ:\n\nMějte na paměti, že v tomto roce se různé procesy mohou protahovat. Netříštěte síly mezi mnoho záležitostí a projektů: je třeba dosáhnout harmonie, klidu, trpělivosti a stabilizace všech procesů. 🤍","15":"VAŠE ČÍSLO ROKU — 15\n\nToto je rok materiálních změn! Můžete dosáhnout úspěchu, kariérního růstu a získat dobrý zisk (mimochodem, finanční podpora může přijít od někoho z vašeho okolí). 💰\n\nS největší pravděpodobností se změní váš pohled na život, zmizí vaše obavy.\n\nJe důležité neulpívat na materiálních věcech a lidech, abyste se nestali jejich otrokem. Měli byste být shovívavější vůči slabostem druhých. 🙌\n\nTaké je to čas globálních změn a nečekaných překvapení. Každá událost bude mít skrytý význam, dvojí význam. Nebude to jen odměna, ale i zkouška poctivosti, upřímnosti a opravdovosti vašich přání. 🙏\n\nNapříklad můžete náhle získat vysoký status nebo větší majetek. Je velmi důležité, jak tento dar využijete. Pokud budete jednat moudře, získáte ještě více. V opačném případě se váš úspěch může stát trestem. ❌\n\nVe vztazích mohou být pokušení, žárlivost, zkoušky poctivosti a upřímnosti. Na druhou stranu může tento rok přinést hlubokou lásku. Můžete potkat člověka, který se stane nejdůležitějším ve vašem životě. Otevřete se mu, vypořádejte se s předchozími psychologickými problémy a nepřenášejte břímě minulosti do nových vztahů. ✨\n\nDŮLEŽITÉ:\n\nNezapojujte se do milostných trojúhelníků, nepodvádějte a nezrazujte.","16":"VAŠE ČÍSLO ROKU — 16\n\nToto číslo se týká dobré situace v podnikání, úspěchu v jakékoli oblasti a postupu na kariérním žebříčku. A také se týká zlepšení vašeho podnikání nebo vytvoření nového, koupě nemovitosti, stavby domu, rekonstrukce či stěhování. Všechno se bude vyvíjet ve váš prospěch. 🙌\n\nVaše hlavní lekce je nestavět na destrukci, ale snažit se budovat. Pokud pocítíte touhu něco zničit (vztahy, partnerství, pracovní vazby), nečinte to, jinak vás čeká kolaps ve všech oblastech. ❌\n\nMusíte se naučit komunikovat s lidmi a budovat vztahy, nikoli se vzdávat na půli cesty. 🚀\n\n• Pokud prožíváte své lekce správně, čeká vás velký růst v kariéře, nové začátky i v osobním životě. Také je možné smíření a obnovení vztahů s bývalým partnerem.\n\n• Pokud však rok prožíváte negativně, mohou nastat rozpady podnikání, kariérního růstu, postavení, vztahů či manželství a může dojít ke ztrátě peněz. Kromě toho – pomluvy, nehody, neúspěšné operace.\n\nDŮLEŽITÉ:\n\nNasměrujte svou energii k vytváření něčeho nového nebo k rozvoji toho, co již máte. Věnujte se duchovnímu rozvoji a nezaměřujte se jen na peníze, protože právě skrze duchovní poznání k vám přijdou peníze. 💰","17":"VAŠE ČÍSLO ROKU — 17\n\nToto je tvořivé číslo, je o vzestupu, úspěchu v podnikání, o tvořivé realizaci a otevírání nových možností. A také se týká šťastných znamení osudu, naplnění přání a nečekané důležité pomoci zvenčí. V osobním životě toto číslo naznačuje nové vztahy a romantiku. 💖\n\n• Pokud prožíváte své lekce správně, tento rok vám přinese štěstí, slávu a úspěch.\n\n• Pokud však rok prožíváte negativně, mohou se uzavřít všechny tvořivé možnosti, nastat kolaps nadějí, podvody, loupeže či neopětovaná láska.\n\nDŮLEŽITÉ:\n\nRozvíjejte svou sebedůvěru, otevírejte svůj vnitřní svět lidem. Projevujte upřímnost vůči sobě i svému okolí. Věřte vesmíru, vkročte na svou hvězdnou cestu a začněte vystupovat na veřejnosti. 🤍","18":"VAŠE ČÍSLO ROKU — 18\n\nToto je rok seznamování, zakládání rodiny a narození dětí. 👶👨‍👩‍👧‍👦\n\nVaše hlavní lekce na tento rok je zbavit se všech strachů a fobií, nepodvádět sami sebe. 🙌\n\nDůležité pravidlo zde je – neulpívejte na minulém a nesnažte se něco vracet zpět. Myslete vždy pouze pozitivně, vaše myšlenky mají hmotnou sílu.\n\nPokud se nezbavíte svých strachů a budete neustále přehrávat negativní události, může to mít negativní dopad na vaše zdraví, způsobit psychické poruchy nebo bolesti na hrudi. 🙏\n\nUdržujte dobré vztahy s rodiči, kolegy a přáteli! Založte rodinu, pokud ji ještě nemáte, a zamyslete se nad narozením dítěte. 🤍\n\nIdentifikujte své obavy a pracujte na jejich překonání, rozvíjejte svou intuici. Sledujte své zdraví a zdraví svých dětí. Sněte a vizualizujte! ✨\n\nDŮLEŽITÉ:\n\nNeporušujte zákony, podnikajte legálně, neklamejte a zbavujte se strachů. A také se nezavírejte do sebe a nevyhýbejte se kontaktu s okolím. 🙏","19":"VAŠE ČÍSLO ROKU — 19\n\nToto číslo je o příznivém období pro nové začátky. V tomto roce u Vás může dojít k emocionálnímu vzestupu, užívání si jednoduchých radostí, hravosti Vašeho vnitřního dítěte nebo uspokojení nenaplněných potřeb z dětství. 🙌\n\nBude skvělé, když budete komunikovat s dětmi (včetně pracovního prostředí). A ještě to je ideální čas pro posílení vztahů se sourozenci, pokud jste byli delší dobu od sebe.\n\nDovolte si uvolnit se a nechat se unášet proudem života: ve všech oblastech se věci začnou uspořádávat samy od sebe. Ale to funguje pouze tehdy, pokud nejste posedlí(á) nějakou konkrétní myšlenkou nebo fixováni na něco konkrétního (práce, peníze, vztahy). 🙏\n\nManželství uzavřené v tomto období bude skutečně úspěšné. A setkání s přáteli a čas strávený s rodinou přinese jen užitek. ✨\n\nDŮLEŽITÉ:\n\nZbavte se vtíravých myšlenek, například: vdát se za každou cenu. Není třeba se příliš usilovně snažit o vztahy nebo materiální statky, jinak by to mohlo vše zkomplikovat. ❌\n\nBuďte vděční za to, co Vám život přináší, nekontrolujte všechny aspekty práce a vztahů, nechte dětem a partnerovi více svobody. 🙌\n\nDŮLEŽITÉ RADY:\n\nRozdělte svou energii rovnoměrně mezi různé oblasti života, věnujte každé z nich svůj čas.\n\nOdpusťte si a pracujte na pocitu viny, neodsuzujte se za minulé činy. Pamatujte: negativní myšlenky Vám berou hodně energie a času, nedovolte jim, aby Vás ničily. 🙏","20":"VAŠE ČÍSLO ROKU — 20\n\nV tomto roce Vás čeká radost a zbavení se problémů. Čeká Vás, že během roku získáte něco cenného a důležitého. A ještě – je to ideální čas ke zlepšení rodinných vztahů. 🙏\n\n• Pokud jste na svém místě v životě, můžete získat uznání a úspěch ve společnosti jako profesionál. To Vám otevře mnoho skvělých příležitostí k růstu. Také v tomto roce budete moci založit rodinu, mít dítě a vybudovat krásné vztahy s příbuznými.\n\n• Pokud budete prožívat rok se zápornou energií, nebudete schopni dosáhnout nové úrovně, neustále se budete setkávat s překážkami a propásnete příležitosti. Mohlo by dojít k nadměrnému pracovnímu nasazení, které nepřinese užitek a může způsobit hádky v rodině kvůli práci. Také se mohou zhoršit problémy a křivdy z dětství.\n\nDŮLEŽITÉ:\n\nPracujte na zpracování křivd, budujte dobré vztahy s rodiči, smířte se se svým rodem. Přijměte je takové, jaké jsou. Bude skvělé a užitečné studovat historii svého rodu, více se spojit se starší generací. 🙌\n\nPrávě prostřednictvím zpracování rodinných úkolů v tomto období přijdou peníze a nové příležitosti.","21":"VAŠE ČÍSLO ROKU — 21\n\nJe to rok rozšíření a rozsahu. 🔄\n\nVaše hlavní lekce roku je projevit se a nebát se jít do většího rozsahu. Proto jednejte, nebojte se, abyste nakonec sklidili plody. 🙏\n\nTaké je v tomto roce vysoká pravděpodobnost, že se narodí dítě a spustíte rozsáhlý projekt. 🔥\n\n• Pokud prožíváte rok s pozitivní energií, čeká Vás rozšíření, růst, uznání, úspěch v zahraničí nebo stěhování, zcela nová cesta, cestování, nečekané dárky, spuštění rozsáhlých projektů, nová přátelství.\n\n• Pokud prožíváte rok se zápornou energií, mohou nastat emocionální nestability, nervové záchvaty, zhoršení vztahů s matkou a dětmi, omezení vyplývající z okolností, obavy či strach z jiné osoby; problémy a neúspěchy v zahraničí, stagnace ve věcech.\n\nDŮLEŽITÉ:\n\nRozšiřujte se, naplňujte se energií, projevujte se, odstraňujte všechna omezení a zachovejte svou svobodu, nebojte se rozsahu. 🤍","22":"VAŠE ČÍSLO ROKU — 22\n\nJe to rok rozhodování, změn a naplnění přání. ✨\n\nHlavní lekce roku je naučit se převzít odpovědnost za svůj život a činy, aniž byste ztratili pocit lehkosti. A také se zbavit omezení a hranic. 🙌\n\n• Pokud prožíváte své lekce správně, čekají Vás příjemná setkání, pocit lehkosti, cestování, zamilovanost, příjemné události ve vztazích, nový zlom v životě, stěhování, podpora od blízkých a spojenců. Také je možné pořízení domácího mazlíčka.\n\n• Pokud budete prožívat tento rok se zápornou energií, čeká Vás omezenost, nezodpovědnost, nerozvážné činy, zrady přátel, vysoké riziko neštěstí, nemoc, ztráta peněz a konflikty s dětmi.\n\nDŮLEŽITÉ:\n\nVěřte své intuici, nebojte se vstoupit do něčeho nového a začít vše od začátku. Určitě zpracujte to, v čem se ještě necítíte svobodní. 🙏"};

const monthDescriptions = {"1":{"1":"ČÍSLO MĚSÍCE — 1\nVARIANTA 1.\nVAŠE ČÍSLO MĚSÍCE — 1! A TADY JE VAŠE PROGNÓZA 💡\nUdálosti v pozitivním projevu:\nDobré vztahy se sourozenci, mladší generací, žáky, stážisty. Kontakty v podnikání, úspěch v novém projektu, úspěšné podepisování smluv (v oblasti vyřizování dokumentů), úspěch v získávání a předávání znalostí. 🙌\nUdálosti v negativním projevu:\nZrada sourozenců, žáků, mladší generace; těžký osud sourozenců (v případě, že se nebudete účastnit jejich života). Chyby v dokumentech, ztráta peněz, riziko, že se nový projekt nebude rozvíjet. Známka podvodu, krach mladého podniku. ❌\nOBLAST FINANCÍ: 🔥\nTeď je ideální čas na zahájení něčeho nového! Je čas opustit staré a vydat se novým směrem.\nKaždý z nás má své poslání. Jste si jistí/á, že jste na svém místě? Je naprosto důležité najít to své. 🙌\nNastupuje čas nových obchodů a výhodných nabídek.\nA ano, teď je třeba statečně investovat do svého osobního rozvoje a říkat všemu „ANO“!\nOBLAST VZTAHŮ: 💞\nNová etapa ve vztazích\nOsoby bez partnera mohou potkat svou druhou polovičku. A ti, kteří již mají vztah – posunou jej na novou úroveň intimity.\nTaké je možné stěhování, zásnuby, svatba. 👰🤵\nOBLAST ZDRAVÍ: 🏥\nDo vás se načítají nové programy, proto můžete onemocnět bez zjevného důvodu.\nImunita oslabuje, je třeba pečlivě sledovat svůj stav a nepřepínat se v práci.","2":"ČÍSLO MĚSÍCE — 1\nVARIANTA 2.\nVAŠE ČÍSLO MĚSÍCE — 1! A TADY JE VAŠE PROGNÓZA 💡\nUdálosti v pozitivním projevu:\nČekají Vás teplé vztahy s rodinou a se žáky (pokud někoho vyučujete).\nV tomto měsíci je příznivé podepisovat smlouvy, uzavírat obchody, zahajovat školení. Pokud jste už dlouho plánovali založit svůj podnik nebo rozvíjet stávající – jednejte!\nUdálosti v negativním projevu:\nMůže se zhoršit vztah s rodinou. Je třeba se snažit vyhnout konfliktům a učit se slyšet a naslouchat. Také jsou možné chyby v dokumentech (pečlivě je kontrolujte) a neúspěch v novém projektu. Je důležitá opatrnost, jinak hrozí, že se dostanete do kontaktu s podvodníky.\nOBLAST FINANCÍ: 🔥\nPokud jste už dlouho chtěli zahájit školení, podnik nebo nějaký projekt – do toho! Je čas zbavit se všeho, co Vás zdržovalo, a jít dobývat nové vrcholy.\nA také je důležité si uvědomit, zda jdete svou cestou? Věnujete se té správné činnosti? 🙌\nV tomto měsíci Vám mohou přijít skvělé nabídky, nenechte si je ujít.\nOBLAST VZTAHŮ: 💞\nV lásce Vás čekají zásadní změny. Pokud jste sami, existuje pravděpodobnost, že brzy potkáte milovanou osobu. A pokud ji již máte – Váš vztah se ještě více prohloubí. 💖\nOBLAST ZDRAVÍ: 🏥\nExistuje vysoká pravděpodobnost, že tento měsíc onemocníte, a to bez zjevné příčiny. Může se objevit pocit nemoci, proto se o sebe starejte, nepřetěžujte se. 💤","3":"ČÍSLO MĚSÍCE — 1\nVARIANTA 3.\nVAŠE ČÍSLO MĚSÍCE — 1! A TADY JE VAŠE PROGNÓZA 💡\nUdálosti v pozitivním projevu:\nBude to velmi teplý měsíc: spojení s rodinou a blízkými se prohloubí, proto se snažte jim věnovat více času a pozornosti. Pracovní záležitosti a projekty se budou vyvíjet pozitivně. Mohou se objevit skvělé příležitosti, proto se nebojte uzavírat nové perspektivní smlouvy.\nUdálosti v negativním projevu:\nPozor: mohou se zhoršit vztahy s rodinou a blízkými. Dokonce je pravděpodobné, že se na nějakou dobu přestanete stýkat. Snažte se být moudřejší, a když je to třeba – ustupte a nehádejte se. Také existuje vysoké riziko, že dojde k chybám v důležitých smlouvách.\nProto je lepší buď jejich uzavření odložit na příští měsíc (pokud je to možné), nebo je několikrát důkladně zkontrolovat. Je třeba být obezřetní, zejména pokud zvedáte hovory z neznámých čísel nebo odpovídáte na zprávy od neznámých lidí: hrozí, že narazíte na podvodníky.\nOBLAST FINANCÍ: 🔥\nTeď je ideální chvíle pro začátek něčeho nového. Může to být projekt, podnik, školení, které Vám později přinesou slušný zisk.\nA ještě se právě teď zamyslete: jste si jistí/á, že jdete cestou, která je Vám určena? Každý člověk potřebuje najít sám sebe.\nOBLAST VZTAHŮ: 💞\nVztahy jsou důležitou součástí našeho života.\nA pokud jste stále sami a trpíte kvůli tomu – v tomto měsíci existuje pravděpodobnost, že potkáte osobu, se kterou navážete pevný vztah.\nA pokud již takovou osobu máte – stanete se s ní ještě bližšími. 💞\nOBLAST ZDRAVÍ: 🏥\nTento měsíc je měsícem restartu, takže imunitní systém může oslabnout, mějte to na paměti.\nJe velmi důležité sledovat své zdraví, naslouchat sobě a hlavně – nepřetěžovat se. 🙏"},"2":{"1":"ČÍSLO MĚSÍCE — 2\nVARIANTA 1.\nVAŠE ČÍSLO MĚSÍCE — 2! ČTĚTE SVOU PROGNOZU ✨\nUdálosti v pozitivním projevu:\nDobré vztahy s matkou, zdraví matky, ochrana ze strany žen. Úspěch v profesích spojených s krásou a zdravím. Otěhotnění a narození dětí, častěji dívek 👶.\nUdálosti v negativním projevu:\nKonflikty s matkou, její nemoc, zrada ze strany žen, zastavení záležitostí kvůli vlivu žen. Špatné zdraví, intriky, pomluvy v kolektivu, podvod žen. Křivdy, které je třeba odpustit ❌.\nOBLAST FINANCÍ: 🔥\nV tomto měsíci snadno najdete společnou řeč s obchodními partnery, kolegy a nadřízenými.\nV mnoha záležitostech Vám může pomoci žena buď z Vašeho rodu, nebo ta, která má vyšší postavení (učitelka, šéf, matka, babička atd.).\nKromě toho se Vám začne rozvíjet intuice, proto jí nezapomeňte naslouchat 🙏.\nOBLAST VZTAHŮ: 💞\nV tomto měsíci budete pracovat na vztazích se všemi lidmi. Budou Vás zrcadlit a ukazovat Vám Vaše slabé stránky. Je velmi důležité je vidět a pracovat na nich 🙌.\nZa žádnou cenu se nenechte svést provokacemi a konflikty. Buďte upřímní k sobě i k ostatním. Nesnažte se hádat s blízkými a okolím. Zvláštní pozornost věnujte své matce a ženám ve Vašem rodu.\nTaké se tento měsíc mohou opakovat scénáře z rodu. Hlavní je naučit se odpouštět a nechat křivdy být. A ještě – domlouvejte se se svým partnerem a okolními lidmi ✨.\nOBLAST ZDRAVÍ: 🏥\nMožné je početí a narození dětí (častěji dívek).\nJe důležité věnovat pozornost zdraví žen ve vaší rodině (vašemu vlastnímu, matky, babičky). A v tomto měsíci nezapomeňte na pravidelné gynekologické prohlídky a péči.","2":"ČÍSLO MĚSÍCE — 2\nVARIANTA 2.\nVAŠE ČÍSLO MĚSÍCE — 2! ČTĚTE SVOU PROGNOZU ✨\nUdálosti v pozitivním projevu:\nČekají Vás skvělé vztahy s matkou. Pokud ji nemáte nebo ji neznáte, budete mít jistou ochranu ze strany jiných žen. Můžete se věnovat činnosti spojené s krásou a zdravím, která bude pro Vás úspěšná. A ještě existuje pravděpodobnost, že v tomto měsíci otěhotníte nebo porodíte dítě. Pokud to nebudete Vy, může se taková osoba objevit ve Vašem okolí a brzy se o tom dozvíte 🙌.\nUdálosti v negativním projevu:\nV tomto měsíci se mohou zhoršit vztahy s matkou, nebo Vás mohou některé ženy zradit. Také se může zhoršit zdraví a mohou se o Vás začít šířit pomluvy (zejména pokud pracujete v ženském kolektivu).\nOBLAST FINANCÍ: 🔥\nPozitivní komunikace – to je heslo tohoto měsíce. Skvěle si budete rozumět, zejména s kolegy, partnery a nadřízenými.\nMějte na paměti, že v peněžních záležitostech Vám může pomoci žena z Vašeho rodu.\nKromě toho začnete slyšet svůj vnitřní hlas – neignorujte jej.\nOBLAST VZTAHŮ: 💞\nČeká Vás práce na vztazích – a to nejen s milovanou osobou, ale i s okolím. Budou se Vám často objevovat odrazy Vašich slabých stránek, které Vám je okolí ukáže 🙌.\nHlavní je, abyste to neignorovali a snažili se na nich pracovat.\nTaké Vás mohou začít provokovat k hádkám či sporům – je velmi důležité nenechat se do nich vtáhnout a nevyvolávat konflikty s ostatními.\nV tomto měsíci se musíte také naučit odpouštět ostatním. Nedržte si v sobě křivdy, učte se dohodnout místo hádání se ✨.\nOBLAST ZDRAVÍ: 🏥\nTento měsíc je příznivý pro otěhotnění a narození dětí.\nTaké buďte pozornější k ženám z Vašeho rodu – postarejte se o ně a o jejich zdravotní stav 🙌.","3":"ČÍSLO MĚSÍCE — 2\nVARIANTA 3.\nVAŠE ČÍSLO MĚSÍCE — 2! ČTĚTE SVOU PROGNOZU ✨\nUdálosti v pozitivním projevu:\nVáš vztah s matkou dosáhne nové úrovně – hlubší a vědomější. Snažte se s ní více komunikovat a trávit s ní čas. Pokud matka není nebo ji neznáte, komunikujte s ní alespoň v duchu.\nPokud jste už dlouho přemýšleli, čemu se věnovat, je lepší zvolit oblast krásy nebo zdraví – tam Vás čekají dobré úspěchy.\nUdálosti v negativním projevu:\nKomunikace s matkou se může zhoršit, ale snažte se s ní udržet kontakt. Mohou se zastavit důležité záležitosti, a to ne kvůli Vám, ale vlivem žen z okolí. Také se může zhoršit zdraví a zkazit se vztahy se ženami v kolektivu. Ve Vás se může usadit ukřivděnost, ale je velmi důležité všem odpustit.\nOBLAST FINANCÍ: 🔥\nVeškerá komunikace s obchodními partnery, nadřízenými a kolegy bude probíhat velmi snadno a v pozitivním duchu.\nV mnoha úkolech (zejména obchodních) Vám může pomoci žena z okolí.\nČím dál tím častěji začnete slyšet hlas své intuice – nezapomeňte jí naslouchat a jednat podle ní 🙏.\nOBLAST VZTAHŮ: 💞\nPokud jste už dlouho chtěli pracovat na svých slabých stránkách, tento měsíc Vám k tomu bude dána příležitost. Lidé kolem Vás Vás doslova zrcadlí, a díky tomu uvidíte, na čem je třeba zapracovat. Snažte se to poznat a pracovat na tom 🙌.\nPokud Vás budou vtahovat do hádek nebo konfliktů, držte se od nich dál. Pamatujte, že nejdůležitější je být upřímní sami k sobě i k ostatním.\nA za žádnou cenu si neuchovávejte v sobě křivdy – je velmi důležité je pustit. Ucítíte, jak z Vás spadne tíha ✨.\nOBLAST ZDRAVÍ: 🏥\nVěnujte pozornost svému zdraví (ať už mužskému či ženskému), zdraví matky, babičky a dalších žen z Vašeho rodu."},"3":{"1":"ČÍSLO MĚSÍCE — 3\nVARIANTA 1\nVAŠE ČÍSLO MĚSÍCE — 3! ČTĚTE SVOU PROGNOZU ✨\nUdálosti v pozitivním projevu:\nMožné události: otěhotnění a narození dětí, založení vlastního díla/projektu, získání známky kvality na produkt.\nDobré vztahy s dětmi, realizace plánů, které se jich týkají, úspěch v kariéře a v podnikání. Úspěšné působení vlivných podnikavých žen, stejně jako bezproblémové vyřízení dokumentů a smluv 🙌.\nUdálosti v negativním projevu:\nZrada a nemoci dětí, problémy s početím. Selhání všech plánů, dokonce i těch, které byly promyšleny do nejmenších detailů. Problémy s tchyní ❌.\nOBLAST FINANCÍ: 🔥\nTento měsíc Vás čekají plodnost, hojnost a úspěch v kreativní činnosti 🌾.\nJe příznivé pracovat na nových projektech, podepisovat dlouhodobé smlouvy, založit podnikání se ženami a pro ženy. Právě ony Vám pomohou v realizaci 🥰.\nTaké je možná pomoc od státu: získání rodičovského příspěvku apod.\nOBLAST VZTAHŮ: 💞\nMožná brzy obdržíte výhodnou nabídku, tak ji nepropásněte.\nCo se týče vztahů s protějškem – mužská část populace Vás může začít aktivně oslovovat: budou Vám projevovat zájem, dávat Vám drahé dárky 🎁.\nKromě toho budete mít dobré vztahy s dětmi a také jsou možné těhotenství a porody 🤰.\nPamatujte, že musí existovat rovnováha mezi kariérou a rodinou. Navazujte kontakt se ženami, nehádejte se s matkou a s tchyní.\nOBLAST ZDRAVÍ: 🏥\nJsou možné otěhotnění a narození dětí.\nKromě toho však mohou nastat potíže v oblasti gynekologie: problémy s plodností, potraty 😢.","2":"ČÍSLO MĚSÍCE — 3\nVARIANTA 2.\nVAŠE ČÍSLO MĚSÍCE — 3! A TADY JE VAŠE PROGNÓZA 💡\nUdálosti v pozitivním projevu:\nTento měsíc je velmi příznivý pro zahájení vlastního projektu, podnikání, školení apod. Také Vás čekají dobré vztahy s dětmi, úspěch v kariéře i podnikání. V životě se mohou objevit ženy, které pozitivně ovlivní Váš rozvoj. Pokud jste už dlouho chtěli podepsat důležité smlouvy – udělejte to tento měsíc.\nUdálosti v negativním projevu:\nV tomto měsíci mohou nastat problémy s početím, nemoc dětí.\nKvůli tomu mohou selhat důležité plány – dokonce i ty, které se zdály být neotřesitelné. Také může dojít k nedorozuměním s tchyní, hlavní je snažit se nekonfliktně vyřešit situaci.\nOBLAST FINANCÍ: 🔥\nČeká Vás velmi úspěšný měsíc! Vše, co souvisí s kreativitou, novými projekty, smlouvami, novým podnikáním (pokud je spojeno se ženami a pro ženy), půjde kupředu!\nNavíc budete mít možnost získat pomoc ve formě státních příspěvků, nenechte si to ujít 🙌.\nOBLAST VZTAHŮ: 💞\nČekají Vás romantické vztahy s protějškem. Připravte se na rande 💖.\nPokud máte děti – vztahy s nimi se budou ještě více zlepšovat. A pokud si přejete mít dítě – je možné, že tento měsíc otěhotníte.\nA nezapomeňte, je třeba se snažit udržet rovnováhu mezi rodinou a prací. Nepřiklánějte se příliš na jednu stranu.\nTaké je velmi důležité navazovat spojení se ženami ve svém okolí a nekonfliktně řešit vztahy s tchyní či matkou.\nOBLAST ZDRAVÍ: 🏥\nJe vysoká pravděpodobnost, že tento měsíc otěhotníte nebo porodíte dítě.\nPokud jste žena, věnujte velmi pozornou péči svému ženskému zdraví, jinak mohou nastat potíže s narozením dítěte, dokonce může dojít k potratu.","3":"ČÍSLO MĚSÍCE — 3\nVARIANTA 3.\nVAŠE ČÍSLO MĚSÍCE — 3! A TADY JE VAŠE PROGNÓZA 💡\nUdálosti v pozitivním projevu:\nVšímejte si podnikavých žen ve svém okolí – právě ony Vám mohou pomoci růst tento měsíc. Pokud máte děti, věnujte jim více času, čímž se Vaše vztahy ještě více posílí. Také je tento měsíc příznivý pro otěhotnění nebo narození dítěte a založení vlastního díla ve formě nového projektu či plnohodnotného podnikání.\nUdálosti v negativním projevu:\nNejtěžší, co se tento měsíc může stát, je zrada lidí, kterým jste důvěřovali, a onemocnění dětí.\nMohou také nastat potíže s početím (dávejte si pozor na své zdraví). Plány se mohou zhroutit a vztahy s tchyní se mohou zhoršit ❌.\nOBLAST FINANCÍ: 🔥\nPokud založíte nový projekt, snažte se jej co nejaktivněji rozvíjet: podepisujte dlouhodobé smlouvy, budujte pevné vztahy s partnery. Bude skvělé, pokud tento projekt bude spuštěn se ženami a pro ženy.\nBude to měsíc hojnosti, zejména pokud jde o události a emoce. Navíc Vám mohou přijít nečekané příspěvky ve formě státní pomoci.\nOBLAST VZTAHŮ: 💞\nTento měsíc je plný výhodných nabídek od okolí. Vaše úloha – naučit se je včas rozpoznat a nepropásnout.\nCo se týče vztahů s protějškem, je vysoká pravděpodobnost, že Vás čekají rande a zvýšená pozornost 💖.\nPokud byly vztahy s dětmi obtížné, tento měsíc se zlepší. A také v brzké době jsou možné těhotenství a narození dítěte 🤰.\nOBLAST ZDRAVÍ: 🏥\nVěnujte maximální pozornost svému zdraví (ať už jde o ženské nebo mužské), protože to je tento měsíc nejdůležitější.\nJinak mohou nastat potíže s početím nebo narozením dítěte."},"4":{"1":"ČÍSLO MĚSÍCE — 4\nVARIANTA 1.\nVAŠE ČÍSLO MĚSÍCE — 4! A TADY JE VAŠE PROGNÓZA 💡\nUdálosti v pozitivním projevu:\nÚspěch v podnikání, v kariéře, v byznysu, finanční a materiální stabilita, otevření profesních cest nebo vlastního podnikání, práce v týmu. Je důležité, abyste se osobně zapojili do všech důležitých záležitostí. Tak získáte podporu od kolegů, úspěšné obchody, výhry v tendrech 🙌.\nUdálosti v negativním projevu:\nKrach kariéry, byznysu, propuštění z práce, přeřazení na nižší pozici. Zrady, podlé činy od kolegů, selhání obchodů, smluv, absence odměny za práci. Kromě toho mohou nastat vážné problémy ve vztahu s otcem, urážky a zrady z jeho strany. Také mohou vzniknout zdravotní potíže kvůli přetížení ❌.\nOBLAST FINANCÍ: 🔥\nObjeví se před Vámi mnoho příležitostí k výdělku, ale nespěchejte a nepřijímejte vše najednou ✌️.\nPřistupujte k věci s rozumem, neboť práce na Vašem projektu a investice do něj mohou přinést dlouho očekávané plody.\nV tomto měsíci je možné bez obav uzavírat smlouvy, realizovat obchody, kupovat a prodávat nemovitosti.\nOBLAST VZTAHŮ: 💞\nMějte na paměti, že Vaši blízcí mohou potřebovat pomoc a mohou Vás tak zatížit další prací.\nKvůli silné únavě můžete projevovat nadměrnou příkrost a nelibost vůči lidem 😔.\nKromě toho mohou vzniknout konflikty a nedorozumění s otcem. Nezapomeňte však kontrolovat sami sebe: nestojí za to říkat něco nadbytečného, abyste toho později nelitovali 🙏.\nOBLAST ZDRAVÍ: 🏥\nV tomto měsíci se mohou projevit chronická onemocnění. Nepřetěžujte se, jinak by Vaše zdraví mohlo selhat. Pamatujte, že nejste stroj a odpočinek je velmi důležitý.\nNepřepínejte se, nepřebírejte cizí úkoly a odpovědnost. Vzpomeňte si na delegování povinností. Dbejte na své zdraví a nepouštějte se do záležitostí, na které nemáte dostatek sil či zdrojů 🙏.","2":"ČÍSLO MĚSÍCE — 4\nVARIANTA 2.\nVAŠE ČÍSLO MĚSÍCE — 4! A TADY JE VAŠE PROGNÓZA 💡\nUdálosti v pozitivním projevu:\nV tomto měsíci se Vám otevře profesní cesta. Zaměřte se na kariéru, finance, byznys (pokud jej máte). Bude skvělé, pokud budete aktivně pracovat v týmu. To Vám pomůže dosáhnout úspěchu a získat podporu kolegů 🙌.\nUdálosti v negativním projevu:\nMěsíc může být náročný: vztahy s otcem se mohou zhoršit, existuje pravděpodobnost, že Vás někdo zradí nebo vůči Vám bude jednat velmi podle. Mohou nastat propuštění z práce, přeřazení na nižší pozici nebo neúspěch v podnikání. Také hrozí riziko poškození zdraví kvůli vysokému přetížení.\nOBLAST FINANCÍ: 🔥\nToto je měsíc příležitostí! Mohou se objevit různé možnosti výdělku, ale vše je třeba pečlivě zvážit a rozhodnout, kterým se zavázat. Nepřebírejte vše najednou ✋.\nPokud máte vlastní podnikání, například byznys, je tento měsíc skvělou příležitostí k růstu. Hlavní je přistupovat ke všemu s rozumem a nespěchat.\nA pokud jste již dlouho chtěli koupit či prodat nemovitost – klidně se do toho pusťte, vše proběhne úspěšně.\nOBLAST VZTAHŮ: 💞\nNaslouchejte svému tělu, nepřetěžujte se. Jinak hrozí, že tento stav povede ke konfliktům s okolím.\nKromě toho mohou vzniknout nedorozumění s otcem nebo jinými členy rodiny. V takových situacích se snažte neříkat nic nadbytečného, abyste toho později silně nelitovali 🙏.\nOBLAST ZDRAVÍ: 🏥\nOpět – nepřetěžujte se, jinak se chronická onemocnění mohou projevit. Snažte se více odpočívat, práce počká.\nA co je velmi důležité – nepřebírejte cizí úkoly a neberte na sebe nadměrnou odpovědnost. Pamatujte, že není třeba vykonávat činnosti, na které nemáte dostatek sil a zdrojů 🙏.","3":"ČÍSLO MĚSÍCE — 4\nVARIANTA 3.\nVAŠE ČÍSLO MĚSÍCE — 4! A TADY JE VAŠE PROGNÓZA 💡\nUdálosti v pozitivním projevu:\nV tomto měsíci Vás čeká úspěch, a to především v profesionální oblasti.\nNezapomínejte věnovat pozornost práci nebo podnikání (pokud jej máte) a zapojte se do všech důležitých procesů. To bude jedním z předpokladů dosažení úspěchu 🙌.\nUdálosti v negativním projevu:\nV práci nebo byznysu se vše nemusí vyvíjet podle plánu: selhání obchodů, podlé činy kolegů, zrady. Navíc se mohou objevit špatné vztahy s otcem a zdravotní potíže ❌.\nOBLAST FINANCÍ: 🔥\nV práci projevujte maximální pozornost a bdělost, neboť to ovlivní, jaké výsledky Vaše činy přinesou.\nPokud jste již dlouho plánovali koupit či prodat byt nebo jinou nemovitost – pusťte se do toho, tento měsíc vše proběhne úspěšně.\nA ještě očekávejte nové nabídky – doslova budete zaplaveni pozvánkami ke spolupráci. Avšak nespěchejte s přijetím, vše pečlivě rozmyslete ✌️.\nOBLAST VZTAHŮ: 💞\nV tomto měsíci mohou Vaši blízcí potřebovat Vaši pomoc. Pomozte jim, ale nepřetěžujte se.\nNaučte se naslouchat svému tělu: pokud cítíte únavu, snažte se odstoupit a odpočinout si. Jinak může únava negativně ovlivnit Vaše vztahy s rodinou.\nOBLAST ZDRAVÍ: 🏥\nProjevte maximální bdělost: v tomto měsíci se mohou projevit chronická onemocnění. Aby nedošlo k jejich aktivaci – nepřetěžujte se a dbejte o své zdraví 🙌.\nA ještě – nehrajte roli „zachránce“: není třeba přebírat cizí úkoly a odpovědnost 🙏."},"5":{"1":"ČÍSLO MĚSÍCE — 5\nVARIANTA 1.\nVAŠE ČÍSLO MĚSÍCE — 5! A TADY JE VAŠE PROGNÓZA 💡\nUdálosti v pozitivním projevu:\nPodpora ze strany mužů, přízeň nadřízených, mentorů. Úspěch v získávání znalostí, v duchovním rozvoji, v jakémkoli dobrém díle. V kariéře Vás čeká vysoké postavení, ale to se neodrazí na platu. Všechny konflikty se vyřeší spravedlivě, nikoli podle zákona. Je pravděpodobné, že v tomto měsíci budete také učit jiné lidi 🙌.\nUdálosti v negativním projevu:\nNemoci otce a blízkých mužů staršího věku, konflikty s otcem. Zrada a konflikty s nadřízenými, vedením, mentory. Jakékoli procesy se mohou zastavit nebo selhat ❌.\nOBLAST FINANCÍ: 🔥\nVe finanční oblasti bude měsíc dobrý. Vaše práce bude oceněna a také se vyřeší nejasné situace, a to spravedlivě.\nNezapomeňte věnovat čas svému duchovnímu rozvoji – ten Vám pomůže načerpat sílu a energii k dosažení nových vrcholů 🏔️.\nOBLAST VZTAHŮ: 💞\nMěsíc je ideální pro seznamování, komunikaci a nové společnosti. Avšak neprojevujte vůči novému okolí nadměrnou náročnost ✌️.\nMůžete najít svého duchovního mentora, učitele. Pokud Vás zve na cestu (a to se může stát), rozhodně řekněte: „Ano“.\nTaké udržujte dobré vztahy s otcem, věnujte mu čas. A rozhodně nebuďte v konfliktu s muži 🙅‍♀️.\nOBLAST ZDRAVÍ: 🏥\nDbejte na své zdraví. Vaše tělo je Váš chrám. Pokud konzumujete fast food – pokuste se od něj upustit a jíst zdravě 🍽️.\nA také si sestavte denní rozvrh a držte se ho ✍️.","2":"ČÍSLO MĚSÍCE — 5\nVARIANTA 2.\nVAŠE ČÍSLO MĚSÍCE — 5! A TADY JE VAŠE PŘEDPOVĚĎ 💡\nUdálosti v pozitivním projevu:\nV tomto měsíci pocítíte obrovskou podporu, zejména ze strany nadřízených a mentorů. Každá záležitost, do které se pustíte, bude úspěšná. Všechny konflikty, které Vás trápily, se vyřeší. Také je pravděpodobné, že postoupíte po kariérním žebříčku 🙌.\nUdálosti v negativním projevu:\nV tomto měsíci mohou vzniknout nedorozumění a hádky s otcem, nadřízenými, mentorem. Muži ve Vaší rodině, včetně otce, mohou onemocnět. Také se může stát, že jakékoli procesy nepůjdou podle plánu ❌.\nOBLAST FINANCÍ: 🔥\nMěsíc bude nejspíš úspěšný. Vaše práce bude spravedlivě oceněna a obdržíte slušnou finanční odměnu.\nNezapomínejte však věnovat čas duchovnímu rozvoji. Díky tomu získáte energii a sílu k dobývání stále nových vrcholů.\nOBLAST VZTAHŮ: 💞\nPokud jste již delší dobu chtěla poznat někoho z opačného pohlaví nebo najít novou společnost – nepromarněte tuto příležitost! Tento měsíc je pro to ideální.\nMimochodem, díky těmto setkáním můžete najít svého duchovního mentora. Také je v tomto měsíci velmi důležité udržovat dobré vztahy s otcem. Snažte se s ním více komunikovat a věnovat mu čas. 🙌\nOBLAST ZDRAVÍ: 🏥\nVěnujte maximální pozornost svému zdraví. Snažte se jíst zdravě a hlídat si váhu. Pamatujte, že nadváha je zdrojem mnoha zdravotních problémů. 🙌","3":"ČÍSLO MĚSÍCE — 5\nVARIANTA 3.\nVAŠE ČÍSLO MĚSÍCE — 5! A TADY JE VAŠE PŘEDPOVĚĎ 💡\nUdálosti v pozitivním projevu:\nTento měsíc je měsícem bezpodmínečné podpory, zejména ze strany mužů a mentorů. Díky tomu můžete dosáhnout kariérních vrcholů. A také je pravděpodobné, že Vás čeká vzdělávání, přičemž budete sami vyučovat ostatní 🙌.\nUdálosti v negativním projevu:\nV tomto měsíci se vše nemusí vyvíjet podle plánu: procesy se mohou zastavit nebo selhat. Také se mohou zhoršit vztahy s blízkými, zejména s muži staršího věku ❌.\nOBLAST FINANCÍ: 🔥\nVe finanční oblasti bude vše v pořádku. Veškeré Vaše úsilí bude dobře odměněno 💰.\nAle nezapomeňte, že je třeba věnovat čas duchovnosti: jen tak získáte energii pro rozvoj a dosažení nových výšin ✨.\nOBLAST VZTAHŮ: 💞\nTento měsíc je ideální pro navazování nových kontaktů. Tak můžete najít spřízněné duše, a dokonce osobu, která se v budoucnu stane Vaším učitelem.\nA také se snažte trávit více času s otcem – tím se upevní Váš vztah.\nPokud otce nemáte nebo ho neznáte – komunikujte s ním v duchu. A ano, v tomto měsíci rozhodně nesmí dojít ke konfliktům s muži ✋.\nOBLAST ZDRAVÍ: 🏥\nPamatujte, že Vaše tělo je Váš chrám. Proto se o něj pečlivě starejte. Pokud Vás něco trápí – neotálejte a nechte se vyšetřit u lékaře 🩺.\nA také si každý den sestavte plán a držte se ho ✍️."},"6":{"1":"ČÍSLO MĚSÍCE — 6\nVARIANTA 1.\nVAŠE ČÍSLO MĚSÍCE — 6! ČTĚTE SVOU PŘEDPOVĚĎ ✨\nUdálosti v pozitivním projevu:\nLáska, rodina, narození dětí, úspěch v rodinném životě. Uzavření dlouhodobých smluv, partnerství, založení rodinného podniku. Jakékoli konflikty budou řešeny rychle a smířlivě 🙌.\nUdálosti v negativním projevu:\nNemoci, úmrtí manžela/manželky (podle statistik velmi vzácně), rozvod, nevěry, zrady osobního i obchodního charakteru, selhání obchodních dohod a smluv.\nKromě toho je možná průmyslová špionáž (podvod na pracovišti), stav uzavřeného srdce, problémy s reprodukčním systémem ❌.\nOBLAST FINANCÍ: 🔥\nVšichni nejsme dokonalí. Přiznejte si to a dovolte si dělat chyby v práci. Neprojevujte k sobě nadměrnou náročnost a kritičnost. Nepodněcujte okolí k negativu a sami mu nepodléhejte 🙏. Také nezapomínejte naslouchat svému vnitřnímu hlasu — je to velmi důležité ✌️. Pokud jste majitelem podniku — odměňte své podřízené laskavým slovem nebo štědrým bonusem. Pokud jste v podřízeném postavení — vyzařujte pozitivitu a navrhujte zajímavé projekty, případně uspořádejte odpočinkové aktivity pro celý tým, například v přírodě 🌳.\nOBLAST VZTAHŮ: 💞\nTento měsíc Vás čeká nový pocit — láska 💞.\nNová setkání nejsou vyloučena, proto nepromarněte čas, domlouvejte schůzky a choďte na rande. Hlavní je, abyste se nedostali do milostného trojúhelníku! Proto již při seznámení ujasněte všechny detaily, nenechte se svést krásnými slovy a věnujte pozornost činům 🙌. Pokud již jste ve vztahu, je důležité si uvědomit, že v tomto světě neexistují ideály, a proto nemusíte partnerovi zbytečně vyčítat maličkosti. Dívejte se na svět realisticky, jinak zažijete zklamání v lásce. Pamatujte, od lásky k nenávisti je jen jeden krok ❗Také byste se neměli spoléhat na názory okolí a předvádět dokonalost Vašich vztahů.\nOBLAST ZDRAVÍ: 🏥\nMohou nastat nervová zhroucení, deprese, disharmonie, migrény. Pravděpodobně se objeví touha myslet na postavu a začít držet dietu 🥦. Ideální varianta — trávit čas v lázních nebo na masážním křesle. V tomto období je důležité být v harmonii jak tělem, tak duší. Hlavní je, nenechat se svést pokušeními a nepropadat závislostem. Sledujte své zdraví: mohou nastat alergie a obyčejné nachlazení může skončit angínou 😷. Také v tomto měsíci máte šanci otěhotnět nebo se o těhotenství dozvědět 🤰.","2":"ČÍSLO MĚSÍCE — 6\nVARIANTA 2.\nVAŠE ČÍSLO MĚSÍCE — 6! A TADY JE VAŠE PŘEDPOVĚĎ 💎\nUdálosti v pozitivním projevu:\nV tomto měsíci bude Váš život naplněn láskou, útulnými rodinnými posezeními a u některých se narodí děti. V podnikání také vše půjde dobře, proto se nebojte uzavírat smlouvy, vstupovat do partnerství nebo zakládat rodinný podnik. Jakékoli konflikty budou řešeny snadno a rychle 🙌.\nUdálosti v negativním projevu:\nMohou nastat těžké nemoci, nevěry, rozvod. Také můžete být podvedeni na pracovišti, blízcí lidé, kolegové či obchodní partneři Vás mohou zradit. Existuje také pravděpodobnost, že selžou důležité obchody a smlouvy ❌.\nOBLAST FINANCÍ: 🔥\nVypněte nadměrný perfekcionismus a dovolte si konečně dělat chyby. Přiznejte, že chyby v práci nejsou tak děsivé, jak se někdy zdají. Můžete být vyprovokováni k negativitě nebo konfliktům. Hlavní je, nenechte se tomu poddat a sami nikoho neprovokujte 🙏.\nPokud máte podnik a tým — pracujte na jeho soudržnosti. Pokud pracujete v zaměstnání — snažte se co nejvíce zlepšit vztahy s kolegy 🙌.\nOBLAST VZTAHŮ: 💞\nPokud jste zatím osamělí — mějte na paměti, že Vaše láska může být velmi blízko 💖.\nAktivně se seznamujte a choďte na schůzky! Avšak nevěnujte pozornost pouze krásným slovům, ale sledujte činy 🙌.\nPokud již máte milovanou osobu, pamatujte: není třeba se rozčilovat kvůli maličkostem, každý má své nedostatky. Dívejte se na svět střízlivě, nikoli skrze růžové brýle, jinak hrozí zklamání ❗.\nOBLAST ZDRAVÍ: 🏥\nVěnujte pozornost svému zdraví a nepřetěžujte se. Jinak hrozí, že se dostanete do stavu nervového zhroucení, alergií nebo nachlazení, může se objevit i bolest hlavy.\nSnažte se více odpočívat a být v harmonii — jak tělem, tak duší. Hlavní je, nenechat se svést pokušeními, kterých bude dost.\nA ještě, v tomto měsíci je vysoká pravděpodobnost, že otěhotníte nebo se dozvíte o těhotenství 🤰.","3":"ČÍSLO MĚSÍCE — 6\nVARIANTA 3.\nVAŠE ČÍSLO MĚSÍCE — 6! ČTĚTE SVOU PŘEDPOVĚĎ ✨\nUdálosti v pozitivním projevu:\nPokud jste již dlouho chtěli zahájit rodinný podnik, nyní je ten správný čas! Nebojte se uzavírat obchody a podepisovat smlouvy — vše proběhne úspěšně. Jakékoli hádky a nedorozumění, pokud nastanou, se vyřeší rychle a nenápadně.\nTaké Vás čekají teplé vztahy s rodinou a blízkými, proto se snažte trávit s nimi více času 🙌.\nUdálosti v negativním projevu:\nTento měsíc nebude jednoduchý: mohou nastat selhání obchodů a smluv v podnikání, nevěry, rozvod a zrady od blízkých, problémy s otěhotněním, nemoci, úmrtí manžela/manželky (podle statistik se to děje velmi zřídka).\nOBLAST FINANCÍ: 🔥\nKaždý z nás má své nedostatky, je na čase to přiznat. Nebuďte k sobě příliš kritičtí, pochopte, že dělat něco špatně je normální. Nepřikládejte některým věcem takovou důležitost, máte také právo na chybu. Nevstupujte do konfliktů s okolím a snažte se nevnímat jejich negativitu 🙏.\nA vězte, že Vaše intuice Vám vždy poradí, kterým směrem se vydat — stačí jí důvěřovat 🙌.\nTaké se zaměřte na pozitivitu, radost a snažte se zlepšovat vztahy s těmi, s nimiž pracujete každý den.\nOBLAST VZTAHŮ: 💞\nPokud jste ve vztahu — snažte se více mluvit se svým partnerem o svých pocitech, neodsuzujte ho za jeho myšlenky či činy. Pochopte, že dokonalí lidé neexistují.\nA pokud jste zatím osamělí — aktivně choďte na schůzky, v tomto měsíci jich bude dost. Hlavní je projevit pozornost a vyhnout se milostnému trojúhelníku 🙌.\nA ano, pamatujte: předvádět dokonalé vztahy na veřejnosti není vhodné. Spoléhat se na názory společnosti je špatný nápad.\nOBLAST ZDRAVÍ: 🏥\nMěsíc může být náročný, proto věnujte pozornost svému zdraví. Nepřetěžujte se, protože to může negativně ovlivnit Váš stav — až k nervovým zhroucením, migrénám apod. Také Vás čeká mnoho pokušení, a Vaším úkolem je jim odolat. Pokud máte možnost, choďte častěji na masáže, relaxujte a uvolňujte napětí. A pokud jste již dlouho toužili po dítěti, tento měsíc máte šanci otěhotnět nebo se dozvědět o těhotenství 💗."},"7":{"1":"ČÍSLO MĚSÍCE — 7\nVARIANTA 1.\nVAŠE ČÍSLO MĚSÍCE — 7! PŘEČTĚTE SI SVOU PŘEDPOVĚĎ ✨\nUdálosti v pozitivním projevu:\nÚspěch ve věcech, v práci, v kariéře, otevírání nových cest. Budete snadno dobývat vrcholy. Také jsou možny časté cesty, stěhování a cestování 🙌\nUdálosti v negativním projevu:\nZablokování profesních cest, zastavení růstu v kariéře, problémy s autem, s úvěry na auto, dopravní nehody. Také mohou nastat omezení ze strany blízkých lidí ❌\nOBLAST FINANCÍ: 🔥\nProjevte rozhodnost a sebevědomí, ale nezacházejte do extrémů, jinak to může skončit zbytečným hrdinstvím.\nNakonec si přiznejte, že místo na slunci nemusíte dobývat 👸. V tomto období je důležité se soustředit na své cíle, projevovat bdělost a nezapomínat na dochvilnost.\nJednejte rychle a rozhodně – není třeba dlouho váhat nad návrhy, pokud Vám přinášejí užitek a prospěch.\nZároveň se snažte vyhnout přehnanému pracoholismu a pracovat dle harmonogramu. Je velmi důležité, abyste měli sílu na dobývání nových výšin 🏔️\nOBLAST VZTAHŮ: 💞\nPokud jste ve vztahu, v tomto měsíci nečiněte unáhlené závěry. Nespěchejte s důležitými rozhodnutími a nepožadujte totéž od partnera 🙏\nV tomto období může dojít k určitému ochlazení nebo obtížím v komunikaci s partnerem kvůli nedostatku času. Nejlepším řešením bude strávit s ním čas o samotě, třeba na okraji vesmíru 🌌\nPokud zatím nejste ve vztahu, nespěchejte s hledáním partnera či volbou prvního, kdo projeví zájem. Projevte zdrženlivost.\nOBLAST ZDRAVÍ: 🏥\nV tomto měsíci se snažte dbát na správnou výživu, na to, jak mluvíte, a vzdát se škodlivých návyků 🙌\nBylo by skvělé, kdybyste si zakoupili roční předplatné do fitness centra a začali se věnovat sportu 🏃\nBuďte na pozoru – mohou nastat problémy s klouby, mohou se zhoršit bolesti zad nebo se objevit bolest zubů.","2":"ČÍSLO MĚSÍCE — 7\nVARIANTA 2.\nVAŠE ČÍSLO MĚSÍCE — 7! PŘEČTĚTE SI SVOU PŘEDPOVĚĎ ✨\nUdálosti v pozitivním projevu:\nV tomto měsíci se Vám otevřou nové obchodní příležitosti – nenechte si je ujít. Mohou nastat také cesty, stěhování a cestování. Měsíc bude nejspíš velmi nabitý událostmi 🙌\nUdálosti v negativním projevu:\nJe třeba projevit maximální opatrnost na silnicích – hrozí riziko dopravní nehody. Mohou se rovněž objevit problémy v práci a ve vztazích s blízkými lidmi ❌\nOBLAST FINANCÍ: 🔥\nHlavní věcí v tomto měsíci je, abyste nezacházeli do extrémů. Nemusíte nic dobývat – nechte vše plynout svým tempem.\nVeškerou pozornost věnujte svým cílům a krok za krokem jich dosahujte.\nPokud Vám nabídnou výhodnou příležitost, nerozvažujte ji příliš dlouho – zvažte všechno „pro“ a „proti“.\nA ano, nepřetěžujte se: není třeba zdržovat se v práci, jinak nebudete mít sílu na dobývání nových vrcholů.\nOBLAST VZTAHŮ: 💞\nPokud jste sami, nevrhejte se hned na prvního, kdo Vám projeví sympatie – tento měsíc není nejvhodnější pro budování vztahů.\nA pokud máte milovanou osobu, ať se děje cokoliv, nečiněte unáhlené závěry. Mohou nastat potíže ve vztahu, ale snažte se projevit moudrost a pochopení.\nOBLAST ZDRAVÍ: 🏥\nJe velmi důležité v tomto měsíci překonat škodlivé návyky. Také se zaměřte na své zdraví – bylo by skvělé, kdybyste si zakoupili předplatné do fitness centra a začali se věnovat sportu.","3":"ČÍSLO MĚSÍCE — 7\nVARIANTA 3.\nVAŠE ČÍSLO MĚSÍCE — 7! PŘEČTĚTE SI SVOU PŘEDPOVĚĎ ✨\nUdálosti v pozitivním projevu:\nČeká Vás skvělý a nabitý měsíc. Budete schopni snadno dosahovat svých cílů a uspět ve všech záležitostech. Také se Vám mohou naskytnout výhodné obchodní příležitosti a nabídky – nenechte si je ujít 🙌\nUdálosti v negativním projevu:\nV tomto měsíci mohou nastat problémy v práci: buď se uzavřou výhodné příležitosti, nebo se dočasně zastaví všechny pracovní procesy. Pokud řídíte automobil, je třeba projevit maximální pozornost, protože hrozí riziko poškození vozidla nebo dopravní nehody ❌\nOBLAST FINANCÍ: 🔥\nV tomto měsíci je třeba nepřikládat takovou důležitost některým pracovním záležitostem a snažit se nepřetěžovat, jinak hrozí, že nebudete mít sílu a energii na dosažení svých cílů.\nA ano, skoncujte s hrdinstvím – prostě se soustřeďte na to, co je třeba udělat, a začněte jednat. Pokud obdržíte výhodnou nabídku, nerozvažujte ji dlouho – tento měsíc je určen pro rychlá rozhodnutí ✨\nOBLAST VZTAHŮ: 💞\nPokud ve svém životě máte milovanou osobu, neprojevujte jí nadměrnou náročnost a zatím nečiněte důležitá rozhodnutí ohledně Vašeho vztahu 🙏\nPokud ji opravdu milujete, věnujte veškerou pozornost rozvoji a prohlubování Vašeho vztahu 🌌\nA pokud jste zatím sami, nespěchejte s hledáním nových známých – buďte zdrženliví. Nyní není nejlepší čas pro začátek nových vztahů.\nOBLAST ZDRAVÍ: 🏥\nPokud se nevěnujete sportu, začněte – osvojte si zdravé návyky a dbejte na správnou výživu 🙌\nMohou se objevit potíže, například bolesti zubů, kloubů či krku. Proto při prvním náznaku nepohodlí začněte podnikat potřebné kroky."},"8":{"1":"ČÍSLO MĚSÍCE — 8\nVarianta 1.\nVAŠE ČÍSLO MĚSÍCE — 8! PŘEČTĚTE SI SVOU PROGNÓZU ✨\nUdálosti v pozitivním projevu:\nVám se dostane úspěchu v jakékoli právní oblasti, úspěšných obchodů za Vašich podmínek, získání dědictví, pomoci od státu a vítězství v soudních sporech. Všechny konflikty budou rozhodovány ve Váš prospěch. Může také dojít k návaznosti událostí (kdy jedna událost vyvolá jinou) 🙌\nUdálosti v negativním projevu:\nMohou nastat konflikty, prohry u soudu, nespravedlivé pokuty, problémy se státem či se zákonem. Kromě toho může dojít ke zradě, nevěrám, problémům s úřady, chybám v právních dokumentech a nespravedlivému odsouzení až do uvěznění.\nSituace se mohou zásadně měnit, působit proti Vám a navíc neštěstí nikdy nepřichází samo ❌\nOBLAST FINANCÍ: 🔥\nMusíte rozvíjet svou autoritu a nedovolovat ostatním, aby Vám skákali po hlavě.\nNepoužívejte svou sílu a moc ve škodu druhým. Je důležité být čestní a otevření, začít žít podle pravidel a dodržovat je ☝🏻\nBylo by skvělé zapsat se na kurzy rozvoje finančního myšlení. Také je nyní ten nejvhodnější čas, abyste oficiálně zaregistrovali svůj podnik nebo jej založili.\n‼️ALE: vyhněte se workoholismu kvůli statusu a penězům. Pamatujte, že nelze vydělat všechny peníze.\nOBLAST VZTAHŮ: 💞\nPokud jste ve vztahu, je čas uzavřít sňatek.\nA také v tomto období nešetřete na sobě a ve svých touhách.\nJe to doba změn. Oceňujte jak svůj čas, tak čas Vašeho partnera. A pamatujte, že spolehlivost, čestnost a otevřenost jsou zárukou úspěšných vztahů 💑\nPokud zatím nejste ve vztahu, je to skvělá doba pro sebereflexi a stanovení priorit 🧘‍♀️\nOBLAST ZDRAVÍ: 🏥\nOvládejte své emoce, nezabývejte se sebebičováním, pusťte negativní myšlenky. Jinak to může vést k selhání imunitního systému nebo k zažívacím potížím ☝🏻\nTaké byste neměli dlouho sedět před počítačem nebo telefonem – to může vyvolat problémy se zrakem.","2":"ČÍSLO MĚSÍCE — 8\nVarianta 2.\nVAŠE ČÍSLO MĚSÍCE — 8! PŘEČTĚTE SI SVOU PROGNÓZU ✨\nPozitivní události:\nPokud plánujete uzavírat obchody, řešit záležitosti u soudu, získat dědictví nebo pomoc od státu, tento měsíc bude vše probíhat ve Váš prospěch 🙌\nNegativní události:\nPozor: mohou nastat hádky s okolím, prohry u soudu a problémy se zákonem. Je třeba projevovat maximální opatrnost a důkladně kontrolovat všechny právní dokumenty. Jinak to může mít negativní důsledky.\nOBLAST FINANCÍ: 🔥\nJe velmi důležité být čestní a žít podle pravidel, podle zákona. Nedovolte ostatním, aby Vás využívali, a rozvíjejte svou autoritu.\nPokud jste dlouho chtěli založit svůj podnik, nyní je ten pravý čas. Ale předtím pracujte na své finanční gramotnosti, abyste správně investovali peníze.\nOBLAST VZTAHŮ: 💞\nPokud máte milovanou osobu, je čas uvažovat o sňatku. A pamatujte, že důvěra, čestnost a otevřenost učiní Váš vztah ještě pevnějším 💑\nA pokud jste zatím sami, nyní je to nejlepší čas věnovat se sebereflexi a stanovení priorit ve Vašem životě ✨\nOBLAST ZDRAVÍ: 🏥\nPokud máte nějaké negativní myšlenky, které neustále prožíváte, pokuste se je pustit.\nPokud tak neučiníte, hrozí Vám riziko zdravotních problémů ☝🏻\nA ano, omezte čas, který trávíte u zařízení – Váš zrak je důležitější.","3":"ČÍSLO MĚSÍCE — 8\nVarianta 3.\nVAŠE ČÍSLO MĚSÍCE — 8! PŘEČTĚTE SI SVOU PROGNÓZU ✨\nPozitivní události:\nTento měsíc bude obzvláště úspěšný, pokud plánujete uzavírat důležité obchody nebo podepisovat smlouvy. Rovněž můžete získat dědictví nebo materiální pomoc od státu. A pokud se ve Vašem životě objeví konflikty, budou vyřešeny ve Váš prospěch 🙌\nNegativní události:\nMějte na paměti, že situace v tomto měsíci se mohou velmi rychle měnit, a to v negativním směru. Například mohou nastat hádky s okolím, prohry u soudu, problémy se zákonem, chyby ve smlouvách nebo v jiných důležitých dokumentech ❌\nOBLAST FINANCÍ: 🔥\nPamatujte: nelze vydělat všechny peníze. Proto nemá smysl pracovat 24/7 – raději se starejte o sebe a své zdraví 🙏\nA ano, nedovolte ostatním, aby s Vámi manipulovali, a budujte svou autoritu. Ale nepoužívejte k tomu sílu.\nTaké pokud cítíte, že Vaše finanční myšlení trpí, je nejvyšší čas zapsat se na kurzy. Po jejich absolvování můžete klidně založit podnik 🙌\nOBLAST VZTAHŮ: 💞\nJe velmi důležité, abyste na sobě nešetřili. Pamatujte, že jste tou nejdůležitější osobou ve svém životě, a snažte se naplňovat své materiální touhy.\nNastal čas změn, a tyto změny by měly být jen k lepšímu – jak ve vztahu k sobě, tak ve vztazích s partnerem.\nPokud jste stále neuzavřeli se svým partnerem sňatek, je čas o tom vážně přemýšlet 💑\nA pokud jste zatím sami, nespěchejte do vztahů – nyní je to nejlepší čas věnovat se sebereflexi.\nOBLAST ZDRAVÍ: 🏥\nNejdůležitější v tomto měsíci je, abyste se nezabývali sebebičováním.\nNefixujte se na negativní věci, jinak si můžete přivodit nemoci ☝🏻\nA neseďte příliš dlouho před počítačem nebo telefonem, to může zhoršit Váš zrak."},"9":{"1":"ČÍSLO MĚSÍCE — 9\nVarianta 1.\nVAŠE ČÍSLO MĚSÍCE — 9! PŘEČTĚTE SI SVOU PROGNÓZU ✨\nUdálosti v pozitivním projevu\nVám se dostane úspěchu v individuálních projektech a ve Vašem duchovním rozvoji. Také můžete odemknout své extrasenzitivní schopnosti a dosáhnout úspěchu v ezoterice. V tomto období je také obzvláště důležité pomáhat starší generaci, svým rodičům 🙌\nUdálosti v negativním projevu\nHrozí psychologická nebo fyzická ztráta blízkých osob, dočasná izolace způsobená nemocemi. Může dojít k nezaměstnanosti, nedostatku komunikace a asociálnímu životnímu stylu. Mohou se zrušit jakékoli projekty směřující k partnerství. Je lepší pracovat na sobě, protože nikdo Vám nepomůže, není na koho se spolehnout ❌\nOBLAST FINANCÍ: 🔥\nJe to nejlepší čas začít pracovat na sobě, případně požádat vedení o individuální projekt 🔥\nTaké mějte na paměti: před zahájením jakékoli práce v tomto měsíci si to dobře rozmyslete.\nKromě toho není vhodné dávat nevyžádané rady. Buďte moudří a trpěliví. Vnímejte život jako příležitost, nikoli jako omezení 🙌\nA ano, pokud jste byli pochváleni, není důvod dívat se na ostatní povýšeně a domnívat se, že jste chytřejší 🙏\nOBLAST VZTAHŮ: 💞\nV tomto měsíci věnujte partnerovi zvýšenou důvěru, učte se s ním chápat se navzájem beze slov a být v harmonii, když jste o samotě 💑\nTaké se pravděpodobně objeví touha nastavit osobní hranice. Pokud zatím nejste ve vztahu, je to nejlepší období pro vychutnávání svobody a čas pro sebe. Věnujte tento čas naplnění svých přání, pracujte na svých komplexech a trávte více času se svými přítelkyněmi 🙌\nOBLAST ZDRAVÍ: 🏥\nJe to nejlepší čas, abyste se věnovali svému zdraví! Nechte si udělat kompletní prohlídku a neodkládejte léčbu, pokud Vás něco trápí 🏥\nTaké není vhodné brát si vše příliš k srdci a vnímat bolest druhých jako svou vlastní. Věnujte čas péči o své vlasy, navštivte kosmetičku. A pokud jste šťastným rodičem, věnujte pozornost zdraví svých dětí, protože v tomto měsíci není vyloučeno, že onemocní 🙏","2":"ČÍSLO MĚSÍCE — 9\nVarianta 2.\nVAŠE ČÍSLO MĚSÍCE — 9! PŘEČTĚTE SI SVOU PROGNÓZU ✨\nUdálosti v pozitivním projevu\nPokud jste již dlouho chtěli vyzkoušet si ezoteriku, nyní je ten pravý čas. Vyzkoušejte si novou oblast a pocítíte, jak Vám to sedne.\nTaké Vás čeká úspěch v duchovním rozvoji, proto se pusťte do toho! A věnujte více času svým rodičům – to Vás velmi sblíží 🙌\nUdálosti v negativním projevu\nHrozí riziko zůstat bez práce, začít vést asociální životní styl a zkazit vztahy s blízkými. Pracovní záležitosti, projekty a partnerství se mohou rozpadnout. Také může přetrvávat pocit, že není na koho se spolehnout ❌\nOBLAST FINANCÍ: 🔥\nNyní je nejvhodnější čas ukázat Váš profesionální přístup. Pokud pracujete na plný úvazek, požádejte svého nadřízeného, aby Vám přidělil individuální projekt nebo úkol – máte šanci se prosadit 🔥\nMějte také na paměti, že je třeba projevovat moudrost a trpělivost. Pokud Vás o radu nepožádají, nedávejte ji.\nA ano, pokud cítíte ve svém nitru nadměrnou pýchu, je třeba ji zkrotit. Domnívat se, že jste chytřejší než ostatní, pokud jste byli pochváleni, není správné 🙏\nOBLAST VZTAHŮ: 💞\nPokud jste zatím sami, neuspěchejte to, vychutnávejte si svobodu a věnujte čas sobě. Zabývejte se sebepoznáním, naplňujte svá přání, trávte více času s přáteli a komunikujte.\nA pokud jste ve vztahu, snažte se ještě více důvěřovat svému partnerovi a budovat harmonické vztahy 💑\nOBLAST ZDRAVÍ: 🏥\nPokud se u někoho z Vašeho okolí stane nepříjemná situace, snažte se ji nebrat příliš osobně, jinak to může ovlivnit Vaše zdraví.\nVěnujte zvýšenou pozornost svému zdraví – bylo by skvělé, kdybyste absolvovali kompletní lékařskou prohlídku 🏥\nA pokud máte děti, dávejte pozor na jejich zdraví, neboť existuje pravděpodobnost, že v tomto měsíci mohou onemocnět 🙏","3":"ČÍSLO MĚSÍCE — 9\nVarianta 3.\nVAŠE ČÍSLO MĚSÍCE — 9! PŘEČTĚTE SI SVOU PROGNÓZU ✨\nUdálosti v pozitivním projevu\nPokud jste již dlouho chtěli spustit svůj projekt, podnik nebo se ponořit do duchovnosti – nyní je to ten pravý čas začít. Nebojte se ničeho a jednejte rozhodně!\nV tomto měsíci se u Vás také mohou projevit extrasenzitivní schopnosti. Pokud je budete rozvíjet, můžete dosáhnout úspěchu.\nNezapomínejte častěji navštěvovat starší příbuzné a rodiče. Pokud takovou možnost nemáte, alespoň se s nimi více spojte telefonicky 🙌\nUdálosti v negativním projevu\nExistuje pravděpodobnost, že Vás v tomto měsíci čeká řada nemocí, nezaměstnanost a nedostatek komunikace s lidmi. Mohou se také zrušit naplánované projekty a objevit se nedorozumění s blízkými osobami ❌\nOBLAST FINANCÍ: 🔥\nHlavní lekcí tohoto měsíce je nemyslet si, že jste chytřejší než ostatní.\nPokud jste zaměstnáni, požádejte svého nadřízeného o individuální úkol či projekt. Pokud jej úspěšně splníte, je pravděpodobné, že Vám to pomůže postoupit po kariérním žebříčku 🔥\nA ano, vnímejte život jako příležitost, nikoli jako omezení – takový přístup zajistí Váš nevyhnutelný růst 🙌\nOBLAST VZTAHŮ: 💞\nNaučte se budovat harmonické vztahy s partnerem: snažte se ho slyšet a naslouchat, přistupujte k němu s pochopením a důvěrou 🤗\nA pokud zatím nemáte partnera, užívejte si vše, co se ve Vašem životě děje.\nPlňte si svá přání, pracujte na svých slabostech a proměňte je v silné stránky 🙌\nOBLAST ZDRAVÍ: 🏥\nPokud jste dosud nevěnovali dostatečnou pozornost svému zdraví, je čas to změnit. Navštivte nemocnici, nechte se vyšetřit a pokud Vás něco trápí, neodkládejte léčbu 🏥\nA pokud máte děti, věnujte jim rovněž zvýšenou péči – existuje riziko, že jejich imunitní systém oslabne a onemocní 🙏"},"10":{"1":"ČÍSLO MĚSÍCE — 10\nVarianta 1.\nVAŠE ČÍSLO MĚSÍCE — 10! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu 🙌\nVás čeká úspěch ve finanční oblasti: výhry, výhodné obchody, splacení dluhů, příliv peněz. Úspěch v obchodování, při získávání úvěrů, zisk, výhodný nákup a prodej. Časté stěhování, včetně zahraničních přesunů.\nUdálosti v negativním projevu\nOdliv peněz, velké finanční dluhy, ztráty, krádeže, „zamrzlé“ finance, krach podniku. Vše se zpomaluje, život jakoby se zastavoval.\nOBLAST FINANCÍ: 🔥\nJe na čase přehodnotit Váš rozvrh – měl by být co nejvíce flexibilní a přizpůsobený Vašim potřebám. Nejlepším řešením bude nečekaně si vzít dovolenou a svěřit všechny nedokončené záležitosti kolegovi.\nPamatujte, že nadměrná kontrola nezabrání chybám.\nToto je vhodné období požádat o zvýšení platu. Pokud podnikáte, zvažte spuštění nového projektu – úspěch je zaručen.\nOBLAST VZTAHŮ: 💞\nBude se Vám chtít vznášet nad zemí, cítit lehkost a bezstarostnost, zapomenout na každodenní rutinu a jednoduše vyzařovat radost. Objeví se touha nečekaně odjet na daleké mořské pobřeží.\nVáš šarm může přilákat nová setkání a lehký flirt se může proměnit buď v úspěšný a pevný vztah, nebo v krátkodobý romantický pobyt.\nPokud již jste ve vztahu, tento měsíc se stanete inspirací a múzou pro svého partnera, čímž posunete Váš vztah na novou úroveň.\nZařiďte romantické večeře a vymýšlejte zajímavé nápady pro společné trávení času.\nOBLAST ZDRAVÍ: 🏥\nI těm nejšťastnějším se mohou vyskytnout zdravotní problémy.\nVěnujte pozornost sezónnosti: pokud je teplo, neseďte dlouho pod klimatizací, a pokud je chladno, oblékajte se tepleji – jinak by mohly vzniknout potíže s dýcháním.\nTaké se vyvarujte nadměrné konzumace nápojů, což by mohlo vést k zadržování tekutin a problémům s trávicím systémem.\nSnažte se nesedět příliš dlouho, abyste se vyhnuli vzniku křečových žil.","2":"ČÍSLO MĚSÍCE — 10\nVarianta 2.\nVAŠE ČÍSLO MĚSÍCE — 10! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu 🙌\nVše, co se týká financí, bude probíhat úspěšně. Existuje šance vyhrát peníze nebo cennosti, uzavřít výhodné obchody, získat splacení dluhů, zvýšit příjem atd.\nPokud jste již dlouho chtěli něco koupit nebo prodat – pusťte se do toho!\nTaké je pravděpodobné, že se uskuteční častá stěhování, včetně přesunů do zahraničí.\nUdálosti v negativním projevu\nVšechny procesy se mohou zastavit: ztráta peněz, dluhy, krach podniku.\nOBLAST FINANCÍ: 🔥\nJe čas zamyslet se nad odpočinkem. Nejlepším řešením bude upravit Váš rozvrh a vzít si alespoň týden dovolené – to Vám dodá sílu pro důležité záležitosti.\nPokud pracujete na plný úvazek a toužíte po povýšení, nyní je vhodný čas to projednat se svým nadřízeným.\nPokud plánujete zahájit vlastní podnikání, udělejte první kroky.\nOBLAST VZTAHŮ: 💞\nStaňte se pro svého partnera opravdovou múzou a připravte příjemná překvapení.\nPokud jste sami, buďte otevřeni novým setkáním, která by mohla vést k vážnému vztahu.\nOBLAST ZDRAVÍ: 🏥\nNeexperimentujte s nápoji, abyste se vyhnuli problémům s trávicím traktem.\nVíce se hýbejte, oblékajte se podle počasí a vyhýbejte se dlouhému sezení na jednom místě.","3":"ČÍSLO MĚSÍCE — 10\nVarianta 3.\nVAŠE ČÍSLO MĚSÍCE — 10! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu 🙌\nMěsíc bude velmi úspěšný: pokud prodáváte nějaké zboží, čeká Vás úspěch v obchodě. Také je možnost něco vyhrát, zvýšit svůj příjem nebo výhodně něco koupit či prodat. Celkově bude dostatek pozitivních emocí. 🙌\nUdálosti v negativním projevu\nV tomto měsíci je riziko ztráty peněz, zadlužení nebo neúspěchu v podnikání.\nOBLAST FINANCÍ: 🔥\nPřiznejte si, že jste už dlouho pořádně neodpočívala. Vezměte si týden volna, někam vyrazte nebo stravte čas o samotě. To Vás naplní energií a dodá sílu k dalším krokům.\nA ano, přehnaná kontrola nikam nevede. Jakmile si odpočinete, můžete uvažovat o spuštění vlastního podnikání nebo požádat v práci o vyšší pozici. 🙌\nOBLAST VZTAHŮ: 💞\nLehkost, naplněnost a radost – to jsou stavy, které budete tento měsíc prožívat. 🤍\nPokud jste sama, očekávejte zajímavá seznámení, která mohou vést k něčemu velmi vážnému.\nA pokud jste ve vztahu, věnujte svému partnerovi maximum času a pozornosti. Uvidíte, že se váš vztah ještě více upevní. 💑\nOBLAST ZDRAVÍ: 🏥\nOblékejte se podle počasí: pokud je chladno, noste teplé oblečení a nesedejte si pod klimatizaci, jinak můžete snadno onemocnět. 😔\nHýbejte se více: běhejte, choďte. Hlavně neseďte na jednom místě, abyste si nezpůsobila křečové žíly. 🙌"},"11":{"1":"ČÍSLO MĚSÍCE — 11\nVarianta 1.\nVAŠE ČÍSLO MĚSÍCE — 11! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu 🙌✨:\nČekají Vás úspěchy v podnikání a kariéře. Zaznamenáte vítězství v jakékoli diskusi či konkurenčním boji. Výsledek překoná Vaše očekávání, posunete se na novou úroveň a obdržíte dokonce více, než bylo slíbeno.\n(Tento měsíc Vám přinese spoustu pozitivní energie a nové příležitosti.)\nMůžete se setkat s tajnými nepřáteli – vítězství bude na jejich straně. Pokud se vydáte do útoku, hrozí Vám porážka. Mohou nastat agrese a útlak ze strany ostatních, neúspěšné operace, lékařské chyby či dokonce zranění.\nOBLAST FINANCÍ: 🔥\nTento měsíc můžete pracovat až do vyčerpání, objeví se ve Vás spousta energie a síly. Čeká Vás úspěch v kariéře a podnikání. Dosáhnete svých cílů, pokud budete vytrvalí, ale nezapomeňte na odpočinek.\nV tomto období je vhodné věnovat se charitě – čím více dáváte, tím více dostáváte.\nOBLAST VZTAHŮ: 💞\nV tomto měsíci se může projevit Vaše ego. Snažte se zbavit pýchy a netrpělivosti vůči ostatním. Nasměrujte svou energii k tvoření, nikoliv k ničení. Naučte se projevovat své emoce zdravým způsobem – poté k Vám přijde stav harmonie.\nV tomto období můžete přinést mnoho užitku svému okolí. Jednejte!\nOBLAST ZDRAVÍ: 🏥\nHrozí, že se můžete stát agresivními. Mohou nastat konflikty a útoky. Naučte se ovládat své emoce. Věnujte se sportu, choďte na procházky, praktikujte tělesné a duchovní cvičení, abyste obnovili své síly. Porušení doporučení může vést ke zraněním, zlomeninám či otřesům.\nBuďte opatrní, neboť se můžete setkat s nepříjemnými lidmi, kteří se pokusí vyvést Vás z rovnováhy. V tomto měsíci je rovněž lepší neprovádět operace.","2":"ČÍSLO MĚSÍCE — 11\nVarianta 2.\nVAŠE ČÍSLO MĚSÍCE — 11! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu 🙌✨:\nVšechno, co očekáváte, se zdvojnásobí. Úspěch je zaručen. Pokud podnikáte, nyní je nejvhodnější čas k rozvoji a rozšiřování Vašeho podniku.\n(Naplňte své plány s odhodláním a optimismem.)\nMohou se objevit zlomyslní lidé, kteří Vám házejí klacky pod nohy. Jakmile zjistíte, kdo to je, nepokoušejte se o útok – jen si tím uškodíte.\nMůže také dojít k hádkám s okolím, lékařským chybám či neúspěšným operacím.\n(Buďte opatrní a zachovejte klid v konfliktních situacích.)\nOBLAST FINANCÍ: 🔥\nBude Vás provázet velká síla a energie na práci, avšak nepřetěžujte se. Věnujte také pozornost svým projektům a cílům, ale nezapomínejte na odpočinek.\n(Přemýšlejte o udržitelnosti svého tempa a pravidelně si dopřejte regeneraci.)\nOBLAST VZTAHŮ: 💞\nV tomto měsíci je nejdůležitější zbavit se pýchy, která by mohla zničit důležité vztahy.\nPokud můžete pomoci svému okolí, jednejte rozhodně.\n(Laskavost a otevřenost Vám pomohou vytvořit pevné a harmonické vztahy.)\nOBLAST ZDRAVÍ: 🏥\nNasměrujte negativní emoce do sportu. Zařaďte do svého režimu duchovní praktiky, které Vám pomohou udržet rovnováhu a energii. Může dojít ke zraněním či zlomeninám, proto buďte pozorní a opatrní.\nJe vysoká pravděpodobnost, že se setkáte s provokacemi a konflikty, kterým je lepší se vyhýbat.\n(Pečujte o své tělo i duši a naslouchejte signálům svého organismu.)","3":"ČÍSLO MĚSÍCE — 11\nVarianta 3.\nVAŠE ČÍSLO MĚSÍCE — 11! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu 🙌✨:\nČekají Vás úspěchy v podnikání, partnerství i kariéře. Vše půjde podle plánu a výsledky se nebudou zdržovat.\n(Tento měsíc Vám přinese stabilitu, růst a nová vítězství.)\nMůžete čelit konfliktům, agresi ze strany okolí, lékařským chybám a neúspěšným operacím.\n(Dávejte pozor na své vztahy a komunikaci, aby nedošlo ke zbytečným nedorozuměním.)\nOBLAST FINANCÍ: 🔥\nTento měsíc věnujte pozornost charitě. Pamatujte si jednoduché pravidlo: čím více dáváte, tím více dostáváte. Dosáhnete svých cílů poměrně snadno, avšak nezapomeňte na odpočinek.\n(Udržujte rovnováhu mezi prací a volným časem a nezanedbávejte regeneraci.)\nOBLAST VZTAHŮ: 💞\nMůže se objevit Vaše ego. Buďte trpěliví a nasměrujte svou energii na tvoření. Pokud pomůžete svému okolí, brzy se Vám to vrátí.\n(Sdílejte lásku a porozumění se svými blízkými a tvořte pozitivní vztahy.)\nOBLAST ZDRAVÍ: 🏥\nNaučte se ovládat své emoce. Nevybuchávejte na své blízké a buďte trpěliví. Věnujte se duchovním praktikám, například meditaci, které Vám pomohou cítit se naplněnými. Porušení doporučení může vést ke zraněním a otřesům.\n(Pravidelná meditace a duchovní cvičení Vám pomohou udržet vnitřní klid a sílu.)"},"12":{"1":"ČÍSLO MĚSÍCE — 12\nVarianta 1.\nVAŠE ČÍSLO MĚSÍCE — 12! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu 🙌✨:\nČeká Vás společenské uznání, rozšíření okruhu známých a podpora od cizích i blízkých osob. Můžete se těšit na tvůrčí vzlet, objevení sebe sama a nalezení nové inspirace.\n(Tento měsíc Vám přináší příležitost zazářit a posunout se vpřed ve všech oblastech života.)\nMohou se objevit rozvody a deprese vyplývající z problémů ve vztazích, nedostatek vzájemného porozumění či veřejné odmítání. Může nastat situace, kdy se ocitnete buď v roli oběti, nebo obětujete sami sebe. Rovněž hrozí zrady ze strany blízkých, závažné nemoci, deprese a pocit prázdnoty.\n(Dávejte pozor na komplikované vztahy – dbejte na své emocionální zdraví a obklopte se lidmi, kteří Vás podporují.)\nOBLAST FINANCÍ: 🔥\nFinance mohou přicházet prostřednictvím Vašich tvůrčích činností, nových pohledů na svět, upřímné oddanosti a služby ostatním. Tento měsíc máte možnost vytvořit něco nového – ať už jde o projekt, nový přístup, umělecké dílo či akci. Hlavní je, abyste neváhali a jednali.\n(Využijte svou kreativitu a energii k inovacím, které mohou přinést nejen radost, ale i finanční úspěch.)\nOBLAST VZTAHŮ: 💞\nLidé ve Vašem okolí budou hledat pomoc, a Vy je nebudete moci odmítnout. Nyní je důležité pomáhat a dávat, ale zároveň nezapomínat na sebe. Milujte sami sebe a naučte se nejprve věnovat svým vlastním potřebám, než začnete obdarovávat ostatní.\n(Dbejte na rovnováhu mezi pomocí druhým a péčí o sebe – to Vám zajistí vnitřní harmonii.)\nOBLAST ZDRAVÍ: 🏥\nMůžete se ocitnout ve stavu deprese, kdy budete mít chuť se uzavřít do sebe a utéct od všeho. Aby se Vám ulevilo, věnujte se hlasovým a tělesným cvičením. Ranní zpěv, mantry, jóga a masáže Vám pomohou nastartovat den a obnovit vnitřní energii.","2":"ČÍSLO MĚSÍCE — 12\nVarianta 2.\nVAŠE ČÍSLO MĚSÍCE — 12! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu 🙌✨:\nMáte příležitost se seznámit s novými lidmi, navázat hodnotná spojení a získat podporu jak od blízkých, tak od cizích osob.\n(Tento měsíc rozšiřujete své obzory a budujete cenné vztahy, které mohou obohatit Váš život.)\nExistuje pravděpodobnost rozvodu, nedorozumění ve vztazích a zvýšeného stresu. Blízcí Vás mohou zradit a Vy můžete pocítit vnitřní prázdnotu.\n(Buďte opatrní při řešení konfliktů a snažte se najít vnitřní klid i v náročných situacích.)\nOBLAST FINANCÍ: 🔥\nTento měsíc je měsícem nových začátků – máte možnost vytvořit něco významného pro svět. Hlavní je jednat a nepřestávat se snažit.\n(Investujte svou energii do projektů, které mají potenciál růstu a inovace.)\nOBLAST VZTAHŮ: 💞\nPomáhejte ostatním, ale nezapomínejte ani na sebe. Milujte sebe a věnujte si dostatek zdrojů, abyste zůstali v rovnováze.\n(Když se budete sami o sebe dostatečně starat, budete schopni pomoci i ostatním naplno.)\nOBLAST ZDRAVÍ: 🏥\nVáš zdravotní stav se může zhoršit – můžete pocítit touhu se stáhnout do sebe a trávit čas osamoceně. Nezapomínejte, že jste zodpovědní za své zdraví, a proto věnujte čas duchovním praktikám, meditacím, sportu, józe či masážím.\n(Péče o tělo i duši je klíčová pro udržení celkové vitality a rovnováhy.)","3":"ČÍSLO MĚSÍCE — 12\nVarianta 3.\nVAŠE ČÍSLO MĚSÍCE — 12! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu 🙌✨:\nPocítíte podporu od blízkých i od cizích osob. Bude to období, kdy objevíte sami sebe a objeví se nové perspektivy.\n(Tento měsíc Vám přinese vnitřní posílení a pocit naplnění, který ovlivní i Vaše další kroky.)\nExistuje riziko, že se Vaše vztahy s okolím či s milovanou osobou mohou zkomplikovat, což může vést k rozpadu vztahu. Blízcí Vás mohou zradit a vyvolat u Vás pocit prázdnoty.\n(Dbejte na komunikaci a budování důvěry, aby se předešlo nežádoucím konfliktům.)\nOBLAST FINANCÍ: 🔥\nVěnujte se tvořivosti a nebojte se dávat ze sebe maximum, abyste dosáhli finančního úspěchu. Pokud máte v plánu nový projekt, neotálejte a jednejte.\n(Tato energie Vám umožní proměnit nápady ve skutečnost, která může přinést i finanční zisk.)\nOBLAST VZTAHŮ: 💞\nVaši blízcí mohou potřebovat pomoc – nenechávejte je bez podpory. Současně je však důležité, abyste nezapomínali na sebe. Milujte sebe a věnujte si své zdroje jako první.\n(Péče o sebe je základem pro schopnost pomáhat ostatním – udržujte zdravou rovnováhu mezi dáváním a přijímáním.)\nOBLAST ZDRAVÍ: 🏥\nBuďte opatrní – dlouhý pobyt o samotě může vést k depresi. Nezapomínejte se věnovat tělesným i hlasovým cvičením, která Vám pomohou udržet vitalitu.\n(Pravidelná péče o své tělo a duši Vám pomůže předcházet negativním stavům a udržet optimální zdraví.)"},"13":{"1":"ČÍSLO MĚSÍCE — 13\nVarianta 1.\nVAŠE ČÍSLO MĚSÍCE — 13! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu 🙌✨:\nTento měsíc budete přitahovat transformace a změny, které přijdou téměř tajemným způsobem. Staré způsoby postupně ustoupí novým, progresivním formám. Nemějte obavy – vše se bude odehrávat hladce a v souladu s přírodou.\n(Připravte se na období osobního růstu a nových začátků, kdy se vše posune k lepšímu.)\nMůže dojít k úplnému zániku Vašich plánů a budete mít pocit, že se Vám svět vymyká kontrole.\n(Přestože se může zdát, že vše se hroutí, je to zároveň příležitost ke znovuobjevení sebe sama.)\nOBLAST FINANCÍ: 🔥\nDovolte si projevit se v oblasti, ke které máte skutečné nadání a kam Vás táhne srdce. Nebojte se dát o sobě vědět, založit podnikání či navázat partnerství.\n(Vaše kreativita a odhodlání Vám mohou otevřít nové finanční obzory.)\nOBLAST VZTAHŮ: 💞\nVztahy vstoupí do nové fáze. Je to ideální doba pro upevnění stávajících svazků a rozšíření společenského okruhu. Pokud zatím nejste ve vztahu, je zde šance potkat svého osudového partnera.\n(Otevřete své srdce novým možnostem a vztahy se mohou stát zdrojem velké radosti.)\nOBLAST ZDRAVÍ: 🏥\nTento měsíc máte možnost zlepšit stav svého zdraví. Doporučuje se provést kompletní zdravotní prohlídku, upravit stravování a dbát na pravidelný spánek. Pamatujte, že Vaše tělo je Vaším chrámem – když se o něj budete pečlivě starat, ono se Vám vrátí v podobě energie a vitality.\n(Věnujte čas péči o sebe, abyste si udrželi sílu pro další životní výzvy.)","2":"ČÍSLO MĚSÍCE — 13\nVarianta 2.\nVAŠE ČÍSLO MĚSÍCE — 13! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu 🙌✨:\nMáte příležitost radikálně změnit svůj život. Následující období rozdělí Váš život na „před“ a „po“. Čeká Vás velký růst a hluboká transformace, kdy se události budou vyvíjet mystickým, avšak příznivým způsobem.\n(Připravte se na období intenzivních změn, které Vám otevřou nové obzory.)\nPokud se budete bránit změnám a budete žít s pocitem, že život odkládáte na později, tento měsíc Vám ukáže, kde je třeba se zbavit starého, byť bolestivě.\n(Někdy je nutné se rozloučit se starým, aby bylo místo pro nové, lepší možnosti.)\nOBLAST FINANCÍ: 🔥\nTento měsíc může přinést výrazný finanční příliv a růst bohatství. Zvyšte svou odbornost, investujte do vlastního rozvoje a nebojte se riskovat – to vše Vám přinese ještě lepší výsledky.\n(Finanční úspěch přichází k těm, kteří se nebojí vyjít ze své komfortní zóny.)\nOBLAST VZTAHŮ: 💞\nVyhněte se konfliktům a agresivitě. Vneste do svých vztahů něco nového – to pomůže posílit Vaše svazky. Pokud zatím nejste ve vztahu, je tu šance na osudové setkání.\n(Klidná a otevřená komunikace Vám pomůže budovat pevné a harmonické vztahy.)\nOBLAST ZDRAVÍ: 🏥\nMůžete se dočkat pozitivních změn, například objevení dlouho očekávaného těhotenství, zlepšení zdravotního stavu nebo úspěšného shození přebytečných kilogramů. Nezapomeňte však na rovnováhu mezi prací a odpočinkem, aby nedošlo k přetížení.\n(Péče o tělo a duši je klíčová – udržujte rovnováhu a naslouchejte svému organismu.)","3":"ČÍSLO MĚSÍCE — 13\nVarianta 3.\nVAŠE ČÍSLO MĚSÍCE — 13! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu 🙌✨:\nTento měsíc Vám přinese nové možnosti, pokud se dokážete zbavit minulosti a otevřete se novým příležitostem. Nebojte se změn, aktivně je podpořte a začněte realizovat plány, které máte dlouho v hlavě.\n(Uvolněte se a nechte prostor pro nové začátky, které Vás mohou posunout vpřed.)\nMohou Vás potkat bolestivé změny – ztráty, stagnace, zdravotní problémy a nedostatek financí.\nOBLAST FINANCÍ: 🔥\nOdvažte se vstoupit do nového prostředí. Uvolněte si cestu k realizaci snů tím, že investujete větší částku do svého cíle. Přijímejte nabídky na partnerství a nové projekty – to Vám přinese finanční růst.\n(Investice do sebe a svých projektů se Vám mohou vrátit mnohonásobně.)\nOBLAST VZTAHŮ: 💞\nOtevřete se změnám a nepodléhejte emocím při rozhodování. Udržujte vše pod kontrolou a nechte své vztahy přirozeně růst. Pokud zatím nejste ve vztahu, je to ideální čas na změnu a možné setkání s osudovou osobou.\n(Vztahy se rozvíjejí, když jim věnujeme dostatek pozornosti a péče – otevřete své srdce novým možnostem.)\nOBLAST ZDRAVÍ: 🏥\nDávejte pozor na své tělesné i duševní zdraví. Pravidelná preventivní vyšetření a dostatek odpočinku Vám pomohou předejít přetížení. Věnujte se tělesným i hlasovým cvičením, abyste udrželi rovnováhu mezi prací a regenerací.\n(Péče o Vaše zdraví je investicí do budoucnosti – naslouchejte signálům svého těla a nezanedbávejte odpočinek.)"},"14":{"1":"ČÍSLO MĚSÍCE — 14\nVarianta 1.\nVAŠE ČÍSLO MĚSÍCE — 14! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu: 🙌✨\nTento měsíc proběhne přesně tak, jak jste plánovali. Všechno se Vám podaří bez námahy. Čeká Vás harmonie, klid a duševní pohoda. Může se dokonce objevit něco navíc, co obohatí Váš život a přinese nové inspirace.\nMůže se Vám zdát, že něco chybí. Ať už se do Vašeho života dostane cokoli – vždy budete mít pocit, že mohlo být lépe. Učte se moudrosti a střídmosti, abyste dokázali překonat tyto drobné nedostatky.\nOBLAST FINANCÍ: 🔥\nPracujte na překonání chamtivosti a fixace na materiální hodnoty. Jinak se nemusí objevit stabilní finanční tok, který by Vám zajistil pohodlí.\nOBLAST VZTAHŮ: 💞\nUčte se naslouchat a hledat kompromisy, a také být ochotni dělat ústupky ve vztazích. Nedovolte, aby Vás ovládaly emocionální výkyvy nebo agrese – jinak se můžete často setkat s konflikty, které Vám mohou zkazit radost ze společných chvil.\nOBLAST ZDRAVÍ: 🏥\nNavštivte lékaře a nechte se komplexně vyšetřit. Existuje riziko onemocnění, která se těžko diagnostikují, a proto je prevence klíčová.","2":"ČÍSLO MĚSÍCE — 14\nVarianta 2.\nVAŠE ČÍSLO MĚSÍCE — 14! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu: 🙌✨\nPřed Vámi se otevřou nové cesty. Můžete získat vše, co si zasloužíte. Váš anděl strážný Vás bude zvlášť ochraňovat a posílat Vám pozitivní energii. Věřte, že tento měsíc přinese mnoho radostných překvapení, která obohatí Váš každodenní život.\nMůžete se nechat uvěznit minulostí a přemítat nad tím, co bylo. Nastal čas pustit vše, co Vám již neslouží, a otevřít se novým možnostem a pozitivním změnám.\nOBLAST FINANCÍ: 🔥\nExistuje šance na kariérní růst a mírné zvýšení příjmu, což by mělo podpořit Vaši finanční stabilitu.\nOBLAST VZTAHŮ: 💞\nMožná se Vám naskytne příležitost navázat nová přátelství, rozvinout dlouhodobé vztahy nebo dosáhnout plného porozumění se svým partnerem.\nOBLAST ZDRAVÍ: 🏥\nZaměřte se na vyváženou stravu, očistu organismu a dodržování pitného režimu – vše je to důležité pro udržení dobrého zdravotního stavu.","3":"ČÍSLO MĚSÍCE — 14\nVarianta 3.\nVAŠE ČÍSLO MĚSÍCE — 14! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu: 🙌✨\nNehánějte se za penězi. Uvědomte si, jak je důležitá rovnováha mezi duchovním a materiálním životem. Přijměte všechny životní situace, a tím se Vám otevře zcela nová životní cesta, plná překvapení a nových začátků. Buďte otevřeni změnám a nechte svou intuici vést Vás k lepším zítřkům.\nMěsíc může být poznamenán konflikty, pokud nebudete schopni efektivně kontrolovat své emoce. Udržujte vnitřní klid a vyhýbejte se zbytečným hádkám.\nOBLAST FINANCÍ: 🔥\nOčekávejte plynulý růst financí a stabilitu na pracovišti. Může se však jednat o období, kdy budete postupovat pomalu po kariérním žebříčku – trpělivost je zde klíčová.\nOBLAST VZTAHŮ: 💞\nZměňte svůj postoj k ostatním i k sobě k lepšímu. Možná potkáte svou pravou lásku, nebo pokud již jste ve vztahu, stane se on/ona ještě harmoničtější. Vztahy se mohou dále prohlubovat, pokud budete věnovat pozornost partnerovým potřebám.\nOBLAST ZDRAVÍ: 🏥\nMeditujte pro zlepšení fyzického i emocionálního stavu. Vzdávejte se škodlivých návyků a věnujte pozornost správné výživě, aby se Vám dařilo co nejlépe."},"15":{"1":"ČÍSLO MĚSÍCE — 15\nVarianta 1.\nVAŠE ČÍSLO MĚSÍCE — 15! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu: 🙌✨\nČeká Vás spousta darů od osudu. Například kvalitní vztahy, povýšení v práci, vyšší společenský status, sláva a finanční perspektivy. Tento měsíc bude navíc velmi výrazný a vášnivý i v osobním životě – připravte se na dny plné energie a radosti!\nUdálosti v negativním projevu:\nMůžete se setkat s komplikacemi, jako je milostný trojúhelník, nedostatek tepla ve vztazích, žárlivost, manipulace, pokušení a závislosti. Každá událost se může proměnit ve zkoušku, proto je důležité odolávat pokušením a žít čestným životem.\nOBLAST FINANCÍ: 🔥\nNyní je ten správný okamžik, abyste ukázali, co ve Vás je. Úspěch v jakékoli oblasti – ať už jde o status, slávu nebo popularitu – je na Vaší straně. Nebojte se projevit své ambice!\nOBLAST VZTAHŮ: 💞\nToto je teplé a romantické období ve Vašich vztazích. Pokud máte milovanou osobu, pečujte o ni a berte ohled na její přání. Vyhněte se hádkám a budujte harmonii, která posílí vzájemné pouto.\nOBLAST ZDRAVÍ: 🏥\nZávislosti, škodlivé návyky a nesprávný životní styl mohou ohrozit Vaše zdraví. Zaměřte se na zdravý životní styl a podnikněte kroky k lepšímu fyzickému i duševnímu stavu.","2":"ČÍSLO MĚSÍCE — 15\nVarianta 2.\nVAŠE ČÍSLO MĚSÍCE — 15! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu: 🙌✨\nTento měsíc bude věnován duchovnímu rozvoji skrze práci na sobě. Překonáte své slabosti a pokušení, což Vám pomůže vystoupat na novou úroveň. Duchovní růst Vás posílí a otevře Vám cestu k novým možnostem.\nUdálosti v negativním projevu:\nJe důležité si uvědomit nezbytnost duchovního růstu a aktivně na něm pracovat. I když se mohou objevit překážky, Vaše odhodlanost Vám pomůže je překonat.\nOBLAST FINANCÍ: 🔥\nSkvělá doba pro větší nákupy a uzavírání důležitých obchodů. Peníze budou přicházet snadno, ale pamatujte, abyste nepodléhali pokušením a zůstali na správné cestě.\nOBLAST VZTAHŮ: 💞\nTěšit se můžete na hravou atmosféru ve vztazích, flirt a vášeň. Přesto buďte opatrní, aby nedošlo k nedostatku tepla nebo zbytečným pokušením, které by mohly narušit harmonii mezi Vámi a Vaším partnerem.\nOBLAST ZDRAVÍ: 🏥\nExistuje riziko zhoršení zdravotního stavu kvůli nezdravému životnímu stylu a závislostem. Dávejte si pozor a pracujte na vyvážené rutině, která podpoří Vaše zdraví a vitalitu.","3":"ČÍSLO MĚSÍCE — 15\nVarianta 3.\nVAŠE ČÍSLO MĚSÍCE — 15! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu: 🙌✨\nČeká Vás úspěch v podnikání, tvořivosti a vědecké činnosti. Měsíc bude příznivý pro zbavení se závislostí a intenzivní práci na sobě. Přijetím změn a seberozvojem se Vám otevřou nové cesty ke splnění Vašich snů.\nUdálosti v negativním projevu:\nTento měsíc může přinést zkoušky a problémy, včetně finančních potíží a skrytého nepřátelství. Buďte ostražití a připravení čelit výzvám, aniž byste nechali negativní energii ovlivnit Vaše rozhodování.\nOBLAST FINANCÍ: 🔥\nÚspěch je možný, pokud budete pečlivě kontrolovat své finance a nenecháte se svést pokušením. V opačném případě by se mohly objevit problémy s půjčkami a úvěry. Důvěřujte svým schopnostem a jednejte s rozvahou.\nOBLAST VZTAHŮ: 💞\nMěsíc bude plný emocí a vášně. Můžete zažít intenzivní flirty, nové známosti a občas i milostné trojúhelníky. Snažte se však vyhýbat pokušením, která by mohla ohrozit Vaši stávající harmonii.\nOBLAST ZDRAVÍ: 🏥\nPracujte na rozvoji své sexuality a celkově se starejte o zdravý životní styl. Vyhýbejte se škodlivým návykům a závislostem, abyste se cítili co nejlépe jak fyzicky, tak duševně. Přijměte aktivní přístup k péči o své zdraví a nechte pozitivní změny působit na Váš život."},"16":{"1":"ČÍSLO MĚSÍCE — 16\nVarianta 1.\nVAŠE ČÍSLO MĚSÍCE — 16! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu: 🙌✨\nTento měsíc je příznivý pro koupi nemovitosti nebo zahájení stavby. Také Vás může čekat štěstí v podnikatelských záležitostech, povýšení v kariéře, rozvoj podnikání, zničení iluzí, změna hodnot, růst ve spirituálním poznání sebe sama, stěhování, cestování, usmíření ve vztazích či obnovení starých spojenectví. Mějte otevřenou mysl a nechte se překvapit pozitivními změnami!\nMohou nastat ztráty peněz, zničení podnikání či kariéry, rozvod, rozchody a hádky. Mohou se také objevit neúspěšné operace, nehody či neočekávané negativní změny, na které nebudete mít vliv. Dojde k úplné obnově všeho, což může přinést určité emocionální zkoušky.\nOBLAST FINANCÍ: 🔥\nJe důležité přinést do svých projektů a práce něco nového. Stavte vše pečlivě „po kostičkách“, investujte do svého rozvoje a nedovolte, aby se vše rozpadlo. Pokud budete postupovat systematicky, vše se Vám vyvine velmi příznivě 🙏🏻\nOBLAST VZTAHŮ: 💞\nPokud jste ve vztahu, snažte se ho nenarušovat svými emocemi, jinak by mohly nastat nepříjemné následky. Nevzdávejte se na půli cesty a naučte se efektivně komunikovat se svým partnerem 🙌🏻\nPokud zatím nejste ve vztahu, věnujte pozornost těm, kdo Vám projevují zájem: komunikujte, choďte na rande a nechte věci přirozeně se rozvíjet.\nOBLAST ZDRAVÍ: 🏥\nTento měsíc je ideální čas vyrazit do posilovny, podstoupit komplexní vyšetření a důkladně dbát na své zdraví. Snažte se omezit konzumaci sladkostí a buďte obzvláště opatrní na silnicích 🙏🏻","2":"ČÍSLO MĚSÍCE — 16\nVarianta 2.\nVAŠE ČÍSLO MĚSÍCE — 16! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu: 🙌✨\nTento měsíc je velmi vhodný pro koupi nemovitosti nebo zahájení stavby. Čeká Vás úspěch v podnikatelských záležitostech a kariérní růst, úspěšný rozvoj podnikání, osobní růst, duchovní rozvoj, cestování, stěhování a usmíření ve vztazích. Využijte tento čas k pozitivním změnám a novým začátkům!\nMohou nastat ztráty peněz, podnikání či kariéry, rozvod, rozchody a hádky. Navíc hrozí emocionální vyčerpání, neúspěšné operace, nehody a další negativní změny, které mohou být náročné na zvládnutí.\nOBLAST FINANCÍ: 🔥\nInvestujte peníze do svého rozvoje, vylepšujte a rozvíjejte své projekty a práci – to Vám pomůže vytvořit příznivé podmínky pro úspěch 🔥\nOBLAST VZTAHŮ: 💞\nNedovolte, aby nadměrné projevování emocí narušilo Vaše vztahy. Učte se komunikovat se svým partnerem tak, aby Vaše pouto bylo stále silnější 🙏🏻\nOBLAST ZDRAVÍ: 🏥\nVěnujte se pravidelnému sportu, dbejte na své zdraví, snižte konzumaci sladkostí a buďte obezřetní na silnicích 🙌🏻","3":"ČÍSLO MĚSÍCE — 16\nVarianta 3.\nVAŠE ČÍSLO MĚSÍCE — 16! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu: 🙌✨\nToto období je velmi vhodné pro koupi bytu či domu nebo zahájení jakékoli stavby. Navíc je příznivé pro dosažení úspěchu v kariéře, rozvoj podnikání, osobní i duchovní růst, cestování, stěhování a urovnání vztahů. Využijte energii tohoto období k posunu vpřed a ke splnění svých snů!\nMějte na paměti, že mohou nastat ztráty peněz, neúspěchy v podnikání či kariéře, rozvody, rozchody, konflikty a emocionální vyčerpání. Mohou se také objevit negativní změny, které bude těžké emocionálně zvládnout.\nOBLAST FINANCÍ: 🔥\nInvestujte peníze a čas do svého rozvoje, vylepšujte své projekty a práci a nedovolte jejich zničení – tím si otevřete cestu k očekávanému úspěchu.\nOBLAST VZTAHŮ: 💞\nNaučte se efektivně komunikovat se svou milovanou osobou – to je zárukou zdravých a harmonických vztahů 🙌🏻\nPokud zatím nejste ve vztahu, ale někdo projevuje zájem, buďte opatrní. Začněte nejprve jen komunikovat a nenechte se unést předčasnými očekáváními.\nOBLAST ZDRAVÍ: 🏥\nVěnujte se pravidelnému sportu, podstupte kompletní zdravotní prohlídku a začněte aktivně posilovat své zdraví. Buďte také obzvláště opatrní na silnicích – hrozí riziko nehod."},"17":{"1":"ČÍSLO MĚSÍCE — 17\nVarianta 1.\nVAŠE ČÍSLO MĚSÍCE — 17! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu: 🙌✨\nV tomto měsíci Vás čeká úspěch ve Vaší oblíbené činnosti. Navíc je to nádherné období pro Váš tvůrčí a duchovní rozvoj. Všímejte si více všech znamení osudu a nápověd Vesmíru. Mnohá Vaše přání se mohou velmi rychle splnit.\nMohou nastat zhroucení nadějí a plánů, stejně jako krize v tvorbě, v individuálním rozvoji, pesimistická nálada, nedostatek energie, lenost, apatie a ztráta vnitřních orientačních bodů: cílů a motivace.\nOBLAST FINANCÍ: 🔥\nJe to nádherné období, abyste začal(a) vydělávat na své oblíbené činnosti. Koníček se může stát Vaší profesí, skrze kterou dosáhnete slávy.\nŠtěstí Vás bude doprovázet v podnikání, pokud se zaměříte na Vaše jedinečné netradiční nápady. Buďte odvážnější a projevte se!\nOBLAST VZTAHŮ: 💞\nToto období pro vztahy je časem naděje a radosti. Budujte pevný vztah plný důvěry se svým partnerem a přáteli. Určitě věnujte maximum pozornosti své druhé polovině. Trávte více času spolu a uspořádejte si neobvyklá rande.\nPokud jste zatím sám/sama, jsou možná nová romantická seznámení.\nOBLAST ZDRAVÍ: 🏥\nV tomto měsíci Vás čeká zlepšení zdraví, stav radosti, vnitřní síly, spousta energie a inspirace. Zachovejte si pozitivní přístup a nepřetěžujte se.\nVěnujte čas meditacím a praktikám, abyste byl(a) v klidném rozpoložení. A pokud máte sklony k alergiím — buďte obzvlášť opatrný/á.","2":"ČÍSLO MĚSÍCE — 17\nVarianta 2.\nVAŠE ČÍSLO MĚSÍCE — 17! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu: 🙌✨\nPřišel čas zazářit a projevit se! Pokud jste dlouho snili o tom, že se dostanete na novou úroveň, nepromeškejte toto období!\nTento měsíc je nádherný pro jakékoli tvůrčí projevy. Pamatujte: štěstí je na Vaší straně.\nVěnujte čas své oblíbené činnosti: existuje velká pravděpodobnost, že pokud vynaložíte úsilí a využijete své kreativní vidění, Váš koníček se může proměnit v profesi. A pokud jste již profesionál/ka ve své oblasti, je čas rozšířit svůj záběr.\nTaké je to nádherné období pro pořádání workshopů, akcí, veřejných vystoupení, spoluprací se známými osobnostmi. Hlavní je — nepochybujte a věřte si!\nMůže dojít k blokování Vašeho tvůrčího potenciálu, neúspěchům v dosažení uznání, ztrátě inspirace, nedostatku podpory od přátel a blízkých.\nOBLAST FINANCÍ: 🔥\nV tomto měsíci Vás čeká podpora a pomoc v různých formách. Například nečekané dary osudu, nové možnosti a perspektivy postupu po kariérním žebříčku. Vaše úsilí bude odměněno. Rozvíjejte své talenty, pracujte na sobě a promyslete, jak můžete zpeněžit své znalosti a koníčky.\nOBLAST VZTAHŮ: 💞\nVe vztazích nastává období radosti a romantiky. Je důležité posilovat vztahy plné důvěry se svým partnerem, přáteli a blízkými.\nVěnujte více pozornosti své druhé polovině, trávte více času spolu a veďte upřímné rozhovory ze srdce. Pokud nejste ve vztahu — jsou možná nová romantická seznámení.\nOBLAST ZDRAVÍ: 🏥\nV tomto měsíci se Vaše zdraví zlepší, stejně jako nálada a energie. Získáte spoustu inspirace a zdrojů.\nBuďte aktivnější, ale nepřetěžujte se prací. Potřebujete si uspořádat svůj rozvrh tak, aby byl čas na relaxaci, odpočinek a cestování. Mějte na paměti: je důležité se uvolnit jak fyzicky, tak psychicky.\nA ještě, pokud máte alergii nebo intoleranci na určité potraviny — buďte v tomto měsíci opatrnější.","3":"ČÍSLO MĚSÍCE — 17\nVarianta 3.\nVAŠE ČÍSLO MĚSÍCE — 17! PŘEČTĚTE SI SVOU PROGNÓZU:\nUdálosti v pozitivním projevu: 🙌✨\nPro Vás je tento měsíc nádherný! Mohou se objevit štěstí, spousta úspěchů, splnění přání, úspěch ve Vaší tvůrčí realizaci, veřejná vystoupení. A ještě — vnitřní harmonie a prosperita.\nPlány se mohou rozpadnout, naděje se zhroutit, neúspěchy — to všechno se může objevit v tomto měsíci. Nebude podpora od přátel, tvůrčí inspirace, a místo toho se setkáte s podvodem, zradou, leností, apatií a nedostatkem energie.\nOBLAST FINANCÍ: 🔥\nJe velmi důležitá čestnost nejen k ostatním, ale i k sobě samému. Arogantní chování, chladnost a odstup od ostatních, odmítání pomoci — to všechno může vést ke zhroucení. V žádném případě se nesmíte věnovat plagiátorství. Bylo by skvělé, kdybyste šli na tvůrčí kurzy.\nOBLAST VZTAHŮ: 💞\nV osobním životě mohou nastat nové vztahy, romantika. Toto je období plné naděje a radosti.\nPokud jste ve vztahu, důvěra mezi Vámi a Vaším partnerem poroste. Přemýšlejte, jak vztah obohatit: například můžete jet na výlet nebo jít na koncert.\nOBLAST ZDRAVÍ: 🏥\nJe to velmi příznivé období pro obnovu energie. Snažte se myslet pozitivně, věnujte se více tvořivosti a odpočinku.\nA velmi důležité: snažte se omezit potraviny, které způsobují alergii."},"18":{"1":"ČÍSLO MĚSÍCE — 18\nVarianta 1.\nVAŠE ČÍSLO MĚSÍCE — 18! PŘEČTĚTE SI SVOU PROGNÓZU\nUdálosti v pozitivním projevu 🙌✨:\nV tomto měsíci Vás mohou čekat nová setkání, založení rodiny, romantické vztahy a rande. Také Vás čekají dobré vztahy s rodiči a jejich podpora. Budete schopni si uvědomit své chyby, zbavit se iluzí a strachů. Mnoho Vašich myšlenek se promění ve skutečnost a sny Vám poskytnou mnoho důležitých vodítek. Tento proces Vám může otevřít nové obzory a dodat sílu do budoucích kroků.\nNejsou vyloučeny zrady těch nejbližších, konflikty s rodiči. Rovněž se mohou objevit pomluvy, intriky, klevety, podvody okolí a nebezpečí při cestování k vodě či v souvislosti se zvířaty. Tajemství, která byla dosud skrytá, se mohou odhalit a ve snech se Vám mohou zjevovat negativní obrazy. Buďte opatrní a všímejte si varovných signálů, abyste se vyhnuli zbytečným komplikacím.\nOBLAST FINANCÍ: 🔥\nOdstraňte všechny přítomné strachy, neboť Vám mohou jen překážet. Směle kráčejte vstříc stanoveným cílům! Ponořte se do spirituality, esoteriky a věnujte se kreativitě. Vaše práce by Vám měla přinášet radost a uspokojení. Pokud však pracujete pouze z nátlaku – přehodnoťte své zaměření a hledejte cestu, která Vás bude skutečně naplňovat.\nOBLAST VZTAHŮ: 💞\nNeseďte doma, vydejte se na rande! Není vyloučeno setkání s dlouho očekávaným partnerem, což může vést k založení rodiny, kde budete žít pohodlně, v blahobytu a útulně. Tento měsíc může přinést pocit harmonického propojení, které obohatí Váš osobní život.\nOBLAST ZDRAVÍ: 🏥\nToto je ideální doba, abyste se začali skutečně starat o své zdraví. Doporučujeme absolvovat kompletní lékařskou prohlídku a v případě jakýchkoli potíží se neváhejte obrátit na odborného lékaře. V tomto měsíci může dojít také k početí či narození dítěte. Rovněž je velmi důležité zbavit se negativních myšlenek a strachů a neskrývat se před ostatními lidmi. Vstupte do světa spirituality, která je zdrojem Vaší energie a zdraví.","2":"ČÍSLO MĚSÍCE — 18\nVarianta 2.\nVAŠE ČÍSLO MĚSÍCE — 18! PŘEČTĚTE SI SVOU PROGNÓZU\nUdálosti v pozitivním projevu 🙌✨:\nMůžete pocítit zvýšenou citlivost a emocionálnost – tyto vlastnosti Vám pomohou v kreativním vyjádření a podnítí vnitřní práci na sobě. Rozvíjejte pozitivní myšlení a vizualizujte si pouze příznivé okamžiky. Učte se důvěřovat lidem kolem Vás a nezavírejte se před novými kontakty. Seznamování a nové přátelské vztahy mohou přinést cenné zkušenosti. Může se také projevit Vaše touha po tajných znalostech a ve snech se Vám mohou objevit důležité nápovědy. Tato energie Vám může otevřít nové cesty a možnosti.\nMohou se objevit milostné a obchodní trojúhelníky, románky, podvody, nevěry, pokrytecké vztahy, iluze a nevysvětlitelné či nepromyšlené činy. Také se může zvýšit množství strachů, touha se uzavřít do sebe a vyhýbat se lidem, což povede k nervozitě a nejistotě ve vztazích. V tomto období je vhodné nečinit důležitá rozhodnutí, aby nedošlo k nevratným následkům. Doporučujeme být opatrní a zachovat chladnou hlavu.\nOBLAST FINANCÍ: 🔥\nVeďte své podnikání legálně, dodržujte zákony a řádně hraďte daně! Nejsou vyloučeni tajní nepřátelé a skrytá nebezpečí, která mohou ohrozit Vaše finance. Sledujte svá slova i činy a pokuste se zbavit všech možných obav. Neklamejte sebe ani ostatní a držte se své pravé cesty, abyste dosáhli svých cílů. Vaše čestnost a integrita Vám pomohou překonat případné překážky.\nOBLAST VZTAHŮ: 💞\nPokud jste zatím sami, vydejte se na rande – existuje šance, že potkáte svou druhou polovičku. Pokud již máte partnera, vydejte se společně na procházku, otevřeně si promluvte a nechte se unést romantikou večera. Váš společný čas může přinést novou sílu a radost do Vašeho vztahu.\nOBLAST ZDRAVÍ: 🏥\nVěnujte zvýšenou pozornost svému zdraví a doporučujeme Vám absolvovat kompletní lékařskou prohlídku. Dbejte také na změny nálad, vyhýbejte se depresivním stavům a nadměrné nervozitě. Pokuste se zpestřit svůj život a načerpat novou energii, kterou můžete směřovat ke splnění svých cílů. Péče o zdraví je klíčová pro úspěch ve všech oblastech Vašeho života.","3":"ČÍSLO MĚSÍCE — 18\nVarianta 3.\nVAŠE ČÍSLO MĚSÍCE — 18! PŘEČTĚTE SI SVOU PROGNÓZU\nUdálosti v pozitivním projevu 🙌✨:\nMohou nastat vyjasnění vztahů s kolegy a odhalení nepřátel, což Vám umožní čelit komplikacím na pracovišti. Velmi vhodné je v tomto měsíci pracovat s psychologem, což Vám pomůže dosáhnout nové úrovně osobního rozvoje. Také se může objevit silná touha věnovat se činnostem, které přinášejí dobro a světlo, a tuto energii můžete nasměrovat na pomoc ostatním. Uvědomte si sílu svých myšlenek a naučte se je správně řídit. Neklamte sebe ani ostatní a otevřete se světu. Tento pozitivní přístup Vám může přinést nečekané příležitosti a nové začátky.\nMůžete se setkat s nepříznivými životními podmínkami, podvodnými schématy, intrikami či zradou, zejména ze strany žen. Může dojít k utlumení Vaší intuice a nárůstu úzkosti. Také se mohou objevit zvláštní nabídky, které je třeba pečlivě zvážit. Buďte ostražití a naslouchejte svému vnitřnímu hlasu, aby Vás případné nástrahy nezaskočily.\nOBLAST FINANCÍ: 🔥\nHlavní lekcí tohoto měsíce je, abyste ani na okamžik nepociťovali strach či se nechali klamat sami sebou. Mějte pouze pozitivní záměr a věnujte čas své kreativitě, která Vám pomůže načerpat novou energii – a energie jsou přece peníze! Neškodte ostatním, vyhýbejte se lžím a pastím a držte se svého jasně stanoveného plánu. Vaše pozitivní myšlení Vám pomůže udržet finanční stabilitu a dosáhnout úspěchu.\nOBLAST VZTAHŮ: 💞\nUčte se budovat harmonické vztahy se svým partnerem – snažte se ho nejen slyšet, ale mu i skutečně naslouchat, a vždy k němu přistupujte s pochopením a důvěrou. Pokud zatím partnera nemáte, užívejte si všech pozitivních aspektů, které se ve Vašem životě dějí, a naplňujte si svá přání. Pracujte na svých slabých stránkách a proměňte je v přednosti. Váš osobní růst je klíčem k harmonii ve vztazích.\nOBLAST ZDRAVÍ: 🏥\nPokud trpíte strachy či fóbiemi, pokuste se jich zbavit, protože mohou negativně ovlivnit Vaše zdraví. Pokud máte děti, věnujte zvýšenou pozornost jejich zdravotnímu stavu. V tomto měsíci není vyloučeno ani početí dítěte (za předpokladu, že energie se vyvíjí pozitivně). Snažte se udržet klid, vyhýbejte se přetížení a nevyčerpávejte svůj organismus. Je velmi důležité rozvíjet pouze pozitivní myšlení. Péče o sebe a své blízké je nyní na prvním místě, proto věnujte zdraví patřičnou pozornost."},"19":{"1":"ČÍSLO MĚSÍCE — 19\nVarianta 1.\nVAŠE ČÍSLO MĚSÍCE — 19! PŘEČTĚTE SI SVOU PROGNÓZU\nUdálosti v pozitivním projevu 🙌✨:\nMožné je zlepšení vztahů s blízkými, formování rodinných tradic a častá rodinná setkání. Dále můžete zaznamenat úspěch v pracovním životě, rodinné harmonii, dosažení stanovených cílů, šťastné manželství, stabilitu a radost z výchovy dětí. Mohou se objevit nové nápady, příležitost k tvůrčímu sebevyjádření, společenské uznání, úspěch v podnikání a podpora od okolí. Tento měsíc je rovněž příležitostí k osobnímu růstu a obohacení Vašeho života o nové zážitky, které mohou inspirovat další směr Vašeho rozvoje.\nMohou nastat konflikty a nedorozumění s příbuznými, problémy s reputací, finanční obtíže a ztráty. Kromě toho hrozí emocionální vyhoření, neschopnost se realizovat, problémy v osobním životě a při výchově dětí, rozpad rodiny, rozvod či potíže s početím dětí. Je důležité být ostražitý, aby Vás negativní energie neovlivnila příliš silně a abyste si dokázali udržet nadhled i v náročnějších chvílích.\nOBLAST FINANCÍ: 🔥\nTento měsíc je ideální pro nové nápady, projekty, zakládání vlastního podnikání a uzavírání obchodních smluv. Energie bude proudit naplno, což může vést k překonání období stagnace. Pokud dojde k neúspěchu, nevzdávejte se – úspěch se brzy obrátí ve Váš prospěch. Hlavní je pracovat na svých emocích, vyjadřovat je vhodným způsobem a vyvarovat se impulzivních výbuchů, které by mohly narušit Váš další postup.\nOBLAST VZTAHŮ: 💞\nV tomto období může dojít k posílení vztahu s partnerem a přechodu na novou úroveň vzájemného porozumění. Nezavírejte se před komunikací s ostatními, navštěvujte rodinu a setkávejte se s přáteli – to Vám dodá další energii a pozitivní impulzy. Všechny příležitosti k setkání přijímejte s otevřeným srdcem a pokud jste dlouho uvažovali o rozšíření rodiny, nyní může nastat ten pravý okamžik pro přirozený rozvoj a posílení rodinných vazeb.\nOBLAST ZDRAVÍ: 🏥\nDbejte na to, abyste se nepřehřívali na slunci a vyvarovali se úpalů a spálení. Sledujte své emocionální rozpoložení a předcházejte přetížení – to Vás ochrání před vyhořením a vyčerpáním organismu. Doporučuje se pravidelně věnovat pozornost vlastnímu zdraví a případně absolvovat preventivní prohlídku, abyste předešli nežádoucím komplikacím.","2":"ČÍSLO MĚSÍCE — 19\nVarianta 2.\nVAŠE ČÍSLO MĚSÍCE — 19! PŘEČTĚTE SI SVOU PROGNÓZU\nUdálosti v pozitivním projevu 🙌✨:\nMohou se projevit dobré vztahy s příbuznými, posílení rodinných vazeb, zavedení rodinných tradic a časté rodinné oslavy. Dále očekávejte úspěchy v kariéře, práci i osobním životě. Šťastné manželství, pevné rodinné pouto, narození dítěte a úspěšná výchova malého potomka jsou na obzoru. Kromě toho můžete obdržet inspiraci v podobě nových nápadů, možnost sebevyjádření prostřednictvím kreativity, dosažení cílů, společenské uznání a podporu v podnikání, což Vám dodá sebevědomí i energii.\nHrozí hádky a rozpory s blízkými, problémy s reputací, finanční těžkosti, ztráta podnikání a emocionální vyčerpání. Může dojít také k problémům s dětmi, roztržkám v rodině, rozvodu či komplikacím na dálku, stejně jako k obtížím s početím a výchovou dětí. Nedostatek jasných cílů a plánů může ztížit schopnost si život užívat, a proto je třeba věnovat zvýšenou pozornost udržení rovnováhy a zdravého přístupu ke všem životním oblastem.\nOBLAST FINANCÍ: 🔥\nRozjíždějte nové projekty – úspěch bude na Vaší straně. Uzavírejte výhodné smlouvy, implementujte nové myšlenky a řiďte se přáními svých zákazníků či partnerů. Tento měsíc může být finančně velmi příznivý, pokud zůstanete otevření novým příležitostem a budete jednat s optimizmem. Nezapomeňte ovládat své emoce, vyhýbat se impulzivním rozhodnutím a zbytečné aroganci, což Vám pomůže udržet si kontrolu nad situací.\nOBLAST VZTAHŮ: 💞\nNeizolujte se od lidí – trávení času s rodinou a přáteli Vám dodá nezbytnou energii a povzbudí Vašeho ducha. Věnujte zvláštní pozornost svému partnerovi – právě tento měsíc může přinést zlepšení vzájemných vztahů, případně vstup do manželství, početí nebo narození dítěte. Pokud jste zatím sami, může se objevit osudové setkání. Buďte otevření novým kontaktům a nebojte se investovat čas do budování kvalitních mezilidských vztahů.\nOBLAST ZDRAVÍ: 🏥\nMějte na paměti, že dlouhodobý pobyt na slunci může být nebezpečný a může vést k popáleninám nebo tepelným úrazům. Vyhněte se nadměrnému pracovnímu nasazení a dbejte na své emocionální zdraví, abyste se vyhnuli vyhoření. Je důležité si pravidelně odpočinout a neustále dbát o harmonii mezi tělem a duší.","3":"ČÍSLO MĚSÍCE — 19\nVarianta 3.\nVAŠE ČÍSLO MĚSÍCE — 19! PŘEČTĚTE SI SVOU PROGNÓZU\nUdálosti v pozitivním projevu 🙌✨:\nTento měsíc je zaměřen na rozvoj inovativních myšlenek, tvůrčí sebevyjádření, dosažení stanovených cílů, společenské uznání, úspěch a podporu v podnikání i pracovním prostředí. Současně se očekává posílení rodinných vazeb, zlepšení vztahů se sourozenci či jinými blízkými, zavedení nových rodinných tradic a pořádání společných oslav. Můžete rovněž očekávat šťastné vztahy, případně uzavření manželství, vzájemnou podporu a možnost početí dítěte. Vaše snaha o harmonii a osobní růst se odrazí v pozitivních změnách ve všech oblastech života.\nPokud budete prožívat měsíc negativně, hrozí absence jasných plánů a cílů, neschopnost si život užívat, konflikty a nedorozumění s příbuznými, problémy s reputací, finanční komplikace, ztráty v podnikání a emocionální vyčerpání. Dále může dojít k narušení rodinných vztahů, rozvodu, problémům na dálku nebo obtížím s početím a výchovou dětí. Proto je klíčové udržovat pozitivní postoj a dovednost konstruktivně řešit případné problémy, abyste se vyhnuli nepříjemným následkům.\nOBLAST FINANCÍ: 🔥\nTento měsíc představuje příznivý čas pro obchodní jednání a postup ve Vaší kariéře. Nebojte se žádat o zvýšení platu či povýšení, pokud cítíte, že Vaše úsilí zasluhuje uznání. Je čas implementovat Vaše inovativní nápady a neodkládat je na později. Pamatujte: síla a tvrdá práce překonají jakékoli překážky. Udržujte optimismus a bohatý vnitřní elán, který Vás bude motivovat ke splnění Vašich cílů, a zároveň kontrolujte své emoce, aby nad Vámi nepřevzaly kontrolu.\nOBLAST VZTAHŮ: 💞\nNeuzavírejte se zcela do sebe ani do práce – nyní je ideální čas na setkání se svou druhou polovičkou. Pokud již máte partnera, věnujte mu více času, vyvarujte se tvrdých slov a hledejte kompromisy, které obohatí Váš vztah a posunou ho na novou úroveň. Navíc je tento měsíc vhodný pro společné cesty do slunečných zemí s rodinou nebo přáteli, takže se nebojte využít příležitostí, které Vám život nabízí.\nOBLAST ZDRAVÍ: 🏥\nSnažte se trávit více času v přírodě či na slunci, avšak vždy s patřičnou opatrností. Pamatujte, že slunce je mocnou silou – nehledejte v něm pouze zdroj tepla, ale buďte si vědomi rizik spojených s přehřátím či popáleninami. Rovněž se vyhýbejte přetěžování organismu prací, neboť Vaše zdraví je nejcennější aktivum, které máte. Doporučuje se pravidelně odpočívat a věnovat se aktivitám, jež napomáhají regeneraci těla i mysli."},"20":{"1":"ČÍSLO MĚSÍCE — 20\nVarianta 1.\nVAŠE ČÍSLO MĚSÍCE — 20! PŘEČTĚTE SI SVOU PROGNÓZU\nUdálosti v pozitivním projevu 🙌✨:\nČekají Vás události spojené s rodinou, jako jsou setkání, svatby, křtiny a narození dítěte. Možná obdržíte nečekanou pomoc, se kterou jste nepočítali, nebo naopak budete tou osobou, která někomu pomůže. Seznámení s novými lidmi slibují perspektivní možnosti a mohou otevřít dveře k novým příležitostem.\nMohou se objevit rodinné problémy, konflikty, nepříjemnosti a neshody. Hrozí také právní komplikace, pokuty, tresty, zpoždění a problémy s dodržením termínů, neplánované zkratky a nutnost spěchat. Kromě toho můžete pocítit touhu po větší svobodě, ovlivňování cizími názory, nedostatek soustředění, zásahy zvenčí, narušení plánů, tlak, nelaskavost či agresivitu v okolí.\nOBLAST FINANCÍ: 🔥\nČeká Vás přechod na další úroveň rozvoje, který může být spojen se změnou zaměstnání nebo oblasti činnosti. Velmi pravděpodobně se v tomto měsíci zúčastníte významného projektu, který posune Vaše profesní vyhlídky kupředu.\nOBLAST VZTAHŮ: 💞\nVyvarujte se konfliktů s členy rodiny. Pokud hledáte partnera, setkání s ním nastane v okamžiku, kdy přijmete sami sebe a pochopíte, co Vám dříve bránilo ve vytváření vztahů. Tento vnitřní posun Vám pomůže posunout Vaše stávající vztahy na novou úroveň, kde dominuje vzájemné porozumění a podpora.\nOBLAST ZDRAVÍ: 🏥\nPravidelné lékařské prohlídky Vám pomohou udržet celkový zdravotní stav a odhalit případné problémy v jejich rané fázi. Dbejte na své fyzické i emocionální zdraví, abyste mohli být stále ve své síle a plně si užívali krásy života.","2":"ČÍSLO MĚSÍCE — 20\nVarianta 2.\nVAŠE ČÍSLO MĚSÍCE — 20! PŘEČTĚTE SI SVOU PROGNÓZU\nUdálosti v pozitivním projevu 🙌✨:\nČeká Vás příjemné trávení času s matkou a dobré vztahy se ženami z Vašeho rodu, které Vám poskytnou potřebnou podporu. Budete mít štěstí v profesích spojených s krásou a zdravím. Je také možné početí a narození dětí, přičemž častěji se může jednat o dívky. Toto období Vám může přinést novou energii a inspiraci k dalšímu osobnímu růstu.\nMohou nastat napjaté vztahy s matkou či dalšími příbuznými. U žen v rodu se může projevit špatné zdraví nebo negativní postoj, což může způsobit narušení Vašich záležitostí. Mohou se objevit také zdravotní komplikace, šířící se fámy či lži ve skupině či rodině, a občasné výtky, které je však třeba umět odpustit a nechat za sebou.\nOBLAST FINANCÍ: 🔥\nV tomto měsíci zažijete vynikající vzájemné porozumění s obchodními partnery, kolegy i nadřízenými. Pocítíte podporu žen ve svých záležitostech – ať už to bude z řad Vašeho rodu, či od někoho, kdo má vyšší postavení (učitel, šéf, matka, babička apod.). Tato podpora Vám může pomoci realizovat Vaše projekty a nápady.\nOBLAST VZTAHŮ: 💞\nDoporučujeme zaměřit se na kvalitu vztahů se všemi, kdo Vás obklopují. Vaši blízcí Vám ukážou, na čem je třeba pracovat, což může vést k hlubším a pevnějším vztahům. Věnujte pozornost jemným signálům a snažte se společně budovat harmonické prostředí, kde se všichni cítí vyslyšeni a oceňováni.\nOBLAST ZDRAVÍ: 🏥\nMožná nastane těhotenství či narození dítěte, přičemž opět může převládat pravděpodobnost dívčího pohlaví. Zaměřte se na své ženské zdraví a také věnujte pozornost zdravotnímu stavu žen ve Vašem rodu – matky, babičky a další blízké. Pravidelná péče a preventivní prohlídky jsou nyní klíčové pro udržení dobrého zdraví.","3":"ČÍSLO MĚSÍCE — 20\nVarianta 3.\nVAŠE ČÍSLO MĚSÍCE — 20! PŘEČTĚTE SI SVOU PROGNÓZU\nUdálosti v pozitivním projevu 🙌✨:\nUvidíte, že Vaše vztahy s blízkými se prohloubí a stanou se vědomějšími. Snažte se trávit s nimi více času a udržovat kvalitní komunikaci. Pokud jste již delší dobu uvažovali o novém zaměření, nyní je ideální volbou oblast krásy nebo zdraví – tam Vás čekají významné úspěchy. Tento měsíc budete úspěšně vyjednávat, rozšiřovat pracovní možnosti a uzavírat záležitosti s pozitivním výsledkem, což Vám dodá sebevědomí a motivaci do další práce.\nMůže se objevit silná únava, nemoc nebo dokonce rozchod s blízkou osobou, což může vést k pocitu izolace. Mohou nastat také nečekané kontroly, výtky či problémy s řešením otázek spojených s úvěry. Kromě toho se mohou znovu objevit staré záležitosti, rodinné konflikty a dokonce i ztráta rodinného podniku, pokud se nebudete dostatečně chránit před negativními vlivy.\nOBLAST FINANCÍ: 🔥\nSpolupráce s partnery, nadřízenými a kolegy bude plynulá a pozitivní. V obchodních záležitostech můžete očekávat pomoc od žen ve Vašem okolí. Doporučuji více naslouchat své intuici, která Vám pomůže při důležitých rozhodnutích a přispěje k Vašemu finančnímu úspěchu.\nOBLAST VZTAHŮ: 💞\nPokud už delší dobu chcete pracovat na svých slabých stránkách, tento měsíc se Vám naskytne taková příležitost. Lidé ve Vašem okolí Vám mohou ukázat Vaše nedostatky, což Vám umožní zjistit, na čem je třeba zapracovat, abyste dosáhli harmonických a vyrovnaných vztahů.\nOBLAST ZDRAVÍ: 🏥\nTento měsíc je příznivý pro početí a narození dítěte. Zároveň buďte obzvlášť pozorní vůči zdravotnímu stavu žen ve Vašem rodu – pečujte o jejich blaho a pohodu. Pravidelný odpočinek a prevence jsou nyní klíčové, abyste si udrželi zdraví a energii potřebnou pro každodenní život."},"21":{"1":"ČÍSLO MĚSÍCE — 21\nVarianta 1.\nVAŠE ČÍSLO MĚSÍCE — 21! PŘEČTĚTE SI SVOU PROGNÓZU\nUdálosti v pozitivním projevu: 🙌✨\nV tomto měsíci jsou možné cesty, služební cesty, stěhování, nová seznámení, neočekávané dárky, rozvoj vlastního projektu, růst a úspěch, početí a narození dítěte, pomoc od podnikavých žen, studium cizích jazyků, a také začátek vztahů s cizincem.\nMohou se objevit podvody a nemoci dětí, zhoršení vztahů s matkou a dalšími ženami, omezení, strachy, emocionální nestabilita, neúspěchy se služebními cestami a záležitostmi v zahraničí, chaos v podnikání, katastrofy a nehody na silnici.\nOBLAST FINANCÍ: 🔥\nV tomto měsíci vás čeká úspěch a hojnost. Je možné, že obdržíte výhodné nabídky, a proto byste je neměli propásnout. Je příznivé zakládat nové rozsáhlé projekty, pracovat se zahraničními partnery, vydávat se na služební cesty, zapojovat se do zahraničních projektů a spolupracovat s ženami.\nOBLAST VZTAHŮ: 💞\nPříslušníci opačného pohlaví vám projeví větší pozornost a zájem. Rovněž je zde možnost seznámení s cizincem a obdržení drahých dárků.\nPamatujte: velmi důležitá je rovnováha mezi kariérou a rodinou.\nTaké se snažte vyhnout konfliktům s matkou a dalšími ženami.\nOBLAST ZDRAVÍ: 🏥\nV tomto měsíci je možné těhotenství, avšak u některých z vás se mohou objevit komplikace v gynekologii – problémy s početím či potraty. Může se rovněž projevit alergie.","2":"ČÍSLO MĚSÍCE — 21\nVarianta 2.\nVAŠE ČÍSLO MĚSÍCE — 21! PŘEČTĚTE SI SVOU PROGNÓZU\nUdálosti v pozitivním projevu: 🙌✨\nV tomto měsíci se před vámi otevírají možnosti pro cestování, služební cesty, stěhování, nová seznámení, rozvoj projektů a dosažení úspěchu. Můžete rovněž počítat s podporou podnikavých žen, studiem cizích jazyků a začátkem vztahů s cizincem.\nMohou se vyskytnout komplikace s dětmi, zhoršení vztahů s matkou a dalšími ženami, vznik strachů a emocionální nestability, vnitřní i vnější omezení, a také neúspěchy se zahraničními projekty a cestami.\nOBLAST FINANCÍ: 🔥\nToto období je příznivé pro zahájení nového rozsáhlého projektu, práci s mezinárodními partnery, služební cesty, plnění zahraničních úkolů a spolupráci s ženami.\nJe také možné, že obdržíte výhodné nabídky a dojde k úspěšné spolupráci, proto tyto příležitosti nepropásněte.\nOBLAST VZTAHŮ: 💞\nUdržujte rovnováhu mezi kariérou a rodinou, aby nedošlo k jednostrannému posunu. Příjemné je, že se vám zaručeně zvýší pozornost a zájem ze strany opačného pohlaví, a dokonce je možné se seznámit s cizinci a obdržet cenné dárky.\nOBLAST ZDRAVÍ: 🏥\nVysoká je pravděpodobnost početí či narození dítěte. Nicméně u některých z vás se mohou objevit problémy se ženským zdravím, například potíže s početím – mějte to na paměti.\nDále věnujte zvýšenou pozornost své stravě, protože existuje možnost vzniku alergie.","3":"ČÍSLO MĚSÍCE — 21\nVarianta 3.\nVAŠE ČÍSLO MĚSÍCE — 21! PŘEČTĚTE SI SVOU PROGNÓZU\nUdálosti v pozitivním projevu: 🙌✨\nV tomto měsíci můžete cestovat, stěhovat se, studovat cizí jazyky, chodit na rande a zahajovat nové projekty společně se ženami.\nMohou nastat komplikace ve vztazích s dětmi, hádky s matkou a dalšími ženami, výbuchy emocí, stagnace v podnikání a projektech, vznik strachů, zrušení projektů s cizinci a neúspěšné cesty.\nOBLAST FINANCÍ: 🔥\nNebojte se pustit do tvorby rozsáhlého projektu a dobýt nové vrcholy. V tomto měsíci vám mohou být předloženy nabídky na spolupráci s mezinárodními projekty, nebo se můžete ocitnout na nečekaných služebních cestách.\nOBLAST VZTAHŮ: 💞\nPříslušníci opačného pohlaví vás budou těšit svými dárky a pozorností. Existuje vysoká pravděpodobnost, že se seznámíte s cizincem.\nA vždy mějte na paměti: rovnováha mezi kariérou a rodinou je nesmírně důležitá.\nOBLAST ZDRAVÍ: 🏥\nVěnujte maximální pozornost svému zdraví, jinak se může projevit alergie nebo nastat problémy s početím či narozením dětí."},"22":{"1":"ČÍSLO MĚSÍCE — 22\nVarianta 1.\nVAŠE ČÍSLO MĚSÍCE — 22! PŘEČTĚTE SI SVOU PROGNÓZU\nUdálosti v pozitivním projevu: 🙌✨\nČeká vás úspěch v podnikání, dobré příležitosti a perspektivy v různých oblastech. Také jsou možné cesty a setkání s užitečnými a potřebnými lidmi. (Tato příležitost vám může otevřít nové obzory a obohatit váš život.)\nMohou se vyskytnout omezení v pohybu – a to kvůli práci, nemocem, porušování zákonů nebo vlivu blízkých osob. Rovněž je možné nerozvážné chování, které může vést ke krachu. Mějte na paměti, že se mohou objevit i zdravotní komplikace, včetně problémů s reprodukčním systémem.\nOBLAST FINANCÍ: 🔥\nMáte šanci začít nový podnikatelský záměr, ale k tomu je třeba být aktivní a usilovat o dosažení svých cílů. Zkuste něco nového a neobvyklého, ale vyhněte se neopodstatněným rizikům. Využijte své talenty a schopnost inspirovat ostatní. Mohlo by dojít k nečekanému finančnímu příjmu.\nOBLAST VZTAHŮ: 💞\nProjevte stabilitu ve vztazích, aniž byste ztratili jejich lehkost. Toto je vhodná doba pro upevnění spojení s partnerem a pro kvalitní komunikaci s rodinou. Pokud zatím nejste ve vztahu, je zde reálná šance, že potkáte svou druhou polovinu.\nOBLAST ZDRAVÍ: 🏥\nVěnujte pozornost svému psychickému stavu a vyhněte se závislostem. Mějte na paměti, že mohou nastat komplikace s reprodukčním systémem, proto se snažte vést uvědomělý a zdravý životní styl.","2":"ČÍSLO MĚSÍCE — 22\nVarianta 2\nVAŠE ČÍSLO MĚSÍCE — 22! PŘEČTĚTE SI SVOU PROGNÓZU\nUdálosti v pozitivním projevu: 🙌✨\nTento měsíc může přinést úspěšný začátek nového projektu, setkání s přáteli, příjemné události a radost. Existuje možnost osvojit si novou práci nebo specializaci, což by mohlo obohatit váš profesní život.\nNekontrolované emoce, úzkost, problémy s dětmi, domácí potíže a konflikty mohou narušit vaše plány. Snažte se vyhnout nadměrnému napětí, aby se negativní vlivy neprojevily ve vašem každodenním životě.\nOBLAST FINANCÍ: 🔥\nToto je ideální čas pro nové začátky a hledání nové práce. Pusťte to staré, abyste mohli volně postupovat kupředu. Stanovte si jasné cíle a nezapomínejte na odpovědnost nejen za své záležitosti, ale i za své partnery a spolupracovníky.\nOBLAST VZTAHŮ: 💞\nPokud zatím nemáte milovanou osobu, vysoká je pravděpodobnost, že zažijete lásku na první pohled. V rodinném životě vás čekají příjemné události. Neomezujte svého partnera – poskytněte mu svobodu a respektujte jeho názory.\nOBLAST ZDRAVÍ: 🏥\nExistuje riziko, že se stanete lhostejnými vůči svému vlastnímu zdraví, což je naprosto nepřijatelné. Zachovejte si pozitivní myšlení a pečlivě kontrolujte svůj zdravotní stav.","3":"ČÍSLO MĚSÍCE — 22\nVarianta 3.\nVAŠE ČÍSLO MĚSÍCE — 22! PŘEČTĚTE SI SVOU PROGNÓZU\nUdálosti v pozitivním projevu: 🙌✨\nMěsíc aktivních začátků – práce, cesty, nová seznámení a úspěch vás čekají. Pocítíte svobodu a budete jednat odvážně. Je zde možnost, že se objeví pomoc od blízkých, a občas se může ve vaší domácnosti objevit i nový mazlíček, což přinese radost a pohodu.\nNeočekávané obtíže a zásadní změny v podnikání či osobních záležitostech jsou možné. Může dojít ke ztrátě peněz, ke konfliktům nebo dokonce k nešťastným událostem, proto buďte opatrní.\nOBLAST FINANCÍ: 🔥\nZačít nový podnikatelský záměr je reálné, avšak je důležité přistupovat k rozhodnutím disciplinovaně a vyhýbat se zbytečným rizikům. Postupujte s lehkostí, ale nezapomínejte činit správná rozhodnutí. Může dojít k nečekaným finančním příjmům, které obohatí vaše zdroje.\nOBLAST VZTAHŮ: 💞\nToto je období změn a obnovy. Vztahy mohou skončit nebo naopak vystoupit na zcela novou úroveň. Neomezujte sebe ani svého partnera přehnaným kontrolováním – klíčová je vzájemná svoboda a respekt.\nOBLAST ZDRAVÍ: 🏥\nPokud budete žít s pozitivním nastavením, pocítíte příliv energie a vitalitu. V opačném případě se můžete setkat s nervozitou a poklesem sil, proto věnujte zvláštní pozornost udržení dobrého zdravotního stavu."}};

const dayDescriptions = {"1":{"1":"Dnes Vám mohou přijít nové nápady: rozhodně si je zapište, abyste je nezapomněli. Také je tento den příznivý pro nové začátky. Nezapomínejte však naslouchat své vnitřní intuici: ta Vám poskytne správný směr.\nSnažte se do svých dnů začlenit užitečné návyky nebo každodenní rituály – ty Vám pomohou výrazně zlepšit Váš život. Navíc se dnes může vyskytnout konflikt se sourozencem, proto se snažte neprojevovat agresivitu.\n\nDoporučení:\n\t•\tPřekonávejte svou agresivitu a sobeckost, učte se brát ohled na zájmy ostatních, nezaměřujte se pouze na svou osobu. Snažte se častěji ustupovat, hledat kompromisy s okolím, učte se nesobeckému dávání.\n\t•\tZavolejte sourozenci nebo se s ním/nou setkejte, navštivte ho/ji apod.\n\t•\tBuďte rozhodnější a cílevědomější, neváhejte ve svých rozhodnutích.\n\t•\tNebojte se jít novou cestou, hledat nové způsoby realizace.\n\t•\tNapište si své cíle a sny na nejbližší měsíc, rok.\n\nOblast financí:\nDnes je ideální čas pro zahájení nového podniku! Je čas opustit to staré a pustit se do nového směru. Každý z nás má své poslání. Jste si jisti, že jste na správném místě? Je naprosto důležité najít své místo.\nNavíc je dnes příznivé uzavírat nové obchody a souhlasit s výhodnými nabídkami. A ano, je třeba odvážně investovat do vlastního sebezdokonalování a říci na vše „ANO“!\n\nOblast vztahů:\nDnes Vás čeká nová etapa v oblasti vztahů.\nOsoby bez partnera mohou dnes potkat svou druhou polovičku. A pokud již jste ve vztahu – můžete dosáhnout nové úrovně intimity.\nTaké je možné stěhování, zásnuby, svatba.\n\nOblast zdraví:\nMějte na paměti, že dnes do Vás pronikají nové programy, a proto můžete onemocnět bez zjevné příčiny.\nImunitní systém slábne, je třeba pečlivě sledovat svůj stav a nepřetěžovat se v práci.","2":"Dnes je den začátků! Vzpomeňte si, jaké užitečné návyky jste dlouho chtěli získat, a jednejte. Ty Vám určitě zpestří Váš život!\nNavíc Vám mohou přijít nekonvenční myšlenky a nápady, například ohledně Vašich projektů/podnikání/kariéry. Zapište si je a poté je pečlivě analyzujte.\nVáš vnitřní hlas Vám napoví, kam byste měli směřovat, proto jej neignorujte.\nPokud dnes pocítíte, že hrozí hádky s blízkými, snažte se jim vyhnout.\n\nDoporučení:\n\t•\tZamyslete se nad svými přáními a cíli pro tento rok, zapište jich nejméně 100.\n\t•\tSnažte se dnes věnovat čas svým sourozencům (pokud nějaké máte).\n\t•\tOpusťte veškeré pochybnosti, rozvíjejte si sebevědomí a učte se rychle rozhodovat.\n\t•\tNebojte se začínat něco nového a zkoušet cesty řešení problémů, které jste dosud nevyužili.\n\t•\tPokud cítíte, že ve Vás je agresivita a sobeckost – snažte se jich zbavit.\n\n\nOblast financí:\nPokud jste už dlouho chtěli zahájit vzdělávání, podnikání nebo nějaký projekt, dnešní den je pro to ideální, pusťte se do toho!\nJe čas se zbavit všeho, co Vás omezovalo, a vyrazit dobývat nové vrcholy. A ještě je důležité pochopit, zda jdete správnou cestou.\nJste si jisti, že se věnujete tomu správnému?\nNavíc Vám dnes mohou přijít skvělé nabídky, nenechte si je ujít.\n\nOblast vztahů:\nV oblasti lásky se chystají změny…\nPokud jste bez partnera, existuje šance, že již dnes potkáte milovanou osobu. A pokud již partnera máte – posílíte tím ještě více svůj vztah.\n\nOblast zdraví:\nJe vysoká pravděpodobnost, že dnes onemocníte, a to bez zjevné příčiny.\nMůžete se cítit špatně, proto se starejte o sebe a nepřetěžujte se.","3":"Dnes Vás čeká skvělý den! Můžete začít nové projekty, vzdělávání, otevřít podnikání atd.\nNejdůležitější ze všeho je slyšet sám sebe a jednat podle vnitřního hlasu.\nNavíc se snažte zachovat maximální klid: dnes Vás mohou provokovat, ale nereagujte na to. Raději se věnujte užitečným činnostem a začněte zavádět do svého života skvělé denní rituály.\n\nDoporučení:\n\t•\tPracujte na negativních rysech charakteru, začněte je odstraňovat (tak se hned začnete cítit lehčeji).\n\t•\tUčte se nesobeckému dávání lidem kolem Vás a pamatujte: čím více dáváte, tím více dostáváte.\n\t•\tNapište zprávu nebo zavolejte svému sourozenci a zjistěte, jak se má.\n\t•\tNeváhejte ve svých rozhodnutích a buďte cílevědomější.\n\t•\tPokud jste ještě nenapsali cíle na tento rok – udělejte to dnes.\n\n\nOblast financí:\nDnes je ideální den pro začátek něčeho nového. Může se jednat o projekt, podnikání, vzdělávání, které Vám v budoucnu přinesou slušný zisk.\nZamyslete se hned teď: jdete skutečně po cestě, která je Vám určena? Každý člověk potřebuje najít sám sebe.\n\nOblast vztahů:\nPokud jste stále sami a trpíte tím – existuje šance, že dnes potkáte osobu, se kterou navážete pevný vztah.\nA pokud už takovou osobu máte – sblížíte se s ní ještě více.\n\nOblast zdraví:\nDnes je den restartu, proto může dojít k oslabení imunity, mějte to na paměti.\nJe velmi důležité sledovat svůj stav, naslouchat sám sobě a především – nepřetěžovat se.","4":"Dnes je den skvělých a kreativních nápadů. Pokud jste schopni je uvést do reality ještě dnes – pusťte se do toho!\nTaké pokud jste již dlouho chtěli začít něco nového (v jakékoli oblasti), dnes je ten nejvhodnější den. Jen nezapomeňte naslouchat svému vnitřnímu hlasu, abyste neodbočili ze správné cesty.\nA aby Váš den proběhl úspěšně, snažte se s nikým nedostat do konfliktu.\n\n\nDoporučení:\n\t•\tDnes je vhodný den k tomu, abyste si stanovili cíle na nejbližší dobu.\n\t•\tPamatujte, že na Vaší rozhodnosti záleží, jak se bude Váš život vyvíjet.\n\t•\tNebojte se začít něco nového, sebevědomě si razte cestu.\n\t•\tSnažte se dnes strávit čas se sourozencem.\n\t•\tNepropadejte agresi nebo projevu sobeckosti, k ničemu dobrému to nepovede.\n\n\nOblast financí:\nPokud uvažujete o uzavření nějakých dohod či smluv, nebo o zahájení nového vzdělávání – jednejte! To Vám přinese úspěch v oblasti financí.\nDnes je skvělý den pro rozhodné kroky. Můžete zásadně změnit oblast působení, odejít z práce či nastoupit do nové – ale hlavní je, aby to odpovídalo Vašemu poslání.\n\nOblast vztahů:\nVe vztazích se vše rychle začne měnit. Pokud zatím nemáte milovanou osobu – existuje šance ji potkat.\nA pokud již partnera máte – Váš vztah se s ním prohloubí.\n\nOblast zdraví:\nExistuje riziko onemocnění, protože Váš organismus se nyní přestavuje.\nProto se o sebe pečlivě starejte a nesedte příliš dlouho v práci.","5":"Začněte den klidným ránem: s kávou, chutnou snídaní, obvyklými rituály či návyky, které máte.\nNehádejte se s nikým, i když se Vás někdo snaží vyvést z rovnováhy. A nezapomeňte vždy následovat hlas své intuice, abyste věděli, jak jednat v dané situaci.\n\n\nDoporučení:\n\t•\tPokud máte sourozence – věnujte jim určitě čas a pozornost.\n\t•\tNezaměřujte se na negativum, snažte se k situacím přistupovat s lehkostí.\n\t•\tUčte se dávat nesobecky, upřímně ze srdce.\n\t•\tV žádném případě neváhejte a nezpochybňujte sami sebe!\n\t•\tZamyslete se, čeho byste chtěli v nejbližší budoucnosti dosáhnout, a začněte vytvářet krok za krokem plán, jak těchto cílů dosáhnout.\n\n\n\nOblast financí:\nPokud cítíte, že Vás něco brzdí, zjistěte, co přesně. Je čas se zbavit všech omezujících pout, najít svou pravou cestu a začít dosahovat cílů.\nVše, čím se dnes budete zabývat, bude úspěšné – jednejte!\nA ano, ve Vašem poli je dnes mnoho skvělých příležitostí, chopte se jich bez váhání!\n\nOblast vztahů:\nPro ty, kdo dlouho čekali na změnu v lásce – ta je blízko!\nNěkdo potká milovanou osobu, a někdo ještě více upevní stávající vztahy. Jedním slovem, vše bude skvělé!\n\nOblast zdraví:\nMožná pocítíte, že Váš imunitní systém slábne, a proto existuje riziko onemocnění. Snažte se proto více odpočívat.","6":"Den slibuje, že bude skvělý! Snažte se vidět ve všem pozitivum a nehádejte se s blízkými lidmi (zejména se sourozenci).\nDlouho jste plánovali spustit projekt, začít studovat něco nového, nebo vytvořit si užitečný zvyk? Začněte ještě dnes!\nJednoduše řečeno, věnujte se činnostem, které mohou pozitivně ovlivnit Vaši budoucnost.\n\n\n\nDoporučení:\n\t•\tPokud cítíte, že ve Vašem životě je hodně negativity – podívejte se do sebe, pochopte, jakými vlastnostmi ji možná přitahujete, a začněte na nich pracovat.\n\t•\tPamatujte si jednoduché pravidlo: čím více dáváte, tím více dostáváte.\n\t•\tHlavní tajemství dnešního úspěchu je cílevědomost.\n\t•\tPokud jste ještě nenapsali plány, cíle či přání na nejbližší měsíce a rok – je na čase to udělat.\n\n\n\nOblast financí:\nUž dlouho jste chtěli začít něco nového? Dnes je ten pravý čas! Může to být cokoli: nové hobby, zvyk, projekt, podnikání atd.\nNejdůležitější je, aby to nebylo v rozporu s Vaším posláním.\n\nOblast vztahů:\nPokud jste již dlouho bez vztahu, dnes můžete potkat toho pravého člověka, s nímž se budete cítit opravdu dobře.\nA pokud již takového máte – pocítíte, jak se Váš vztah prohlubuje.\n\nOblast zdraví:\nSnažte se více odpočívat a věnujte čas sobě, svému zdraví a činnostem, které Vás naplňují. Váš stav je dnes důležitější než kdy jindy."},"2":{"1":"Aby byl dnešní den co nejúspěšnější, strávte jej v kruhu přátel a stejně smýšlejících lidí. Rovněž si můžete popovídat s přítelkyněmi u šálku kávy nebo se vydat na ženský kruh.\n\n\nDoporučení:\n\t•\tZačněte pracovat na své řeči. Například se můžete přihlásit do kurzu rétoriky nebo jednoduše strávit den s přáteli v karaoke.\n\t•\tVěnujte pozornost své matce/sestře/babičce a řekněte jim důležitá a srdci milá slova.\n\n\nOblast financí:\nTento den si snadno najdete společnou řeč s obchodními partnery, kolegy a s vedením.\nV mnoha záležitostech Vám může pomoci žena buď z Vaší rodiny, nebo ta, která má vyšší postavení (učitelka, nadřízená, matka, babička atd.).\nKromě toho se dnes začne rozvíjet Vaše intuice, proto jí nezapomeňte naslouchat.\n\nOblast vztahů:\nPřipravte se: dnes Vás čeká práce na vztazích se všemi lidmi. Budou Vás zrcadlit a ukazovat Vaše slabé stránky. Je velmi důležité je spatřit a zpracovat.\nV žádném případě se nenechte vyprovokovat ke konfliktům. Buďte upřímní k sobě i k ostatním.\nNehádejte se s blízkými a lidmi kolem Vás. Věnujte zvláštní pozornost své matce a ženám ve Vaší rodině.\nTaké se dnes mohou opakovat scénáře z rodiny. Hlavní je – naučte se odpouštět a nedržet zášť. A rovněž – domlouvejte se se svým partnerem a lidmi kolem Vás.\n\nOblast zdraví:\nDnes je možné početí a narození dětí (častěji dívek).\nVěnujte pozornost zdraví žen ve Vaší rodině (Vašemu vlastnímu, matky, babičky).\nA ještě dnes nezapomeňte na gynekologii: navštivte lékaře a podrobte se vyšetření.","2":"Dnes je ten nejvhodnější den k tomu, abyste jej strávili s milovanými lidmi. Mohou to být rodinní příslušníci, přátelé, přítelkyně. Pamatujte: vždy můžete ovlivnit, jak Váš den proběhne.\nSnažte se nezáviset zcela na vnějších okolnostech.\n\n\nDoporučení:\n\t•\tNavštivte ženy z Vaší rodiny: matku, babičku, sestru (pokud nemáte možnost, určitě jim zavolejte a vyjádřete jim své city).\n\t•\tNaučte se vystupovat na veřejnosti, to Vám velmi pomůže v životě (můžete se přihlásit do vzdělávacích kurzů).\n\n\n\nOblast financí:\nPozitivní komunikace je heslem tohoto dne. Budete si skvěle rozumět, zejména s kolegy, partnery a vedoucími.\nMějte na paměti, že v peněžních záležitostech Vám může pomoci žena z Vaší rodiny.\nKromě všeho ostatního dnes začnete slyšet svůj vnitřní hlas, neignorujte jej.\n\nOblast vztahů:\nDnes Vás čeká práce na vztazích. A to nejen s Vaším milovaným člověkem, ale i s okolím. Budete často vidět, že Vás lidé zrcadlí, poukazují na Vaše slabé stránky.\nHlavní je – neignorujte to, snažte se je spatřit a zpracovat.\nDále Vás mohou začít provokovat k hádkám nebo konfliktům. Je velmi důležité, abyste se do nich nenechali vtáhnout a nevstupovali do konfliktů s ostatními.\nTaké se dnes naučte odpouštět druhým. Nedržte v sobě zášť, učte se domlouvat, místo abyste se hádali.\n\nOblast zdraví:\nToto je příznivý den pro otěhotnění a narození dětí.\nTaké věnujte pozornost ženám z Vaší rodiny, postarejte se o ně a o jejich zdraví.","3":"Není vhodné dnes trávit den osamoceně. Neuzavírejte se do sebe, raději se setkejte s přítelkyněmi a vydejte se s nimi například na ženské praktiky.\n\n\n\nDoporučení:\n\t•\tNaučte se projevit, je to velmi důležité pro Vaši životní cestu (můžete začít tím, že zazpíváte v karaoke nebo zveřejníte příběh).\n\t•\tPokud jste dlouho nezavolali sestře, matce, babičce — udělejte to dnes a podělte se o to, co máte právě na srdci.\n\n\n\nOblast financí:\nDnes bude veškerá komunikace s obchodními partnery, nadřízenými a kolegy probíhat velmi snadno a v pozitivním duchu.\nV mnoha úkolech (zejména obchodních) Vám může pomoci žena z Vašeho okolí.\nStále častěji budete slyšet hlas své intuice, nezapomeňte mu naslouchat a jednat podle něj.\n\nOblast vztahů:\nPokud jste již dlouho chtěli pracovat na svých slabých stránkách, dnes budete mít šanci to učinit.\nDnes Vás okolí doslova zrcadlí, a díky tomu uvidíte, co přesně potřebujete zlepšit. Snažte se to zaznamenat a zpracovat.\nPokud Vás budou vtahovat do hádek nebo konfliktů, držte se od nich dál. Pamatujte, že nejdůležitější je být upřímní k sobě a k ostatním.\nA ano, v žádném případě nedržte zášť, je velmi důležité ji pustit. Pocítíte, jaké břemeno Vám spadne.\n\nOblast zdraví:\nDnes je důležité věnovat pozornost svému zdraví (mužskému či ženskému), zdraví Vaší matky, babičky a dalších žen z Vaší rodiny.","4":"Určitě dnes zajděte popít kávu a snězte něco chutného. Pozvěte s sebou přátele/přítelkyně a užijte si skvěle strávený čas.\n\n\n\nDoporučení:\n\t•\tSprávná a krásná řeč je jedním z předpokladů úspěchu. Začněte se jí věnovat doma nebo se přihlaste do speciálních kurzů.\n\t•\tStrávte čas se sestrou, matkou nebo babičkou. A pokud máte možnost, sezvěte je na jedno místo a povídejte si srdečně.\n\n\n\nOblast financí:\nNezapomeňte naslouchat svému vnitřnímu hlasu, on Vám naznačí, jaké rozhodnutí je nejlepší učinit.\nNeignorujte ženy, zejména ty z Vaší rodiny, neboť právě dnes Vám mohou pomoci ve věcech.\n\nOblast vztahů:\nSnažte se analyzovat chování lidí, s nimiž budete dnes komunikovat. Budou Vám ukazovat Vaše slabé stránky, které je třeba zpracovat.\nNenechte se svést manipulacemi, neboť se Vás budou lidé různými způsoby snažit ovládat.\nPokud máte možnost, strávte čas s matkou nebo s dalšími příbuznými ženského pohlaví. Ještě jednou jim vyznejte své city.\n\nOblast zdraví:\nVěnujte pečlivou pozornost jak svému vlastnímu zdravotnímu stavu, tak zdravotnímu stavu žen z Vaší rodiny. A rovněž nezapomeňte zkontrolovat své ženské/mužské zdraví.","5":"Strávte tento den s lidmi, kteří jsou pro Vás skutečně důležití. A bez ohledu na to, jaké situace se dnes vyskytnou, snažte se k nim přistupovat s lehkostí.\nNezapomínejte: Vy vždy můžete ovlivnit, jak Váš den proběhne.\n\n\nDoporučení:\n\t•\tŽeny z Vaší rodiny si dnes zaslouží teplá slova jako nikdo jiný. Řekněte jim, jaké city k nim cítíte.\n\t•\tSnažte se pracovat na své řeči. Můžete si uspořádat večer jazykolamů: čím rychleji a přesněji, tím lépe.\n\n\n\n\nOblast financí:\nPokud doposud Vaše komunikace s kolegy, nadřízenými nebo obchodními partnery nebyla příliš dobrá, dnes se vše začne měnit k lepšímu.\nCo se týče peněz, těch bude více, ale pouze pokud budete naslouchat radám ženy z Vaší rodiny.\n\nOblast vztahů:\nPokud jste dlouho chtěli pracovat na svých slabých stránkách, ale nemohli jste je spatřit, dnes je ten pravý den. Lidé z Vašeho okolí Vám doslova poukážou na Vaše vlastnosti. Hlavní je je spatřit.\nAť se Vás kdokoliv snaží vyvést z míry, snažte se udržet emocionální rovnováhu, neboť to Vám přinese jen prospěch.\nA ještě se dnes pokuste odpustit všechny křivdy, které máte ve svém srdci. Uvidíte, bude Vám lehčeji.\n\nOblast zdraví:\nPokud jste dlouho chtěli děti, dnes je nejvhodnější den pro početí. Ale hlavní je, abyste měli jistotu, že je Váš zdravotní stav v pořádku.","6":"Tento den není ten, kdy byste se měli uzavírat. Procházejte se, setkávejte se s přáteli, komunikujte se všemi. Buďte otevřeni světu.\n\n\nDoporučení:\n\t•\tNaučte se uvolnit, to Vám velmi pomůže v životě (můžete začít například s lekcemi zpěvu, veřejným čtením básní apod.).\n\t•\tPokud jste již dlouho nekomunikovali s blízkými, zavolejte jim a ještě jednou jim připomeňte, jak je máte rádi.\n\n\n\nOblast financí:\nDnes Vás čeká pozitivní den: vztahy s lidmi kolem Vás budou probíhat pozitivně a věci (zejména v podnikání) se budou dařit. Ale hlavní je, neignorujte rady žen z Vašeho okolí (matky, příbuzné, mentorky).\nVaše intuice Vás dnes nezklame, proto jí nezapomeňte naslouchat.\n\nOblast vztahů:\nNaučte se odpouštět ostatním. Tak se Váš život stane mnohem šťastnějším.\nMožná se někdo pokusí vyprovokovat spor nebo hádku, ale nestojí za to se do toho zapojovat.\nTaké dnes budete mít možnost spatřit své slabé stránky a začít na nich pracovat. Věnujte pozornost lidem kolem Vás: oni Vám ukáží, na čem je třeba zapracovat.\n\nOblast zdraví:\nPostarejte se o zdraví své matky, babičky a dalších příbuzných ženského pohlaví. Můžete jim zavolat, zjistit, jak se mají, objednat je k lékaři nebo koupit léky, pokud je to potřeba."},"3":{"1":"Dnes je nádherný den na to, abyste strávili čas s rodinou. Řekněte svému manželovi či dětem něžná slova, obklopte je péčí a svým teplem.\nPokud zatím nemáte děti – vydejte se do parku, podívejte se, jak si hrají ostatní děti, užijte si tento okamžik a radujte se z bezstarostnosti.\n\nDoporučení:\n\t•\tKromě trávení času s rodinou nezapomínejte na sebe. Obnovte svůj šatník, zakupte si drahé věci, šperk či hodinky, případně drahé doplňky (tašku, pásek, obal apod.). Udělejte si v tento den radost.\n\t•\tRiskujte a vyzvěte sami sebe: vyjděte na sociální sítě a potěšte své sledující svou nádhernou náladou. Projevujte se a nestyďte se! Není třeba se upejpat – jistě se Vám to podaří.\n\n\nOblast financí:\nDnes Vás čeká plodnost, hojnost a úspěch v tvořivosti.\nJe příznivé pracovat na nových projektech, podepisovat dlouhodobé smlouvy a otevřít podnikání se ženami a pro ženy. Právě ony Vám pomohou při realizaci.\nTaké je možná pomoc od státu – získání rodičovského příspěvku apod.\n\nOblast vztahů:\nMožná dnes obdržíte výhodnou nabídku, proto ji nepromeškejte.\nCo se týče vztahů s opačným pohlavím, dnes Vás mohou začít aktivně oslovovat – projevovat zájem, věnovat Vám drahé dárky.\nKromě toho budete mít dobré vztahy s dětmi a je možná těhotenství či porod.\nPamatujte, že mezi kariérou a rodinou by měla být rovnováha. Navazujte kontakt se ženami a nehádejte se s matkou ani tchyní.\n\nOblast zdraví:\nDnes je možné početí a narození dětí.\nAvšak kromě toho mohou nastat potíže v oblasti gynekologie – problémy s plodností, potraty.","2":"Rodina je to nejdůležitější, co máme. Snažte se strávit čas s blízkými – s rodiči, manželem/manželkou, dětmi.\nPokud zatím nemáte děti – podívejte se, jak si hrají ostatní děti venku.\n\n\nDoporučení:\n\t•\tPokud se na sociálních sítích nijak neprojevujete, začněte to dělat dnes. Vložte příběh, uspořádejte živé vysílání, napište příspěvek. Hlavní je – nebojte se.\n\t•\tPokud máte čas a možnost, obnovte svůj šatník nebo si zakupte to, o čem jste již dlouho snili. To Vám přinese neuvěřitelnou radost.\n\n\n\nOblast financí:\nČeká Vás velmi úspěšný den! Vše, co se týká tvořivosti, nových projektů, smluv či nového podnikání (pokud je se ženami a pro ženy), se bude dařit!\nA ještě se naskytne možnost získat pomoc ve formě státních dávek – nepropásněte ji.\n\nOblast vztahů:\nDnes Vás čekají romantické vztahy s osobami opačného pohlaví – připravte se na schůzky.\nPokud máte děti, vztahy s nimi se budou dále zlepšovat. A pokud chcete mít dítě, je možné, že dnes dojde k početí.\nNezapomínejte, že je třeba udržovat rovnováhu mezi rodinou a prací – nedovolte, aby se to naklonilo příliš jedním směrem.\nTaké je velmi důležité navazovat vztahy se ženami z Vašeho okolí a nehádat se s tchyní nebo s matkou.\n\nOblast zdraví:\nDnes je vysoká pravděpodobnost početí nebo narození dítěte.\nPokud jste žena, velmi pozorně sledujte své ženské zdraví, jinak mohou nastat problémy s narozením dítěte – dokonce může dojít k potratu.","3":"Pokud máte vlastní rodinu – manžela/manželku, děti – projevte jim péči a pozornost, sdílejte s nimi své teplo.\n\n\n\nDoporučení:\n\t•\tRozmazlete se v tento den (zejména pokud to neděláte často). Zakupte si to, o čem jste již dlouho snili.\n\t•\tPotěšte své přátele a sledující a aktivně se projevujte na sociálních sítích. Pro někoho, včetně Vás, to zlepší náladu.\n\n\n\nOblast financí:\nPokud dnes zahájíte nový projekt, snažte se jej co nejaktivněji rozvíjet – podepisujte dlouhodobé smlouvy a budujte pevné vztahy s partnery. Bude skvělé, pokud tento projekt bude spuštěn se ženami a pro ženy.\nBude to den hojnosti, zejména co se týče událostí a emocí. Navíc Vám mohou přijít neočekávané platby ve formě státní pomoci.\n\nOblast vztahů:\nDnes je den výhodných nabídek od Vašeho okolí. Vaším úkolem je naučit se je vnímat a nepromeškat je.\nPokud jde o vztahy s opačným pohlavím, je vysoká pravděpodobnost, že Vás dnes čekají schůzky a zvýšená pozornost.\nPokud byly Vaše vztahy s dětmi komplikované, dnes se zlepší. A také dnes existuje pravděpodobnost, že otěhotníte nebo porodíte dítě.\n\nOblast zdraví:\nVěnujte maximální pozornost svému zdraví (ať už ženskému či mužskému) – dnes je to nejdůležitější. Jinak mohou nastat potíže s početím či narozením dětí.","4":"Dnes je rodinný den. Obklopte své blízké teplem, péčí a láskou. Tím ještě více posílíte své vztahy.\n\n\n\nDoporučení:\n\t•\tVěnujte si čas: odpočiňte si, dopřejte si péči o sebe, vydejte se do obchodu a kupte si to, po čem jste již dlouho toužili.\n\t•\tZačněte se projevovat: napište a zveřejněte příspěvek, nahrajte příběh. Pokud se bojíte — je čas vystoupit ze své komfortní zóny.\n\n\n\nOblast peněz:\nDnes je ten nejvhodnější den na založení podnikání. Ale založit jej je třeba se ženami a pro ženy, což přinese obrovský úspěch.\nA ještě dnes máte šanci získat finanční pomoc od státu, nepropásněte ji.\n\nOblast vztahů:\nDnes je den lásky a zvýšené pozornosti! Připravte se proto na to, že budete přijímat pozvání na rande a dárky.\nAle nezapomínejte udržovat rovnováhu mezi prací a rodinou, jinak se některá z oblastí nevyhnutelně začne zhoršovat.\nA pokuste se udržovat dobré vztahy s matkou a tchyní, pokud je máte, stejně jako se ženami ve Vašem okolí.\n\nOblast zdraví:\nDnes je vysoká pravděpodobnost otěhotnění/porodu.\nAle věnujte velkou pozornost svému stavu a zdraví, aby nedošlo k problémům.","5":"Pokuste se dnes shromáždit blízké osoby a strávit s nimi čas.\nTím posílíte vzájemné pouto a Vy budete moci načerpat síly a znovu se nabudit.\n\n\n\nDoporučení:\n\t•\tProveďte třídění svých věcí: vyhoďte to, co již nenosíte, a sestavte seznam toho, co ještě potřebujete koupit. A neotálejte s návštěvou obchodu, dnes si udělejte radost.\n\t•\tPokud pro Vás představuje vedení sociálních sítí zdroj obav, začněte s nimi bojovat. Uvidíte, že se ve Vás objeví více sebevědomí.\n\n\n\nOblast peněz:\nDnes můžete zjistit, jak získat dávky od státu, určitě tuto možnost využijte.\nA obecně bude den maximálně úspěšný! Zvláště se povedou záležitosti spojené s podnikáním (pokud je založeno se ženami a pro ženy) a s tvořivostí.\n\nOblast vztahů:\nPřišel čas na rande! Pokud jste na ně zváni — za žádných okolností neodmítejte, užívejte si pozornosti opačného pohlaví.\nA pokud máte děti a dosud jste s nimi nemohli najít společnou řeč — vše se začne zlepšovat.\nA pamatujte: Vašim blízkým je důležitá Vaše pozornost, proto není vhodné věnovat příliš mnoho času práci.\n\nOblast zdraví:\nPokud jste si již dlouho přáli dítě — dnes je šance, že otěhotníte.\nA nezapomínejte pečovat o své zdraví — to není věčné. Pokud se cítíte nedobře nebo máte jiné příznaky, navštivte lékaře.","6":"Dnes je skvělý den na to, abyste jej strávili v kruhu rodiny.\nZařiďte si příjemné setkání a vyznávejte své city každému členu rodiny.\n\n\n\nDoporučení:\n\t•\tNezapomínejte se hýčkat! Můžete začít ještě dnes.\n\t•\tPokud se Vám zdá, že Váš projev na sociálních sítích nikoho nezajímá — mýlíte se.\n\t•\tSpusťte živé vysílání, napište srdečný příspěvek. Uvidíte, že najdete odezvu v srdcích ostatních lidí.\n\n\n\nOblast peněz:\nDnes je den aktivních činů. Pokud jste plánovali začít něco nového — snažte se dnes udělat maximum: najděte prostor (pokud je potřeba), podepište smlouvy, začněte hledat zaměstnance atd.\nTaké se na Vaší cestě objeví mnoho výhodných příležitostí, využijte je!\nMimochodem, dnešní den Vás může příjemně překvapit. Například mohou přijít nečekané platby.\n\nOblast vztahů:\nVášeň, romantika, flirtování — to všechno patří k dnešnímu dni. Připravte se.\nA pokud jste si již dlouho přáli dítě — dnes je to vhodný okamžik k otěhotnění.\n\nOblast zdraví:\nDůkladně dbejte na své ženské/mužské zdraví, aby nedošlo k problémům s plodností."},"4":{"1":"Delegujte své úkoly, alespoň na tento den. Věřte, že Vašemu okolí se podaří vše zvládnout i bez Vaší pomoci. A co se týče návštěvy obchodu s potravinami, tu lze snadno nahradit doručením.\n\n\nDoporučení:\n\t•\tPokud dnes pracujete, nepřetěžujte se nad rámec stanoveného rozvrhu. Pamatujte: všechnu práci stejně neuděláte a únava se velmi negativně odráží na vzhledu.\n\t•\tNehádejte se s muži, zejména pokud je tento muž Vaším nadřízeným. A buďte opatrní s emocemi: pokud cítíte, že jsou na hranici, proveďte dechové cvičení.\n\n\n\nOblast peněz:\nDnes se Vám naskytne mnoho příležitostí k vydělávání, ale nepouštějte se do všeho najednou.\nPřistupujte k věci s rozumem, neboť práce na Vašem projektu a investice do něj mohou přinést dlouho očekávané ovoce.\nA ještě dnes můžete smělým způsobem uzavírat smlouvy, realizovat obchody, kupovat a prodávat nemovitosti.\n\nOblast vztahů:\nMějte na paměti, že dnes může Vašim blízkým přijít vhod pomoc a mohou Vás chtít zatížit dodatečnou prací.\nKvůli silné únavě se můžete projevovat nadměrnou přímou kritikou a nelibostí vůči lidem.\nKromě toho mohou vzniknout konflikty a nedorozumění s otcem. Ale nezapomínejte se ovládat: nestojí za to říkat příliš mnoho, abyste toho později nelitovali.\n\nOblast zdraví:\nV tento den Vám mohou připomenout svou přítomnost chronická onemocnění. Nepřetěžujte se, jinak může Vaše zdraví selhat. Pamatujte, že nejste robot a odpočinek je velmi důležitý.\nNepřepracovávejte se, neberte na sebe cizí úkoly a odpovědnost, vzpomeňte si na delegování povinností. Sledujte své zdraví a nepouštějte se do záležitostí, na které nemáte dostatek zdrojů.","2":"Snažte se dnes uvolnit kontrolu ve všech oblastech života.\nPokud chápete, že některé záležitosti můžete svěřit jiným lidem, učiňte tak.\n\n\n\nDoporučení:\n\t•\tHlavní dnes: nepřepracovávejte se a pamatujte, že nelze vydělat všechny peníze.\n\t•\tDnes Vás mohou provokovat a dostat z míry. Ale nevstupujte do konfliktů (zejména s muži).\n\n\n\nOblast peněz:\nJe to den příležitostí! Mohou se objevit různé varianty vydělávání, ale je třeba vše zvážit a rozhodnout, kterým se věnujete. Nebuďte příliš zbrklí a nezabývejte se vším najednou.\nPokud máte své vlastní dítě, například v podobě podniku, dnes je vysoká pravděpodobnost jeho růstu. Hlavní je přistupovat ke všemu s rozumem a nespěchat.\nA pokud jste již dlouho chtěli koupit či prodat nemovitost, směle se tomu věnujte – vše proběhne úspěšně.\n\nOblast vztahů:\nDnes je velmi důležité naslouchat svému tělu a nepřepracovávat se. Jinak existuje pravděpodobnost, že Vás tento stav dovede ke konfliktům s okolím.\nNavíc mohou vzniknout nedorozumění s otcem nebo s dalšími členy rodiny. V takových situacích se snažte neříkat nic zbytečného, jinak toho můžete později velmi litovat.\n\nOblast zdraví:\nA znovu – nepřepracovávejte se, jinak se mohou projevit chronické nemoci. Snažte se dnes více odpočívat – práce počká.\nA ještě, co je velmi důležité, neberte na sebe cizí úkoly a nepřebírejte odpovědnost. A pamatujte, že není vhodné plnit úkoly, na které nemáte dostatek síly a zdrojů.","3":"Pokud si myslíte, že někdo bez Vás něco nezvládne, hluboce se mýlíte.\nPřestaňte bdít nad vším a všemi věcmi. Uvolněte kontrolu a konečně si odpočiňte.\n\n\n\nDoporučení:\n\t•\tPokud máte pracovní den, nezůstávejte u práce příliš dlouho. Únava se velmi negativně projevuje jak na zdraví, tak na vzhledu.\n\t•\tPokud cítíte, že jsou Vaše emoce na hranici a můžete téměř vybuchnout, provádějte dechové cvičení.\n\n\n\nOblast peněz:\nDnes je třeba projevovat maximální pozornost a bdělost v práci. Na tom záleží, jaké ovoce přinesou Vaše činy. Pokud jste již dlouho plánovali koupit či prodat byt nebo jinou nemovitost, začněte jednat dnes – vše dopadne dobře.\nA ještě očekávejte nové nabídky – v tento den budete doslova zasypáni pozvánkami ke spolupráci. Ale nespěchejte s jejich přijetím, vše důkladně zvažte.\n\nOblast vztahů:\nDnes mohou Vaši blízcí a rodinní příslušníci potřebovat Vaši pomoc.\nPomozte, ale nepřetěžujte se.\nNaučte se naslouchat svému tělu: pokud cítíte, že jste unaveni, snažte se odstoupit od všeho a odpočinout si. Jinak se tato únava může negativně projevit na Vašich vztazích s rodinou.\n\nOblast zdraví:\nProjevte maximální bdělost: dnes se Vaše chronické nemoci mohou projevit. Aby nedošlo k jejich aktivaci, nepřepracovávejte se a dbejte na své zdraví.\nA ještě – nehrajte roli „zachránce“; není třeba přebírat cizí úkoly a odpovědnost.","4":"Nepřetěžujte se dnes.\nPokud existují úkoly, které je možné svěřit jiným nebo odložit na pozdější den, učiňte tak.\n\n\n\nDoporučení:\n\t•\tBuďte opatrní ve svých výrocích, jinak hrozí riziko, že se s někým pohádáte.\n\t•\tNezůstávejte v práci příliš dlouho, raději vyhraďte více času na odpočinek.\n\n\n\nOblast peněz:\nHlavní pravidlo dne – netříštěte síly. Ano, možná dnes budete mít spoustu energie a chuť udělat hromadu věcí najednou, ale není třeba se do všeho pouštět zároveň.\nPamatujte, že úspěch projektu, kterým se zabýváte, závisí také na tom, jakým způsobem se k němu postavíte.\nPokud jste již dlouho plánovali koupit či prodat nemovitost nebo uzavřít obchod, jednejte – vše půjde jako po másle!\n\nOblast vztahů:\nExistuje riziko, že se na někom rozčílíte a budete hrubí. Snažte se však udržet své emoce pod kontrolou a neříkat nic přehnaného, jinak toho můžete později velmi litovat.\nTato reakce je způsobena Vaší únavou.\n\nOblast zdraví:\nMáte chronická onemocnění? Pokud ano, je třeba projevit opatrnost a pečovat o sebe, protože hrozí, že se tyto nemoci opět projeví.\nSnažte se nepřetěžovat a věnujte se více odpočinku.","5":"Omezte svůj perfekcionismus a přestaňte vše kontrolovat.\nNěkdy je dobré k situacím přistupovat jednodušeji – a život se stane o mnoho snazším.\n\n\n\nDoporučení:\n\t•\tNehoňte se za obrovskými penězi, raději věnujte více času svému fyzickému a emocionálnímu stavu.\n\t•\tPokud cítíte, že nemáte náladu, snažte se stáhnout do ústraní, jinak hrozí, že se s někým pohádáte.\n\n\n\nOblast peněz:\nUž dlouho jste hledali dodatečný zdroj příjmu? Dnes se objeví mnoho příležitostí začít vydělávat více. Ale je lepší se rozhodnout pro jednu věc a výběr učinit velmi uváženě. Pokud máte vlastní podnik, rozhodujte se pomalu a každý plánovaný krok pečlivě promýšlejte.\n\nOblast vztahů:\nNejdůležitější je, abyste se nepřepracovávali. Jinak to může negativně ovlivnit Vaši náladu, pocit pohody a vztahy s okolím.\nHrozí, že se pohádáte s otcem, ale snažte se udržet své emoce co nejvíce pod kontrolou.\n\nOblast zdraví:\nPřestaňte pracovat tak intenzivně, jinak na sebe hromada nemocí nenechá dlouho čekat. Zaměřte veškerou svou pozornost na odpočinek a regeneraci.\nPokud cítíte, že na nějaké úkoly nemáte dostatek sil a energie, odložte je.","6":"Přestaňte se honit za cíli aspoň na jeden den.\nZastavte se, rozhlédněte se kolem sebe a vnímejte ten život.\nA vzpomeňte si, kdy jste naposledy odpočívali. Pokud to bylo dávno, je nejvyšší čas to změnit.\n\n\n\nDoporučení:\n\t•\tNezůstávejte v práci příliš dlouho. Pamatujte: příliš mnoho práce může vést k vyhoření.\n\t•\tJakmile pocítíte blížící se agresi, začněte s dechovými cvičeními.\n\n\n\nOblast peněz:\nPamatujte: jak budete dnes pracovat, takových výsledků dosáhnete. Proto se nebojte a jednejte rozhodně!\nTaké je možné, že obdržíte několik výhodných pracovních nabídek. Nespěchejte však s jejich přijetím a vše pečlivě promyslete.\n\nOblast vztahů:\nVašim rodinným příslušníkům a blízkým bude dnes potřebná Vaše pomoc. Udělejte, co je ve Vašich silách, ale ne na úkor sebe sama.\nSnažte se dnes uvolnit a dopřát si odpočinek. Jinak budete mít špatnou náladu, což může ovlivnit vztahy s Vašimi blízkými.\n\nOblast zdraví:\nVaším hlavním úkolem dnes je pečovat o sebe a své zdraví. Pokud k němu budete přistupovat povrchně, hrozí riziko onemocnění, mějte to na paměti.\nA ano, nezapomeňte, že nikoho nemusíte zachraňovat! Nepřebírejte cizí odpovědnost."},"5":{"1":"Dnešek je vynikající den pro trénink Vašeho mozku. Proto se uvolněte, vyberte si knihu, kterou jste dlouho chtěli přečíst, nebo luštěte křížovky či rébusy.\nA pokud máte milovanou osobu – můžete si s ní také zahrát\n\n\n\nDoporučení:\n\t•\tPromluvte si s otcem, anebo ještě lépe – strávte s ním čas. Tím zapomenete na všechny nepříjemnosti a vzájemné křivdy. V tento den bude pro Vás velmi důležitá otcova podpora, proto se snažte uznat jeho autoritu.\n\t•\tNaslouchejte názorům okolí, i když se neshodují s Vaším.\n\n\nOblast financí:\nVe finanční oblasti bude dnešek dobrým dnem. Vaše práce bude řádně oceněna a rovněž se vyřeší nejasné situace, a to spravedlivě.\nNezapomeňte věnovat čas svému duchovnímu rozvoji – ten Vám pomůže načerpat sílu a energii k dobývání nových vrcholů.\n\nOblast vztahů:\nTento den je ideální pro seznamování, komunikaci a nové společnosti. Ale neprojevujte nadměrnou náročnost vůči novému prostředí.\nMůžete najít svého duchovního rádce, učitele. Pokud jste pozváni na cesty (a to se může stát) – rozhodně řekněte: „ANO“.\nTaké udržujte dobré vztahy s otcem, věnujte mu dnes čas. A za žádných okolností se s muži nehádejte.\n\nOblast zdraví:\nDnes pečlivě sledujte své zdraví. Vaše tělo je Váš chrám. Pokud jíte fast food, snažte se mu vyhnout a stravovat se správně.\nA ještě si sestavte denní rozvrh a držte se ho.","2":"Je čas rozhýbat Váš mozek! Pokud málokdy řešíte hádanky, hlavolamy, křížovky a rébusy, pak je nyní ten pravý čas.\n\n\n\n\nDoporučení:\n\t•\tPřijměte fakt, že názory okolí se ne vždy shodují s Vaším. A Vaším úkolem je naučit se naslouchat tomu, co Vám ostatní říkají.\n\t•\tPokud je to možné, strávte čas s otcem. Dnes budete jeho podporu potřebovat více než kdy jindy.\n\n\n\n\nOblast financí:\nDen slibuje, že bude úspěšný. Vaše práce bude spravedlivě oceněna a obdržíte pěknou finanční odměnu.\nAle nezapomínejte věnovat čas duchovnímu rozvoji. Takto si načerpáte energii a sílu k dobývání stále nových vrcholů.\n\nOblast vztahů:\nPokud jste již dlouho chtěli poznat protějšek nebo najít novou společnost, pak je dnešek ten pravý čas! Mimochodem, prostřednictvím těchto setkání můžete najít svého duchovního rádce.\nDnes je také velmi důležité udržovat dobré vztahy s otcem. Snažte se mu věnovat čas a promluvit si s ním.\n\nOblast zdraví:\nDnes věnujte maximální pozornost svému zdraví. Snažte se jíst správně a sledujte svou váhu. Pamatujte, že nadváha je zdrojem mnoha nemocí.","3":"Pokud jste již dlouho chtěli přečíst nějakou knihu – přestaňte váhat.\nVezměte ji, kupte, nebo si ji stáhněte a příjemně strávte svůj den či večer.\nA pokud jste ve vztahu, můžete si s partnerem naplánovat společnou aktivitu.\n\n\n\nDoporučení:\n\t•\tPokud stále nedokážete uznat autoritu svého otce – přesto se o to snažte. Uvidíte, jak se začnou řešit mnohé Vaše problémy. Setkejte se s ním, a pokud to nebude možné, zavolejte mu a promluvte si s ním upřímně.\n\t•\tNaučte se naslouchat tomu, co říkají ostatní. Neignorujte jejich názory.\n\n\n\nOblast financí:\nS financemi bude dnes vše v pořádku. Všechny Vaše snahy budou řádně odměněny.\nAle nezapomínejte, že je třeba věnovat čas duchovnosti: jen tak získáte energii pro rozvoj a nové výšiny.\n\nOblast vztahů:\nTento den je ideální pro navazování nových kontaktů. Takto můžete získat lidi, kteří jsou Vám blízcí duchem, a dokonce osobu, která se v budoucnu stane Vaším učitelem.\nA ještě se snažte strávit čas s otcem – tak se Vaše vztahy upevní. Pokud otce nemáte nebo ho neznáte, spojte se s ním myšlenkově.\nA ano, dnes se rozhodně nepouštějte do konfliktů s muži.\n\nOblast zdraví:\nPamatujte, že Vaše tělo je Váš chrám. A proto je třeba se o něj pečlivě starat.\nPokud Vás něco trápí – neotálejte a nechte se vyšetřit u lékaře, neodkládejte řešení problému. A každý den si sestavte plán a držte se ho.","4":"Nezapomínejte pravidelně trénovat svůj mozek.\nMůžete řešit sudoku nebo hádanky.\n\n\n\nDoporučení:\n\t•\tNaučte se přijímat názory okolí, i když s nimi nesouhlasíte.\n\t•\tPokud máte složité vztahy s otcem — pokuste se s ním promluvit upřímně. Uvidíte, že se tím sblížíte.\n\n\n\nOblast financí:\nNebojte se o peníze, dnes s nimi bude všechno stabilní. Existuje pravděpodobnost, že budete odměněni nečekanou prémií.\nAvšak nezaměřujte se pouze na materiální, věnujte pozornost také duchovnímu rozvoji. Duchovní praktiky provedené dnes Vám pomohou růst ve všech oblastech.\n\nOblast vztahů:\nOtevřete se novým seznámením, buďte aktivnější! To Vás nejen nabije energií, ale také můžete potkat milovanou osobu, pokud ji zatím nemáte.\nKromě toho existuje pravděpodobnost, že se ve Vašem životě objeví někdo, kdo se stane Vaším učitelem nebo duchovním rádcem.\nDnes je obzvlášť důležité strávit čas nebo si popovídat s otcem.\n\nOblast zdraví:\nDnes je obzvlášť důležité jíst správně. Proto řekněte „ne“ škodlivému jídlu.\nA snažte se každé ráno sestavit plán na den a držet se ho.","5":"Čtěte více, učte se básně, absolvujte kvízy, aby Váš mozek pracoval aktivně.\nTo bude to nejlepší, co dnes můžete udělat.\n\n\n\nDoporučení:\n\t•\tNení třeba se rozčilovat, pokud se něčí názor liší od Vašeho.\n\t•\tNepodceňujte obrovskou roli otce ve Vašem životě. Jeho podpora Vám pomůže získat sílu k postupu vpřed.\n\n\n\nOblast financí:\nDnes je maximálně úspěšný den! V práci Vás ocení a zasloužíte si to jako nikdo jiný. Nepodceňujte své úspěchy.\nVěnujte čas duchovnosti, to Vám pomůže dosahovat stále větších a větších úspěchů.\n\nOblast vztahů:\nPokud jste již dlouho hledali duchovního rádce, existuje pravděpodobnost, že se s ním dnes setkáte.\nA ano, pokud máte složité vztahy s otcem — udělejte první krok a pokuste se je napravit.\n\nOblast zdraví:\nZdraví je nejdůležitější! Proto pečlivě sledujte své zdraví.\nA také se snažte jíst vyváženě, nikoli fast food.","6":"Pokud máte milovanou osobu — choďte do restaurace, projděte se, věnujte se sportu.\nV podstatě, dělejte cokoliv, hlavně společně.\n\n\n\n\nDoporučení:\n\t•\tNeignorujte slova okolí, mohou se ukázat jako velmi důležitá pro Vás.\n\t•\tPokud se s Vaším otcem sblížíte, většina Vašich problémů se vyřeší, uvidíte.\n\n\n\n\nOblast financí:\nJiž jste dosáhli slušných výšin, ale nezastavujte se zde! Stanovte si cíle, jděte pouze vpřed a realizujte to, co si přejete — duchovnost Vám v tom pomůže.\n\nOblast vztahů:\nNeuzavírejte se, seznamujte se s novými lidmi, navazujte nové kontakty. Tím můžete potkat nejen skvělé přátele nebo milovanou osobu, ale také duchovního rádce.\nNavštivte, napište nebo zavolejte svému otci, promluvte si s ním upřímně. Tím se ještě více sblížíte. Pokud otce nemáte — napište na papír vše, co k němu cítíte.\n\nOblast zdraví:\nNezapomeňte navštívit lékaře, pokud cítíte, že něco není v pořádku se zdravím.\nA sledujte svůj zdravotní stav, abyste včas přijali preventivní opatření."},"6":{"1":"Tento den je nádherný k tomu, abyste změnili svůj vzhled. Proto, pokud máte možnost, vydejte se do salónu krásy a prožijte den v lásce a harmonii se sebou.\n\nDoporučení:\n\t•\tUdělejte si radost: zakupte si poukaz do spa, vydejte se na focení.\n\t•\tZařiďte si romantické rande s partnerem, vyměňte si lásku, pozornost a něhu.\n\n\nOblast financí:\nVšichni jsme – nedokonalí. Přiznejte si to a dovolte si dělat chyby v práci. Neprojevujte vůči sobě nadměrnou náročnost a kritičnost. A dnes neprovokujte okolí k negativu a nepoddávejte se mu.\nTaké nezapomínejte naslouchat svému vnitřnímu hlasu – to je velmi důležité.\nPokud jste majitelem podniku, odměňte své podřízené laskavým slovem nebo působivou prémií. A pokud jste v podřízeném postavení, vyzařujte pozitivitu, navrhněte zajímavé projekty nebo prostě zorganizujte odpočinek celému kolektivu, například v přírodě.\n\nOblast vztahů:\nDnes Vás čeká nový pocit – láska.\nNejsou vyloučena nová seznámení, proto neotálejte, domlouvejte si schůzky a choďte na rande. Hlavní je – nedostaňte se do milostného trojúhelníku! Proto dávejte pozor již od začátku, nenechte se okouzlit pouze krásnými slovy, ale věnujte pozornost činům.\nPokud již jste ve vztahu, je důležité uznat, že v tomto světě neexistují ideály, a proto nemusíte zbytečně rýpat do partnera kvůli drobnostem. Pohlížejte na svět realisticky a ne skrze růžové brýle, jinak můžete zažít zklamání v lásce. Pamatujte, že od lásky k nenávisti je jen jeden krok.\nA také – nestávejte se závislými na názorech okolí a neukazujte na veřejnosti dokonalost Vašich vztahů.\n\nOblast zdraví:\nDnes mohou nastat nervová zhroucení, deprese, disharmonie či migrény. Velmi pravděpodobně se objeví i touha zamyslet se nad svou postavou a začít držet dietu.\nIdeální variantou je vyrazit do spa nebo posedět v masážním křesle. Dnes je důležité být v harmonii – jak v těle, tak v duši. Hlavní je – nepoddávejte se pokušením a nepropadejte závislostem.\nPečlivě sledujte své zdraví: mohou se objevit alergie a obyčejné nachlazení může skončit angínou.\nTaké dnes máte šanci otěhotnět nebo se dozvědět o těhotenství.","2":"Toužili jste již dlouho změnit svůj vzhled? Odvažte se. Tento den je k tomu naprosto vhodný.\n\n\n\nDoporučení:\n\t•\tNešetřete peníze, dopřejte si radost. Můžete využít nějakou službu nebo si zakoupit věc, která Vás potěší.\n\t•\tPokud máte milovanou osobu, pokuste se ji obklopit láskou a teplem.\n\n\nOblast financí:\nOdložte přebytečný perfekcionismus a dovolte si konečně dělat chyby. Přiznejte si, že chyby v práci nejsou tak děsivé, jak se občas zdají.\nDnes Vás mohou podněcovat k negativitě či konfliktům.\nHlavní je – nepoddávejte se tomu a sami nikoho neprovokujte.\nPokud jste majitelem podniku a máte tým, pracujte na jeho soudržnosti. A pokud pracujete v zaměstnání, snažte se co nejvíce zlepšit vztahy s kolegy.\n\nOblast vztahů:\nPokud jste zatím sami, mějte na paměti, že Vaše láska může být velmi blízko. Aktivně se dnes seznamujte a choďte na rande! Ale nevěnujte příliš pozornosti hezkým slovům, sledujte činy.\nA pokud již máte milovanou osobu, pamatujte: není třeba zbytečně rýpat kvůli drobnostem – každý má své nedostatky. Pohlížejte na svět střízlivě a ne skrze růžové brýle, jinak hrozí zklamání.\n\nOblast zdraví:\nVěnujte dnes pozornost svému zdraví a nepřetěžujte se. Jinak hrozí, že se dostanete až k nervovému zhroucení, alergiím nebo nachlazení, přičemž se mohou objevit i bolesti hlavy.\nSnažte se více odpočívat a být v harmonii – jak v těle, tak v duši. Hlavní je – nepoddávejte se pokušením, kterých bude dost.\nA také dnes existuje vysoká pravděpodobnost otěhotnění nebo zjištění těhotenství.","3":"Věnujte čas sobě a svému rozpoložení. Pokud si přejete změnit svůj image nebo účes, udělejte to. Tím si ještě více zamilujete sami sebe.\n\n\nDoporučení:\n\t•\tDnes se můžete vydat do spa, na bazén, na focení – jedním slovem, tam, kam se Vám opravdu chce. To pozitivně ovlivní Váš stav.\n\t•\tPokud máte partnera, strávte s ním čas a ukažte, jak je pro Vás důležitý.\n\n\nOblast financí:\nKaždý z nás má své nedostatky a je načase to uznat. Nebuďte vůči sobě příliš kritičtí, pochopte, že dělat něco nesprávně je normální. Snižte důležitost některých záležitostí – i Vy máte právo na chybu.\nDnes se nezapojujte do konfliktů s okolím a snažte se nevěnovat pozornost jejich negativitě.\nA vězte, že Vaše intuice Vám vždy ukáže, kterým směrem jít – jen jí důvěřujte.\nA také vyzařujte pozitivitu a radost, snažte se zlepšovat vztahy s těmi, s nimiž pracujete každý den.\n\nOblast vztahů:\nPokud jste ve vztahu, snažte se dnes více mluvit s partnerem upřímně a neodsuzujte ho za jeho myšlenky či činy. Pochopte, že ideální lidé neexistují.\nA pokud jste zatím sami, choďte aktivně na rande. Hlavní je – buďte pozorní a vyhněte se milostnému trojúhelníku.\nA ano, pamatujte: ukazovat na veřejnosti dokonalé vztahy se nevyplácí. Záviset na názorech společnosti je špatný nápad.\n\nOblast zdraví:\nTento den může být náročný, proto věnujte pozornost svému zdraví. Nepřetěžujte se – to může negativně ovlivnit Váš stav, až do nervových zhroucení, migrén apod.\nTaké Vás dnes čeká mnoho pokušení, ale Vaším úkolem je nepoddávat se jim.\nPokud máte možnost, vydejte se na masáž, uvolněte se a nechte za sebou napětí.\nA pokud jste již dlouho toužili po dítěti, dnes máte šanci otěhotnět nebo se dozvědět o těhotenství.","4":"Dnes je nejvhodnější čas pro zásadní změny!\nZměnit image, obnovit šatník – to vše bude v tento den maximálně příznivé.\n\n\n\nDoporučení:\n\t•\tJe to skvělý den, abyste šli na uvolňující masáž.\n\t•\tPokud Vás pozvou na rande – neodmítejte! Bude to velmi srdečné.\n\n\n\nOblast financí:\nNestojí za to idealizovat vše a všechny. Každý člověk dělá chyby, a na tom není nic špatného. Přestaňte být na sebe příliš přísní a dovolte si dělat chyby.\nPokud máte podnik, zamyslete se nad tím, zda svým zaměstnancům neudělíte prémie. To je ještě více motivuje.\n\nOblast vztahů:\nPokud zatím nemáte milovanou osobu – klidně choďte na rande, nebojte se seznamovat. Ale věnujte pozornost novým známým: nenechte se svést krásnými slovy, ale sledujte jejich činy.\nA pokud máte partnera – přestaňte být přehnaně kritičtí. Každý má své nedostatky, a pokud milujete člověka, musíte jej umět přijmout (samozřejmě, pokud se jedná o drobnosti).\n\nOblast zdraví:\nPečlivě sledujte své emocionální rozpoložení – existuje riziko nervového zhroucení.\nSnažte se více odpočívat: vyspat se, jít na masáž, prostě si lehnout. A oblékejte se tepleji, jinak se můžete nachladit.\nA pokud jste si již dlouho přáli děti – existuje šance otěhotnět, nepropásněte ji.","5":"Věnujte pozornost svému vzhledu. Pokud cítíte, že se Vám něco nelíbí – začněte to měnit.\n\n\n\nDoporučení:\n\t•\tDnes rozhodně nestojí za to šetřit. Utrácejte peníze za věci, které Vás určitě potěší.\n\t•\tVěnujte zvláštní pozornost milované osobě (pokud ji máte). To posílí vaše pouto.\n\n\n\nOblast financí:\nExistuje pravděpodobnost, že se s Vámi okolí pokusí pohádat nebo Vás začne provokovat. Snažte se tomu nevěnovat pozornost a nezapojovat se do hádek.\nPokud máte svůj tým – je třeba s ním úzce spolupracovat. Můžete uspořádat trénink zaměřený na posílení soudržnosti nebo společně strávit čas v neformální atmosféře.\n\nOblast vztahů:\nNevěřte příliš „sladkým“ slovům od protějšku.\nJinak to může vést k vážným chybám v osobním životě.\nA snažte se dívat na život realisticky: ideální lidé neexistují. Ať už je Váš partner kdokoli, bude mít své nedostatky. Proto si nedělejte iluze ohledně vztahů.\n\nOblast zdraví:\nHlavní dnes je, abyste nepřetěžovali sami sebe, jinak si můžete přivodit celou řadu nemocí.\nPokud se cítíte špatně – odložte všechny záležitosti a věnujte čas odpočinku.\nA ano, dnes může být velmi mnoho pokušení a svádění. Nenechte se jimi unést, nic dobrého z toho nevzejde.","6":"Abyste si ještě více zamilovali sami sebe – někdy stačí jen změnit účes. Pokud jste si to již dlouho přáli – pusťte se do toho.\n\n\n\nDoporučení:\n\t•\tPokud jste si už dlouho přáli skvělé focení – je nejvhodnější čas ho uskutečnit. To Vás velmi naplní.\n\t•\tNezavírejte se do sebe. Pokud máte milovanou osobu – věnujte jí veškerou pozornost a péči.\n\n\n\nOblast financí:\nPlňte úkoly dne postupně a nevyžadujte od sebe více, než co jste schopni udělat. Je načase uznat, že jsme všichni lidé a každý z nás má své slabé stránky. Můžete projevit slabost a na tom není nic špatného.\nDnes rozhodně naslouchejte svému vnitřnímu hlasu, ten Vám ukáže správnou cestu v důležité situaci.\n\nOblast vztahů:\nJak často si upřímně povídáte se svou milovanou osobou?\nPokud se to stává jen zřídka – promluvte si s ní dnes. Uvidíte, že Vás to sblíží.\nA pokud nejste ve vztahu – souhlaste s rande, pokud Vás pozvou. Hlavní je, abyste se nezaplétali s neupřímnými lidmi.\n\nOblast zdraví:\nNezůstávejte příliš dlouho v práci, jinak to může negativně ovlivnit Vaše zdraví. Mohou se objevit bolesti hlavy, zhoršení nálady atd.\nPokud máte čas a možnost – objednejte se na spa procedury, to Vám pomůže uvolnit nahromaděné napětí v těle.\nA také existuje pravděpodobnost, že dnes Vy a Váš partner budete schopni otěhotnět nebo se dozvíte o těhotenství."},"7":{"1":"Ve všech situacích dnes naslouchejte své intuici! Díky ní odhalíte jakoukoliv lež.\nBuďte opatrní na silnici a nezapomínejte dodržovat pravidla silničního provozu.\nA obecně – dnes je skvělý den pro cestování nebo přestěhování do jiné země. Buďte neustále v pohybu, na cestách, a za žádných okolností nekonzumujte alkohol.\n\nDoporučení:\n\t•\tSepište si seznam úkolů na den; •\tVěnujte se sportu, zatančete si, projeďte se na kole, zaběhejte si. •\tStřídejte aktivitu a pasivitu, učte se uvolňovat mysl i tělo. •\tNaslouchejte sami sobě a více důvěřujte svým pocitům. •\tPřekonejte pasivitu a lenost. •\tMeditujte pro uklidnění mysli; věnujte se duchovním praktikám. •\tOdpočívejte a cestujte.\n\n\nOblast financí:\nDnes projevte rozhodnost a sebevědomí, ale nepropadejte extrémům, jinak to může skončit zbytečným hrdinstvím. Konečně uznejte, že není třeba bojovat o místo na slunci. Dnes je také důležité soustředit se na své cíle, projevit ostražitost a nezapomínat na dochvilnost.\nJednejte rychle a rozhodně, nezdržujte se dlouhým uvažováním nad návrhy, pokud pro Vás znamenají prospěch a užitek.\nAvšak snažte se vyhnout nadměrnému pracovnímu nasazení a pracujte podle stanoveného plánu. Je velmi důležité, abyste měli síly na dobývání nových výšin.\n\nOblast vztahů:\nPokud jste ve vztahu, nevyvozujte dnes unáhlené závěry. Neuspěchejte důležitá rozhodnutí a nepožadujte totéž od partnera.\nTaké dnes může dojít k Vaší odtažitosti nebo ke komplikacím v komunikaci s partnerem kvůli nedostatku času. Nejlepším řešením bude, když se s ním někde stáhnete na konec světa.\nA pokud zatím nejste ve vztahu – neuspěchejte hledání partnera či volbu prvního, kdo projeví zájem. Projevte zdrženlivost.\n\nOblast zdraví:\nSnažte se dnes dbát na své stravování, na způsob, jakým mluvíte, a zřekněte se škodlivých návyků.\nBylo by skvělé, kdybyste si pořídili roční permanentku do posilovny a začali se věnovat sportu.\nBuďte ve střehu: dnes mohou nastat problémy s klouby, mohou se zhoršit bolesti páteře nebo Vás může začít trápit bolest zubů.","2":"Dnes je skvělý den pro cestování. Nemusí to být nutně daleké cesty – můžete se jednoduše vydat na krátký výlet za město a hned se budete cítit lépe.\nBuďte opatrní na silnicích, abyste se nedostali do nepříjemné situace.\nA ano, Váš vnitřní hlas Vám bude napovídat, co je třeba dělat a co ne. Neignorujte ho.\n\n\nDoporučení:\n\t•\tSepište si plán na den a držte se ho.\n\t•\tNebuďte líní: věnujte se sportu nebo jiným fyzickým aktivitám.\n\t•\tPokud cítíte úzkost či napětí, věnujte se meditaci.\n\t•\tSnažte se naučit uvolňovat svou mysl (pomocí meditací a praktik) i své tělo.\n\n\n\nOblast financí:\nNejdůležitější dnes je, abyste nepropadali extrémům. Nemusíte nic dobývat – nechte věci plynout svým tempem. Veškerou pozornost věnujte svým cílům a krok za krokem jich dosahujte.\nPokud Vám bude nabídnuta výhodná příležitost, nerozmýšlejte se nad ní příliš dlouho. Zvažte všechna „pro“ a „proti“.\nA ano, nepřetěžujte se: neprodlužujte si pracovní dobu, jinak nebudete mít síly na dobývání nových výšin.\n\nOblast vztahů:\nPokud jste osamělí, nespěchejte a nechytejte se prvního, kdo k Vám projeví sympatie. Dnešní den není ideální pro budování vztahů.\nA pokud máte milovanou osobu, ať se dnes stane cokoli, nevyvozujte unáhlené závěry. Mohou nastat komplikace ve vztahu, ale snažte se projevit moudrost a pochopení.\n\nOblast zdraví:\nDnes je velmi důležité začít pracovat na odstranění škodlivých návyků. Také věnujte veškerou pozornost svému zdraví: bylo by skvělé, kdybyste si pořídili permanentku do posilovny a začali se věnovat sportu.","3":"Tento den je maximálně příznivý pro cesty a stěhování, a to dokonce i do jiné země.\nPokud budete na cestách, buďte opatrní. Dodržujte pravidla silničního provozu a nejezděte příliš rychle.\nA pokud potřebujete učinit důležité rozhodnutí, naslouchejte svému vnitřnímu hlasu.\n\n\n\nDoporučení:\n\t•\tVěnujte se duchovním praktikám.\n\t•\tNepřetěžujte se, snažte se více odpočívat.\n\t•\tChoďte tancovat, projeďte se na kole nebo si vymyslete jinou příjemnou aktivitu.\n\t•\tPokud máte možnost, vydejte se na cestu.\n\n\n\nOblast financí:\nDnes je třeba nepřikládat přílišný význam některým událostem v práci a snažit se nepřetěžovat, jinak hrozí, že nebudete mít síly ani energii k dosažení svých cílů.\nA ano, přestaňte s hrdinstvím, soustřeďte se na to, co je třeba udělat, a začněte jednat. Pokud obdržíte výhodnou nabídku, nerozvažujte ji příliš dlouho – je to den rychlého rozhodování.\n\nOblast vztahů:\nPokud ve Vašem životě máte milovanou osobu, nebuďte na ni příliš nároční a zatím nedělejte důležitá rozhodnutí ohledně vašeho vztahu.\nJestliže ji skutečně milujete, dnes věnujte veškerou svou pozornost rozvoji a prohloubení vztahu.\nA pokud jste ještě osamělí, neuspěchejte hledání nových známostí – buďte zdrženliví. Dnes není nejlepší čas na začátek nového vztahu.\n\nOblast zdraví:\nPokud se zatím nevěnujete sportu, začněte s ním dnes – osvojte si zdravé návyky a dbejte na své stravování.\nTaké dnes mohou nastat problémy, jako jsou bolesti zubů, kloubů či krku, proto při prvním náznaku nepohodlí začněte podnikat potřebné kroky.","4":"Vaše intuice Vás dnes nezklame. Ihned Vám pomůže odhalit neupřímné lidi.\nA pokud se rozhodujete, zda se dnes vydat na cestu či nikoli – jednoznačně ano! Hlavní je, abyste byli na silnicích opatrní.\n\n\n\nDoporučení:\n\t•\tNebuďte líní, buďte neustále v pohybu;\n\t•\tZačněte den fyzickými cvičeními – dodají Vám energii na celý den;\n\t•\tStřídejte aktivitu a pasivitu, učte se uvolňovat mysl i tělo;\n\t•\tPokud se nemůžete zbavit úzkosti – věnujte se duchovním praktikám.\n\n\n\nOblast financí:\nDnes je třeba aktivně směřovat k cíli, který je pro Vás nyní nejdůležitější. Hlavní je, abyste neváhali a projevili více rozhodnosti! Uvidíte, že Vám to pomůže rychleji dosáhnout požadovaného výsledku.\nA zároveň se snažte nepřetěžovat, jinak nebudete mít síly prorazit finanční strop.\n\nOblast vztahů:\nExistuje vysoká pravděpodobnost, že dojde k hádce s partnerem. Aby se tak nestalo, snažte se nebrat si vše příliš osobně. Raději mu připravte překvapení a strávte čas pouze ve dvojici. Pokud zatím nemáte nikoho – uvolněte se. Dnes není ten den, kdy byste se měli vrhat do aktivního hledání.\n\nOblast zdraví:\nObzvláště pečlivě dbejte na své stravování. Pamatujte: jsme to, co jíme.\nPokud se nevěnujete sportu – zamyslete se nad tím, že byste s ním měli začít, abyste udrželi své tělo v kondici a cítili se lépe.\nDnes se Vám také může zlobit zub. Neotálejte a ihned se objednejte k lékaři.","5":"Už dlouho jste chtěli někam vyrazit? Balte si věci a vydejte se alespoň na mini-cestu – to Vás velmi nabije energií.\nA pokud sedíte za volantem – nenechte se na silnicích rozptylovat a dodržujte pravidla silničního provozu.\n\n\n\nDoporučení:\n\t•\tZvykněte si sestavovat plán dne již večer;\n\t•\tNaslouchejte svému vnitřnímu hlasu, on Vám poradí, jak postupovat v různých situacích;\n\t•\tRáno si udělejte meditaci a věnujte se oblíbeným duchovním praktikám;\n\t•\tDnes rozhodně nestojí za to lenošit – buďte maximálně aktivní.\n\n\n\nOblast financí:\nNic neuspěchejte. Všechno se děje tak, jak má, a v ten správný čas.\nRozepište si jasné kroky na cestě ke svému cíli a začněte je realizovat.\nDnes Vám také mohou přicházet lákavé nabídky – nerozmýšlejte se nad nimi příliš dlouho.\n\nOblast vztahů:\nNespěchejte se pouštět do budování vztahů – dnes není ten den, kdy byste se měli tím příliš trápit.\nA pokud jste ve vztahu, v rozhovoru se snažte pochopit svého milovaného partnera a projevit moudrost.\n\nOblast zdraví:\nJe čas se zbavit škodlivých návyků! Začněte se věnovat sportu. Není nutné si kupovat permanentku do posilovny – můžete cvičit i doma. Hlavní je, abyste nebyli líní.","6":"Ti, kdo plánovali stěhování, ať začnou již dnes balit věci. A pokud potřebujete učinit nějaké rozhodnutí – jednejte podle hlasu své intuice.\n\n\n\nDoporučení:\n\t•\tPonořte se do duchovna, uvidíte, jak se Váš život výrazně změní;\n\t•\tNezdržujte se v práci, snažte se více odpočívat;\n\t•\tJakákoliv fyzická aktivita je dnes vítána – vyberte si tu, která Vám nejvíce vyhovuje;\n\t•\tJakékoliv cestování, i když jen za město, Vám přinese maximální užitek.\n\n\n\nOblast financí:\nVeškerou pozornost zaměřte na úkoly, které je třeba dnes splnit. Pokud to bude obtížné, rozdělte jeden úkol na několik podúkolů. Uvidíte, že tak je splníte mnohem snadněji a rychleji.\nA pokud Vám přijde skvělá nabídka, rozhodněte se rychle. A neváhejte – bude to správné rozhodnutí.\n\nOblast vztahů:\nPokud máte milovanou osobu a vidíte s ní šťastnou společnou budoucnost, začněte pracovat na vztahu – zamyslete se nad tím, co by mohlo pomoci učinit jej ještě harmoničtějším.\nA pokud zatím takovou osobu nemáte, nespěchejte s domlouváním schůzek. Všemu je svůj čas.\n\nOblast zdraví:\nZačněte den s novými návyky: přečtěte si knihu, věnujte se sportu, vypijte sklenici teplé vody s citronem apod.\nPokud pocítíte, že Vás trápí bolesti kloubů nebo bolest v krku, ihned se objednejte k lékaři a neodkládejte vyšetření."},"8":{"1":"Dnes se mohou odhalit některé podrobnosti starých tajemství. Riziko podvodu je velmi vysoké, proto buďte opatrní.\n\nKromě toho se Vám dnes může zdát, že s Vámi bylo zacházeno nespravedlivě, nebo se u Vás může objevit touha někoho odsoudit. Ale vzdajte se jakýchkoli soudů. Pamatujte, ve vesmíru platí zákon rovnováhy: není nic ani špatného, ani dobrého.\n\nV práci Vám může být nabídnuto povýšení nebo Vám může být udělena prémie. A obecně – dnes je skvělý den pro založení podnikání, otevření bankovního účtu nebo oficiální zaměstnání.\n\nA ještě – pokud na tento den připadne soudní rozhodnutí, pak čekejte rozhodnutí ve Váš prospěch. A nakonec: pamatujte na karmu: dělejte dobro a ono se k Vám vrátí.\n\nDoporučení:\n\n•\tRozepište si své plány na příští týden.\n•\tSledujte své myšlenky a úmysly, zvažujte a posuzujte důsledky svých činů.\n•\tBuďte čestní v jakýchkoli situacích. Spravedlnost je nade vše! Nepodléhejte pokušením a dodržujte všechna pravidla.\n•\tVěnujte čas finanční gramotnosti, nepromarněte peníze, ale naplánujte si výdaje na aktuální měsíc.\n•\tZahrajte si deskové strategické hry, ve kterých je třeba dlouhodobé kalkulace.\n•\tNevměšujte se do sporů a rozepří bez nutnosti.\n\nOblast financí:\nV tento den musíte začít rozvíjet svou autoritu a nedovolte ostatním, aby Vás využívali.\n\nNepoužívejte svou sílu a moc na úkor ostatních. Je důležité být čestní a otevření, začít žít podle pravidel a dodržovat je.\n\nBylo by skvělé, kdybyste se dnes přihlásili na kurzy rozvoje finančního myšlení. Také je to nejvhodnější den k oficiální registraci Vašeho podnikání nebo jeho založení.\nOblast vztahů:\nPokud jste ve vztahu, je na čase dát Vašemu vztahu oficiální podobu.\nA dnes byste také neměli šetřit na sobě a na svých přáních.\nToto je doba změn. Ceňte si jak svůj čas, tak čas Vašeho partnera. A pamatujte, že spolehlivost, čestnost a otevřenost jsou zárukou úspěšných vztahů.\nPokud zatím nejste ve vztahu, je to skvělý den pro sebereflexi a stanovení priorit.\nOblast zdraví:\nDnes ovládejte své emoce, nezabývejte se sebemrskačstvím a pusťte z hlavy negativní myšlenky. Jinak to může vést k poruše imunitního systému nebo k poruše střevní činnosti.\nTaké byste neměli dlouho setrvávat před počítačem nebo telefonem – to může vyvolat problémy se zrakem.","2":"Dnes se ve Vašem okolí mohou vyskytnout situace, kdy budete mít chuť někoho odsoudit. Ale nedělejte to, abyste si nevyvolali negativitu.\nVaše úsilí dnes může být odměněno: existuje pravděpodobnost, že Vám nabídnou povýšení nebo Vám vyplatí prémie.\nPokud máte dnes naplánované nějaké soudní řízení, pak je vysoká pravděpodobnost, že se vše rozhodne ve Váš prospěch.\n\nDoporučení:\n\t•\tZaměřte se na své finance: začněte si zapisovat své příjmy a výdaje. To Vám pomůže lépe hospodařit.\n\t•\tVečer strávte s přáteli, zahrajte si strategické deskové hry.\n\t•\tPečlivě sledujte své myšlenky a úmysly, analyzujte je.\n\t•\tNepodvádějte nikoho, dodržujte zákony a nenechte se svést pokušením (která dnes budou).\n\t•\tNevměšujte se do konfliktů, zejména pokud se Vás to netýká.\n\nOblast financí:\nV tento den je velmi důležité být čestní a žít podle pravidel, podle zákona. Nedovolte ostatním, aby Vás využívali, rozvíjejte svou autoritu.\nPokud jste již dlouho chtěli založit své podnikání, pak je dnes nejvhodnější čas. Ale předtím pracujte na své finanční gramotnosti, abyste peníze správně investovali.\n\nOblast vztahů:\nPokud máte milovanou osobu, je na čase zamyslet se nad tím, jak dát Vašemu vztahu oficiální podobu.\nA pamatujte, že důvěra, čestnost a otevřenost jej ještě více posílí.\nA pokud jste zatím osamělí, pak je dnes nejlepší den, abyste se věnovali sebereflexi a stanovili si priority ve svém životě.\n\nOblast zdraví:\nPokud máte nějaké negativní myšlenky, které neustále zažíváte, pokuste se jich dnes zbavit. Pokud tak neučiníte, hrozí Vám riziko zdravotních problémů.\nA ano, omezte čas, který trávíte u svých zařízení, protože zrak je důležitější.","3":"Dnes bude dobrý den, hlavní je, abyste se drželi doporučení.\nExistuje pravděpodobnost, že se objeví podrobnosti situací, které se odehrály v minulosti.\nVaše okolí Vás může oklamat, proto buďte ostražití.\nMožná se Vám zdá, že celý svět a lidé k Vám nejsou spravedliví. Ale nebuďte negativní a rozhodně se nepouštějte do pomsty.\nPamatujte na zákon rovnováhy ve vesmíru.\nDobré zprávy: mohou Vám nečekaně přijít peníze (například prémie), a také existuje pravděpodobnost postupu na kariérním žebříčku.\nTaké dnes můžete klidně založit podnikání: věci se zlepší, pokud budete pamatovat na karmu.\nDoporučení:\n\t•\tSepište si své příjmy a výdaje na tento měsíc.\n\t•\tNaplánujte si celý následující týden.\n\t•\tBuďte čestní a spravedliví v jakékoli dnešní situaci.\n\t•\tNevměšujte se do potyček a konfliktů, snažte se jim co nejvíce vyhnout.\nOblast financí:\nPamatujte: nelze vydělat všechny peníze. Proto nemá smysl pracovat 24/7, raději se starejte o sebe a své zdraví.\nA ano, nenechte dnes ostatní, aby s Vámi manipulovali, budujte svou autoritu. Ale nepoužívejte k tomu sílu.\nTaké pokud cítíte, že Vaše finanční myšlení trpí, je dnes nejvhodnější čas, abyste se přihlásili na kurzy. A poté můžete klidně založit podnikání.\nOblast vztahů:\nDnes je velmi důležité nešetřit na sobě. Pamatujte, že jste nejdůležitější osobou ve svém životě a snažte se naplňovat svá materiální přání.\nNastal čas změn, a tyto změny by měly být pouze k lepšímu: jak ve vztahu k sobě samým, tak i ve vztahu s partnerem.\nPokud jste stále nedali svému vztahu oficiální podobu, je na čase to vážně zvážit.\nA pokud jste zatím sami, nespěchejte s navazováním vztahů, dnes je nejlepší čas, abyste se věnovali sebereflexi.\nOblast zdraví:\nHlavní dnes je, abyste se nezabývali sebemrskačstvím. Nesoustřeďte se na negativum, jinak si můžete způsobit nemoci.\nA neseďte příliš dlouho před počítačem nebo telefonem, může to zhoršit Váš zrak.","4":"Dnes je opravdu skvělý den! Pokud jste se neustále projevovali na pracovišti jako schopný pracovník – může dojít k povýšení nebo vyplacení solídní prémie.\nTaké existuje riziko, že Vás dnes mohou oklamat, proto buďte opatrní a nevěřte všemu, co říkají lidé kolem Vás.\nA pokud jste již dlouho toužili spustit svůj projekt/podnikání nebo získat novou práci – pusťte se do toho, vše se podaří!\nA pamatujte na zákon karmy: čiňte dobro, a ono se k Vám vrátí.\nDoporučení:\n\t•\tNež cokoli řeknete, dobře si to promyslete;\n\t•\tDodržujte zákony a nikoho neklamte. Čestnost je dnes důležitá jako nikdy předtím!\n\t•\tNaučte se správně hospodařit se svými penězi, nepromrhávejte je.\n\t•\tStrávte příjemný večer v kruhu blízkých a zahrajte si deskové strategické hry.\n\t•\tPokud vidíte, že někdo je v konfliktu, projděte kolem a nezapojujte se do hádek.\n\nOblast financí:\nLidé kolem Vás se budou snažit manipulovat s Vámi, ale nedovolte jim to.\nA pokud máte v rukou nějakou moc, používejte ji pouze k dobrým věcem.\nDnes je také skvělý den k založení podnikání nebo zahájení studia financí. Proto, pokud jste po tom dlouho toužili, pusťte se do toho!\n\nOblast vztahů:\nV žádném případě nešetřete na sobě peníze! Kupte si to, co jste si dlouho přáli, a udělejte si radost.\nPokud máte milovanou osobu, je vysoká pravděpodobnost, že právě dnes Váš vztah postoupí na novou úroveň.\nA pokud ji zatím nemáte, věnujte se sebereflexi a zjistěte, co je pro Vás nyní prioritnější: vztahy nebo jiná oblast života.\n\nOblast zdraví:\nNezlehčujte své úspěchy, ve skutečnosti jste toho dosáhli hodně!\nŠpatná nálada může vést k nepříjemným nemocem, proto to nedovolte.\nExistuje riziko zhoršení zraku, proto se pokuste odložit všechna elektronická zařízení minimálně 1 hodinu před spaním.","5":"Existuje pravděpodobnost, že se dnes odhalí něco tajného z Vaší minulosti. Nevěřte nikomu, neboť se Vám lidé mohou snadno vloudit do důvěry a oklamat Vás.\nNesuďte nikoho a nebuďte předmětem diskusí, jinak můžete být dalším, koho odsoudí.\n\n\nDoporučení:\n\t•\tZačněte se učit finanční gramotnosti (můžete se zapsat na kurzy).\n\t•\tAnalyzujte své myšlenky, než učiníte jakékoli rozhodnutí. To Vám může pomoci vyhnout se chybám.\n\t•\tDodržujte zákony a nesnažte se nikoho oklamat. Jinak hned přijdou následky.\n\t•\tNeprojevujte zbytečnou zvědavost a nevměšujte se do cizích konfliktů.\n\n\n\nOblast financí:\nDnes nesmíte nikoho oklamat, jinak hrozí riziko podrývání Vaší autority.\nA ano, pokud jste již dlouho toužili spustit svůj projekt nebo podnikání – přestaňte to odkládat, začněte jednat.\n\nOblast vztahů:\nPokud jste ve šťastném vztahu, oceňte svého partnera a ukazujte, jak je pro Vás drahý – pro něj je to velmi důležité.\nA pokud nejste ve vztahu, věnujte se sebereflexi a stanovte si priority ve svém životě.\n\nOblast zdraví:\nNezaměřujte se na negativum, jinak to může vést k problémům se zdravím.\nSnažte se vidět ve všem pozitivum a sami si „vybarvujte“ svůj život.","6":"Pokud máte dnes naplánováno vydání rozhodnutí v nějakém soudním sporu, výhra je zajištěna.\nBuďte maximálně pozorní a ostražití: věnujte pozornost každému detailu, abyste se nedostali do pasti podvodníků.\nA pamatujte na zákon rovnováhy ve vesmíru. Proto, pokud Vám někdo nějak ublížil, neuspěchejte pomstu.\nPříjemná zpráva: dnes Vám mohou přijít peníze, s nimiž jste vůbec nepočítali.\n\n\nDoporučení:\n\t•\tNapište si plán činností na následující týden a důsledně se jím řiďte.\n\t•\tVěnujte se finanční gramotnosti a zjistěte, na co Vám nejvíce odchází peníze. Jak opodstatněné jsou tyto nákupy?\n\t•\tNejdůležitější dnes je být čestní. Pamatujte na to.\n\t•\tSnažte se vyhýbat všem hádkám, se kterými se dnes setkáte.\n\nOblast financí:\nNení třeba honit se za penězi, pokud to jde na úkor ostatních oblastí života. Snažte se udržovat rovnováhu ve všem – tak zažijete skutečné štěstí.\nA pokud máte problémy s penězi, začněte pracovat na svém finančním myšlení. Uvidíte, jak se změní Váš vztah k penězům a jak odlišně s nimi budete nakládat.\n\nOblast vztahů:\nPokud s Vaším partnerem ještě nejste v manželství, dnes je den, kdy to lze snadno napravit – zamyslete se nad tím.\nA pokud zatím nemáte partnera, vychutnejte si svůj status.\nA nezapomeňte si dnes určitě dopřát něco hezkého. Vždyť víte, že nejdůležitější osobou ve Vašem životě jste Vy?\n\nOblast zdraví:\nSnažte se nekritizovat sami sebe, ale vnímat pouze své přednosti. Tak se zlepší i Vaše nálada a celková pohoda, a samozřejmě se zvýší i Vaše motivace pokračovat vpřed.\nA ano, abyste si nepoškodili zrak, dnes nepoužívejte zařízení příliš dlouho."},"9":{"1":"Dnes budete mít chuť vyhledat ústraní. Věnujte čas spa, masáži nebo koupeli se solí. Hlavní je, abyste se nebáli osamělosti: právě v ústraní k Vám přijdou objevy a vhledy. Ale přitom se příliš dlouho nestraňte společnosti.\nTaké Vás dnes mohou požádat o pomoc: buďte štědří a nebuďte lakomí.\n\n\n\nDoporučení:\n\t•\tSnažte se navštívit starší generaci.\n\t•\tOdpusťte urážky a nebojte se někomu otevřít svou duši.\n\t•\tProvádějte duchovní praktiky.\n\t•\tSpojte se s přírodou: obejměte stromy, vyjděte na procházku (můžete se svým domácím mazlíčkem).\n\t•\tOtevřete se rozhovorům.\n\t•\tPomáhejte lidem, věnujte se charitě a dobrým skutkům.\n\t•\tNeignorujte pomoc od okolí, přijímejte ji.\n\t•\tVěnujte se úklidu: Uspořádejte vše doma, v telefonu i ve svých myšlenkách. Vyhoďte vše nepotřebné a to, co již přestalo sloužit.\n\t•\tVyzkoušejte si praxi: Určete si počet dní, po které se vzdáte telefonu a sociálních sítí.\n\t•\tPozorujte, zda Vám vyhovuje trávit čas v naprostém tichu o samotě.\n\n\n\n\n\n\n\n\n\n\nOblast financí:\nDnes je nejlepší čas začít pracovat pro sebe, nebo požádat vedení o individuální projekt.\nMějte také na paměti: před zahájením jakékoli práce v tento den si ji důkladně promyslete.\nKromě toho není vhodné rozdávat nevyžádané rady. Buďte moudří a trpěliví. Vnímejte život jako příležitost, nikoli jako omezení.\nA ano, pokud jste byli pochváleni, není vhodné dívat se na ostatní povýšeně a domnívat se, že jste chytřejší.\n\n\nOblast vztahů:\nDnes je třeba zvláště důvěřovat svému partnerovi. Učte se mu rozumět beze slov a být v harmonii, když jste spolu o samotě.\nA navíc se u Vás pravděpodobně objeví touha nastavit si osobní hranice.\nPokud zatím nejste ve vztahu, pak je dnes nejlepším dnem k užívání si svobody a času pro sebe. Proto věnujte čas naplnění svých přání, pracujte na svých komplexech a trávte více času s přátelkyněmi.\n\n\nOblast zdraví:\nDnes je nejlepší den, abyste se věnovali svému zdraví! Nechte si provést kompletní prohlídku svého organismu a neodkládejte léčbu, pokud Vás něco trápí.\nTaké dnes není vhodné brát si vše příliš k srdci a vnímat cizí bolest jako svou vlastní. Věnujte čas péči o své vlasy, navštivte kosmetičku.\nA pokud jste šťastným rodičem, věnujte pozornost zdraví svých dětí, neboť není vyloučeno, že dnes mohou onemocnět.","2":"S největší pravděpodobností budete dnes mít chuť být o samotě. Pokud cítíte, že je to nutné, určitě si věnujte čas sami sobě.\nOdpočiňte si, požádejte, aby Vás nerušili. V takovém stavu k Vám přijdou důležité myšlenky.\nPokud Vás někdo požádá o pomoc, podávejte pomocnou ruku, bez ohledu na to, kdo to bude.\n\nDoporučení:\n\t•\tBuďte otevření rozhovorům.\n\t•\tProvádějte duchovní praktiky.\n\t•\tPokud máte babičky a dědečky, vydejte se k nim, nebo jim alespoň zavolejte.\n\t•\tAlespoň se trochu projděte, spojte se s přírodou.\n\t•\tVyhoďte vše, co dlouho nepoužíváte, a udělejte si pořádek v telefonu a ve svých myšlenkách.\n\t•\tPokud k někomu chováte zášť, pusťte ji – uleví se Vám.\n\nOblast financí:\nDnes je nejvhodnější čas ukázat svůj profesionální přístup. Pokud pracujete v zaměstnání, požádejte svého nadřízeného, aby Vám přidělil individuální projekt nebo úkol. Máte šanci se prosadit.\nMějte také na paměti, že je třeba projevovat moudrost a trpělivost. Pokud Vás o rady nepožádají, nedávejte je.\nA ano, pokud v sobě pociťujete přebytečnou pýchu, je třeba ji umírnit. Domnívat se, že jste chytřejší než ostatní, pokud jste byli pochváleni, je nesprávné.\n\nOblast vztahů:\nPokud jste zatím sami, nespěchejte, užívejte si svobody a věnujte čas sobě.\nDnes je nejvhodnější den věnovat se sebepoznání. Realizujte svá přání, trávte více času s přáteli a komunikujte.\nA pokud jste ve vztahu, snažte se ještě více důvěřovat svému partnerovi a budovat harmonické vztahy.\n\nOblast zdraví:\nPokud se dnes vyskytne nepříjemná situace u někoho z Vašeho okolí, snažte se ji nebrat příliš k srdci, jinak to může ovlivnit Vaši pohodu.\nVěnujte pozornost svému zdraví – bylo by výborné, kdybyste si nechali provést kompletní zdravotní prohlídku.\nA pokud máte děti, sledujte jejich zdraví, existuje pravděpodobnost, že dnes mohou onemocnět.","3":"Možná Vás dnes osloví s žádostí o pomoc, a to ti, od nichž to nečekáte. Pokud je ve Vašich silách pomoci, neodmítejte.\nA také si věnujte čas sobě: choďte na masáž nebo si dejte koupel, uvolněte se. Ale neponořujte se příliš hluboko do sebe.\n\nDoporučení:\n\t•\tNeuzavírejte se do sebe, snažte se komunikovat s lidmi s otevřeným srdcem.\n\t•\tVěnujte se dobrým skutkům, ale zároveň přijímejte pomoc od okolních lidí.\n\t•\tSnažte se trávit o něco více času sami bez telefonu a dalších zařízení.\n\t•\tPoslouchejte své pocity: jak příjemné to pro Vás je?\n\t•\tVyhoďte vše, co je již dávno nepotřebné. Otevřete se novému životu.\n\t•\tProvádějte meditace a další duchovní praktiky.\n\t•\tPokud máte možnost, navštivte příbuzné starší generace.\n\n\nOblast financí:\nHlavní lekce tohoto dne je, abyste nemysleli, že jste chytřejší než ostatní. Pokud pracujete v zaměstnání, požádejte dnes svého nadřízeného o individuální zadání/projekt. A pokud jej brilantně splníte, existuje pravděpodobnost, že Vám to může pomoci postoupit po kariérním žebříčku.\nA ano, vnímejte život jako příležitost, nikoli jako omezení – v takovém případě je Váš růst nevyhnutelný.\n\nOblast vztahů:\nDnes je důležité se učit budovat harmonický vztah s partnerem: snažte se jej slyšet a naslouchat mu, přistupujte k němu s porozuměním a důvěrou.\nA pokud zatím nemáte partnera, užívejte si všeho, co se ve Vašem životě děje. Plňte si přání, pracujte na svých slabých stránkách a proměňujte je v silné.\n\nOblast zdraví:\nPokud jste dosud nevěnovali dostatečnou pozornost svému zdraví, je na čase to změnit.\nNavštivte dnes lékaře, podstupte prohlídku, pokud Vás něco trápí – neotálejte a léčte se.\nA pokud máte děti, také pečlivě sledujte jejich zdraví. Existuje riziko, že jejich imunitní systém oslabne a oni onemocní.","4":"Nejlepší, co dnes můžete udělat, je strávit čas o samotě.\nVěnujte se tomu, co si přejete: nakupování, čtení, sport – cokoliv.\nPrávě v tento den Vám mohou přijít myšlenky, které Vám pomohou v budoucnosti.\n\nDoporučení:\n\t•\tRáno si udělejte meditaci – to Vás nabije energií na celý den.\n\t•\tNechovejte vůči nikomu zášť, tak pocítíte, že se Vám ulevilo.\n\t•\tSnažte se navštívit své příbuzné ze starší generace.\n\t•\tNebojte se otevírat lidem, není to tak děsivé, jak se Vám zdá.\n\t•\tNepřehlížejte ty, kteří potřebují pomoc. Pokud máte možnost – pomozte.\n\t•\tUspořádejte vše ve svém šatníku, v telefonu, ve svých myšlenkách. A rozlučte se s tím, co Vám již není potřeba.\n\n\nOblast financí:\nNedívejte se na ostatní povýšeně, i když víte, že jste dosáhli více než oni.\nPokud jste dlouho přemýšleli o tom, že byste pracovali pro sebe, pak je dnes ten pravý čas.\nA ještě, pokud Vás nepožádají o radu – nedávejte ji. Buďte moudřejší, jinak hrozí, že poškodíte vztahy s lidmi kolem Vás.\n\nOblast vztahů:\nPokud jste ve vztahu, pak je dnes den, kdy se Vy a Váš partner můžete stát ještě bližšími. Hlavní je – plně mu důvěřujte.\nA pokud zatím nemáte partnera, pak je dnes ten nejlepší den k tomu, abyste si naplno užili „chuť“ svobody.\n\nOblast zdraví:\nAbyste předešli zdravotním problémům, podstupte kompletní vyšetření. A pokud se dnes vyskytnou nepříjemné situace – snažte se nepouštět si je k tělu a nebrat si je příliš k srdci.\nRaději navštivte salon, postarejte se o svou pleť, o vlasy a konečně si odpočiňte.","5":"Pokud máte chuť být o samotě, neodmítejte si to.\nOdpočiňte si a pobuďte ve svých myšlenkách, občas to tak chybí.\nA ještě, ať už Vás dnes kdokoli požádá o pomoc – pomozte. Váš čin se Vám vrátí dobrem.\n\n\nDoporučení:\n\t•\tStrávte čas na čerstvém vzduchu.\n\t•\tUdělejte si svou oblíbenou meditaci.\n\t•\tUdělejte si pořádek v telefonu: smažte všechny nepotřebné fotografie.\n\t•\tOdpusťte všem, vůči kterým cítíte zášť, a sami požádejte o odpuštění ty, kterým jste ublížili.\n\n\nOblast financí:\nPokud jste dlouho chtěli kariérní postup, pak dnes máte šanci vystoupat o úroveň výš. Můžete smělě požádat svého nadřízeného o povýšení nebo převzít odpovědný projekt, do kterého se vložíte na sto procent a ukážete, jak jste hodnotným zaměstnancem.\nA ano, snažte se mírně omezit svou pýchu a nedívejte se na lidi povýšeně, je to nesprávné.\n\nOblast vztahů:\nDnes je den, kdy je třeba naplnit svá přání, dělat to, co Vám dělá radost, a trávit čas s blízkými a rodinou.\nPokud jste ve vztahu – vztah ještě více prohloubit Vám pomůže bezpodmínečná důvěra a vzájemný respekt.\nA pokud zatím vztah nemáte – zatím není vhodné jej budovat, užívejte si čas strávený o samotě.\n\nOblast zdraví:\nDávejte pozor na své zdraví. Nejlepší je provést kompletní zdravotní prohlídku.\nA ano, pokud máte děti – věnujte pozornost i jejich zdraví. A při nejmenších příznacích nemoci podnikněte opatření.","6":"Dnes je nádherný den k tomu, abyste se věnovali dobročinnosti.\nPamatujte, že dobročinnost není jen o penězích, ale také o slovní podpoře.\nA snažte se nepřetěžovat, potřebujete odpočinek.\n\n\nDoporučení:\n\t•\tAktivně komunikujte i s neznámými lidmi: pro Vás to bude skvělá zkušenost.\n\t•\tNebojte se přijímat pomoc od ostatních lidí.\n\t•\tSnažte se trávit méně času s gadgety.\n\t•\tPokud máte možnost – navštivte babičku a dědečka.\n\n\nOblast financí:\nNemyslete si, že jste chytřejší než ostatní. Tyto myšlenky Vás mohou zničit a hrozí, že nakonec přestanete růst a rozvíjet se. Ke všemu přistupujte jako učenec a vstřebávejte cenné informace, které získáváte.\n\nOblast vztahů:\nSnažte se věnovat více pozornosti svému milovanému člověku, pro něj je to nyní velmi důležité. Učte se ho slyšet a naslouchat mu, to velmi posílí Váš vztah.\nA pokud zatím nemáte partnera – pracujte na svých nedostatcích a přeměňujte je v přednosti.\n\nOblast zdraví:\nNeignorujte své zdraví: pokud se necítíte dobře, navštivte lékaře, neotálejte.\nTotéž platí i pro děti: pokud je máte, věnujte maximální pozornost jejich zdravotnímu stavu."},"10":{"1":"Dnes následujte znamení, která Vám posílá vesmír, a nepropásněte příležitosti. Může Vás čekat výlet nebo jiná událost. Hlavní je, abyste na všechno říkali „ano!“.\nKromě toho Vám dnes mohou nabídnout výhodnou dohodu. Proto je důležité být maximálně aktivní.\nA také se dnes může objevit nepřekonatelná touha kontrolovat každou činnost Vašich blízkých. Uvolněte kontrolu a jednoduše si den užijte. A pamatujte: vděčnost za každý okamžik je dnes velmi důležitá.\n\n\n\n\nDoporučení:\n\t•\tBojujte se svým perfekcionismem! Heslo dnešního dne: „Když je něco uděláno dokonale – je to uděláno již příliš pozdě.“\n\t•\tNenechte se nachytat podvodnými schématy, odmítejte pochybné obchody a nepoddávejte se finančním pokušením!\n\t•\tSeznamujte se s novými lidmi, vycházejte na veřejné oslavy, navštěvujte různá setkání a místa.\n\t•\tUspokojte své duchovní, emocionální a fyzické potřeby. Odpovězte na otázky: „Co mi přinese radost, potěšení, štěstí? Co je třeba změnit? V čem nyní potřebuju pomoc?“\n\t•\tSepište si všechny své sny na dlouhodobé období.\n\n\n\n\n\n\n\n\n\n\n\n\nOblast financí:\nMěl(a) byste přehodnotit svůj rozvrh: ten by měl být co nejvíce flexibilní a přizpůsoben Vašim potřebám. Nejlepší variantou bude – dnes si vzít volno a svěřit všechny nedokončené záležitosti kolegovi.\nPamatujte, že nadměrná kontrola nevylučuje chyby.\nTento den je také velmi vhodný k tomu, abyste požádali o povýšení. A pokud podnikáte, pak spuštění nového projektu – úspěch bude zaručen.\n\n\n\nOblast vztahů:\nDnes budete mít chuť vznášet se nad zemí, cítit lehkost a uvolněnost, zapomenout na každodenní rutinu a jednoduše vyzařovat radost. Objeví se u Vás touha neočekávaně odjet na vzdálené mořské pobřeží.\nVáš dnešní stav může přitáhnout nová setkání a lehký flirt se projeví buď jako úspěšný a pevný svazek v budoucnu, nebo jako krátkodobý rekreační románek.\nA pokud již jste ve vztahu, pak se dnes staňte opravdovou inspirací a múzou pro svého partnera, posuňte svůj vztah na novou úroveň. Uspořádejte romantickou večeři, vymyslete zajímavé nápady na společné trávení času.\n\n\n\nOblast zdraví:\nDokonce i těm nejšťastnějším se mohou objevit zdravotní problémy.\nDnes věnujte pozornost sezónnosti: pokud je to teplé období, neseděte dlouho pod klimatizací, a pokud je zima, oblékejte se tepleji, jinak mohou vzniknout problémy s dýcháním.\nTaké byste neměli zneužívat různé nápoje, což může způsobit otoky a problémy s trávicím systémem.\nA snažte se nesedět příliš dlouho, jinak se mohou objevit problémy s oběhovým systémem, které povedou ke křečovým žilám.","2":"Existuje pravděpodobnost, že dnes budete mít silnou touhu kontrolovat vše, včetně činností Vašich blízkých. Snažte se tuto touhu uvolnit, neboť k ničemu dobrému to nepovede.\nVesmír Vám může posílat mnoho znamení, buďte otevřeni všem příležitostem, které se objeví.\n\n\n\nDoporučení:\n\t•\tSepište si své sny, a to nejen na tento rok, ale i na mnoho let dopředu.\n\t•\tBuďte opatrní: existuje riziko, že narazíte na podvodníky!\n\t•\tPamatujte, že nadměrný perfekcionismus v životě spíše škodí, než pomáhá. Pokud jej máte, bojujte s ním.\n\t•\tBuďte otevřeni novým setkáním, aktivněji choďte na akce.\n\n\nOblast financí:\nJe na čase, abyste přemýšleli o odpočinku. Proto bude nejlepším řešením upravit svůj pracovní rozvrh a vzít si alespoň týdenní dovolenou – to Vám dodá mnoho síly a energie k uskutečnění důležitých věcí.\nA pokud pracujete v zaměstnání a nedokážete dosáhnout povýšení, pak je dnes ideální čas. Oslovte svého nadřízeného a prodiskutujte tuto záležitost.\nPokud jste chtěli zahájit vlastní podnikání, začněte dnes dělat první kroky v tomto směru.\n\nOblast vztahů:\nPokud jste ve vztahu, staňte se pro svého partnera opravdovou múzou. Můžete mu dnes připravit nečekané příjemné překvapení, které posílí váš vztah.\nBudete se cítit lehce a uvolněně, a takové rozpoložení obvykle přitahuje nová setkání. Pokud jste sami, buďte otevřeni novým seznámením, neboť to v budoucnu může vést k pevnému svazku.\n\nOblast zdraví:\nDnes neexperimentujte s různými nápoji, může to vést k problémům s trávicím traktem.\nTaké se snažte více pohybovat, oblékat se tepleji a nesedět příliš dlouho, aby se Vám neobjevily křečové žíly.","3":"Dnes je den příležitostí! Může jich být velmi mnoho, hlavní je, abyste nepropásli ty výhodné!\nAnalyzujte každou nabídku, která Vám přijde, a co nejdříve se rozhodujte.\nPokud cítíte, že máte touhu převzít kontrolu nad vším, co se ve Vašem životě děje, snažte se s tím bojovat a prostě si den užívejte.\n\n\nDoporučení:\n\t•\tSnažte se uspokojit fyzické, emocionální a duchovní potřeby, které se dnes u Vás objeví.\n\t•\tVypněte nadbytečný perfekcionismus, dnes Vám nijak nepomůže.\n\t•\tDnes mohou nastat různá pokušení, včetně finančních. Buďte opatrní: mohou to být podvodníci.\n\t•\tNavštivte zajímavou akci nebo místo, kde jste dlouho chtěli být.\n\n\nOblast financí:\nDnes se přiznejte sami sobě, že jste si už dlouho neodpočinuli naplno. Vezměte si týdenní dovolenou, vyrazte někam nebo prostě strávte čas o samotě. To Vás naplní a dodá síly pro další kroky.\nA ano, vypněte nadměrnou kontrolu, protože k ničemu dobrému to nevede.\nJakmile si odpočinete, můžete přemýšlet o spuštění vlastního podnikání nebo požádat o vyšší pozici v práci.\n\nOblast vztahů:\nLehkost, naplněnost, radost – to jsou stavy, které dnes budete prožívat. Pokud jste sami, čekejte zajímavá setkání, která mohou vést k něčemu velmi vážnému.\nA pokud jste ve vztahu, věnujte dnes svému partnerovi maximum času a pozornosti. Uvidíte, že váš vztah se ještě více posílí.\n\nOblast zdraví:\nDnes se rozhodně oblékejte podle počasí: pokud je zima, noste teplé věci a neseděte pod klimatizací, jinak se můžete snadno nachladit.\nPohybujte se více: běhejte, choďte. Hlavní je, abyste neseděli na místě, aby se Vám neobjevily křečové žíly.","4":"Dnes můžete obdržet znamení shůry, které Vám ukáže, jak postupovat v konkrétní situaci.\nA také Vám může dnes přijít velmi lákavá nabídka. Souhlaste s ní.\nA ano, přestaňte všechny kontrolovat, naučte se jednoduše užívat si každý okamžik života.\n\n\nDoporučení:\n\t•\tNěkdy udělat něco „aspoň nějak“ je mnohem lepší, než čekat, až to uděláte „perfektně“.\n\t•\tOdmítejte pochybné obchody, existuje riziko, že skončíte v rukou podvodníků.\n\t•\tBuďte otevřeni novým setkáním, aktivně navštěvujte akce.\n\t•\tSnažte se pochopit, co Vám konkrétně nyní chybí. A snažte se to doplnit.\n\t•\tNebojte se snít! Zaznamenávejte jakákoliv, i ta nejodvážnější přání.\n\n\nOblast financí:\nNeměli byste zaplňovat svůj rozvrh zbytečnými záležitostmi. Přehodnoťte ho a dnes se vzdávejte toho, co lze odložit nebo zrušit. Nerozdělujte svou pozornost na obrovské množství věcí, a ještě lépe – vydejte se na krátkou dovolenou, alespoň na několik dní.\nA také, pokud pracujete v zaměstnání, pak je dnes vhodný den k tomu, abyste probrali se svým nadřízeným možnost povýšení nebo zvýšení platu.\n\nOblast vztahů:\nStav dnešního dne bude naprosto lehký a dokonce vzdušný – užívejte si to!\nJe zcela možné, že se dnes seznámíte se zajímavou osobou opačného pohlaví, se kterou může vzniknout vážný vztah.\nA pokud máte milovanou osobu, připravte jí příjemné překvapení, čímž se Váš vztah ještě více posílí.\n\nOblast zdraví:\nOblékejte se podle počasí, jinak hrozí, že onemocníte. A snažte se nepít mnoho různých nápojů, to může vést k problémům s trávicím traktem.\nSnažte se více chodit na procházky – hlavní je, abyste neseděli, jinak si můžete způsobit křečové žíly.","5":"Pokud nyní máte nějaké potíže, zeptejte se vesmíru, co dělat. Určitě Vám dá odpověď. Hlavní je, abyste jí pozorně naslouchali.\n\n\n\nDoporučení:\n\t•\tSněte ve velkém a věřte, že vše je možné!\n\t•\tPokud Vás dnes někdo pozve na akci, neodmítejte tuto příležitost.\n\t•\tDnes Vás může vesmír prověřovat, snažte se tyto zkoušky projít.\n\t•\tSnažte se k věcem přistupovat jednodušeji.\n\n\n\nOblast financí:\nPracujete příliš mnoho. Zamyslete se nad tím, že byste si odpočinuli. Pokud máte možnost, vezměte si dovolenou a vydejte se někam – tak můžete skvěle načerpat síly.\nA pokud jste již dlouho toužili po založení vlastního podnikání, je čas se v tomto směru posunout. Nebojte se, všechno se podaří.\n\nOblast vztahů:\nInspirujte svého partnera (způsoby si vyberte sami), to Vám pomůže stát se ještě bližšími a Váš vztah se stane ještě vřelejším.\nDnes existuje šance, že se seznámíte s osobou, se kterou se rozvine živý románek. Ovšem zda přeroste v něco vážnějšího, bude do značné míry záviset na Vás.\n\nOblast zdraví:\nSnažte se dnes jíst čerstvé domácí jídlo, více se hýbat a oblékat se podle počasí, abyste si nezpůsobili zdravotní problémy.","6":"Dnes budete mít 1000 a 1 možnost pro růst, využijte ji!\nMůžete obdržet velmi lákavé nabídky, dobře je promyslete.\nA snažte se neobtěžovat své blízké nadměrným kontrolováním, věnujte se pouze svému životu.\n\n\n\nDoporučení:\n\t•\tBuďte opatrní a snažte se rozlišit pokušení od skutečných nabídek.\n\t•\tNeodkládejte věci na později jen proto, že je chcete dovést k dokonalosti. Existuje riziko, že je nikdy nedokončíte.\n\t•\tNeseděte doma, vydejte se na veřejné místo a navazujte nová přátelství.\n\n\n\nOblast financí:\nVěnujte čas sami sobě. Pobuďte si v tichu, věnujte se tomu, co Vás těší. To Vám pomůže načerpat síly a energii.\nPřestaňte vše a všechny kontrolovat, a pocítíte, jak moc se Vám uleví.\nA pokud jste již dlouho chtěli požádat o zvýšení platu, ale bojíte se to udělat – rozhodněte se, jednejte! Dnes je ten pravý čas.\n\nOblast vztahů:\nVáš den bude naplněn pozitivní energií. Možná Vás čeká příjemné setkání s osobou opačného pohlaví, z něhož může vzejít velmi pevné a upřímné spojení.\nA pokud máte milovanou osobu, snažte se s ní strávit co nejvíce času. To bude velkým přínosem pro Váš vztah.\n\nOblast zdraví:\nAby se předešlo křečovým žilám, snažte se více pohybovat (zejména pokud máte převážně sedavý způsob života).\nA snažte se nesedět pod klimatizací, abyste se nenachladili."},"11":{"1":"Dnešní den byste měli zahájit fyzickými cvičeními. To Vám nastaví správnou náladu a stabilizuje Vaše psychické rozpoložení.\nPokud dnes pocítíte úbytek sil, věnujte pozornost tomu, kam se Vaše energie ubírá. Je třeba se naučit relaxovat a dovolit si odpočinek. K tomu skvěle poslouží: návštěva fitness klubu, masáže, jóga a další praktiky pro rozvoj těla a úplnou relaxaci.\n\n\nDoporučení:\nOvládejte své emoce, neprojevujte agresi! Učte se uznávat své CHYBY.\n\t•\tProvádějte duchovní praktiky: meditaci, stání na hřebících, mantry, dechová cvičení.\n\t•\tOdstraňujte úzkostné myšlenky – k ničemu dobrému Vás to nevede.\n\t•\tVyhýbejte se konfliktům, aby den proběhl co nejpříznivěji.\n\t•\tNasměrujte svou energii na pomoc lidem různými způsoby: poskytujte podporu, pomáhejte dostat se ze složitých situací, věnujte se charitě, účastněte se společenských projektů apod.\n\t•\tUčiňte to, co jste dlouho odkládali.\n\t•\tSepište si pracovní plán na následující měsíc.\n\t•\tZpracujte svou potlačenou emoci. K tomu můžete sportovat, zakřičet si v lese, tančit, dupat nohama, trhat papír, uklízet, umývat nádobí, věnovat se declutteringu apod.\n\t•\tNenuťte se něco dělat násilím. Pokud existuje úkol, který „je třeba“ splnit, ale nemáte na to chuť – vymyslete si motivaci, odměňte se něčím po jeho splnění; rozdělte úkol na etapy.\n\n\n\n\n\n\n\n\n\n\n\n\nOblast financí:\nDnes můžete pracovat velmi hodně: získáte spoustu energie a síly.\nTaké Vás čeká úspěch jak v kariéře, tak v podnikání. Dosáhnete svých cílů, pokud k nim budete směřovat, ale nezapomínejte na odpočinek.\nTaké dnes byste se měli věnovat charitě. Čím více dáte, tím více dostanete.\n\nOblast vztahů:\nDnes se u Vás může projevit ego. Zbavte se pýchy a netrpělivosti vůči ostatním.\nNasměrujte svou energii na pomoc a tvoření, nikoli na destrukci. Učte se zdravě projevovat své emoce, a tehdy k Vám přijde soucit.\nA také dnes můžete přinést mnoho užitku svému okolí – jednejte!\n\nOblast zdraví:\nDnes můžete být agresivní. Mohou nastat rvačky a dokonce útoky na okolí!\nUklidněte svůj temperament a naučte se ovládat své emoce. Věnujte se sportu, fyzické aktivitě, více choďte na procházky, provádějte tělesné a duchovní praktiky, obnovujte svůj psychický systém a tělo, abyste měli vždy dostatek zdrojů.\nPokud nebudete dodržovat doporučení, mohou nastat zlomeniny, otřesy mozku a zranění. Mohou se objevit nepříjemní lidé, kteří Vás chtějí vyvést z míry.\nTaké v tento den byste neměli podstupovat operace.","2":"Dnes se mohou objevit problémy s Vaším zdravotním stavem a hlavně – je třeba cítit příčinu. Snažte se více odpočívat, učte se relaxovat.\nDen je nejlepší začít sportem (pokud ne intenzivním, tak alespoň jemným protahováním). To Vám pomůže naladit se na den.\n\n\nDoporučení:\n\t•\tNenechte se vyprovokovat.\n\t•\tPokud cítíte, že jste nervózní – věnujte se meditaci.\n\t•\tSnažte se neprojevovat agresi.\n\t•\tNasměrujte svou energii na dobré skutky pro okolí.\n\t•\tNenuťte se něco dělat. Ale pokud je něco třeba udělat, vymyslete si hru a slibte si odměnu za splnění úkolu.\n\n\nOblast financí:\nDnes budete mít na práci hodně síly a energie, ale nepřetěžujte se!\nPokud máte podnik nebo budujete kariéru – čeká Vás úspěch. Tento den bude snazší směřovat k Vašim cílům než obvykle, tak do toho.\nA pamatujte: čím více dáváte, tím více dostáváte.\n\nOblast vztahů:\nNejdůležitější dnes je snažit se zbavit pýchy, jinak by Vás mohla zničit.\nPokud cítíte, že můžete pomoci svému okolí – jednejte rozhodně!\n\nOblast zdraví:\nNasměrujte dnes všechny negativní emoce na sport. A také se věnujte duchovním praktikám – to Vám pomůže zůstat v kondici.\nV tento den se mohou vyskytnout zranění a zlomeniny, buďte opatrní a pozorní.\nTaké je vysoká pravděpodobnost, že se objeví lidé, kteří si to s Vámi budou chtít vyřídit. Nenechte se tím vyprovokovat a především – nevstupujte do sporů a konfliktů.","3":"Naučte se relaxovat a nepřikládat přílišnou důležitost některým událostem. V tom Vám pomohou relaxační praktiky, masáže, jóga a další.\nDen začněte sportem: s těmi cvičeními, která Vás nejvíce nabijí.\n\n\nDoporučení:\n\t•\tSnažte se nasměrovat svou energii na dobré skutky a pomoc druhým. To se Vám jistě vrátí.\n\t•\tDnes bude velmi užitečné postavit se na hřebících, provést dechová cvičení.\n\t•\tUčte se uznávat své chyby: je to velmi důležité pro Vaši další cestu.\n\t•\tPokud máte úkol, který jste dlouho odkládali – splňte jej dnes.\n\t•\tSepište si pracovní plán na následující měsíc. Nezapomeňte vyhradit dostatek času na odpočinek.\n\t•\tPokud cítíte, že máte v sobě potlačenou emoci – pracujte s ní. K tomu můžete zakřičet, dupat, tančit apod.\n\n\nOblast financí:\nTento den věnujte charitě. Pamatujte jedno jednoduché pravidlo: čím více dáte, tím více dostanete.\nTaké dnes budete snadno dosahovat svých cílů, ale především – nezapomínejte na odpočinek.\n\nOblast vztahů:\nDnes se může projevit Vaše ego. Je třeba se snažit být tolerantní vůči ostatním a nasměrovat svou pozornost a energii na tvoření, nikoli na destrukci.\nPokud cítíte, že Vašim blízkým chybí Vaše pomoc – jednejte, bude Vám to odměněno!\n\nOblast zdraví:\nNejdůležitější dnes je naučit se ovládat své emoce. Snažte se je nevylévat na své blízké a být více tolerantní.\nRaději se věnujte duchovním praktikám, meditacím, abyste cítili energii a naplnění.\nNedodržení doporučení může vést k nepříjemným následkům, například ke zlomeninám, otřesům mozku, zraněním.","4":"Nejlepší je začít den během nebo alespoň ranním cvičením. To Vás nabije energií na celý den.\nA důležitý úkol na dnešek: naučte se relaxovat a nepřikládejte přílišnou důležitost probíhajícím situacím. K tomu provádějte relaxační praktiky. Tak pocítíte, že se Vám ulevuje.\n\n\nDoporučení:\n\t•\tNeodkládejte důležité záležitosti na jiný den.\n\t•\tNepoddávejte se negativním emocím.\n\t•\tRáno i večer určitě meditujte.\n\t•\tPomáhejte svému okolí, ať už slovem či skutkem.\n\t•\tNaplánujte si pracovní dobu na týden nebo dokonce na měsíc. Nepřetěžujte se.\n\t•\tZkuste identifikovat emoci, kterou potlačujete – k tomu můžete udeřit polštář, zakřičet, dupat nohama atd.\n\n\nOblast financí:\nDnes budete mít nesmírné množství energie, ale nasměrujte ji správným směrem.\nV práci a v podnikání půjdou všechny záležitosti úspěšně. Snažte se nepřetěžovat a nezapomínejte na odpočinek.\nA nezapomeňte se dnes zapojit do charitativních aktivit. To se Vám vrátí dobrým způsobem, a to několikanásobně.\n\nOblast vztahů:\nBuďte trpělivější vůči svému okolí a neprojevujte agresi, abyste se vyhnuli konfliktům.\nPamatujte, že můžete poskytnout mnoho dobra a užitku těm, kteří jsou kolem Vás. Učiňte vše, co je ve Vaší moci.\n\nOblast zdraví:\nSnažte se ovládat své emoce a zbavit se negativity. Nebude to jednoduché, ale vše je ve Vašich rukou. Uklidnit se Vám pomohou sportovní aktivity nebo meditace.\nA ano, neignorujte doporučení, jinak hrozí riziko, že utrpíte zranění.","5":"Pokud pocítíte indispozici, přestaňte pracovat nebo se věnovat jiným činnostem. Dopřejte si odpočinek a zotavení.\nA obecně, ráno se věnujte sportu. Pokud nemáte možnost či chuť na intenzivní tréninky, zvolte raději jógu.\n\n\nDoporučení:\n\t•\tAť Vás kdokoliv vyprovokuje, držte se v klidu.\n\t•\tSnažte se neprojevovat negativní emoce, jinak to může ovlivnit Váš stav.\n\t•\tPokud cítíte napětí nebo zlost, proveďte dechové cvičení.\n\t•\tPokud potřebujete něco udělat, ale opravdu se Vám nechce, slibte si odměnu za splněný úkol.\n\t•\tČinte dobro.\n\n\nOblast financí:\nDnes budete mít obrovskou touhu pracovat, a to velmi intenzivně. Snažte se však zastavit ve správný okamžik, abyste se nepřetížili.\nNavíc Vám půjdou všechny činnosti velmi snadno. Proto pokud máte globální cíle, začněte dnes podnikat kroky k jejich dosažení.\n\nOblast vztahů:\nSnažte se omezit svou hrdost, nic dobrého Vám nepřinese.\nA pomáhejte těm, kteří to potřebují. Nebojte se, ucítíte, kterým lidem je třeba věnovat zvláštní pozornost.\n\nOblast zdraví:\nJe pravděpodobné, že dnes bude mnoho negativních emocí. Provádějte duchovní i tělesné praktiky, abyste se zbavili negativity.\nJinak hrozí, že se vážně pohádáte s okolím. Snažte se držet své emoce pod kontrolou a pamatujte: nevstupujte do konfliktů, ať Vás kdokoliv vyprovokuje.","6":"Začněte ráno duchovními praktikami. To Vám pomůže nabudit se na den a zbavit se úzkostných myšlenek. Jaké praktiky provést – vyberte si sami.\n\n\n\nDoporučení:\n\t•\tPokud je to možné, navštivte praktiku stání na hřebících. Po ní pocítíte lehkost a naplnění.\n\t•\tNadměrná tvrdohlavost a hrdost k ničemu dobrému nevedou. Přiznejte si, že i Vy se občas mýlíte.\n\t•\tDělejte si přestávky v práci, abyste se nepřetížili.\n\t•\tPracujte se svými emocemi. Pokud máte emoci, kterou jste neprožili – například hněv, zuřivost, smutek apod. – snažte se ji prožít, abyste pocítili úlevu.\n\n\n\nOblast financí:\nVěnujte dnešní den dobrým skutkům. Nezpochybňujte, že se Vám dobro vrátí.\nPokud již dlouho toužíte dosáhnout nějakého cíle, udělejte dnes vše, co je ve Vašich silách. Uvidíte, budete mnohem blíže svému přání.\n\nOblast vztahů:\nSnažte se tvořit, nikoli ničit. Vaše ego a hrdost mohou být právě těmi ničiteli. Proto se je pokuste zmírnit a přistupujte k okolí i ke všemu, co se děje, s trpělivostí a hlubokým porozuměním.\n\nOblast zdraví:\nNadměrné projevování emocí Vám může uškodit. Snažte se je nevylévat na nikoho, zejména na rodinu a blízké.\nDále hrozí riziko zranění a otřesů mozku, proto buďte opatrní a dávejte pozor, kam chodíte."},"12":{"1":"Dnes se Vám může objevit pocit vyprázdnění a sklíčenosti. Je to ta situace, kdy se zdá, že je vše v pořádku, ale v určitém okamžiku si uvědomíte, že nemáte žádné konkrétní plány či cíle, sílu, pocity ani touhy něco dělat.\nAby nedošlo k propadu do tohoto stavu, začněte den pozitivním myšlením: vyslovujte si afirmace, věnujte se praktikám vděčnosti a vizualizace.\nTaké si napište „Z“ seznam úkolů, které dnes splníte, abyste si udělali radost, a určitě je realizujte. Dnes se Vám může objevit touha věnovat se tvořivosti – neodmítejte si to. Navíc se pravděpodobně začnete dívat na mnohé věci z „jiného úhlu“.\n\n\n\nDoporučení:\n\t•\tNepodlehněte sklonu k sebeobětování vůči komukoli či okolnostem.\n\t•\tPřistupujte s pochopením ke všem událostem, které se kolem Vás odehrávají.\n\t•\tZavolejte své mamince, strávte s ní čas. Můžete se setkat také s přítelkyněmi nebo se zúčastnit ženského kruhu.\n\t•\tSprávně si stanovujte priority, aniž byste se obětovali.\n\t•\tNebojte se účtovat si za svou práci a učte se říkat „ne“.\n\t•\tNaučte se, jak se dostat z pocitů úzkosti, apatie. Pomohou Vám k tomu cvičení jógy, nové tvůrčí záliby (od péče o bonsaje až po malování) či cestování.\n\t•\tVečer si pusťte motivační filmy – především příběhy o úspěchu, snaze nepropadat sklíčenosti a o lidech, kteří se nebojí těžkostí. Také filmy o zakladatelích vlastních korporací nebo o velkých sportovcích.\n\n\n\n\n\n\n\n\n\n\n\n\n\nOblast financí:\nDnes Vám mohou peníze přicházet prostřednictvím tvořivosti, nového pohledu na svět, odevzdání a služby.\nTento den můžete vytvořit něco nového: projekt, nový přístup, umělecké dílo či akci. Hlavní je – neváhejte a jednejte.\n\n\nOblast vztahů:\nV tento den Vás budou lidé okolo prosit o pomoc a Vy jim nebudete moci říci ne.\nNyní je pro Vás velmi důležité dávat a pomáhat, ale nezapomínejte na sebe a pamatujte, že Vy jste to nejdůležitější, co máte. Proto se nejprve naučte milovat a věnovat se sami sobě a teprve potom ostatním.\n\n\nOblast zdraví:\nDnes u Vás může nastat depresivní stav. Může se Vám chtít utéci do ústraní a skrýt se před světem.\nAby se Vám ulevilo, věnujte se během dne hlasovým a tělesným cvičením. Ráno Vám skvěle poslouží rozcvičky, mantry, jóga a masáže.","2":"Pamatujte, že to, jak Váš den proběhne, závisí na Vás. Snažte se dělat si co největší radost. Pokud budete mít chuť se něčím zabývat či něco koupit – neodmítejte si to.\nAby nedošlo k propadu do sklíčenosti, vyslovujte si afirmace a na konci dne věnujte chvíli praxi vděčnosti.\n\n\nDoporučení:\n\t•\tVěnujte čas své mamince: zavolejte jí, napište nebo se s ní setkejte.\n\t•\tV žádném případě se neobětovávejte.\n\t•\tSnažte se s pochopením přistupovat ke každé situaci, která se dnes odehraje.\n\t•\tUčte se říkat „ne“.\n\t•\tPusťte si motivační film o lidech, kteří se nebojí těžkostí, a zamyslete se nad ním. To Vám pomůže nabrat odvahu a lépe se rozhodovat v nejednoznačných situacích.\n\n\nOblast financí:\nTento den je dnem nových začátků: můžete vytvořit něco, co přinese dobro světu.\nHlavní je – jednejte a nezastavujte se.\n\nOblast vztahů:\nV tento den je potřeba pomáhat ostatním, ale zároveň nezapomínat na sebe.\nJe také velmi důležité nejprve se naučit milovat a věnovat se sami sobě, a teprve potom ostatním.\n\nOblast zdraví:\nZdraví a celkový stav se dnes mohou zhoršit. Může se Vám chtít skrýt se před všemi a být sami se sebou. Pamatujte, že si můžete sami pomoci: věnujte se během dne duchovním praktikám a meditacím.\nMůžete se také věnovat sportu, józe nebo zajít na masáž.","3":"Dnešní den může být morálně náročný. Může Vás obklopit apatie a sklíčenost. Když se zdá, že neexistuje pochopení, jak dál žít, že nejsou žádné cíle a plány do budoucna.\nPokud to cítíte, nezapomínejte si vyslovovat afirmace a učte se všímat si toho dobrého, co se během dne již stalo.\nA nezapomeňte si napsat „Z“ seznam důležitých a příjemných činností, které dnes pro sebe bezpodmínečně splníte.\n\n\nDoporučení:\n\t•\tUčte se správně stanovovat priority.\n\t•\tNebojte se účtovat si za svou práci.\n\t•\tSetkejte se s přítelkyněmi, můžete si společně vyzkoušet duchovní praktiku.\n\t•\tNepodlehněte sklonu k sebeobětování.\n\t•\tPusťte si motivační film a nechte se jím nabít.\n\t•\tNajděte si nové záliby: jógu, malování apod.\n\n\nOblast financí:\nAbyste vydělali více peněz – věnujte se dnes tvořivosti a více se odevzdávejte.\nPokud jste měli v úmyslu spustit nový projekt – neseďte se založenýma rukama a jednejte.\n\nOblast vztahů:\nVaši blízcí dnes mohou potřebovat pomoc, nenechávejte je v těžké situaci. V tento den je velmi důležité pomáhat ostatním, ale zároveň nezapomínat na sebe.\nMilujte se a věnujte se sami sobě, a pak budete mít dostatek sil dávat dál.\n\nOblast zdraví:\nDnes je třeba být opatrný a věnovat více času sám sobě, jinak hrozí, že se u Vás rozvine depresivní stav.\nNezapomeňte se věnovat tělesným a hlasovým cvičením – tak pocítíte úlevu.","4":"Začněte ráno pozitivně: věnujte se praxi vděčnosti, vyslovte si afirmace.\nNaplánujte si den a zařaďte do něj činnosti, které Vás potěší. Nezapomeňte je určitě splnit.\n\n\n\nDoporučení:\n\t•\tNepřijímejte roli oběti, volte sami sebe a učte se odmítat ostatní.\n\t•\tPokud si vyděláváte peníze poctivou prací – nebojte se je přijímat.\n\t•\tVěnujte čas své mamince, setkejte se s přítelkyněmi.\n\t•\tUspořádejte filmový večer a vyberte si film o příběhu úspěchu nějaké slavné osobnosti.\n\t•\tNeberte si dění příliš osobně.\n\n\n\nOblast financí:\nVěnujte se tvořivosti – právě prostřednictvím ní Vám dnes mohou přicházet peníze.\nPokud jste již dlouho chtěli založit projekt, podnik, akci apod. – neodkládejte to na později, jednejte!\n\nOblast vztahů:\nVaši blízcí mohou potřebovat Vaši pomoc. Pokud jste schopni pomoci – snažte se jim neodmítat.\nAle nezapomínejte ani na sebe. Vždy nejprve pečujte o sebe a teprve potom o ostatní. Vezměte si to za své pravidlo.\n\nOblast zdraví:\nZačněte ráno jógou, masáží a dalšími oblíbenými praktikami. To nastaví náladu na celý den.\nNicméně se může stát, že nebudete mít tu nejlepší náladu – budete mít chuť být o samotě. Nevyčítejte si to, dopřejte si to.","5":"Dnes si rozhodně udělejte radost. Udělejte to, co jste už dlouho chtěli, ale neustále to odkládali.\nA abyste si udrželi pozvednutou náladu po celý den, vyslovujte si afirmace.\n\n\n\nDoporučení:\n\t•\tPromluvte si se svou maminkou od srdce – to Vás sblíží.\n\t•\tVečer můžete věnovat motivačnímu filmu o lidech, kteří dosáhli kolosálních úspěchů ve svém oboru. To Vás velmi nabije energií.\n\t•\tPamatujte, že Vy jste tou nejdůležitější osobou ve svém životě.\n\t•\tSnažte se přistupovat s pochopením ke všem událostem, které se dnes stanou.\n\n\n\nOblast financí:\nVšechno nové, čím se dnes budete zabývat, bude mít úspěch. Hlavní je, aby to přinášelo dobro světu.\nVšechno je ve Vašich rukou – jednejte.\n\nOblast vztahů:\nNeodmítejte pomoc ostatním, ale nezapomínejte ani na sebe.\nJe naprosto důležité naučit se milovat sami sebe a věnovat se sobě, a teprve potom ostatním.\n\nOblast zdraví:\nVaše zdraví dnes nemusí být na té nejlepší úrovni, ale zlepšit své rozpoložení Vám pomohou meditace a duchovní praktiky.\nPokud máte chuť – zajděte na masáž nebo na jógu. Pozitivní efekt ucítíte okamžitě.","6":"Den může být náročný, buďte na to připraveni. Může se objevit špatná nálada a nedostatek sil na činnosti.\nPokud Vás tento stav zasáhne – věnujte se meditaci a snažte se v malých věcech hledat pozitivum.\nA ještě si udělejte radost a kupte si to, co jste si již dlouho přáli. To Vám velmi zvedne náladu.\n\n\n\nDoporučení:\n\t•\tUčte se volit sami sebe, neobětovávejte se pro ostatní.\n\t•\tNebojte se uvádět cenu své práce.\n\t•\tSkvělým řešením bude účast na ženském kruhu.\n\t•\tUčte se rozlišovat mezi tím, co je důležitější, a tím, co méně.\n\t•\tVyberte si film, který Vás nabije energií k činům, a pusťte si jej.\n\t•\tZačněte si osvojovat nové užitečné návyky, například vypít sklenici vody každé ráno, věnovat se józe apod.\n\n\n\nOblast financí:\nČím více dáváte – tím více získáváte. To by měl být Vaše dnešní motto.\nA ano, všechna dnešní začínání jsou odsouzena k úspěchu, tak neváhejte a jednejte.\n\nOblast vztahů:\nNenechávejte své blízké v těžkých situacích, ale zároveň se úplně nevzdávejte sami sebe. Především se postarejte o sebe a o své blaho. Pamatujte: můžete pomoci a podpořit, ale nemusíte řešit cizí problémy.\n\nOblast zdraví:\nDnes se snažte strávit čas sami se sebou a odpočinout si, jinak se můžete dostat až k vyhoření.\nVěnujte se hlasovým či tělesným cvičením – ucítíte, jak je Vám stále lépe."},"13":{"1":"Dnes Vám mohou přijít nové nabídky, které přinesou změny ve Vašem životě. Tento den je příznivý pro očistu a transformaci vnitřního i vnějšího. Snažte se ke všemu přistupovat s lehkostí, postavte se svým strachům – právě tam spočívá Váš růst.\n\n\n\nDoporučení:\n\t•\tSestavte plán, díky němuž budete měnit svůj život k lepšímu.\n\t•\tVyčistěte si zápisník, alba s fotografiemi a videi.\n\t•\tVěnujte se sportu.\n\t•\tVyhýbejte se nerozhodnosti a nezodpovědnosti.\n\n\n\nOblast financí:\nDnes je ideální den pro zahájení nového projektu. Je čas opustit staré a umožnit uskutečnění i těch nejbláznivějších nápadů.\nDnes je také příznivé uzavírat nové dohody nebo rušit ty staré. A je to také správný čas opustit práci, kterou nemáte rádi.\n\nOblast vztahů:\nDnes se mohou objevit zkoušky, ale Vaším úkolem je nenechat se vyprovokovat a nevstupovat do konfliktů. Pokud zatím nejste ve vztahu, existuje pravděpodobnost, že dojde k osudovému seznámení, potkáte svou druhou polovičku. A pokud již máte vztah, může se dostat na novou úroveň blízkosti.\n\nOblast zdraví:\nDnes je důležité dodržovat rovnováhu mezi prací a odpočinkem, nepřetěžujte se.\nTaké se vyhýbejte intenzivní fyzické zátěži, nezvedejte těžká břemena, jinak hrozí riziko úrazu nebo zranění zad.","2":"Dnes je den očisty a transformace. Přistupujte ke změnám s lehkostí, nechte odejít vše staré a nepotřebné s lehkostí. Nastal čas změn, otevřete své srdce novému. V tento den je příznivé se přestěhovat, změnit práci nebo se vydat na cestu.\n\n\n\nDoporučení:\n\t•\tPřistupujte ke změnám s lehkostí.\n\t•\tUdělejte pořádek doma.\n\t•\tVydejte se na masáž.\n\t•\tOdstraňte z telefonu zbytečné chaty a aplikace.\n\n\n\nOblast financí:\nDnes je ideální den pro zahájení nového projektu. Je čas opustit staré a umožnit uskutečnění i těch nejbláznivějších nápadů.\nDnes je také příznivé uzavírat nové dohody nebo rušit ty staré. A je to také správný čas opustit práci, kterou nemáte rádi.\n\nOblast vztahů:\nDnes se mohou objevit zkoušky, ale Vaším úkolem je nenechat se vyprovokovat a nevstupovat do konfliktů. Pokud zatím nejste ve vztahu, existuje pravděpodobnost, že dojde k osudovému seznámení, potkáte svou druhou polovičku. A pokud již máte vztah, může se dostat na novou úroveň blízkosti.\n\nOblast zdraví:\nDnes je důležité dodržovat rovnováhu mezi prací a odpočinkem, nepřetěžujte se.\nTaké se vyhýbejte intenzivní fyzické zátěži, nezvedejte těžká břemena, jinak hrozí riziko úrazu nebo zranění zad.","3":"Toto je den vnitřních a vnějších změn. Nastal čas, kdy budete muset učinit rozhodnutí a pochopit, jaký život chcete. Stanovte si úkoly a cíle, které přinesou změny. Vykročte ze své komfortní zóny a pochopte: jako dříve už to nebude, je čas pustit to staré.\n\n\n\nDoporučení:\n\t•\tUdělejte si svou oblíbenou meditaci.\n\t•\tUdělejte si koupel se solí.\n\t•\tVyhoďte z domu 100 věcí (například 1 sponka = 1 věc).\n\t•\tZačněte výzvu „30 dní ranního cvičení“.\n\n\n\nOblast financí:\nDnes stojíte na prahu před/za a jen Vy rozhodujete, jaká bude Vaše budoucnost. Všechna přijatá rozhodnutí přinesou transformaci.\nNastal čas opustit práci, kterou nemáte rádi, zakoupit vzdělání, po kterém jste dlouho toužili, ale bojíte se za něj utratit peníze. Nastal čas vyjít do světa a oznámit svou přítomnost. Pokud chcete založit podnik, sestavte dnes obchodní plán.\n\nOblast vztahů:\nDnes mohou vztahy dosáhnout nové úrovně: ty konstruktivní se transformují a stanou se ještě pevnějšími, zatímco destruktivní mohou skončit.\nPokud zatím nejste ve vztahu, dnes můžete potkat svůj osud. Hlavní je, abyste se nebáli pustit to staré a přijmout to nové.\n\nOblast zdraví:\nDnes se nedoporučuje podstupovat rizika a vystavovat svůj život nebezpečí. Dejte svému organismu možnost odpočinku, vydejte se na masáž, zaplavejte si v bazénu nebo si prostě odpočiňte.\nTaké je příznivé nechat provést kompletní zdravotní prohlídku, věnujte zvláštní pozornost zádům a štítné žláze.","4":"Energie čísla 13 symbolizuje radikální změny, znovuzrození a transformaci života. Toto období může zahrnovat změnu zaměstnání, činnosti a okolností.\nBuďte připraveni na jakékoliv změny. Dnes Vás čekají nová seznámení, stejně jako příjemné i nepříjemné situace.\nA pamatujte: změna prostředí otevírá nové možnosti.\nOsvobozením se od minulosti získáte nové.\n\n\n\nDoporučení:\n\t•\tVyhýbejte se váhání, nezodpovědnosti a konfliktům.\n\t•\tNaučte se přijímat závazky.\n\t•\tProjevujte soucit s lidmi kolem Vás.\n\t•\tVzdalte se zastaralých myšlenek, nápadů a vztahů.\n\t•\tRiskantní nápady je lepší odložit na příznivější okamžik.\n\n\n\nOblast financí:\nPokud Vás již dávno napadla myšlenka začít vlastní podnikání, dnes je nejvhodnější čas pro to. Ale předtím byste měli pracovat na svých finančních znalostech, abyste správně investovali prostředky.\n\nOblast vztahů:\nV osobním životě to může znamenat změnu partnera, ukončení toxických vztahů nebo radostnou událost – například narození dítěte. Toto období také přispívá k duchovnímu růstu a osobní transformaci, zejména při práci na vnitřních problémech.\n\nOblast zdraví:\nZačněte se starat o své zdraví, vzdalte se škodlivých návyků a dbejte na svou stravu. Je důležité nechat odejít to, co je již zastaralé a nepřináší nic nového či posouvajícího vpřed. To Vám pomůže přinést do života čerstvou energii a vytvořit základ pro úspěšnou budoucnost.","5":"Dnes není vhodné riskovat a volit extrémní druhy zábavy. Je to čas zásadních změn a prudkých zvratů osudu. Mohou nastat události, po nichž Váš život již nebude stejný. Tyto události mohou být jak pozitivní, tak méně příjemné. Je důležité je přijmout, ať už jakékoliv jsou.\nPamatujte, Vaše role – přijímání, připravenost na změny a moudrost při rozhodování.\n\n\n\nDoporučení:\n\t•\tOsvoboďte se od věcí, které už dávno ztratily svou hodnotu, a rozlučte se s tím, co Vás neoslovuje a nenabíjí.\n\t•\tOtevřete se změnám, které mohou vyvolat intenzivní, ale pozitivní pocity.\n\t•\tPozitivní přístup je důležitý: zbavte se znepokojujících myšlenek, neboť Vám nic dobrého nepřinesou.\n\t•\tZměňte si celkově životní styl, včetně oblečení, myšlenek, činností, cestování a nových koníčků.\n\n\n\nOblast financí:\nBuďte dnes opatrní: promyslete a zvažte každé rozhodnutí předem. Vážné obchodní dohody je lepší plánovat s dostatečným předstihem a důkladně – neriskujte, pokud rozhodnutí není promyšlené. Celkově může den proběhnout úspěšně a bez rizika, pokud nic neuspěcháte.\n\nOblast vztahů:\nBuďte obezřetní ve svých činech a slovech, nedělejte unáhlená rozhodnutí.\nA obecně – dnes mohou nastat pozitivní změny, nečekané dary osudu a pozitivní transformace, které Váš život obohatí rozmanitostí a učiní jej plnějším.\n\nOblast zdraví:\nPokud Vás neustále trápí negativní myšlenky, zkuste se jich dnes zbavit. Jinak mohou nastat zdravotní problémy.\nA nezapomínejte omezovat čas strávený u zařízení, protože zrak je velmi důležitý!","6":"Osvoboďte se od starého, nepotřebného a vyčerpaného – od práce a vztahů, které Vás již neuspokojují, až po různé věci.\nDnes se budete muset doslova přizpůsobit rychle se měnící situaci a následovat dění, aniž byste otáleli s rozhodnutím. Bude pro Vás přínosné naučit se rozhodovat rychle a strategicky správně.\nAle pokud budete lpět na minulosti, riskujete ztrátu příležitosti ke zlepšení života.\n\n\nDoporučení:\n\t•\tBuďte připraveni na změny a otevřete se novému, aby tyto změny vedly k lepšímu životu.\n\t•\tOvládejte své emoce, vyhýbejte se agresi a učte se přiznávat své CHYBY.\n\t•\tZbavte se znepokojujících myšlenek, neboť Vás k ničemu dobrému nevedou.\n\t•\tZpracujte svou potlačenou emoci. K tomu můžete sportovat, zakřičet v lese, tančit, dupat nohama, trhat papír, uklízet, mýt nádobí, věnovat se odstraňování nepotřebných věcí atd.\n\n\nOblast financí:\nDnes je důležité zachovat rovnováhu. Nechte vše plynout svým tempem, soustřeďte se na své cíle a postupně se k jejich dosažení posouvejte.\nPokud obdržíte výhodnou nabídku – neotálejte s rozhodnutím. Zvažte všechny klady a zápory.\nJe také důležité se nepřetěžovat: nezdržujte se v práci, jinak nebudete mít energii pro nové úspěchy.\n\nOblast vztahů:\nVyhýbejte se váhání, unáhleným činům a naučte se přijímat odpovědnost. Chovejte se ohleduplně vůči ostatním lidem a důstojně projděte zkouškami tohoto dne, aby se ve Vašem životě objevily nové příležitosti.\nPamatujte: je důležité neulpívat na minulosti, je třeba se jí zbavit.\n\nOblast zdraví:\nDnešní den byste měli začít fyzickými cvičeními. To Vám dodá správný náboj a stabilizuje Váš psychický stav.\nPokud v tento den budete cítit úbytek sil, sledujte, kam Vaše energie odchází. Je třeba se naučit uvolnit a dopřát si odpočinek. Vhodné jsou aktivity ve fitness klubu, masáže, jóga a další praktiky pro rozvoj těla a úplné uvolnění."},"14":{"1":"Dnes je skvělý den pro to, abyste uvedli své vnitřní rozpoložení do stabilního a harmonického stavu.\nVěnujte pozornost činnostem, které Vám přinášejí duševní pohodu a naplňují Vás pozitivními emocemi. Trávte více času u vody.\nTaké buďte umírnění a trpěliví, nerozptylujte se mnoha věcmi a vyhněte se spěchu v tento den.\nA navíc neprojevujte agresivitu ani chamtivost, nevyvolávejte konflikty – k ničemu dobrému to nevede.\n\n\nDoporučení:\n\t•\tVěnujte si čas sami sobě a udělejte to, co Vám přináší duševní harmonii.\nZachovejte klid, vyhýbejte se projevům negativních emocí: ostrosti a podrážděnosti.\n\t•\tNekonflikujte, projevte toleranci.\n\t•\tDejte si koupel s mořskou solí nebo navštivte spa – to Vás naplní energií.\n\t•\tNezapomeňte věnovat čas a pozornost otci.\n\t•\tZdržte se škodlivých návyků a přejídání.\n\t•\tNerozptylujte se mnoha úkoly: soustřeďte svou pozornost na jednu hlavní věc, která je pro Vás důležitá.\n\n\nOblast financí:\nDnes Vás čeká stabilita v pracovních záležitostech. Uzavírejte obchody, navazujte spolupráce – vše proběhne úspěšně a bude pro Vás výhodné. Projevujte diplomatický přístup při řešení různých otázek.\n\nOblast vztahů:\nTento den je určen k prohloubení duševní blízkosti s milovanou osobou a rodinou. Také dnes Vás čekají nová seznámení, která mohou přerůst v dlouhodobé vazby. Otevírejte se lidem a přijímejte je otevřeně.\n\nOblast zdraví:\nDnes je velmi důležité udržovat stabilní emocionální stav, proto se snažte držet své emoce pod kontrolou. Také bude vhodné vzdát se škodlivých návyků a nepřejídat se.","2":"Rovnováha, soulad, uklidnění – to jsou dnes nejdůležitější stavy pro Vás. Věnujte čas svému duševnímu rozpoložení a vzpomeňte si, co Vás těší a naplňuje energií a klidem. Dnes je ten nejlepší den, abyste se podívali do sebe a pochopili potřeby svého hlubokého „Já“.\n\n\nDoporučení:\n\t•\tNepřecházejte z jedné krajnosti do druhé, udržujte rovnováhu a klid.\n\t•\tProjděte se u vody, to Vás naplní energií.\n\t•\tProjevte své talenty v oblasti tvořivosti a umění, vzpomeňte si na to, co jste si už dlouho přáli uskutečnit, a realizujte to.\n\t•\tVěnujte se praktikám pro harmonizaci Vašeho vnitřního stavu.\n\t•\tStrávte čas se svou rodinou.\n\t•\tVzdejte se těžkého a škodlivého jídla a upřednostňujte prospěšné a zdravé potraviny.\n\n\n\nOblast financí:\nNaplánované pracovní záležitosti budou dnes vyřešeny klidně a snadno. Je to úspěšný den pro nový projekt, obchody a výhodná partnerství.\nA pamatujte: dnes je třeba projevovat takt v komunikaci se všemi.\n\nOblast vztahů:\nDnešní den je ideální pro upřímné rozhovory o intimních záležitostech s milovanými a významnými lidmi ve Vašem životě. Nebojte se jim otevřít – posílí to Vaše vztahy.\nTaké Vás čekají nová seznámení s lidmi, kteří ve Vašem životě zůstanou nadlouho. Například můžete potkat duchovního vůdce či učitele, který Vám pomůže rozvinout Vaše talenty.\n\nOblast zdraví:\nDnes je lepší omezit se v jídle. Snažte se dodržovat správnou výživu, jinak mohou vzniknout problémy se žaludkem a střevy.\nVaším hlavním úkolem dnes je udržet si klidný duševní stav a nepropadat negativním emocím při komunikaci s lidmi.","3":"Dnes je ideální čas k tomu, abyste vyrovnali svůj vnitřní stav a dosáhli harmonie.\nVěnujte pozornost činnostem, které Vám přinášejí potěšení a radost. Trávte více času u vody, buďte umírnění a trpěliví, vyhýbejte se přetížení činnostmi a odložte spěch a shon na jiný den. Snažte se vyhýbat agresivitě, chamtivosti a konfliktům.\n\n\n\nDoporučení:\n\t•\tZachovejte si rovnováhu a klid, vyhýbejte se emocionálním výkyvům a negativním emocím.\n\t•\tKontakt s vodou Vám pomůže načerpat energii. Proto můžete navštívit spa, dát si koupel s mořskou solí nebo se projít u vodních ploch.\n\t•\tProjevte své talenty a emoce v tvořivosti a umění.\n\t•\tVěnujte čas praktikám pro vnitřní harmonii.\n\t•\tStrávte čas se svou rodinou.\n\t•\tDejte přednost prospěšnému a zdravému jídlu a vyhýbejte se přejídání.\n\n\n\nOblast financí:\nNaplánované obchodní záležitosti budou dnes vyřešeny bez napětí a s lehkostí. Můžete uzavírat dohody a vstupovat do partnerství – bude to pro Vás výhodné.\nPamatujte: je obzvláště důležité projevovat takt, diplomacii a kontrolovat své emoce.\n\nOblast vztahů:\nToto je den pro nová seznámení, ale také pro hluboké rozhovory s blízkými a milovanými lidmi. Snažte se více otevírat ostatním a zároveň přijímejte jejich otevřenost v komunikaci.\n\nOblast zdraví:\nDnes je třeba důkladně dbát na svou stravu a nepřejídat se. Také se snažte udržovat klidný emocionální stav – to Vám zajistí dobré zdraví.","4":"Dnes je důležité neupadat do krajností, zachovávat rovnováhu a neztrácet klid.\n\n\n\nDoporučení:\n\t•\tZačněte den meditací.\n\t•\tDnes se vyhýbejte škodlivému jídlu a nápojům.\n\t•\tDodržujte pitný režim.\n\t•\tNenechte se unést emočními výkyvy, zachovejte klid.\n\n\n\nOblast financí:\nDnes je velmi vhodný den pro jednání a navazování nových obchodních kontaktů. Avšak nečekejte rychlý růst ani okamžité výsledky.\n\nOblast vztahů:\nPokud máte milovanou osobu, projevte jí teplo a péči. Hlavní však je, abyste se nenechali ovládnout emocemi.\n\nOblast zdraví:\nDnes budete mít dobré zdraví, případně může dojít i k uzdravení, pokud jste měli nějaké zdravotní potíže. V každém případě naslouchejte signálům svého těla. Pokud cítíte, že něco není v pořádku, obraťte se na lékaře.","5":"Dnes je velmi důležité věnovat čas sám sobě a činnostem, které Vám přinášejí potěšení. Zamyslete se, co to může být, a pusťte se do toho! Neuspěchejte nic – vše provádějte v klidu, nerozptylujte se mnoha úkoly a nehádejte se s nikým, neboť není třeba ztrácet svou energii.\n\n\n\nDoporučení:\n\t•\tTrávte více času ve styku s vodou: dejte si sprchu, koupel nebo navštivte bazén.\n\t•\tVěnujte se činnostem, které Vám přinášejí radost, a kterých jste se z nějakého důvodu dlouho neodvážili.\n\t•\tNevstupujte do hádek ani sporů.\n\t•\tKomunikujte se svým otcem: zavolejte mu nebo ho navštivte. Pokud s ním nemáte možnost setkání, či již není mezi živými, promluvte si s ním v myšlenkách.\n\t•\tSnažte se dnes jíst méně.\n\t•\tNespěchejte, každé své činnosti vdechněte smysl a mějte z ní radost.\n\n\n\nOblast financí:\nDnes je vynikající den pro uzavírání smluv, obchodních dohod a navazování partnerství. Všechno proběhne snadno a úspěšně.\n\nOblast vztahů:\nBuďte otevřeni novým seznámením – je pravděpodobné, že přerostou v dlouhodobé vztahy. Nezapomeňte také věnovat čas svým blízkým a rodině – ucítíte, jak moc Vás to naplní.\n\nOblast zdraví:\nSnažte se nepropadat úzkosti a neprojevovat agresi, protože to může destabilizovat Váš stav. Dnes je velmi důležité udržovat své emoce pod kontrolou.","6":"Věnujte zvláštní pozornost dětem. Pokud je zatím nemáte, obraťte svou pozornost na synovce, neteře či děti přátel či známých. Nespěchejte – spěch může zkazit dnešní den. Snažte se také nepřeskakovat neustále z jedné činnosti na druhou; raději dokončete jednu záležitost do konce, než abyste několik věcí dělali povrchně.\n\n\n\nDoporučení:\n\t•\tUdělejte to, co máte rádi: jděte nakupovat, navštivte spa, setkejte se s přáteli, věnujte se tvořivosti – jednoduše dělejte to, co Vám přináší opravdové potěšení.\n\t•\tVěnujte dnes zvláštní pozornost a čas svému otci – je to dnes obzvlášť důležité.\n\t•\tSnažte se vzdát škodlivého jídla a přejít na správnou, vyváženou výživu.\n\t•\tTrávte více času ve styku s vodou – tak pocítíte, že se Vaše energie výrazně zvýší.\n\n\n\n\n\n\nOblast financí:\nVšechny záležitosti spojené s obchodními dohodami, smlouvami a partnerstvími budou úspěšné. Pusťte se do toho a buďte rozhodnější!\n\nOblast vztahů:\nSnažte se strávit den či večer s milovanou osobou a s rodinou. A pokud zatím nejste ve vztahu, je docela pravděpodobné, že právě dnes potkáte toho správného pro sebe.\n\nOblast zdraví:\nSnažte se kontrolovat sebe a své emoce. Není vhodné prudce reagovat na slova nebo návrhy – to k ničemu dobrému nevede."},"15":{"1":"Prožijte dnešní den zářivě. Pokud jste si přáli změnu ve vzhledu a stylu – jednejte! Přidejte svému vzhledu na jasu, zakupte si nové, krásné šaty/košili a vydejte se v nich do restaurace v příjemné společnosti.\nUvědomte si svou hodnotu, nebojte se flirtovat. Ale v tento den nedopusťte žárlivost ani konflikty.\n\n\n\nDoporučení:\n\t•\tDovolte si příjemné výdaje na to, co jste si již dlouho přáli.\n\t•\tPřipravte něco romantického pro Vaši milovanou osobu.\n\t•\tDnes se vzdejte kávy, cigaret, alkoholu a hazardních her.\n\t•\tOvládejte své emoce.\n\n\n\nOblast financí:\nDnes se může objevit výhodná nabídka v oblasti podnikání, zvažte ji. Ve Vašem kolektivu vytvářejte přátelskou atmosféru. Pravdou však je, že Vás v tento den mohou provokovat ke konfliktům, ale nepoddávejte se tomu.\nPokud objevíte chybu v práci – neobviňujte se, analyzujte situaci, najděte řešení, načrtněte plán postupu.\n\nOblast vztahů:\nPokud jste ve vztahu – nehledejte nedostatky u partnera, neprovokujte konflikty, ale naopak nasměrujte energii mírumilovně: přidejte vztahu jiskru, projevte lehkost a hravost.\nPokud jste zatím bez vztahu – dnes máte velkou šanci se seznámit. Ale buďte opatrní: snažte se vidět, co se skrývá za krásnými slovy a vzhledem. A nejdůležitější – nevstupujte do milostných trojúhelníků.\n\nOblast zdraví:\nZaveďte do svého života správné návyky: vstávejte dříve, věnujte se meditaci zaměřené na sebevyjádření, přehodnoťte svůj životní styl. Dodržujte režim spánku, práce a odpočinku. Zbavte se škodlivých návyků pro Vaše zdraví, podstupte masáž a navštivte lékaře, pokud Vás něco trápí.","2":"Tento den Vám rozhodně neunikne! Pečlivě sledujte, kam směřujete svou energii – ta by měla „téct“ tím správným směrem, který potřebujete.\n\nDoporučení:\n\t•\tBuďte dnes aktivnější: komunikujte, seznamujte se, dělejte to, co Vám přináší pozitivní emoce!\n\t•\tVyhněte se toxickým projevům.\n\t•\tDnes se můžete zamilovat, buďte opatrní při výběru.\n\t•\tNavštivte stylistu, přidejte do svého vzhledu špetku originality.\n\t•\tVnímejte sebe, ostatní a život.\n\t•\tBuďte odvážnější, projevujte se, ale pamatujte: konflikty dnes nevedou k ničemu dobrému, proto ovládejte své emoce a nikoho neprovokujte.\n\t•\tJe vhodné navštívit chrám nebo jiné duchovní místo.\n\nOblast financí:\nDnes můžete dosáhnout velkého úspěchu, hlavní je prokázat maximální poctivost a otevřenost v partnerských záležitostech. Může se objevit zajímavá nabídka v oblasti podnikání, nenechte si ji ujít. A pokud pracujete na zaměstnanecké pozici – je pravděpodobné povýšení nebo bonus.\nJe velmi důležité vytvořit v kolektivu přátelskou atmosféru: pohostěte kolegy nebo podřízené, poděkujte za spolupráci a plodnou společnou práci.\n\nOblast vztahů:\nPozorujte, co se dnes odhalí: možná obdržíte uznání. Také dnes může dojít k zajímavému seznámení, vzniku sympatií, ale nepodléhejte pokušení.\nPokud máte milovanou osobu, pozvěte ji na rande. To přidá Vašim vztahům novost, vášeň a romantiku.\nA pokud zatím nejste ve vztahu – máte velkou šanci na úspěch, hlavní je, abyste nezůstávali doma. Vyberte si krásný oděv, vytvořte si zářivý vzhled a bude Vás nemožné přehlédnout.\n\nOblast zdraví:\nDnes je vynikající den, abyste se vzdali škodlivých návyků. Rozmazlujte své tělo: věnujte se sportu, choďte na masáž a nezapomínejte na správnou výživu.\nMůže dojít k rozmachu v intimní sféře, dokonce existuje pravděpodobnost otěhotnění.","3":"Energie dne je plná svodů a zářivých dojmů! Přijměte tuto energii, ale neztrácejte rozum.\nDnes jsou také možná nová seznámení, obchodní nabídky, dobrodružství a svody. Nebojte se, Vaše uvědomělost Vás povede správnou cestou.\nBuďte otevření a projevujte se, odhoďte ostych stranou, věřte v sebe!\n\n\nDoporučení:\n\t•\tPřidejte krásu do interiéru a nejen tam. Udělejte si radost: zakupte si něco žádoucího a luxusního.\n\t•\tOživte svůj dnešní vzhled nebo jej změňte, pokud jste si již dlouho přáli změnu.\n\t•\tStrávte večer v příjemné společnosti a prostředí.\n\t•\tPamatujte: je důležité vyhýbat se provokacím a konfliktům.\n\n\nOblast financí:\nDnes je možný postup na vyšší pozici nebo bonus.\nVěnujte pozornost přicházejícím nabídkám, projevte poctivost a nenechte se oklamat.\nA rovněž se snažte vytvořit v kolektivu atmosféru dobré vůle, uspořádejte akce pro sblížení týmu.\n\nOblast vztahů:\nHeslo dnešního dne – vášeň a uvolněnost. Nicméně je důležité pamatovat na ekologičnost svých činů!\nPokud jste ve vztahu – nebojte se, přidejte do vztahu nové pocity! Pozvěte partnera na rande na nečekané místo, vyberte ohromující vzhled. To Váš vztah ještě posílí.\nA pro osamělé srdce dnešek slibuje seznámení. Není to nejjednodušší varianta, ale nudit se rozhodně nebudete. Hlavně se ujistěte, že nevstupujete do milostného trojúhelníku.\n\nOblast zdraví:\nVěnujte pozornost svému tělu, přidejte do svého režimu léčebné procedury, snažte se zbavit škodlivých návyků.\nPostarejte se také o potravu pro mysl a duši: přidejte duchovní praktiky do svého života, navštivte chrám, poděkujte Stvořiteli za vše.","4":"Den může být zářivý a nezapomenutelný. Dnes Vám budou lidé obzvláště naslouchat, proto můžete dosáhnout mnohého! Mohou Vám nabídnout něco žádoucího, výhodného či velmi svůdného. Ale nenechte se zlákat a analyzujte, zda nabídka nepoškozuje něčí čest a důstojnost.\n\n\n\nDoporučení:\n\t•\tNemanipulujte s lidmi, neprojevujte agresi a nevyjadřujte negativitu vůči nim.\n\t•\tNenechte se unést pokušeními, nevstupujte do milostných trojúhelníků, nepodléhejte závislostem. Naopak, dnes je nejvhodnější den, abyste se jich zbavili.\n\t•\tVěnujte se praktice zaměřené na odhalení a přijetí své sexuality a stinných stránek.\n\n\n\nOblast financí:\nDnes mohou peníze přicházet z nečekaných zdrojů, z Vašeho okolí. Ale buďte ve střehu, abyste se nestali účastníkem podvodných schémat.\n\nOblast vztahů:\nDnes může ve vztazích vypuknout vášeň! Zaměřte se na svého partnera a vyzkoušejte něco nového, neobvyklého a rozmanitého, abyste rozdmýchali jiskru.\nPokud nejste ve vztahu — dnes se ve Vašem poli může objevit něco svůdného.\n\nOblast zdraví:\nDnes můžete pociťovat silnou únavu. Je to znamení, že je načase vzdát se škodlivých návyků, abyste získali silný příliv energie.","5":"Dnes bude Vaše osobnost obzvláště nápadná pro okolí, což může vést k významným úspěchům.\nMohou se objevit žádoucí a výhodné nabídky, ale je důležité se nenechat svést pokušeními a pečlivě analyzovat každou situaci, aby nebyla poškozena Vaše čest a důstojnost.\nDen může být zářivý, vášnivý a nezapomenutelný!\n\n\n\nDoporučení:\n\t•\tVyhýbejte se manipulacím, agresi a negativitě ve vztazích s ostatními lidmi.\n\t•\tPozor na pokušení, vyhýbejte se komplikovaným milostným situacím a snažte se nepoddávat závislostem — dnes je příznivý den pro jejich odstranění.\n\t•\tVěnujte čas sebepoznání a přijetí svých stinných stránek, zejména v sexuální oblasti.\n\t•\tChoďte na rande.\n\n\n\nOblast financí:\nProjevte se, a pak peníze Vás samy najdou. Dnes jsou možné nečekané finanční příjmy od někoho z Vašeho okolí. Ale buďte obezřetní, abyste se nestali obětí podvodných schémat.\n\nOblast vztahů:\nDnes může ve vztazích vzniknout vášnivá přitažlivost. Zaměřte se na svého partnera, vyzkoušejte něco nového a neobvyklého, abyste rozdmýchali vášeň.\nPokud nemáte partnera — je velmi možné, že se objeví právě dnes.\n\nOblast zdraví:\nV intimní oblasti byste se měli obzvláště důkladně chránit. Také dnes není vhodné podlehnout škodlivým návykům a závislostem — to Vás může vyčerpat, ubrat energii a vést k nemocem.","6":"Dnes se můžete setkat se stinnou stránkou své povahy. To se může projevit v touze po nečestných činech nebo v odstupování od vlastních principů. Možná Vás k tomu podnítí náhlý vnitřní impuls v podobě závisti, žárlivosti, chamtivosti či dokonce touhy po moci.\nJe důležité se za to neodsuzovat, nepřenášet odpovědnost na jiné a tyto pocity nepotlačovat. Raději využijte tento okamžik k sebepoznání: pochopte a analyzujte příčiny tohoto impulzu, abyste je mohli zpracovat a stát se ještě lepšími.\n\n\n\nDoporučení:\n\t•\tPracujte na svém přístupu k okolí, projevujte laskavost, upřímnost a soucit.\n\t•\tPomáhejte těm, kdo potřebují Vaši podporu.\n\t•\tZdržte se agrese a manipulací vůči ostatním.\n\t•\tVyhýbejte se závislostem a černé magii.\n\n\n\nOblast financí:\nDnes Vás může čekat úspěch v podnikání, tvorbě a vědě. Kolem Vás se spouští řada pozitivních procesů, které nakonec povedou k materiálnímu blahobytu. Nejdůležitější je jednat čestně a ve prospěch druhých.\n\nOblast vztahů:\nVášeň — to je heslo dnešního dne. Nasměrujte ji pozitivně a rozdmýchejte v sobě jiskru: svou sexualitu a přitažlivost.\n\nOblast zdraví:\nDnes je vynikající den k tomu, abyste se zbavili jakéhokoli druhu závislostí. Využijte toho!"},"16":{"1":"Nejspíše dnes budete mít chuť vytvořit něco nového! A navíc se objeví skvělé nápady, jak můžete zlepšit Váš byznys nebo vztahy. Hlavní je – nezastavujte se, realizujte své nápady.\nA co je velmi důležité – věřte v sebe, sledujte své emoce, nedovolte projev negativity (jinak hrozí riziko, že se uchýlíte k agresi a zničíte vše, co Vám přijde do cesty).\n\nDoporučení:\n\t•\tVěnujte se sportu/fitness/józe.\n\t•\tVzdejte se sladkostí.\n\t•\tStanovte si cíle a plány na následující měsíce.\n\t•\tZpracujte své křivdy: napište dopis vděčnosti, požádejte o odpuštění, přečtěte si knihu K. Tippinga „Radikální odpuštění“.\n\t•\tSepište si seznam nedokončených záležitostí, které Vám v myšlenkách ubírají energii, a buď je dokončete, nebo se jich vzdejte z důvodu jejich neaktuálnosti.\n\t•\tNepřikládejte přílišnou váhu materiálním věcem, zapojte se do dobročinnosti.\n\t•\tNavštivte duchovní akci: gongovou meditaci, ženský kruh atd.\n\t•\tPokud cítíte negativitu, strávte chvíli o samotě, meditujte, projděte se, odpočiňte si.\n\nOblast financí:\nV práci projevte kreativitu a inovativní přístup, realizujte všechny své geniální nápady. Také vytvořte něco materiálního, opravte, modernizujte, dejte druhý život nějakému předmětu – to Vám přinese úspěch.\n\nOblast vztahů:\nPokud jste ve vztahu, mohou nastat konflikty: naučte se udržovat vztahy, nikoliv je ničit. Sestavte si s milovanou osobou plány na následujících 3–5 let. A pro kontrolu nad svými emocemi – vymyslete si stop slovo.\nA rozhodně se se svým partnerem věnujte činnostem, které Vás spojují: například navštivte keramickou dílnu, focení atd.\n\nOblast zdraví:\nVěnujte se sportu, častěji meditujte. Pokud jste dlouho nebyli na vyšetření – bylo by vhodné ho absolvovat dnes.\nA také buďte opatrní na silnici, mohou se vyskytnout nehody.","2":"Dnes pravděpodobně pocítíte inspiraci pro kreativitu a nové začátky – ať už v podnikání, nebo v osobním životě. Je důležité nezastavovat se, ale realizovat své nápady! Věřte v sebe, vše se Vám podaří.\nAle kontrolujte své emoce, abyste se vyhnuli negativním následkům.\n\n\n\nDoporučení:\n\t•\tVěnujte se sportu, józe nebo fitnessu.\n\t•\tVynechte sladké ze své stravy.\n\t•\tSestavte si plány do budoucna.\n\t•\tZpracujte své křivdy a pracujte na odpuštění a odpuštění.\n\t•\tVěnujte se nedokončeným záležitostem, které Vám odebírají energii.\n\t•\tPomozte ostatním účastí v dobročinnosti.\n\t•\tNavštivte duchovní akci pro relaxaci.\n\n\n\nOblast financí:\nVe finanční oblasti buďte pozornější ke svým emocím, abyste neohrozili to, čeho jste již dosáhli. Projevujte kreativitu v práci a realizujte své nápady.\n\nOblast vztahů:\nNaučte se udržovat a rozvíjet vztahy tím, že budete vytvářet plány do budoucna se svým partnerem. Najděte společné aktivity pro posílení Vaší lásky.\nPokud jste zatím sami, nespěchejte s navazováním vztahů, zatím se seznamujte.\n\nOblast zdraví:\nPečujte o své zdraví, věnujte se sportu, meditujte. Pokud jste dlouho neabsolvovali lékařskou prohlídku – určitě ji absolvujte.\nA ano, buďte dnes opatrní na silnicích!","3":"Hlavní dnes je – nezastavujte se, splňte vše, co jste si na den naplánovali. Možná pocítíte inspiraci a budete mít chuť věnovat se kreativitě – neodpírejte si to. Věřte v sebe a kontrolujte své emoce – to Vám pomůže vyhnout se negativním následkům.\n\n\n\nDoporučení:\n\t•\tNavštivte duchovní akci, kterou jste si již dlouho přáli navštívit.\n\t•\tVěnujte se dobročinnosti.\n\t•\tUčte se odpouštět lidem, nedržte v sobě křivdy.\n\t•\tSepište si plány na nejbližší budoucnost.\n\t•\tSnažte se jíst méně sladkostí.\n\t•\tBuďte aktivnější: věnujte se sportu, józe atd.\n\n\n\nOblast financí:\nHlavní dnes je – prokázat kreativitu v práci. A brzy uvidíte, že to přináší pozitivní výsledky.\n\nOblast vztahů:\nSnažte se vnést do vztahu s partnerem více rozmanitosti: najděte společný koníček a věnujte se mu – to Vás ještě více sblíží.\nA pokud jste zatím sami, nespěchejte s navazováním vztahů, užijte si svůj status.\n\nOblast zdraví:\nPokud jste dlouho neabsolvovali kompletní lékařskou prohlídku, navštivte lékaře a podrobte se kontrole – je to velmi důležité.","4":"Dnes se Vám otevřou možnosti k úspěchu ve všech oblastech. Nastal čas změn, kdy je důležité přehodnotit Váš život a vzdát se starých přesvědčení, aniž byste se báli vkročit do něčeho nového.\nPokud nastaly konflikty s Vašimi blízkými, je dnes ideální čas k usmíření. Situace se může zhoršit, proto se doporučuje ji vyřešit bez prodlení.\n\n\n\nDoporučení:\n\t•\tJe pro Vás nezbytný odpočinek k obnovení energie.\n\t•\tPomáhejte okolí při jeho „probuzení“.\n\t•\tOčistěte prostor od nepotřebného.\n\t•\tPřijímejte změny v životě s vděčností.\n\t•\tPraktikujte duchovní praktiky, modlitby nebo meditace.\n\n\n\nOblast financí:\nDnes je dobrý den pro zahájení něčeho nového a pro vzdání se starého. Je důležité najít Vaše poslání a usilovat o sebezdokonalování.\nA ještě, dnes je vhodný den pro nákup nemovitosti, rozšíření podnikání, změnu místa bydliště. Mohou vzniknout dlouhodobé perspektivní obchodní vztahy, proto směle všemu řekněte „ano“!\n\nOblast vztahů:\nSnažte se vnášet do vztahů stabilitu, klid a harmonii. Neprojevujte agresi, hledejte společnou řeč s lidmi kolem Vás. Sdílejte s lidmi své zdroje, ale nezapomínejte na své hranice a potřeby.\nPamatujte, že ochota poskytovat podporu a projev bezpodmínečné lásky jsou klíčovými faktory pro vytváření pevných důvěryhodných vztahů.\n\nOblast zdraví:\nPro udržení zdraví je třeba vyjadřovat emoce, odpočívat a věnovat se fyzickým cvičením.","5":"Dnes je příznivý čas pro duchovní probuzení, a proto je to vhodný den k opuštění starých zvyků.\n\n\n\nDoporučení:\n\t•\tSoustřeďte se na duchovní rozvoj a sebepoznání.\n\t•\tZačněte si vést deník vděčnosti.\n\t•\tDnes je třeba studovat hluboké poznatky o světě, počínaje psychologií a konče numerologií.\n\t•\tŽijte přítomností, snažte se děkovat za všechny maličkosti v životě.\n\t•\tDnes můžete začít praktikovat askézu.\n\n\n\nOblast financí:\nDnes je třeba zbourat staré modely a zavádět zcela nové přístupy – tak rychleji dosáhnete svých cílů.\nBuďte odvážnější a vytrvalejší, spouštějte projekty, i když riskujete! Schopnost vzdát se zavedených schémat, generovat nové nápady a úspěšně je realizovat Vám otevře nové finanční možnosti.\n\nOblast vztahů:\nPokud dojde ke konfliktům s Vaším okolím, dnes je třeba je vyřešit, jinak se mohou zhoršit.\nInspirujte ostatní svým příkladem a sdílejte duchovní znalosti. Usilujte o vytváření a posilování vztahů, nikoliv o jejich ničení.\nPokud jste sami, možná nastal čas přehodnotit Vaše představy o lásce a pochopit její pravý význam.\n\nOblast zdraví:\nDnes je den pro restart. Proto je důležité dbát na své zdraví, naslouchat svému tělu a vyhýbat se nadměrnému přetížení, abyste udrželi imunitu v pořádku.","6":"Dnes je vynikající den pro rozvoj optimismu a hledání příležitostí k osobnímu a duchovnímu růstu.\nTaké je třeba rychle se rozhodovat a změnit Váš přístup k vnějším okolnostem.\n\n\n\nDoporučení:\n\t•\tVěnujte se sportu.\n\t•\tMeditujte, věnujte se józe, navštivte chrám nebo místo Vaší síly.\n\t•\tVěnujte čas úklidu a zbavování prostoru nepotřebných věcí.\n\t•\tStudujte architekturu, design nebo stavebnictví.\n\t•\tPřijímejte jakékoliv změny s vděčností.\n\n\n\nOblast financí:\nDnes je důležité vystoupit z komfortní zóny, aniž byste pochybovali o svých schopnostech.\nŘešte náročné úkoly, buďte připraveni vynaložit úsilí, překonat překážky a postupovat vpřed.\n\nOblast vztahů:\nDnes je důležité kontrolovat své emoce: pečlivě vybírejte slova a vyhýbejte se konfliktům. Přinášejte změny do života lidí kolem Vás a pomáhejte jim nastartovat novou cestu.\nVyhýbejte se pýše, ponižování druhých a agresi, jednejte se všemi na rovnocenné úrovni.\n\nOblast zdraví:\nNezapomínejte dbát na své zdraví, provádějte preventivní opatření.\nDnes je příznivý den pro zdravotní prohlídku a laboratorní vyšetření. Máte velkou šanci na obnovení a posílení Vašeho zdraví."},"17":{"1":"Tento den je ideální pro kreativní a výrazné osobnosti. Nebojte se dnes dát o sobě vědět, ukazujte světu své talenty a jedinečnost.\nPokud nejste zvyklí být středem pozornosti — je to skvělá příležitost konečně se projevit, získat pozornost a uznání od lidí. Odvažte se.\n\n\nDoporučení:\n\t•\tUspořádejte dnes na sociálních sítích živé vysílání na jakékoliv téma.\n\t•\tNavštivte kreativní workshop.\n\t•\tZapište se na profesionální focení.\n\t•\tPodívejte se na motivační film.\n\t•\tSnažte se umírnit svou pýchu.\n\t•\tProžijte den s otevřeným srdcem.\n\n\nOblast financí:\nDnes můžete počítat s podporou a pomocí v různých formách, jako jsou peníze, dárky, postup v kariéře. Vaše úsilí přinese zisk a také otevře nové příležitosti.\n\nOblast vztahů:\nVěnujte čas své polovičce. Pozvěte ji na hezké rande. Nezapomeňte projevit svou fantazii a vymyslet něco neobvyklého, kreativního.\nPokud jste osamělí, pak návštěva akcí a setkání s přáteli Vám dnes prospějí.\n\nOblast zdraví:\nVaše zdraví bude dnes na vzestupu, pocítíte příliv sil a energie.\nAle pokud máte sklony k alergiím a nesnášenlivosti některých potravin — buďte opatrní.","2":"Dnes potřebujete sebevědomí na sto procent!\nSdílejte svůj vnitřní svět s ostatními lidmi. Pokud Vás pozvou na veřejnou akci — rozhodně souhlaste. Vyberte si elegantní vzhled, udělejte si krásný účes a líčení, abyste se cítili jako skutečná hvězda.\n\n\n\nDoporučení:\n\t•\tVěnujte čas své oblíbené činnosti.\n\t•\tZamyslete se, v čem spočívá Vaše jedinečnost a autentičnost.\n\t•\tSdělte na svém blogu svým odběratelům zajímavý fakt o sobě.\n\t•\tVytvořte působivý vzhled.\n\t•\tNavštivte veřejnou akci.\n\n\n\nOblast financí:\nDnes může Váš koníček přejít na novou úroveň. Pracujte na sobě, rozvíjejte své talenty a zamyslete se, jak můžete zpeněžit svou oblíbenou činnost.\nCelkově je den z finančního hlediska velmi příznivý: mohou nastat nečekané dárky, výhodné nabídky, postup v kariéře. Hlavní je — nepochybujte o sobě!\n\nOblast vztahů:\nDnes je skvělý den na navazování nových kontaktů. Mohou být perspektivní, a to jak v obchodním, tak i romantickém smyslu.\nPokud již máte partnera, nezapomeňte mu věnovat čas. Promluvte si s ním upřímně — to posílí Vaše vzájemné pouto.\n\nOblast zdraví:\nDnes se Váš fyzický stav zlepší, budete cítit spoustu sil a energie.\nAle nepřetěžujte se prací. Pokud je to možné, dopřejte si den volna a prožijte den dle vlastního potěšení.","3":"Věřte dnes tomu, že jste opravdová hvězda.\nZaměřte se na zdokonalení svých talentů a charismatu. Pamatujte, že v sobě nosíte jedinečné kvality od narození.\nA navíc je to nádherný den, abyste se začali projevovat a dali o sobě světu vědět.\n\n\n\nDoporučení:\n\t•\tBuďte dnes zářivější a nápadnější.\n\t•\tNavštivte akci na téma, které Vás inspiruje.\n\t•\tVložte expertní příspěvek na sociální sítě.\n\t•\tNapište si dopis o sobě, jako byste byli hlavní postavou filmu: Kdo jste? Jaké vlastnosti vlastníte? Jak vypadá Váš ideální život?\n\n\n\nOblast financí:\nStrávte dnes více času na veřejných místech, kde můžete načerpat dodatečnou dávku energie a inspirace.\nMožná se Váš koníček stane profesí a prostředkem k dosažení úspěchu a materiálního blahobytu. Využijte k tomu své dovednosti a znalosti.\n\nOblast vztahů:\nVymyslete kreativní rande pro svou polovičku. Určitě se Vám podaří překvapit Vaši milovanou osobu! A samozřejmě to pozitivně ovlivní Váš vztah.\nBuďte otevření v komunikaci s lidmi, neklamte je ani v drobnostech.\n\nOblast zdraví:\nDnes je skvělý den, Vaše energie bude pulzovat, ale je důležité ji nasměrovat správným směrem.\nNepřetěžujte se a nezaměřujte se příliš na práci. Dnes je lepší udržovat pozornost zaměřenou na sebe a na Váš stav.","4":"Tento den je skvělý den pro tvořivost. Můžete jít na workshop a uskutečnit všechny své kreativní nápady. Také se dnes mohou u Vás rozvinout romantické vztahy, ale pokud jste ve vztahu — v žádném případě nepodlehněte pokušení.\n\n\n\n\nDoporučení:\n\t•\tdnes můžete strávit příjemný večer v kruhu přátel.\n\t•\tnavštivte kreativní workshop.\n\t•\tudělejte to, co jste dlouho odkládali.\n\t•\tdovolte si dnes zazářit.\n\n\n\n\nOblast financí:\nDnes se Vás mohou pokusit podvést, tak buďte ve střehu. A také můžete obdržet příjemnou zprávu, bonus nebo neočekávané peníze z jiných zdrojů.\n\n\n\n\nTaké je dnes dobrý den pro zahájení něčeho nového: toho, co jste dříve odkládali.\n\nA zařiďte si neplánovaný odpočinek: můžete se projít před spaním nebo si pustit svůj oblíbený film.","5":"Zdá se, že budete mít den plný různorodých událostí a možností k sebevyjádření! Věnujte se tvořivosti — to Vás opravdu nabije energií.\n\n\n\n\nDoporučení:\n\t•\tnavštivte kreativní workshop nebo kurzy — může to být vynikající způsob, jak odhalit svůj potenciál a užít si nové zkušenosti.\n\n\n\n\nOblast financí:\nBuďte bdělí a opatrní s penězi: dnes se Vás mohou pokusit podvést. Ale zároveň se neuzavírejte před možnostmi: je to vynikající čas na zahájení něčeho nového, k čemu jste se dosud nedokázali rozhodnout.\n\nOblast vztahů:\nPozvěte svou polovičku na romantický večer nebo večeři, abyste vytvořili výjimečnou atmosféru a posílili Váš vztah.\n\nOblast zdraví:\nDnes pečlivě sledujte své zdraví. Vyhněte se alergenním potravinám, najděte si čas na odpočinek a péči o sebe. A procházka před spaním nebo sledování Vašeho oblíbeného filmu Vám pomohou se uvolnit a načerpat energii.","6":"Dnes je Váš den! Rozvíjejte se, projevujte se, užívejte si každý okamžik. Máte vynikající příležitost ukázat své talenty.\nUkažte své jedinečné kvality a zazařte jako jasná hvězda.\nNíže uvádíme několik dalších doporučení, která Vám pomohou učinit Váš den ještě bohatším a zajímavějším!\n\n\n\nDoporučení:\n\t•\tvyzkoušejte nové hobby nebo aktivitu, která Vás vždy přitahovala. Může to být tvůrčí činnost, sport, hudba nebo něco jiného.\n\t•\tstrávte čas v kruhu lidí, kteří Vás inspirují a podporují.\n\n\n\nOblast financí:\nPovězte na sociálních sítích o svých úspěších, zajímavých projektech nebo znalostech. To Vám pomůže rozvinout Vaši osobní značku.\n\nOblast vztahů:\nPřipravte něco zvláštního pro svou polovičku: romantickou večeři, neobvyklou akci nebo dobrodružství. Věnujte čas kvalitní komunikaci.\n\nOblast zdraví:\nNajděte si čas na fyzická cvičení, která se Vám líbí. Postarejte se o svou výživu a odpočinek, abyste si udrželi vysokou úroveň energie."},"18":{"1":"Dnes budete mít chuť se stáhnout, vytvořit si útulnost a pohodlí doma.\nOdvažte se, ale zároveň se příliš dlouho neuzavírejte před společností.\nA ještě dnes Vás mohou pozvat na schůzku — určitě se jí zúčastněte!\n\n\n\n\n\nDoporučení:\n\t•\tVěnujte se práci na sobě: odpusťte urážky a nebojte se otevřít někomu svou duši.\n\t•\tVykonávejte duchovní praktiky.\n\t•\tKomunikujte s přírodou, vydejte se na procházku a načerpejte energii z vody.\n\t•\tZavolejte rodičům.\n\t•\tPomáhejte lidem, věnujte se dobročinnosti a dobrým skutkům.\n\t•\tDělejte vše čestně a neklamte.\n\t•\tRozvíjejte intuici.\n\n\n\n\n\n\n\n\n\n\n\n\nOblast financí:\nPozor: nejsou vyloučeny intriky ze strany kolegů.\nPracujte s potěšením, zůstaňte věrni sobě a svým přáním, nevyhýbejte se novým nabídkám a setkáním.\nKromě toho nedávejte nevyžádané rady. Buďte moudřejší a trpělivější, vnímejte život jako příležitost, nikoli jako omezení.\n\n\nOblast vztahů:\nDnes je třeba obzvláště důvěřovat partnerovi. Učte se s ním vzájemně porozumět a mít harmonický vztah.\nPokud zatím nejste ve vztahu, vydejte se na schůzku a seznamujte se s novými lidmi. Existuje pravděpodobnost, že potkáte svou lásku.\n\n\nOblast zdraví:\nDnes je ten nejlepší den na to, abyste se postarali o své zdraví! Nechte si udělat kompletní prohlídku a nevyhýbejte se léčbě, pokud Vás něco trápí. Snažte se uvolnit, poslechněte si meditaci a určitě věnujte pozornost stavu zdraví svých dětí.","2":"S největší pravděpodobností budete dnes mít chuť očistit svůj prostor od všeho starého. Pokud cítíte, že je to nezbytné, pak se rozhodně zbavte nepotřebného.\nVydejte se na procházku, ideálně k vodě, a nemyslete na nic. V takovém stavu k Vám mohou přijít důležité myšlenky.\nPokud Vás někdo požádá o pomoc — neodmítejte, a pokud pomůžete — nečekejte nic na oplátku.\n\n\n\n\n\n\nDoporučení:\n\t•\tVydejte se na setkání s přítelkyněmi.\n\t•\tProvádějte duchovní praktiky a meditace.\n\t•\tPromluvte si s matkou.\n\t•\tVěnujte se tvořivosti.\n\t•\tVyhoďte vše, co již dlouho nevyužíváte, a udělejte pořádek ve svém telefonu a ve svých myšlenkách.\n\t•\tPokud vůči někomu chováte zášť, odpusťte mu, bude Vám lépe.\n\n\n\n\n\n\n\n\n\n\n\nOblast financí:\nDnes je nejvhodnější čas ukázat svůj profesionální přístup. Buďte si jisti sami sebou! Neodbočujte od vytyčené cesty.\nTaké mějte na paměti, že musíte projevovat moudrost a trpělivost.\nPokud Vás nikdo nežádá o rady, nedávejte je.\nA také nekritizujte ostatní a nezaměřujte se na negativitu.\n\n\nOblast vztahů:\nPokud jste zatím osamělí, představte si, jak vidíte svého budoucího partnera: vytvořte si vizuální siluetu, popište si v duchu jeho charakterové rysy. Jedním slovem, vytvořte si své ideální vztahy. A pamatujte: Vaše myšlenky jsou hmotné!\nA pokud jste ve vztahu — snažte se ještě více důvěřovat svému partnerovi a projevte mu péči.\n\n\nOblast zdraví:\nDnes není vyloučeno početí dítěte.\nMyslete jen na to dobré, myslete pozitivně! Zamyslete se nad tím, zda se nevěnovat duchovnosti — to je Váš zdroj energie!\nVěnujte větší pozornost svému zdraví, bude skvělé, pokud absolvujete kompletní prohlídku.\nA pokud máte děti — dbejte na jejich zdraví: není vyloučeno, že dnes mohou onemocnět.","3":"Možná si dnes uvědomíte své chyby a pochopíte, že je na čase zabývat se zpracováním svých strachů.\nPokud se rozhodnete vydat na cestu, vyberte si místa u jezer, řek nebo moře.\n\n\nDoporučení:\n\t•\tNezavírejte se do sebe, snažte se komunikovat s lidmi.\n\t•\tVěnujte se dobrým skutkům, ale zároveň přijímejte pomoc od ostatních.\n\t•\tZapracujte na svých myšlenkách.\n\t•\tDnes komunikujte se ženami.\n\t•\tNeutekejte od reality do svého iluzorního světa, provádějte meditace a další duchovní praktiky.\n\t•\tSnažte se vzpomenout na svůj sen a analyzujte ho — v něm mohou být nápovědy k Vašim otázkám.\n\n\nOblast financí:\nHlavní lekce tohoto dne je, abyste se neuzavírali před vnějším světem a nepodléhali stresu.\nA ano, vnímejte život jako příležitost, nikoli jako omezení, v takovém případě je Váš růst nevyhnutelný.\n\nOblast vztahů:\nDnes je důležité učit se budovat důvěryhodné vztahy s partnerem: snažte se ho pochopit a zacházet s ním s péčí a úctou.\nA pokud zatím nemáte partnera, věnujte se práci na sobě, naladěte se na nejlepší možný výsledek. Vytvořte si obraz své ideální druhé poloviny.\n\nOblast zdraví:\nPokud jste dosud nevěnovali dostatečnou pozornost svému zdraví, udělejte to dnes.\nSledujte výkyvy své nálady, snažte se myslet jen pozitivně, vyhýbejte se negativním myšlenkám. A pokud máte děti, také pozorně sledujte jejich zdraví. Existuje riziko, že se jejich imunitní systém oslabí a oni mohou onemocnět.","4":"Věnujte si čas sobě a vytvoření útulného prostředí ve Vašem domě. A večer může být velmi zajímavý: možná obdržíte pozvání na rande. A pokud se tak stane — neodmítejte a vydejte se na něj!\n\n\n\nDoporučení:\n\t•\tNaučte se odpouštět a pustit všechny křivdy.\n\t•\tMeditujte, provádějte duchovní praktiky.\n\t•\tKomunikujte se svými rodiči, neboť jsou Vaší silou.\n\t•\tUrčitě pomozte těm, kteří potřebují pomoc.\n\t•\tRozvíjejte svou intuici.\n\t•\tSnažte se neklamat ani v maličkostech.\n\n\n\nOblast financí:\nDnes se mohou objevit nové obchodní nabídky — nevyhýbejte se jim. Snažte se vkládat smysl do každé své činnosti při práci a vnímat, jak příjemné to je. A pokud Vás dnes nebudou žádat o radu — nedávejte ji.\n\nOblast vztahů:\nPokud máte partnera — naučte se mu důvěřovat, to ještě více posílí Váš vztah.\nA pokud zatím nejste ve vztahu — buďte otevřeni schůzkám.\n\nOblast zdraví:\nJe na čase začít se věnovat svému zdraví! Pokud jste dlouho nebyli na preventivní prohlídce — je nejvyšší čas to napravit.\nA pokud máte děti — vezměte je také na vyšetření. Věnujte velkou péči svému zdraví a zdraví Vašich blízkých.","5":"Pokud dnes pocítíte, že Vás strachy zcela ovládají — je to signál, že je na čase začít s nimi pracovat.\nA pokud plánujete někam vyrazit — raději si vyberte místo poblíž vody: u řeky, jezera nebo moře.\n\n\n\nDoporučení:\n\t•\tPonořte se do sebe, ale nezavírejte se před okolím.\n\t•\tNaučte se nabízet pomoc, pokud cítíte, že ji někdo potřebuje.\n\t•\tNezapomínejte na reálný svět, nezdržujte se v iluzorním.\n\t•\tKomunikujte více s ženami — to Vám dodá energii a ponoří Vás do správných myšlenek.\n\t•\tVzpomeňte si, zda se Vám něco zdálo, a pokud ano, zkuste sen analyzovat — v něm mohou být nápovědy k Vašim otázkám.\n\n\n\nOblast financí:\nAť se dnes děje cokoli — pamatujte, že Vás to nemůže srazit z Vaší cesty. A pamatujte: život je vždy o příležitostech. A pokud se k němu budete stavět tímto způsobem, růst je nevyhnutelný.\n\nOblast vztahů:\nPokud máte milovanou osobu — snažte se o ni dnes více pečovat.\nA pokud ji zatím nemáte — zkuste si představit, jak vidíte svou druhou polovičku.\n\nOblast zdraví:\nPečlivě sledujte zdraví svých dětí, hrozí riziko onemocnění! Nezapomínejte ani na své zdraví: podrobte se potřebným vyšetřením, abyste se ujistili, že je vše v pořádku.","6":"Dnes je vhodný den na to, abyste provedli přesun nábytku ve svém bytě, zakoupili kusy nábytku nebo roztomilé drobnosti, které zkrášlí interiér.\n\n\n\nDoporučení:\n\t•\tMeditujte, věnujte se oblíbeným praktikám, které Vás uklidňují a dodávají energii.\n\t•\tSnažte se více procházet v přírodě.\n\t•\tBuďte otevřeni lidem, nebojte se „otevřít“ svou duši.\n\t•\tZavolejte svým rodičům a zjistěte, jak se mají.\n\t•\tVěnujte se charitě a pamatujte, že to není vždy o penězích, ale také o laskavých skutcích a slovech.\n\n\n\nOblast financí:\nZa žádných okolností nezrazujte sami sebe, nesklánějte se před ostatními, pamatujte na své cíle a jděte za nimi.\nDnes se mohou kolegové zapojit do intrik, ale nevstupujte s nimi do hádek, buďte nad tím. A také se snažte vnímat příležitosti, které Vám pomohou růst.\n\nOblast vztahů:\nDnes je velmi důležité být trpělivější a také projevovat úctu a péči vůči svému partnerovi. Uvidíte, Váš partner to ocení.\nA pokud zatím nejste ve vztahu — neváhejte se seznamovat, je zde možnost, že potkáte lásku.\n\nOblast zdraví:\nNeignorujte své zdraví! Je na čase převzít odpovědnost za svůj stav a začít se aktivně věnovat svému zdraví. Podstupte kompletní zdravotní prohlídku a pokud zjistíte nějaké problémy, okamžitě je řešte."},"19":{"1":"Dnes je nádherný den pro zahájení nových projektů, důvěřte své vnitřní intuici, a výsledky na sebe nenechají dlouho čekat.\nA pokuste se obejít bez agrese a tlaku na lidi, „nespálte“ sebe ani ostatní.\n\n\nDoporučení:\n\t•\tStrávte čas ve společnosti podobně smýšlejících lidí.\n\t•\tDnes je skvělý den pro služební cesty a veřejná vystoupení, nebojte se projevit.\n\t•\tInspirujte své okolí a kolegy svými nápady, podporujte je.\n\t•\tNebojte se vstoupit do něčeho nového.\n\t•\tPokud máte pochybnosti o svých úspěších — pracujte na svém sebevědomí a víře v sebe sama.\n\nOblast financí:\nBěhem dne Vám mohou přicházet skvělé nabídky, nezmeškejte je — to je přesně to, co nyní potřebujete! Také dnes může dojít k postupu na kariérním žebříčku, pokud jste zaměstnancem. A pokud jste vlastníkem podniku — je dnešní den velmi vhodný pro uzavírání výhodných obchodů.\nAle pokud budete agresivně naladěni a projevovat egoismus, můžete si sami všechno pokazit. Mohou nastat úklady ze strany kolegů, nebo dokonce ztráta reputace.\n\nOblast vztahů:\nPokud nejste ve vztahu, je vysoká pravděpodobnost, že se dnes s někým seznámíte.\nA pokud máte milovanou osobu, bude den naplněn výraznými emocemi.\nTaké je to skvělý den na usmíření se se sourozenci, pokud nějaké máte.\n\nOblast zdraví:\nPozor: dnes mohou nastat zdravotní problémy!\nPokud je právě léto nebo se nacházíte v horkých zemích — není vyloučeno, že utrpíte popáleniny nebo úpal, buďte opatrní na slunci. Také se Vám mohou ozvat problémy se zády.","2":"Dnešní den může být pro Vás velmi světlý, radostný, úspěšný, prosperující a šťastný. Může Vám přinést spoustu nezapomenutelných emocí a nadšení ve všech oblastech, hlavní je, abyste se naučili naslouchat svému vnitřnímu hlasu a následovali ho.\nA ještě se u Vás může objevit touha vše nadměrně kontrolovat, ale nedoporučuji to dělat.\n\n\n\nDoporučení:\n\t•\tRozmazlete své vnitřní dítě, zamyslete se nad tím, o čem jste snili v dětství, ale nedostali jste to? Dnes je skvělý den to napravit, a nezáleží na tom, kolik Vám je let.\n\t•\tJe na čase ukázat se v celé své kráse: vyjděte na scénu, vystupte před publikem.\n\t•\tPokud nastanou problémy, zamyslete se, co ještě lze udělat pro řešení situace? Odpověď je, stačí vypnout odpor.\n\t•\tVěřte si, svým projektům a začátkům a jednoduše jednejte.\n\n\n\nOblast financí:\nDnes je skvělý den, který Vám může přinést neplánovaný zisk, povýšení, úspěch a slávu. Budete v centru pozornosti a získáte uznání od kolegů.\n\nOblast vztahů:\nJe to skvělý den pro uzavření sňatku. A pokud jste osamělí, dnes můžete potkat svou druhou polovičku. Takže neseďte doma, vyjděte ven nebo se alespoň zaregistrujte na seznamovací stránce.\n\nOblast zdraví:\nExistuje pravděpodobnost, že se Vám dnes v těle mohou začít rozvíjet akutní zánětlivé procesy. A také se nevystavujte dlouho slunci, jinak můžete utrpět úpal nebo tepelný úraz.","3":"Váš den může být naplněn výraznými emocemi a radostí ve všech oblastech života, pokud se naučíte naslouchat svému vnitřnímu „Já“ a následovat ho. Pokuste se uvolnit kontrolu a jednoduše důvěřujte vnitřnímu proudu.\n\n\n\nDoporučení:\n\t•\tStrávte čas ve společnosti podobně smýšlejících lidí.\n\t•\tDnes je pro Vás důležité dát o sobě světu vědět.\n\t•\tNejlépe se vyhněte konfliktům a nedorozuměním s lidmi kolem Vás.\n\t•\tStrávte den s užitkem. Mohou Vám přijít nové nápady, realizujte je již dnes.\n\n\n\nOblast financí:\nMůžete získat výhodný projekt, uzavřít ziskový kontrakt, získat uznání ve společnosti a nejen to — a ano, to vše je rozhodně ve Vašich silách. A ještě dnes se může splnit Vaše přání.\n\nOblast vztahů:\nDnes ve vztazích bude panovat teplo, komfort a útulnost. Pokud jste ve vztahu a dosud jste s partnerem neuzavřeli sňatek, zamyslete se, zda už není na čase?\nTento den rovněž připravil něco nového a zajímavého pro ty, kteří jsou osamělí. Nenechte se zarmoutit, rozhlédněte se kolem sebe, zářte a šance potkat milovanou osobu se výrazně zvýší.\n\nOblast zdraví:\nDnes můžete cítit úbytek sil: navštivte posilovnu nebo jděte si zaběhat — to zvýší Vaši energii a opět budete v plné síle. Ale buďte opatrní při manipulaci s těžkými břemeny, existuje pravděpodobnost, že si přetáhnete záda.","4":"V tento den můžete bez obav postupovat ke Vašim snům a realizovat své nejbláznivější nápady, neboť je příznivý pro nové objevy a začátky. Uvidíte: čeká Vás úspěch a prosperita.\n\n\n\nDoporučení:\n\t•\tNení třeba se chlubit tím, co ještě nemáte, raději se soustřeďte na realizaci Vašeho projektu.\n\t•\tNepotlačujte lidi kolem Vás, buďte laskavější a trpělivější.\n\t•\tUvolněte hyperkontrolu a přehnaný perfekcionismus – nevedou Vás k výsledku.\n\t•\tNení třeba se dnes věnovat sebedestrukci, zaměřte svou energii na rozvoj.\n\n\n\nOblast financí:\nPokud jste si dlouho neodpočinuli, je nejvyšší čas vzít si dovolenou a vydat se na cestu. Bude to pro Vás skvělý restart a nové nápady na sebe nenechají čekat. Zapisujte vše, co Vás napadne, abyste to později mohli realizovat.\nDen také naznačuje, že můžete obdržet peněžní odměnu či prémii.\n\nOblast vztahů:\nDnes není třeba přehánět to a nutit všechny, aby se podřídili Vaší vůli. Nekladte na okolí přehnané a neuskutečnitelné nároky, zejména na ty nejbližší (manžel/manželka, děti) – pak se den projeví v těch nejživějších barvách.\nVaše vztahy s partnerem mohou vystoupit na zcela novou úroveň: může dojít k žádosti o ruku, svatbě nebo narození dítěte. Také je možné stěhování do jiného města či nového bydlení.\n\nOblast zdraví:\nDnes můžete pociťovat stav útlumu – je spojen s leností a pesimismem. Hrozí riziko úpalu a popálenin, a to nejen ze slunce, proto buďte opatrní i s ohněm.","5":"Den je nádherný pro vše nové. Určitě máte nebo jste měli nápady, které jste ještě neuskutečnili a čekali jste na ten vhodný okamžik? Tak dnes je právě ten pravý den. Důvěřte sobě, světu i vesmíru, stačí jen začít a dále se vše rozvine neuvěřitelným způsobem pro Vás!\nDnes je štěstí na Vaší straně, nenechte si tuto příležitost ujít.\n\n\nDoporučení:\n\t•\tDnes je třeba pořádně rozhýbat kosti a zajít do posilovny.\n\t•\tPřemýšlejte o svých přáních a cílech na tento rok a napište si je (co nejvíce).\n\t•\tPřekonávejte pochybnosti, rozvíjejte sebevědomí a učte se rychle se rozhodovat.\n\t•\tNebojte se experimentovat.\n\t•\tPokud u sebe pocítíte agresi a egoismus, snažte se jich zbavit.\n\n\n\nOblast financí:\nPráce Vám dnes přinese radost a uspokojení. Čekají Vás přátelské vztahy v kolektivu, získáte uznání a respekt a Vaše úspěchy budou náležitě oceněny. Také existuje možnost získání prémie nebo povýšení.\n\nOblast vztahů:\nVe vztazích vše půjde hladce – Vy a Váš milovaný člověk se můžete stát ještě bližšími. Je možná společná dovolená se svou drahou polovinou nebo s rodinou.\nA pokud hledáte, dnes je skvělý den pro nová setkání. Hlavní je – neseďte doma, vydejte se na veřejná místa: do divadla, do zábavních center, na nějaké oslavy.\n\nOblast zdraví:\nNadměrná úzkost může vést k srdečním onemocněním, proto se naučte relaxovat, praktikujte meditace a dechová cvičení – pomohou Vám zklidnit Vaši úzkostnou mysl. Avšak vyhýbejte se kontaktu s ohněm, hrozí popáleniny.","6":"Jak často voláte svým rodičům, abyste se alespoň zeptali, jak se mají?\nNezapomeňte jim dnes zavolat. A co když potřebují Vaši pomoc? Pokud máte možnost – bylo by hezké je navštívit.\nA navíc je dnes nádherný den pro povýšení v práci (včetně zvýšení příjmu). Pokud pracujete jako zaměstnanec, není třeba se příliš přetěžovat; je nutné najít rovnováhu, abyste si nezpůsobili zdravotní problémy.\n\nDoporučení:\n\t•\tNebojte se myslet ve velkém, sepište si své cíle a přání.\n\t•\tNeodkládejte věci na neurčito, rozdělte velké úkoly na menší a nebojte se delegovat.\n\t•\tDnes je nádherný den pro zahájení něčeho nového. Určitě máte touhu něco udělat, ale něco Vás dosud zdržovalo. Dnes Vás Vaše okolí podpoří.\n\t•\tJe to dobrý den pro studium něčeho nového.\n\t•\tNezapomínejte na přátele a rodinu, je nejvyšší čas strávit s nimi večer.\n\t•\tSnažte se projevovat své emoce ekologickým způsobem.\n\n\nOblast financí:\nJe nejvyšší čas nabídnout své nápady v kolektivu, spustit svůj projekt a konečně se projevit. Vaše okolí Vám v tom dobře pomůže, ale není třeba projevovat pýchu a aroganci.\n\nOblast vztahů:\nNení třeba být lakomí – buďte štědří a otevření lidem, zejména pokud potřebují Vaši pomoc.\nPokud jste ve vztahu, je to dobrý den k odpočinku nebo k prostému strávení času se svou drahou polovinou. Pokud je venku špatné počasí – pozvěte si domů své rodiče nebo se setkejte s přáteli.\nA pokud je Vaše srdce volné, není třeba se uzavírat před ostatními. Buďte otevření: vyjděte z domu, nenechte se pohlcovat prací – možná právě dnes dojde k osudovému setkání.\n\nOblast zdraví:\nStanovte si reálné cíle pro tento den, není třeba přehánět to s prací, abyste si nezpůsobili emocionální vyhoření.\nA nebuďte na sebe přísní, nezabývejte se nadměrnou sebekritikou, raději věnujte pozornost svým skutečným přáním, jinak můžete dovést svůj organismus k vyčerpání."},"20":{"1":"Dnes se Vám mohou ozvat Vaši příbuzní nebo rodiče.\nTaké v tento den je Vaše intuice velmi zostřená – důvěřujte jí. Může se Vám zdát prorocký sen, zejména spojený s Vašimi příbuznými – je to určitá nápověda, podle které byste měli pochopit, co dělat.\n\n\nDoporučení:\n\t•\tBude skvělé, pokud se Vám podaří navštívit své blízké, popovídat si s nimi a strávit spolu čas.\n\t•\tNapište poděkování svému rodu.\n\t•\tVěnujte se praktice poklon rodičům – to Vás naplní silnou energií.\n\n\nOblast financí:\nDnes situace, které se budou odehrávat v práci, pomohou sjednotit kolektiv.\nA ještě Vás může vyslyšet vedení: zkuste za ním zajít se svým nápadem nebo návrhem – existuje šance na dohodu.\nPokud máte rodinný podnik s manželem/manželkou – buďte opatrní. Vaše nedorozumění mohou vést ke ztrátě podniku.\n\nOblast vztahů:\nVěnujte čas své rodině: projděte se v parku, zajděte do kina, buďte spolu.\nA pokud mezi Vámi vzniknou nějaké „ostré“ otázky – pokuste se je vyřešit.\nA častěji se ptejte sami sebe: „Chci být šťastný, nebo mít pravdu?“ – odpověď vyjasní mnohé.\nA ještě: dnes je nejlepší den pro svatbu nebo církevní obřad.\n\nOblast zdraví:\nJe důležité pochopit, že všechny nemoci jsou u Vás důsledkem množství křivd, proto je třeba je odpustit.\nDnes se mohou projevit chronická únava, genetická onemocnění a dědičné nemoci.","2":"Dnešní den slibuje, že bude velmi útulný a laskavý: v duši se rozlévá teplo a radost, rod Vás naplní zdrojovým stavem. Poděkujte svému rodu za pomoc.\n\n\n\nDoporučení:\n\t•\tPromluvte si s příbuznými – to Vás velmi nabije a zlepší Vám náladu.\n\t•\tNavštivte rodná místa, abyste se naplnili.\n\t•\tPamatujte: rodina je Vaší silou a oporou.\n\n\n\nOblast financí:\nDovednost rétorického umění Vám může výrazně pomoci v profesní činnosti. Proto ji určitě využijte.\nDnes je velmi příznivý den pro práci s lidmi – v tom spočívá Váš velký růst.\nTaké investujte peníze do své rodiny. A pamatujte: práce podle svého povolání Vám pomůže překonat všechny finanční obtíže.\n\nOblast vztahů:\nDnes je velká pravděpodobnost, že potkáte partnera, který je o mnoho starší než Vy.\nA pokud již jste ve vztahu, ale máte s milovanou osobou problémy – obraťte se na rodinného psychologa.\nA co je nejdůležitější – snažte se vždy slyšet, a ne jen poslouchat svého partnera nebo jinou blízkou osobu.\n\nOblast zdraví:\nSnažte se nechat za sebou urážky, pochopte, že Vám jen škodí.\nDnes je vynikající den pro prevenci chronických onemocnění.\nTaké se zeptejte rodičů na genetická onemocnění v rodině a nechte se vyšetřit u odborníka.","3":"Dnes Vám pomáhá energie Vašeho rodu. Právě díky ní máte vynikající zdravotní stav, mnoho energie, která z Vás přetéká a pomáhá Vám řešit řadu úkolů.\nRod je silným zdrojem hojnosti a zdrojů.\n\n\n\nDoporučení:\n\t•\tVěnujte se praktice vděčnosti svému rodu.\n\t•\tDnes je výborný den pro to, abyste začali vykonávat poklony rodičům.\n\t•\tNapište dopis „Odpuštění rodu“.\n\n\n\nOblast financí:\nPráce ve velkém kolektivu se dnes bude výborně dařit.\nTaké bude skvělým řešením otevřít rodinný podnik a pokračovat v řemesle Vašeho rodu – to přinese velký příjem.\n\nOblast vztahů:\nDnes může někdo z Vašich příbuzných potřebovat pomoc. Neodmítejte, pokud máte potřebné zdroje, a také dnes je třeba projevovat upřímnost v komunikaci s lidmi, nedržet v sobě křivdy a řešit vztahy ekologicky.\nPokud máte děti, strávte s nimi čas: můžete si s celou rodinou zahrát stolní hry nebo uspořádat piknik.\n\nOblast zdraví:\nDnes se mohou zhoršit chronická onemocnění, proto pečlivě sledujte svůj stav.\nA zamyslete se: kolik víte o genetických onemocněních Vašeho rodu? Nastal čas se na to zeptat starší generace.","4":"Dnes je nádherný den, abyste zpracovali programy a nastavení ve svém rodu: křivdy vůči rodičům, výčitky vůči nim. Rodina je Vaším zdrojem energie, prostředků a hojnosti.\n\n\n\nDoporučení:\n\t•\tZjistěte své negativní programy ve svém rodu a přeprogramujte je pomocí praktik.\n\t•\tSepište poděkování svému rodu a rodičům.\n\t•\tSnažte se zbavit negativních nastavení a zvyků, které Vám brání v dospělém životě.\n\t•\tPozvěte své rodiče či příbuzné na rodinnou večeři.\n\n\n\nOblast financí:\nZnovu oživte rodinné řemeslo – to Vám přinese dobrý příjem! Také práce ve velké společnosti je vhodná, ale může Vás dráždit, pokud nebude odpovídat Vaší úrovni znalostí či dovedností.\nA ještě dnes je skvělý den pro pořádání konferencí či konzultací.\n\nOblast vztahů:\nDnes budete mít chuť si popovídat: bude skvělé setkat se s Vaší matkou nebo s kamarádkou. Ale hlavně se chraňte před pomluvami. A ještě dnes se mohou nečekaně objevit příbuzní, přivítejte je srdečně.\n\nOblast zdraví:\nJe velmi důležité znát genetická onemocnění ve Vaší rodině. Pokud o nich nevíte, zeptejte se starší generace.\nA pamatujte, že křivdy vůči rodičům a příbuzným jsou potenciální onemocnění, proto se naučte odpouštět.","5":"Dnešní den je bohatý, může dojít k mnoha zázračným událostem. Vnímejte svou intuici – vždy Vám ukáže správnou cestu. Užívejte si den a každý okamžik, neuspěchejte nic.\n\n\n\nDoporučení:\n\t•\tSnažte se zachovat pozitivní náladu po celý den.\n\t•\tPoděkujte svému rodu a rodičům.\n\t•\tVěnujte se praktice odpuštění svým rodičům.\n\t\t\n\n\nOblast financí:\nSnažte se zpracovat přesvědčení, že nelze vydělat velké peníze. Máte silnou intuici a víte, jakou činností se musíte zabývat, abyste už neměli nouzi o peníze. Zkuste vnímat a popsat práci svých snů.\n\nOblast vztahů:\nZpracujte své křivdy vůči okolním lidem, zejména vůči ženám ze svého rodu.\nVěnujte čas dětem: popovídejte si s nimi a hrajte si – to je cennější než jakékoliv dárky.\nPokud ještě nemáte vztah, existuje pravděpodobnost, že potkáte partnera, který je mnohem starší než Vy.\n\nOblast zdraví:\nPokud trpíte chronickou únavou, je to znamení, že je třeba odpustit blízké osobě. Vzpomeňte si, čí chování či slova u Vás vyvolala odsouzení či urážku.\nPokud máte děti, věnujte pozornost jejich zdraví. A nezapomeňte se zeptat starších příbuzných, jaká onemocnění se v rodině vyskytovala, a proveďte prevenci.","6":"Dnes je nádherný den pro komunikaci s příbuznými, zejména s ženami. Pokud jste v konfliktu s některým z Vašich příbuzných, je to příležitost napravit vztahy a udělat první krok. Pamatujte, že Váš rod je nevyčerpatelným zdrojem energie.\n\n\n\nDoporučení:\n\t•\tProjevujte trpělivost k blízkým, zmírňujte napětí.\n\t•\tDůvěřujte svým pocitům, intuice Vás nezklame.\n\t•\tVěnujte pozornost snům – mohou být prorocké.\n\n\n\nOblast financí:\nDnes je výborný den pro prezentaci Vašeho projektu – využijte k tomu své rétorické schopnosti. Budujte vztahy s kolegy ekologickým způsobem, nezapojujte se do intrik.\nTaké dnes je dobré zahajovat projekty spojené se ženami.\n\nOblast vztahů:\nSnažte se dnes navštívit příbuzné nebo si sami zorganizujte setkání. Je čas oživit dobré rodinné tradice nebo vymýšlet nové.\nNezapojujte se do pomluv a odsuzování, zejména mezi blízkými lidmi.\n\nOblast zdraví:\nVěnujte pozornost onemocněním, která se dědí v rodině, a proveďte prevenci.\nPokud neznáte genetická onemocnění, zeptejte se starších příbuzných.\nA nezapomeňte sledovat své emoční rozpoložení: vylučte agresi a křivdy vůči blízkým – škodí Vašemu zdraví."},"21":{"1":"Dnes je nádherný den na to, abyste se vydali s rodinou na výlet. Také můžete vyzkoušet něco nového, například začít studovat cizí jazyky.\n\n\n\nDoporučení:\n\t•\tDejte si více svobody: udělejte to, co jste si již dlouho přáli, ale nedělali jste to kvůli obavám nebo názoru okolí.\n\t•\tProjevte trpělivost, vyhýbejte se konfliktům, zejména s ženami.\n\n\n\nOblast financí:\nDnes Vás čekají úspěch a hojnost.\nVšechno, co souvisí s novými projekty, seznamováním, výlety a cestováním, se bude dařit.\n\nOblast vztahů:\nDnes Vám může přijít výhodná nabídka, nepropásněte ji. Zástupci opačného pohlaví Vám začnou věnovat více pozornosti a zájmu, možná dojde k seznámení s cizincem či obdržení drahého dárku. A ano, snažte se nehádat s matkou a dalšími ženami.\n\nOblast zdraví:\nPokud den prožíváte „na plus“ — je možné úspěšné otěhotnění nebo porod.\nPokud je však den „na mínus“ — mohou se objevit potíže v gynekologii: problémy s otěhotněním, potraty.","2":"Dnes je skvělý den, abyste ho strávili v kruhu rodiny.\nNaplánujte společný mini-výlet a vydejte se objevovat tento nádherný svět.\n\n\n\nDoporučení:\n\t•\tVyzvěte sami sebe a udělejte to, co jste si již dlouho přáli. Pociťte, že si můžete dovolit vše, co budete chtít.\n\t•\tDnes je velmi důležité ovládat své emoce a nevstupovat do konfliktů, zejména s ženami.\n\n\n\nOblast financí:\nDnes je příznivý den pro zahájení nového velkého projektu, práci s mezinárodními partnery, služební cesty, plnění zahraničních úkolů a spolupráci se ženami.\n\nOblast vztahů:\nMožná dnes obdržíte výhodnou nabídku, která povede k úspěšné spolupráci, tak ji nepropásněte. Zástupci opačného pohlaví mohou projevit zvýšený zájem a pozornost, možná dojde k seznámení s cizinci a obdržení cenných dárků.\n\nOblast zdraví:\nDnes je velmi vysoká pravděpodobnost otěhotnění nebo porodu dítěte. Také je pro ženy důležité věnovat pozornost svému ženskému zdraví, jinak mohou nastat problémy s otěhotněním a těhotenstvím.\nSledujte své stravování, existuje pravděpodobnost vzniku alergií.","3":"Snažte se dnes shromáždit 6 blízkých lidí a vydejte se na malou cestu do přírody. To posílí vaše vzájemné pouto, společně se dokážete obnovit a naplnit se.\n\n\n\n\nDoporučení:\n\t•\tNebojte se dnes projevit a zrealizovat to, co jste si již dlouho přáli. Vnímejte svou jedinečnost a pociťte svobodu.\n\t•\tSnažte se nevstupovat do konfliktů a hádek, zejména s ženami.\n\n\n\n\nOblast financí:\nDnes můžete klidně začít vytvářet rozsáhlý projekt, rozšiřovat se a dobývat nové vrcholy. Mohou Vám přijít nabídky ke spolupráci s mezinárodními projekty nebo na služební cestu.\n\nOblast vztahů:\nNepropásněte nabídky, které dnes budou přicházet, jsou odsouzeny k úspěchu.\nZástupci opačného pohlaví Vás budou potěšovat svou pozorností a dárky, možná dokonce i seznámením s cizincem.\nA také je dnes obzvláště důležité udržovat rovnováhu mezi kariérou a rodinou.\n\nOblast zdraví:\nVěnujte maximální pozornost svému zdraví, jinak se může projevit alergie nebo se objeví problémy s otěhotněním/ porodem dětí.","4":"Dnešní den je stvořen k rozšíření obzorů. Buďte volnější ve svých myšlenkách a pohledech.\nDnes je také velmi vhodné vydat se na cestu do nových míst.\n\n\n\n\nDoporučení:\n\t•\tRealizujte všechny své rozsáhlé projekty, zapojte se do společnosti – čeká Vás úspěch.\n\t•\tNení vhodné projevovat pýchu a odsuzovat kohokoliv.\n\n\n\n\nOblast financí:\n\t•\tSměle začněte rozvíjet svůj projekt, rozšiřujte se a dobývejte nové vrcholy. Také přijímejte nabídky na spolupráci s mezinárodními společnostmi.\n\nOblast vztahů:\nDnes je důležité dodržovat rovnováhu mezi kariérou a vztahy.\nTaké nezapomeňte projevit pochopení a péči o své blízké. Tento den je rovněž velmi vhodný k setkání se svou láskou.\nS budoucím partnerem se můžete seznámit přes internet nebo během nějaké cesty.\n\nOblast zdraví:\nPokud budete dodržovat dnešní doporučení, budete mít velmi hodně energie.\nA pokud budete lenošit, může se oslabit Váš imunitní systém.","5":"Pohlédněte na možnosti dne jako na něco rozsáhlého a velkolepého. Pro Vás nejsou stanoveny žádné hranice, existují pouze možnosti pro ten nejšťastnější život.\n\n\n\n\nDoporučení:\n\t•\tBuďte nápadnější, nebojte se realizovat své projekty a mluvte nahlas o svých myšlenkách.\n\t•\tBuďte opatrnější: dnes může pýcha zakalit Váš zrak.\n\n\n\n\nOblast financí:\nTento den Vám může přinést uznání a slávu. Plánujte spuštění velkých projektů, zejména v oblasti společnosti a nových internetových technologií – v tom se můžete výborně realizovat.\n\nOblast vztahů:\nPamatujte: harmonie je důležitá ve všech oblastech života.\nDnes je den, kdy můžete otěhotnět nebo se stát rodičem. Také je velmi důležité postarat se o ženy, které jsou Vám blízké.\n\nOblast zdraví:\nNení třeba se obávat o své zdraví, dnes budete mít spoustu energie.\nHlavní je obejít se bez škodlivých návyků.","6":"Snažte se překonat omezení svého myšlení, dovolte si fantazírovat a přemýšlet o rozsáhlém a vesmírném.\n\n\n\n\nDoporučení:\n\t•\tSnažte se sdělit ostatním myšlenku blízkosti a rovnosti všech lidí prostřednictvím svých dobrých skutků.\n\t•\tBuďte otevření pomoci lidem, ale nejednejte dotěrně.\n\n\n\n\nOblast financí:\nZvažujte globální perspektivy a usilujte o účast ve velkých iniciativách. Přitom se snažte neztratit kontakt s každodenní realitou a uvědomit si důležitost postupných kroků k úspěchu.\n\nOblast vztahů:\nDnes můžete potkat partnera s globálním myšlením, a dokonce i cizince!\nTaké dnes je dobrý den pro svatbu.\n\nOblast zdraví:\nDnes budete mít hodně energie. Věnujte zvláštní pozornost tomu, abyste se zbavili škodlivých návyků.\nAle přitom se starejte o své zdraví, abyste se vyhnuli možným alergiím a problémům s otěhotněním či těhotenstvím."},"22":{"1":"Dnes máte skvělou příležitost odhalit potenciál duchovního učitele, mentora, projevit se prostřednictvím svého hlasu. Výborným řešením bude vystoupit na veřejnosti. Také je to den, kdy byste měli projevit odpovědnost za svůj život a své činy, aniž byste ztratili lehkost. Výborným řešením bude vydat se na cestu. I kdyby to měl být jen výlet na několik hodin do přírody nebo do sousedního města. A ještě dnes je možná setkání s přáteli nebo příjemné seznámení.\n\nDoporučení:\n\t•\tProjevujte lehkost, optimismus a pozitivitu.\n\t•\tOtevřete se světu a buďte ochotni přijmout nové výzvy.\n\t•\tProjevte se v rétorickém umění, v tvořivosti, vystupte na veřejnosti.\n\t•\tPusťte své obavy a nebojte se vkročit do nového a neprobádaného.\n\t•\tVylučte různé druhy závislostí, nelpěte na materiálních věcech.\n\t•\tVylučte kontrolu nad blízkými, neomezujte jejich přání a svobodu.\n\n\nOblast financí:\nNakládejte s penězi lehce: čím méně jim budete věnovat pozornost — tím snadněji Vám přijdou. Možná jste si již dlouho přáli naplnit svůj dětský sen? Naplňte jej dnes! Kupte si tu věc, o které jste snili v dětství. Uspokojte své vnitřní dítě, ale nepropadněte plýtvání a marnotratnosti.\n\nOblast vztahů:\nDnes existuje pravděpodobnost, že potkáte budoucího partnera, ale mějte na paměti: ten nemusí mít v úmyslu vážný vztah. Proto se zatím jednoduše otevřete komunikaci a pozorujte jej.\nA pokud máte milovanou osobu — vylučte kontrolu a žárlivost. To by mohlo poškodit Váš vztah.\n\nOblast zdraví:\nDnes je třeba pečlivě sledovat svůj psychický stav a nepropadat závislostem. Chraňte své zdraví: mohou nastat problémy s reprodukčním systémem.","2":"Dnes je nádherný den pro odhalení Vašeho tvůrčího a duchovního potenciálu. Vystupte na veřejnost, ukažte se.\nProjevte dnes lehkost ve všem: ve vztazích i ve věcech. Pokud máte možnost, zařiďte si nestandardní pracovní den. A večer se vydejte na setkání s přáteli, nebo můžete strávit romantický večer se svou druhou polovinou u ohně pod hvězdami.\nBude příznivé také strávit den s mládeží a dětmi. Nabudí Vás svou energií a bezstarostností.\n\n\nDoporučení:\n\t•\tProjevujte lehkost, optimismus a pozitivitu.\n\t•\tNavštivte zábavnou akci, ale vylučte různé druhy závislostí.\n\t•\tBuďte ochotni přijmout nové výzvy.\n\t•\tProjevte se v tvořivosti, vystupte na veřejnosti.\n\t•\tNelpěte na materiálních věcech.\n\t•\tVylučte kontrolu nad blízkými, neomezujte jejich přání a svobodu.\n\n\nOblast financí:\nČím jednodušeji přistupujete k penězům, tím lépe pro Vás. Ale je důležité dodržovat rovnováhu a nepropadnout plýtvání.\nBuďte opatrní vůči podvodníkům: existuje velká pravděpodobnost, že se dostanete do nepříjemné situace.\n\nOblast vztahů:\nDnes je nádherný den pro komunikaci s rodinou a dětmi, pro duchovní blízkost s partnerem.\nPokud nejste ve vztahu, existuje možnost setkat se se svou druhou polovinou.\nA pokud plánujete dítě, dnes existuje pravděpodobnost obdržet příjemnou zprávu.\n\nOblast zdraví:\nBuďte pozornější ke svému zdraví a celkovému stavu – a to jak k emocionálnímu, tak k psychickému. Projevujte více optimismu.","3":"Dnes je výborný den k tomu, abyste ho strávili obklopeni dětmi a mládeží — tak se nabijete pozitivní energií.\nPokud je Váš den plně naplánován, přistupujte ke všemu uvolněněji. Nadměrná kontrola může poškodit Vaše vnitřní rozpoložení.\nA pokud jste dnes byli pozváni strávit čas v dobré společnosti — klidně souhlaste, je to skvělá příležitost setkat se s přáteli a navázat nové známosti.\n\n\nDoporučení:\n\t•\tOchotněji souhlaste s návrhy od přátel a blízkých.\n\t•\tSnažte se vyzařovat optimismus.\n\t•\tStravte den s mládeží a dětmi, snažte se pozitivně ovlivnit jejich myšlení.\n\t•\tNaplánujte si setkání s lidmi, kteří jsou Vám příjemní.\n\t•\tVylučte kontrolu nad blízkými, neomezujte jejich přání a svobodu.\n\n\nOblast financí:\nDnes Vám mohou náhle přijít peníze, ale nezaměřujte na to svou pozornost.\nJe velmi důležité se nešetřit, ale také neutratit během dne vše, co jste dlouho vydělávali.\n\nOblast vztahů:\nToto je nádherný den pro komunikaci s rodinou a dětmi. Vydejte se na cestu s rodinou a blízkými, nabijte se pozitivní energií a pozitivními emocemi.\nPokud nejste ve vztahu — existuje pravděpodobnost, že potkáte partnera, ale ten nemusí mít v úmyslu vážný vztah.\n\nOblast zdraví:\nV „plusu“ pocítíte příliv energie, svěžesti a síly. Ale v „minusu“ je velká pravděpodobnost nervozity a rozrušení.\nNalaďte se na pozitivní myšlení a naučte se všímat si dobrého v maličkostech.","4":"I když se Vám zdálo, že nemůžete být duchovním učitelem — dnes máte šanci odhalit tento potenciál. Pokud máte možnost — vystupte na veřejnosti. Naberte odvahu, bude to prvním krokem k Vašemu neuvěřitelnému růstu.\n\n\n\nDoporučení:\n\t•\tNezapomínejte na své vnitřní dítě, hýčkejte jej.\n\t•\tSnažte se vidět krásu v maličkostech, buďte pozitivnější. Otevřete se světu a přijímejte nové výzvy s lehkostí.\n\t•\tVystupte na veřejnosti.\n\t•\tOdvážně se vydejte do něčeho nového — bude to prvním krokem k Vašemu úspěchu.\n\t•\tNeomezujte své blízké, nesnažte se kontrolovat každý jejich krok.\n\n\n\nOblast financí:\nPamatujte: čím méně se soustředíte na peníze — tím rychleji a snáze k Vám přicházejí.\nPokud máte dětský sen, který můžete nyní uskutečnit — udělejte to hned dnes. Pokud se jedná o věc — kupte si ji, uspokojte své vnitřní dítě.\n\nOblast vztahů:\nPokud zatím nemáte vztah, ale velmi si ho přejete, buďte opatrní: dnes můžete potkat osobu, které stačí jen lehká aféra.\nA pokud vztah máte — snažte se zmírnit svou žárlivost a nadměrnou kontrolu. To bude jen ku prospěchu Vašeho vztahu.\n\nOblast zdraví:\nVaše psychické zdraví je dnes velmi důležité! Pečlivě jej sledujte a snažte se nebrat si dění příliš osobně. A buďte opatrní: mohou se objevit problémy s reprodukčním systémem.","5":"Je na čase převzít odpovědnost za Váš život a Vaše činy. Avšak přílišná vážnost Vám může bránit, proto se snažte zachovat svou vnitřní lehkost.\nMáte dar duchovního učitele a dnes jej můžete odhalit — tak nepropásněte příležitost.\n\n\n\nDoporučení:\n\t•\tSnažte se vybudovat s blízkými vztahy založené na důvěře.\n\t•\tNeberte příliš vážně probíhající události, projevte lehkost a pozitivitu.\n\t•\tNebojte se otevírat před ostatními lidmi.\n\t•\tNepřipoutávejte se pouze k materiálním věcem, pamatujte na duchovní.\n\t•\tPokud máte možnost — vystupte na veřejnosti.\n\t•\tSnažte se zbavit strachu a vydat se do něčeho nového.\n\n\n\nOblast financí:\nJaký byl Váš materiální sen z dětství? Vzpomeňte si na ten, který se dosud nesplnil, a uskutečněte jej dnes. Je to velmi důležité pro Vaše vnitřní dítě. Avšak neutrácejte přitom příliš velkou částku.\n\nOblast vztahů:\nExistuje pravděpodobnost, že potkáte osobu, která nestojí o vážný vztah. Pokud Vám to vyhovuje — není problém. A pokud ne — nespěchejte s pokusem o budování vztahu, raději ji pozorujte a jednoduše si s ní popovídejte.\nA pokud máte milovanou osobu — snažte se jí zcela důvěřovat.\n\nOblast zdraví:\nDnes v žádném případě nesmíte upadnout do závislostí, jinak se jich budete obtížně zbavovat. Také je vhodné navštívit lékaře a zkontrolovat své ženské/mužské zdraví, zejména pokud v nejbližší době plánujete otěhotnět.","6":"Váš dar duchovního učitele se dnes může plně projevit, tak využijte této příležitosti.\nSkvělým řešením bude dnes vyrazit alespoň na mini výlet. Změna prostředí pouze zlepší Váš stav. Večer může být velmi příjemný, pokud se setkáte s přáteli. Kromě toho Vás může čekat nové seznámení.\n\n\n\nDoporučení:\n\t•\tNepodléhejte závislostem.\n\t•\tProjevte se v řečnickém umění.\n\t•\tBuďte optimističtější a přistupujte ke situacím s lehkostí — to k Vám bude přitahovat ty správné lidi a příležitosti.\n\t•\tOdvážně se vydejte do něčeho nového — tam je Váš růst.\n\t•\tPokud máte sklon přehnaně kontrolovat své blízké — začněte na tom pracovat, jinak to může vést k hádkám a vzájemnému odcizení.\n\n\n\nOblast financí:\nNení třeba se „třást“ nad penězi. Čím více to budete dělat — tím hůře k Vám budou peníze přicházet.\nA ano, pokud jste od dětství snili o koupi něčeho a nyní máte takovou možnost — kupte si to hned dnes, přestaňte váhat.\n\nOblast vztahů:\nPokud se na obzoru objeví pro Vás příjemná osoba — nespěchejte s budováním vztahu, věnujte jí nějaký čas.\nA pokud máte partnera — přestaňte žárlit a kontrolovat, to může vztah zničit.\n\nOblast zdraví:\nVěnujte více pozornosti svému ženskému/mužskému zdraví, mohou se objevit problémy s reprodukčním systémem.\nA také pečlivě sledujte svůj psychický stav, protože dnes může zakolísat."}};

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
      const restOnSameLine = (headerMatch[2] || "").trim();
      const restLines = lines.slice(1).join("\n").trim();

      const body = [restOnSameLine, restLines].filter(Boolean).join("\n");

      currentBlock = {
        header: headerText,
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
          Osud neexistuje, jen vy sami tvoříte svůj život. Nikdo kromě vás nerozhoduje o tom, co se
          s vámi stane, protože jsme schopni se pohybovat mezi různými větvemi této reality. Právě
          vaše činy otevírají různé cesty a jen vy si volíte, kterou z nich nastoupíte. Každý nový den
          nese svou vlastní energii, a jen vy rozhodujete, jaké dary vám tento okamžik přinese.
        </p>

        <p>
          Všechno záleží na vás, žádný předurčený osud nemůže ovládat vaši budoucnost. Pomocí
          všech informací v této analýze se snadno zorientujete ve své energetické mapě a můžete si
          sami vybrat, co je pro vás důležité. Velmi často vypadneme z vědomého stavu a energie nás
          ovládá, místo abychom my ovládali ji. I když jste zažili špatný den nebo těžké období, vraťte
          se k prognóze a podívejte se, co jste mohli udělat, aby bylo toto období co nejpříjemnější a
          zlepšené. Není nic špatného na tom, že se to stalo, každá zkušenost je cenná. Díky
          analýze však můžete pochopit, jak v budoucnu prožívat pouze tu realitu, která je pro vás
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
  <p><b>Jestliže 1 až Jestliže 22.</b> Rozbory jednotlivých energií dne. Když je u data v kalendáři „energie 14“, otevře se Vám po kliknutí na tento den část „Jestliže 14“ a přečtete si, co Vám ten den může přinést.</p>
  <div class="guide-box"><div class="lbl">PŘÍKLAD</div><p>Chcete vědět, jaký bude 9. prosince. V obsahu kliknete na Prosinec, na úvodní straně měsíce otevřete kalendář a u 9. prosince vidíte „energie 15“ a symbol 🔥. Kliknete na tento den a hned čtete „Jestliže 15“, celé to trvá pár vteřin.</p></div>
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
    <h3>${item.year} rok - ${item.energy} energie (${item.title})</h3>
    <p>${item.text.replace(/[—–]/g, "-")}</p>
  </div>
`).join("")}
        </div>
        <div class="corner-bl"></div><div class="corner-br"></div>
      </section>

${renderPlanetYearPages(data.year, data.planetYearText)}

${data.includeNextYear ? renderPlanetYearPages(data.year + 1, data.nextPlanetYearText) : ""}

<section class="page" data-toc-title="Osobní číslo roku pro Vás">
  <h1>Číslo roku pro vás osobně pro rok ${data.includeNextYear ? `${data.year} a ${data.year + 1}` : data.year}</h1>        <p>
          Pozor! Jsme zvyklí vnímat čas lineárně, ale v prognózování je to trochu složitější.
          Vaše číslo roku pro rok ${data.previousYear} začíná fungovat od 1. ledna ${data.previousYear},
          ale ještě nepracuje v plné síle. Plně aktivní bude až v den vašeho narození.
          Také plná síla tohoto čísla bude působit od dne vašeho narození až do dalšího narozeninového dne.
          Právě proto do vašeho narozeninového dne stále působí ještě jedno číslo z minulého roku,
          a proto jej v prognóze uvádím, protože jeho vliv budete cítit i před vašimi narozeninami.
        </p>
        <div class="corner-bl"></div><div class="corner-br"></div>
      </section>

      <section class="page year-energy-page">
        <h1>Vaše číslo roku ${data.previousYear} - ${data.previousYearEnergy}</h1>

        <p>
          (Vliv tohoto čísla skončí v den vašich narozenin v roce ${data.year})
        </p>

        <div class="year-full-text">
          ${decorateForecastText(data.previousYearText || "")}
        </div>
        <div class="corner-bl"></div><div class="corner-br"></div>
      </section>

      <section class="page year-energy-page">
        <h1>Vaše číslo roku ${data.year} - ${data.yearEnergy}</h1>

        <p>
          (Tato energie u vás začne působit po Novém roce, od 1. ledna ${data.year}.
          Až do vašich narozenin je tato energie stoprocentně pozitivní a v den narozenin vstupuje naplno
          v platnost, a to až do vašich narozenin v roce ${data.year + 1})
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
          (Tato energie u vás začne působit po Novém roce, od 1. ledna ${data.nextYear}.
          Až do vašich narozenin je tato energie stoprocentně pozitivní a v den narozenin vstupuje naplno
          v platnost, a to až do vašich narozenin v roce ${data.nextYear + 1})
        </p>

        <div class="year-full-text">
          ${decorateForecastText(data.nextYearText || "")}
        </div>
        <div class="corner-bl"></div><div class="corner-br"></div>
      </section>` : ""}

      <div class="months-list">
        ${data.forecastMonths.map((month, mi) => `
<section class="page month-title-page" id="m${mi}" data-toc-title="Předpověď na ${month.name.charAt(0).toUpperCase() + month.name.slice(1)} ${month.year}">
  <h1>Předpověď na ${month.name.charAt(0).toUpperCase() + month.name.slice(1)} ${month.year}</h1>
            <p><strong>Energie měsíce:</strong> ${month.energy}</p>
            <div class="nav-back nav-month"><a href="#m${mi}-cal">Otevřít kalendář měsíce</a></div>
            <div class="corner-bl"></div><div class="corner-br"></div>
          </section>

          <section class="page month-calendar-page" id="m${mi}-cal">
            <h1>Kalendář na ${month.name.charAt(0).toUpperCase() + month.name.slice(1)} ${month.year}</h1>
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
                <strong>Pozor!</strong> Nyní přecházíme k denní prognóze. Připravila jsem pro vás 22 rozborů na
                ${month.name.charAt(0).toUpperCase() + month.name.slice(1)}.
                Podívejte se na den v kalendáři, u každého dne je uvedena energie.
                Níže si pak vyberte energii, která se u vás nachází, a přečtěte si rozbor svého dne.
              </p>
            </div>
            <div class="corner-bl"></div><div class="corner-br"></div>
          </section>

          ${month.dayForecasts.map(item => `
            <section class="page day-forecast-page ${forecastDensityClass(item.text || "")}" id="m${mi}-e${item.energy}">
              <h1>Jestliže ${item.energy}</h1>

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
