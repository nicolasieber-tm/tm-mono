/* =================================================================
   Minikurs «KI & Automation im Handwerksbetrieb» (5 Lektionen)

   Inhalte für die Landingpage (/kurs) und die Kursseite (/kurs/k/<token>).
   Die Mail-Texte liegen in der Edge Function (supabase/functions/kurs/mails.ts);
   Lektionstitel dort bitte gleich halten.

   Videos: noch nicht gedreht. Sobald eines da ist, bei der Lektion
   `video` setzen, z. B. { provider: "youtube", id: "dQw4w9WgXcQ" }
   (YouTube «nicht gelistet») oder { provider: "vimeo", id: "123456789" }.
   ================================================================= */

export type KursVideo = { provider: "youtube" | "vimeo"; id: string };

export type Lektion = {
  nr: number;
  /** kurzer Titel (Navigation, Mails) */
  titel: string;
  /** ein Satz für die Landingpage */
  satz: string;
  dauer: string;
  video?: KursVideo;
  /** Text unter dem Video, Absätze */
  text: string[];
  /** Zusatzblock unter dem Text */
  extra?: "aufgaben" | "protokoll" | "demo" | "rechner" | "umsetzung";
  /** Hausaufgabe / nächster Schritt am Ende der Lektion */
  aufgabe?: string;
};

export const KURS = {
  meta: {
    title: "Kostenloser Minikurs: KI im Handwerksbetrieb · Trending Media",
    description:
      "5 kurze Videos, zusammen gut eine halbe Stunde: Was KI und Automation in Ihrem Handwerksbetrieb wirklich bringen, mit einem Quick Win zum Selbermachen und einem Rechner in Franken.",
  },
  hero: {
    kick: "Kostenloser Minikurs · 5 Lektionen",
    title: "KI im Handwerksbetrieb.",
    titleAccent: "Was wirklich Zeit spart.",
    sub: "Fünf kurze Videos für Inhaber von Handwerks- und Technikbetrieben. Ohne Hype und ohne Fachchinesisch: wo KI im Büro Stunden spart und was das in Franken bedeutet.",
    bullets: [
      "5 kurze Lektionen, zusammen gut eine halbe Stunde",
      "Am Stück schauen oder eine Lektion pro Tag",
      "Mit Quick Win zum Selbermachen und Franken-Rechner",
    ],
  },
  zielgruppe: {
    kick: "Für wen",
    h: "Für Inhaber, die mehr Baustelle und weniger Büro wollen.",
    items: [
      { ic: "users", t: "Inhaber & Geschäftsführer", d: "von Handwerks- und Technikbetrieben mit etwa 5 bis 50 Mitarbeitenden." },
      { ic: "clock", t: "Wenig Zeit, viel Admin", d: "Rapporte, Offerten und Mails fressen Abende und Wochenenden." },
      { ic: "check", t: "Keine Vorkenntnisse nötig", d: "Sie müssen weder programmieren noch ChatGPT schon kennen." },
    ],
  },
  person: {
    name: "Nicola Sieber",
    role: "Trending Media, Solothurn",
    img: "/team/nicola.png",
    mail: "nicola.sieber@trendingmedia.ch",
    text: [
      "Ich bin Nicola Sieber von Trending Media in Solothurn. Wir automatisieren für Handwerksbetriebe Rapporte, Offerten und Anfragen, so dass die Arbeit im Büro weniger wird und jede Stunde verrechnet wird.",
      "Kohler Elektro Bern verrechnet dank einer solchen Automation heute CHF 2'000 bis 3'000 mehr pro Monat, aus derselben Arbeit. In diesem Kurs zeige ich Ihnen ehrlich, was davon auch in Ihrem Betrieb möglich ist und was dahintersteckt.",
    ],
  },
  faqs: [
    { q: "Kostet der Kurs etwas?", a: "Nein. Der Kurs ist kostenlos. Alle Lektionen sind sofort freigeschaltet. Zusätzlich erinnern wir Sie fünf Tage lang per E-Mail an die nächste Lektion, danach kommen noch zwei, drei Nachrichten mit Praxisbeispielen. Abmelden können Sie sich jederzeit mit einem Klick." },
    { q: "Wie viel Zeit brauche ich?", a: "Alle fünf Lektionen zusammen dauern gut eine halbe Stunde, jede einzelne 5 bis 8 Minuten. Sie können alles an einem Abend am Stück schauen oder jeden Tag eine Lektion, ganz wie es Ihnen passt." },
    { q: "Muss ich technisch versiert sein?", a: "Nein. Der Kurs ist für Inhaber gemacht, nicht für IT-Leute. Für den Quick Win in Lektion 2 reicht ein Computer mit Mikrofon und ein kostenloses Programm, das Sie in wenigen Minuten installieren." },
    { q: "Ist der Kurs nur für das Handwerk?", a: "Die Beispiele stammen aus Handwerk und Technik. Die Grundideen funktionieren aber in jedem KMU, in dem Mails, Offerten und Administration viel Zeit kosten." },
    { q: "Was passiert mit meinen Angaben?", a: "Wir nutzen Name, E-Mail und Firma nur für den Kurs und die zugehörigen Nachrichten. Wir messen, welche Lektionen Sie öffnen, damit wir den Kurs verbessern und Ihnen passende Hinweise geben können. Kein Verkauf an Dritte, Details in der Datenschutzerklärung." },
  ],
  branchen: ["Elektro", "Sanitär / Heizung", "Schreinerei", "Maler / Gipser", "Bau / Holzbau", "Metallbau", "Andere Branche"],
};

export const LEKTIONEN: Lektion[] = [
  {
    nr: 1,
    titel: "Wo KI im Betrieb wirklich Zeit spart",
    satz: "Weg vom Hype, hin zu dem, was im Büro jeden Tag Zeit frisst: Mails, Rapporte, Offerten und Administration.",
    dauer: "5 Min.",
    text: [
      "Wenn von KI die Rede ist, denken viele an Roboter oder an Bilder, die sich ein Computer ausdenkt. Für einen Handwerksbetrieb ist das wenig hilfreich. Die echte Zeit liegt woanders: in den Arbeiten, die jede Woche gleich ablaufen und die niemand gerne macht.",
      "Typische Beispiele: Mails lesen und beantworten, Rapporte nachtragen, Offerten schreiben und nachfassen, Anfragen sortieren, Daten von einem Programm ins andere übertragen. Genau dort sind KI und Automation heute stark, weil die Arbeit klare Regeln hat und sich wiederholt.",
      "Faustregel: Je häufiger eine Aufgabe vorkommt und je klarer der Ablauf ist, desto eher lohnt sich eine Automation. Kreative oder heikle Entscheidungen bleiben bei Ihnen.",
    ],
    extra: "aufgaben",
    aufgabe: "Notieren Sie die drei nervigsten Aufgaben, die in Ihrem Betrieb jede Woche wiederkommen. Sie brauchen sie in Lektion 4 und 5.",
  },
  {
    nr: 2,
    titel: "Quick Win: Sitzungsprotokoll per Sprachaufnahme",
    satz: "Teamsitzung aufnehmen, Protokoll fertig: mit Beschlüssen und Pendenzen, auch auf Schweizerdeutsch. Die Lektion zum Selbermachen.",
    dauer: "6 Min.",
    text: [
      "In dieser Lektion machen Sie selbst den ersten Schritt. Gseit, ein kostenloses Programm für Ihren Computer, nimmt Ihre Teamsitzung auf und schreibt daraus ein sauberes Protokoll: mit den Beschlüssen und den Pendenzen, also wer was bis wann erledigt.",
      "Sie können ganz normal Schweizerdeutsch reden. Das Protokoll kommt in sauberem Hochdeutsch heraus. Lesen Sie es kurz durch, bevor Sie es verschicken.",
      "Den Download für Mac und Windows finden Sie direkt unter diesem Text, zusammen mit einem kurzen Video, das die Installation Schritt für Schritt zeigt.",
      "Das Programm läuft lokal auf Ihrem Computer. Die Aufnahme wird nicht ins Internet geschickt, die Daten bleiben im Betrieb. Wichtig: Informieren Sie vor der Aufnahme alle Teilnehmenden, dass aufgenommen wird und wofür.",
    ],
    extra: "protokoll",
    aufgabe: "Nehmen Sie Ihre nächste Teamsitzung auf und schauen Sie sich das Protokoll an. Wie lange hätten Sie sonst dafür gebraucht?",
  },
  {
    nr: 3,
    titel: "Von ChatGPT zur Automation",
    satz: "Zwei Demos: Wie bei Kohler Elektro aus jeder Projekt-Mail automatisch Arbeitszeit wird, und wie AURON die Baustelle per GPS erkennt, bis zum fertigen Rapport im Büro.",
    dauer: "7 Min.",
    text: [
      "Das Protokoll aus Lektion 2 spart Zeit, aber Sie starten die Aufnahme, lesen und verschicken immer noch selbst. Eine Automation geht einen Schritt weiter: Sie läuft im Hintergrund, Tag für Tag, ohne dass jemand daran denken muss.",
      "Beispiel 1 ist die E-Mail-Rapportierung bei Kohler Elektro Bern. Ein Teil der Projektarbeit passiert per Mail, die Zeit dafür ging oft verloren. Eine Automation liest jede relevante Mail, erkennt die Projektnummer und rapportiert die Zeit direkt beim richtigen Projekt in der bestehenden Zeiterfassung. Ergebnis: CHF 2'000 bis 3'000 mehr verrechnet, jeden Monat, aus derselben Arbeit.",
      "Beispiel 2 ist AURON, unsere App für die Zeiterfassung auf der Baustelle. Das Handy erkennt per GPS, wann jemand auf der Baustelle ankommt und wieder geht. Der Monteur bestätigt nur noch, und im Büro liegt der fertige Rapport bereit.",
      "Und es geht noch mehr: Ein Chatbot auf Ihrer Website beantwortet Kundenfragen auch am Abend und am Wochenende. Und statt der Combox nimmt ein Sprachassistent Ihre Anrufe entgegen: Er vereinbart direkt einen Termin, leitet dringende Fälle an die richtige Fachperson weiter oder plant einen Rückruf ein. So geht kein Auftrag mehr verloren, nur weil gerade niemand ans Telefon konnte.",
      "Der grösste Schritt ist ein eigener KI-Mitarbeiter: ein interner KI-Agent, der Zugriff auf Ihre Abläufe und Daten hat und Ihr Team rundum unterstützt. Er beantwortet Fragen, erledigt Administratives und bereitet Offerten und Rapporte vor. Das Spannende daran: Er entsteht Schritt für Schritt. Aus mehreren kleinen Automationen wird mit der Zeit ein eigener KI-Mitarbeiter.",
      "Welcher Weg passt? Haben Sie schon eine Software, die gut läuft, wird die Automation daran angebunden, wie bei Kohler Elektro. Laufen Rapporte noch über Papier oder Excel, ist eine fertige Lösung wie AURON meist der schnellere Weg.",
    ],
    extra: "demo",
    aufgabe: "Überlegen Sie: Bei welcher Ihrer drei Aufgaben stehen die nötigen Infos schon irgendwo drin, in einer Mail, einem Formular oder einer Liste? Und arbeiten Sie heute mit einer Software, an die man anbinden könnte?",
  },
  {
    nr: 4,
    titel: "Was das in Franken bedeutet",
    satz: "Ein einfacher Rechner: Stunden pro Woche mal Stundensatz mal 46 Arbeitswochen. Die meisten Inhaber sind überrascht.",
    dauer: "5 Min.",
    text: [
      "Zeit ist im Betrieb schwer zu greifen. Franken nicht. Deshalb rechnen wir in dieser Lektion nach, was Ihre drei Aufgaben aus Lektion 1 pro Jahr kosten.",
      "Die Rechnung ist bewusst einfach: Stunden pro Woche × Stundensatz × 46 Arbeitswochen = Kosten pro Jahr. Schätzen Sie die Stunden ehrlich und für den ganzen Betrieb zusammengezählt, auch Ihre Abende und Samstage.",
      "Der Stundensatz ist nicht der Lohn, sondern was eine Stunde den Betrieb kostet, mit Sozialleistungen und Arbeitsplatz. Im Zweifel nehmen Sie 80 bis 90 Franken.",
      "Ein Beispiel: Ein Elektrobetrieb mit 10 Mitarbeitenden braucht pro Woche 4 Stunden für Rapporte, 3 Stunden für Offerten und 1 Stunde fürs Sortieren von Mails und Anfragen. Das sind 8 Stunden × 85 Franken × 46 Wochen = 31'280 Franken pro Jahr, nur für drei Aufgaben, die sich immer wiederholen.",
      "Dazu kommen die Kosten, die auf keiner Rechnung stehen: Offerten, die liegen bleiben, Kunden, die zu lange auf eine Antwort warten, und Ihr Feierabend. Aus Erfahrung spart eine gute Automation bei solchen Aufgaben die Hälfte bis drei Viertel der Zeit.",
    ],
    extra: "rechner",
    aufgabe: "Notieren Sie sich die Zahl. Sie ist die Grundlage dafür, ob sich eine Automation für Sie lohnt.",
  },
  {
    nr: 5,
    titel: "Wie die Umsetzung in der Praxis aussieht",
    satz: "Die fünf Schritte vom Ablauf bis zur Betreuung, ehrlich erklärt. Danach entscheiden Sie selbst: machen oder machen lassen.",
    dauer: "6 Min.",
    text: [
      "Ein Werkzeug zum Selbermachen ist ein Anfang. Eine Automation, auf die sich Ihr Betrieb jeden Tag verlassen kann, ist echte Arbeit. Damit Sie wissen, worauf Sie sich einlassen, hier ehrlich, was dazugehört: Jede Automation, die im Alltag funktioniert, durchläuft fünf Schritte.",
      "Für einen Ablauf wie die Rapporte aus Lektion 3 sind das selbst gebaut schnell mehrere Wochen Abendarbeit. Und vieles davon brauchen Sie danach nie wieder. Die ehrliche Frage ist also: Wollen Sie Ihre Abende damit verbringen, Programme zu verbinden? Oder soll es einfach funktionieren, während Sie sich um Kunden und Betrieb kümmern?",
      "Bei Kohler Elektro dauerte es von der Idee bis zum Einsatz rund drei bis vier Wochen. Den grössten Teil davon haben nicht die Mitarbeitenden gemacht, sondern wir.",
    ],
    extra: "umsetzung",
    aufgabe: "Welcher Weg passt zu Ihrem Betrieb: AURON oder die Anbindung an Ihre bestehende Software? Genau das klären wir im kostenlosen Automations-Check.",
  },
];

export const UMSETZUNG = [
  { ic: "file", t: "Ablauf verstehen", d: "Wer schickt was, an wen und in welchem Format? Und was passiert bei Ausnahmen? Das ist oft schon die Hälfte der Arbeit." },
  { ic: "zap", t: "Programme verbinden", d: "Branchensoftware, Mail, Excel: jedes Programm hat eigene Schnittstellen und Eigenheiten. Ihre bestehende Software bleibt, wir verbinden sie." },
  { ic: "shield", t: "Datenschutz nach DSG", d: "Wo werden Kundendaten verarbeitet, und wer hat Zugriff? Nicht jedes KI-Programm ist dafür geeignet." },
  { ic: "check", t: "Testen & einführen", d: "Mit echten Fällen, bis es zuverlässig läuft. Und das Team muss mitziehen, sonst bleibt der Monteur beim Papier." },
  { ic: "server", t: "Betreuen", d: "Updates, neue Abläufe, neue Mitarbeitende, die anders schreiben: Wir passen die Automation an, damit sie in einem Jahr noch genauso läuft." },
];

/** Protokoll-Tool aus Lektion 2: Gseit.
    Die Installer liegen öffentlich unter github.com/timosieber/gseit-download.
    `releases/latest/download/…` zeigt immer auf die neueste Version, bei einem
    Update von Gseit muss hier also nichts geändert werden.
    `installVideo` = Video «Installationshilfe» (gleiches Format wie bei den Lektionen);
    leer = Platzhalter «folgt in Kürze». `installDauer` erscheint auf dem Play-Button. */
const GSEIT_DL = "https://github.com/timosieber/gseit-download/releases/latest/download";
export const PROTOKOLL_TOOL: {
  name: string;
  mac: { href: string; groesse: string; hinweis: string };
  windows: { href: string; groesse: string; hinweis: string };
  modelle: string;
  installVideo?: KursVideo;
  installDauer?: string;
} = {
  name: "Gseit",
  mac: { href: `${GSEIT_DL}/Gseit-Mac.dmg`, groesse: "17 MB", hinweis: "Mac mit Apple-Chip (M1 oder neuer)" },
  windows: { href: `${GSEIT_DL}/Gseit-Windows-Setup.exe`, groesse: "11 MB", hinweis: "Windows 10 oder 11, 64 Bit" },
  modelle: "Beim ersten Start lädt Gseit einmalig die Sprachmodelle herunter, etwa 6,5 GB. Empfohlen sind 16 GB Arbeitsspeicher.",
  installVideo: undefined,
  installDauer: "",
};

/** Arbeitswochen pro Jahr für den Rechner in Lektion 4 */
export const WOCHEN = 46;
