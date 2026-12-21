/* Página de entrada de mem.everyray.com.
   Los números salen del motor de la calculadora (window.MEM_ENGINE): acá no hay tarifas ni fórmulas,
   solo lo que ve el visitante. Tres idiomas: el español está en el HTML, inglés y alemán en I18N. */
(function(){
"use strict";
const M = window.MEM_ENGINE;

/* ── lo que se configura sin tocar el resto ─────────────────────────────── */
const CONFIG = {
  // Dirección del script de Google (servidor/pedido.gs) que envía cada pedido por correo: a Camila,
  // con copia a Iciar. Los destinatarios se cambian en ese script, no acá.
  endpoint: "https://script.google.com/macros/s/AKfycbzyaT6KWi9dEb03BMph8bnxy37ndH86jlgcQ5h7U81UjtsrTxPDmxWiWq8e-3Z_h19fXQ/exec",
  // Solo si el envío falla o no hay endpoint: se abre el programa de correo del visitante con el
  // mensaje ya escrito para estas direcciones.
  correo: "camila.mackinnon@everyray.com",
  copia: "iv@everyray.com",
  // Plazo y honorario de la evaluación, por idioma. Vacío: no se muestra nada.
  condiciones: {
    es: "El informe llega dentro de los 3 días hábiles de recibidas tus facturas.",
    en: "The report arrives within 3 business days of receiving your bills.",
    de: "Der Bericht kommt innerhalb von 3 Werktagen nach Eingang Ihrer Rechnungen."},
  // Link para agendar una primera llamada. Vacío: no se muestra el botón.
  agenda: "https://calendly.com/iciar-vargas/30min",
  /* Analítica. Vacío: no se carga ningún script y no sale ni un pedido a ningún lado.
     Con el dominio puesto se carga Plausible y se miden los pasos del embudo. */
  analitica: ""
};

/* ── textos fijos: inglés y alemán (el español se lee del HTML al cargar) ── */
const I18N = {
en: {
nav_how: "How it works", nav_cov: "Your distributor", nav_get: "What you get", nav_team: "Team", nav_cta: "Estimate my savings",
via_una: "One bill", via_alg: "Some of them", via_doce: "All twelve",
via_ir: "Send us the bills",
attach_via: "You are asking for the full analysis: attach your bills here and we start straight away.",
hero_eyebrow: "Wholesale electricity for companies in Argentina",
hero_h1: `<span>Pay up to</span><span class="big"><span class="cnt" style="--to:42" aria-hidden="true"></span><span class="sr">42</span>%</span><span>less for electricity.</span>`,
hero_sub: "August 2026, a 600 kW plant in Greater Buenos Aires: USD 23,500 less in a single month, buying power where your distributor buys it: on the wholesale market. Over six months: USD 62,000. Same cable, same quality.",
hero_b1: "Every distributor", hero_b2: "Your number in 30 seconds", hero_b3: "No sign-up",
hero_note: "Modelled example: official Edenor tariff and toll tables, energy contract at 60 USD/MWh, 2,924 MWh a year. Average over twelve months: 14%. Your result depends on your distributor. Photo: Lönnewitz solar park, Germany, an everyray project.",
form_eyebrow: "30-second estimate", form_h: "What does your bill say?",
lbl_dist: "Who bills your electricity?", lbl_ars: "Bill total for one month (ARS)", lbl_kwh: "Consumption (kWh)", lbl_kw: "Contracted power (kW)",
form_hint: "All three numbers are on the first page of your bill.",
form_err: "Choose your distributor and enter the three numbers from your bill.",
form_btn: "Estimate my savings", form_ex: "No bill at hand? Use example figures",
inf_eyebrow: "Not the right moment yet", inf_h: "The MEM price, once a month.",
inf_p: "If you are not ready to send bills today, follow the price anyway. Once a month we send you what happened to the spot price, to the regulated price and to what is being signed. No calls, and you can unsubscribe whenever you want.",
lbl_name_s: "Your name", lbl_company_s: "Company", lbl_email_s: "Work email",
inf_err: "Name, company and a valid email, please.", inf_ok: "Done. The next one is on its way.",
inf_btn: "Send me the report",
inf_subj: "Monthly MEM price report",
stat2: "is how much the spot price behind your tariff rose between November 2025 and June 2026. A dollar contract does not move.",
faq6_q: "When can I enter?", faq6_a: "Until now, entry to the wholesale market was requested in quarterly windows. Resolution 293/2026 replaced them with a monthly procedure, in force since 1 December 2026: the first approval month is January 2027, so the first admissions under the new regime can take effect on 1 February. To be in that window, the assessment has to be done before.",
mid_btn: "See what it would be for you",
price_lbl: "Energy contract price", price_hint: "This is the price you would negotiate with the generator. Move it to see how much your result changes.",
pitch_eyebrow: "Next step",
pitch_b1: "The contract price being signed today for your size and your region — market data you cannot work out from a bill",
pitch_b2: "A review of contracted power and power factor: in two sites in Tucumán that was half of the total saving, with no change of regime",
pitch_prueba: "We have already done this with companies in Buenos Aires, Córdoba, Tucumán and San Luis: twelve bills each, rebuilt one by one against their distributor's official table.",
pitch_b3: "All of it in a PDF report with your exact figure, ready to take into the meeting. And a straight answer: if switching does not pay, we tell you that too",
pitch_people: "Your request goes straight to Camila and Iciar.",
pitch_btn: "I want the full analysis", pitch_change: "Change my figures",
pitch_link: "Copy the link to my result",
lead_eyebrow: "Request your assessment", lead_h: "Where should we send it?",
lbl_email: "Work email", lbl_name: "Your name", lbl_company: "Company", opt: "optional",
lbl_files: "Your bills", files_pick: "Choose files", files_hint: "Or drag them here. PDF or photo, up to 15 files of 10 MB.",
lead_err: "A valid email, please.",
files_big: "over 10 MB", files_quitar: "Remove", files_fuera: "Files over 10 MB are not sent: remove them or send them separately.",
done_files: n => n === 1 ? "Your bill came through with the request." : `Your ${n} bills came through with the request.`,
done_files_mal: (n, c) => n === 1 ? `One bill could not be uploaded: send it to ${c}.` : `${n} bills could not be uploaded: send them to ${c}.`, files_many: n => `Only the first ${n} files were kept.`,
files_up: (i, n) => `Sending bill ${i} of ${n}…`, files_fail: "could not be sent",
lead_btn: "Request my assessment", lead_back: "Back to the estimate",
lead_priv: `Your details and any bills you upload reach everyray, and we use them only for your assessment. <a href="https://www.everyray.com/privacy-policy" style="color:#fff">Privacy</a>`,
done_s1: "You send us your last 12 bills as PDF.",
done_s2: "We load your distributor's official tables and rebuild each bill line by line.",
done_s3: "You get a PDF report with your exact number, the contract price and our recommendation.",
done_cal: "Book a call", done_copy: "Copy the message", done_btn: "Run another estimate",
stat1: "distributors in Argentina. Every one gets an answer.",
stat3: "unit prices matched when we rebuilt real EDESAL bills.",
stat4: "of demand is enough to buy on the wholesale market.",
how_eyebrow: "How it works", how_h: "Same cable.<b>Different seller.</b>",
how_lead: "Nothing changes at your plant. What changes is who you pay for the energy, and who sets the price.",
how_energy: "The energy: identical in both cases", node1: "A generator", node2: "Your distributor's grid", node3: "Your plant",
how_today: "The money today",
how_bar1: "<b>One bill to your distributor.</b> Energy and transport together, at a price set by the state.",
how_mem: "The money on the wholesale market",
how_bar2: "<b>Energy: straight to the generator.</b> In dollars, at a fixed price you negotiate.",
how_bar3: "<b>Toll: to your distributor.</b> Transport only, regulated.",
stack_h: "What happens to the price of one MWh, August 2026",
lg_dist: "You pay your distributor", lg_gen: "You pay the generator and the market", lg_keep: "You keep",
ch_eyebrow: "The second benefit", ch_h: "Lower. And predictable.",
ch_p1: "The regulated price moves with every tariff resolution. In our example it went from 117 to 244 USD per MWh within twelve months.",
ch_p3: "<b>And what is coming has not reached your bill yet.</b> The spot price your distributor pays went from 55.5 to 189.1 USD per MWh between November 2025 and June 2026, and in July it was still 168.6. The regulated price you are charged rose 38% over the same period: from 51.1 to 70.7. The gap is passed through with each tariff resolution.",
ch_src: "MEM monomic price, Wholesale Electricity Market Report, July 2026.",
ch_p2: "A dollar contract kept the same plant between 119 and 142. You know what you will pay before the month begins.",
ch_title: "All-in price per MWh, month by month",
lg_today: "Today, through the distributor", lg_contract: "Wholesale with a 60 USD contract", lg_spot: "Wholesale without a contract",
ch_show: "Show the numbers",
ch_cap: "Modelled example: 600 kW plant in the Edenor area, September 2025 to August 2026, USD per MWh including taxes. Wholesale prices: CAMMESA.",
cov_eyebrow: "Your distributor", cov_h: "Every distributor gets an answer. We tell you how precise it is.",
cov1_h: "Verified against real bills",
cov1_p: "Edenor, EDESAL San Luis and EDELAP La Plata. Official tariff and toll tables, reconciled bill by bill.",
cov2_h: "Calculating, not yet validated",
cov2_p: "Edesur, EDEN, EDEA, EDES and Energía San Juan. Official tables loaded month by month. No real bill has closed the reconstruction yet.",
cov3_h: "Reference estimate",
cov3_p: "We run your bill against the eight toll tables we have loaded and show you the range. When you request the assessment, we load your distributor's table.",
get_eyebrow: "What you get", get_h: "From a rough range to a signed contract.",
get1_h: "Estimate. Now, on this page.",
get1_p: "Three numbers from one bill, thirty seconds. You see what you pay per MWh today, what the wholesale market costs and where switching could land.",
get2_h: "Assessment. We do the work.",
team_btn: "Book 20 minutes", cta_btn2_mail: "Write to Camila",
get2_p: "You send us your bills and from there it is our work: we load your distributor's official tables and rebuild each bill line by line. You get a PDF report with the exact savings, the price contracts are being signed at today, and a review of contracted power and power factor.",
get3_h: "Switch. We do it with you.",
get3_p: "Load-curve analysis to size the backup capacity you buy from CAMMESA. Contract negotiation with generators. Registration with the Secretaría de Energía and CAMMESA.",
photo_h: "Changing regime is only half the savings.",
photo_p: "At two sites in Tucumán, adjusting contracted power was worth six times more than moving to the wholesale market. We look at every lever, including your own generation.",
photo_cap: "Rooftop solar at the Hilton Pilar, Buenos Aires province. An everyray project.",
alt_hilton: "Aerial view of the Hilton Pilar hotel with solar panels on its roofs",
six_eyebrow: "Why an assessment", six_h: "Four things a bill cannot tell you.",
six1_h: "The cost of switching",
six1_p: "Registration as a market agent, guarantees, CAMMESA-approved metering, and a trader or your own dispatch management.",
six3_h: "Your share of the capacity charge",
six3_p: "The estimate uses a market average. Irregular consumption pays more: in an irrigation case in San Luis it reached 23 USD/MWh and ate the entire saving.",
six5_h: "Where the contract price is measured",
six5_p: "If it is quoted at the generator's node, transport and losses are on you: between 2 and 5 USD/MWh.",
six6_h: "Your own solar generation",
six6_p: "If you have or plan to have panels, the contract must be sized together with them, not before.",
team_eyebrow: "Who you talk to", team_h: "You write to the people who do the maths.",
team_lead: "We look at your bills and tell you, with numbers, whether switching pays in your case. If it does not, we tell you that too.",
team_c_role: "Engineer · Argentina", team_i_role: "Director for Argentina",
team_c_bio: "Master of Science in Renewable Energy, University of Southern California.",
team_i_bio: "More than 20 years leading industrial and energy EPC projects in Latin America and Europe.",
faq_h: "Before you ask.",
faq1_q: "Does anything change physically?",
faq1_a: "No. Electricity arrives through the same grid at the same quality. Your distributor keeps operating the grid and charges a regulated toll.",
faq2_q: "Who can buy on the wholesale market?",
faq2_a: "Companies from 30 kW of demand. Up to 2,000 kW you enter as a Gran Usuario Menor (GUME). Above that, as a Gran Usuario Mayor (GUMA): the contract must cover at least half of your demand and the rest is bought at the daily price.",
faq3_q: "Is it worth it for a small supply?",
faq3_a: "Below roughly 1,000 MWh a year, the wholesale market is almost never the lever: the fixed costs of being a market agent are spread over very few MWh. Contracted power and power factor usually pay off first, and we review both.",
faq4_q: "How reliable is the estimate?",
faq4_a: "The arithmetic itself comes from official tariff tables and from your own figures. The uncertainty lies ahead, and it is twofold: the price at which you close the energy contract, which you negotiate yourself, and how your distributor's tariff tables move over the coming years, which is exactly what you would stop paying. The saving is the difference between those two.",
faq5_q: "Can I go back?",
faq5_a: "Yes. The condition is to stay at least twelve months buying on the wholesale market before going back to your distributor.",
cta_eyebrow: "Let's talk energy", cta_h: "Know your number before you negotiate.", cta_btn2: "Book 20 minutes",
foot_imprint: "Imprint", foot_privacy: "Privacy",
foot_src: "Wholesale prices: CAMMESA Monthly Report, spot market. FNEE: Res. SE 190/2026. List of distributors: Secretaría de Energía. The estimate reads one bill as an average month and does not replace an analysis.",
foot_note: "The example cases are modelled: they do not correspond to any client. Closing photo: Jettenbach solar park, Germany."
},
de: {
nav_how: "So funktioniert es", nav_cov: "Ihr Versorger", nav_get: "Was Sie bekommen", nav_team: "Team", nav_cta: "Ersparnis berechnen",
via_una: "Eine Rechnung", via_alg: "Einige", via_doce: "Alle zwölf",
via_ir: "Rechnungen schicken",
attach_via: "Sie fordern die vollständige Analyse an: Rechnungen hier anhängen, dann legen wir sofort los.",
hero_eyebrow: "Strom vom Großhandelsmarkt für Unternehmen in Argentinien",
hero_h1: `<span>Zahlen Sie bis zu</span><span class="big"><span class="cnt" style="--to:42" aria-hidden="true"></span><span class="sr">42</span>%</span><span>weniger für Ihren Strom.</span>`,
hero_sub: "August 2026, ein Werk mit 600 kW im Großraum Buenos Aires: 23.500 USD weniger in einem einzigen Monat, weil der Strom dort gekauft wird, wo ihn auch der Versorger kauft: am Großhandelsmarkt. In sechs Monaten: 62.000 USD. Gleiches Kabel, gleiche Qualität.",
hero_b1: "Jeder Versorger", hero_b2: "Ihre Zahl in 30 Sekunden", hero_b3: "Ohne Anmeldung",
hero_note: "Modellbeispiel: offizielle Tarif- und Netzentgelttabellen von Edenor, Energievertrag zu 60 USD/MWh, 2.924 MWh pro Jahr. Durchschnitt über zwölf Monate: 14 %. Ihr Ergebnis hängt von Ihrem Versorger ab. Foto: Solarpark Lönnewitz, Deutschland, ein Projekt von everyray.",
form_eyebrow: "Schätzung in 30 Sekunden", form_h: "Was steht auf Ihrer Rechnung?",
lbl_dist: "Wer stellt Ihre Stromrechnung?", lbl_ars: "Rechnungsbetrag eines Monats (ARS)", lbl_kwh: "Verbrauch (kWh)", lbl_kw: "Vertragsleistung (kW)",
form_hint: "Alle drei Zahlen stehen auf der ersten Seite Ihrer Rechnung.",
form_err: "Bitte wählen Sie Ihren Versorger und tragen Sie die drei Zahlen Ihrer Rechnung ein.",
form_btn: "Ersparnis berechnen", form_ex: "Keine Rechnung zur Hand? Beispielwerte verwenden",
inf_eyebrow: "Noch nicht der richtige Moment", inf_h: "Der MEM-Preis, einmal im Monat.",
inf_p: "Wenn Sie heute noch keine Rechnungen schicken wollen, verfolgen Sie den Preis trotzdem. Einmal im Monat schicken wir Ihnen, was mit dem Spotpreis, dem regulierten Preis und den abgeschlossenen Verträgen passiert ist. Keine Anrufe, Abmeldung jederzeit.",
lbl_name_s: "Ihr Name", lbl_company_s: "Unternehmen", lbl_email_s: "Geschäftliche E-Mail",
inf_err: "Name, Unternehmen und eine gültige E-Mail, bitte.", inf_ok: "Erledigt. Der nächste kommt.",
inf_btn: "Bericht anfordern",
inf_subj: "Monatlicher MEM-Preisbericht",
stat2: "ist der Anstieg des Spotpreises hinter Ihrem Tarif zwischen November 2025 und Juni 2026. Ein Dollar-Vertrag bewegt sich nicht.",
faq6_q: "Wann kann ich einsteigen?", faq6_a: "Bisher wurde der Zugang zum Großhandelsmarkt in Quartalsfenstern beantragt. Die Resolution 293/2026 ersetzte sie durch ein monatliches Verfahren, in Kraft seit dem 1. Dezember 2026: Der erste Genehmigungsmonat ist Januar 2027, die ersten Aufnahmen nach der neuen Regelung können also zum 1. Februar wirksam werden. Wer in diesem Fenster sein will, braucht die Analyse vorher.",
mid_btn: "Sehen, was bei Ihnen herauskommt",
price_lbl: "Preis des Energievertrags", price_hint: "Das ist der Preis, den Sie mit dem Erzeuger verhandeln würden. Bewegen Sie ihn, um zu sehen, wie stark sich Ihr Ergebnis ändert.",
pitch_eyebrow: "Nächster Schritt",
pitch_b1: "Den Vertragspreis, der heute für Ihre Größe und Ihre Region unterschrieben wird – eine Marktinformation, die aus keiner Rechnung hervorgeht",
pitch_b2: "Prüfung von Vertragsleistung und Leistungsfaktor: An zwei Standorten in Tucumán war das die Hälfte der gesamten Ersparnis – ganz ohne Regimewechsel",
pitch_prueba: "Wir haben das bereits für Unternehmen in Buenos Aires, Córdoba, Tucumán und San Luis gemacht: jeweils zwölf Rechnungen, einzeln gegen die offizielle Tabelle ihres Versorgers nachgerechnet.",
pitch_b3: "Alles in einem PDF-Bericht mit Ihrer genauen Zahl, fertig für die Sitzung. Und eine klare Antwort: Wenn sich der Wechsel nicht lohnt, sagen wir Ihnen auch das",
pitch_people: "Ihre Anfrage geht direkt an Camila und Iciar.",
pitch_btn: "Vollständige Analyse anfordern", pitch_change: "Angaben ändern",
pitch_link: "Link zu meinem Ergebnis kopieren",
lead_eyebrow: "Analyse anfordern", lead_h: "Wohin dürfen wir sie schicken?",
lbl_email: "Geschäftliche E-Mail", lbl_name: "Ihr Name", lbl_company: "Unternehmen", opt: "optional",
lbl_files: "Ihre Rechnungen", files_pick: "Dateien wählen", files_hint: "Oder hierher ziehen. PDF oder Foto, bis zu 15 Dateien mit je 10 MB.",
lead_err: "Bitte eine gültige E-Mail-Adresse angeben.",
files_big: "über 10 MB", files_quitar: "Entfernen", files_fuera: "Dateien über 10 MB werden nicht gesendet: bitte entfernen oder separat schicken.",
done_files: n => n === 1 ? "Ihre Rechnung ist mit der Anfrage angekommen." : `Ihre ${n} Rechnungen sind mit der Anfrage angekommen.`,
done_files_mal: (n, c) => n === 1 ? `Eine Rechnung konnte nicht hochgeladen werden: bitte an ${c} senden.` : `${n} Rechnungen konnten nicht hochgeladen werden: bitte an ${c} senden.`, files_many: n => `Nur die ersten ${n} Dateien wurden übernommen.`,
files_up: (i, n) => `Rechnung ${i} von ${n} wird gesendet…`, files_fail: "konnte nicht gesendet werden",
lead_btn: "Analyse anfordern", lead_back: "Zurück zur Schätzung",
lead_priv: `Ihre Angaben und die hochgeladenen Rechnungen gehen an everyray und werden nur für Ihre Analyse verwendet. <a href="https://www.everyray.com/privacy-policy" style="color:#fff">Datenschutz</a>`,
done_s1: "Sie schicken uns Ihre letzten 12 Rechnungen als PDF.",
done_s2: "Wir laden die offiziellen Tabellen Ihres Versorgers und rechnen jede Rechnung Position für Position nach.",
done_s3: "Sie erhalten einen PDF-Bericht mit Ihrer genauen Zahl, dem Vertragspreis und unserer Empfehlung.",
done_cal: "Termin buchen", done_copy: "Nachricht kopieren", done_btn: "Neue Schätzung",
stat1: "Versorger in Argentinien. Jeder bekommt eine Antwort.",
stat3: "Einzelpreise stimmten beim Nachrechnen echter EDESAL-Rechnungen überein.",
stat4: "Leistung genügen, um am Großhandelsmarkt einzukaufen.",
how_eyebrow: "So funktioniert es", how_h: "Gleiches Kabel.<b>Anderer Verkäufer.</b>",
how_lead: "In Ihrem Werk ändert sich nichts. Es ändert sich, wem Sie die Energie bezahlen und wer den Preis festlegt.",
how_energy: "Die Energie: in beiden Fällen gleich", node1: "Ein Erzeuger", node2: "Das Netz Ihres Versorgers", node3: "Ihr Werk",
how_today: "Das Geld heute",
how_bar1: "<b>Eine Rechnung an Ihren Versorger.</b> Energie und Transport zusammen, zu einem staatlich festgelegten Preis.",
how_mem: "Das Geld am Großhandelsmarkt",
how_bar2: "<b>Energie: direkt an den Erzeuger.</b> In Dollar, zu einem festen Preis, den Sie verhandeln.",
how_bar3: "<b>Netzentgelt: an Ihren Versorger.</b> Nur der Transport, reguliert.",
stack_h: "Was mit dem Preis einer MWh passiert, August 2026",
lg_dist: "Zahlen Sie an Ihren Versorger", lg_gen: "Zahlen Sie an Erzeuger und Markt", lg_keep: "Bleibt bei Ihnen",
ch_eyebrow: "Der zweite Vorteil", ch_h: "Niedriger. Und planbar.",
ch_p1: "Der regulierte Preis bewegt sich mit jedem Tarifbeschluss. In unserem Beispiel stieg er in zwölf Monaten von 117 auf 244 USD pro MWh.",
ch_p3: "<b>Und was kommt, steht noch nicht auf Ihrer Rechnung.</b> Der Spotpreis, den Ihr Versorger zahlt, stieg zwischen November 2025 und Juni 2026 von 55,5 auf 189,1 USD pro MWh, im Juli lag er noch bei 168,6. Der regulierte Preis, den Sie zahlen, stieg im selben Zeitraum um 38 %: von 51,1 auf 70,7. Die Differenz wird mit jedem Tarifbeschluss weitergereicht.",
ch_src: "Monomischer MEM-Preis, Bericht zum Großhandelsmarkt, Juli 2026.",
ch_p2: "Ein Dollar-Vertrag hielt dasselbe Werk zwischen 119 und 142. Sie wissen vor Monatsbeginn, was Sie zahlen.",
ch_title: "Gesamtpreis pro MWh, Monat für Monat",
lg_today: "Heute, über den Versorger", lg_contract: "Großhandel mit Vertrag zu 60 USD", lg_spot: "Großhandel ohne Vertrag",
ch_show: "Zahlen anzeigen",
ch_cap: "Modellbeispiel: Werk mit 600 kW im Gebiet von Edenor, September 2025 bis August 2026, USD pro MWh inklusive Steuern. Großhandelspreise: CAMMESA.",
cov_eyebrow: "Ihr Versorger", cov_h: "Jeder Versorger bekommt eine Antwort. Wir sagen Ihnen, wie genau sie ist.",
cov1_h: "Mit echten Rechnungen verifiziert",
cov1_p: "Edenor, EDESAL San Luis und EDELAP La Plata. Offizielle Tarif- und Netzentgelttabellen, Rechnung für Rechnung abgeglichen.",
cov2_h: "Rechnet, Validierung steht aus",
cov2_p: "Edesur, EDEN, EDEA, EDES und Energía San Juan. Offizielle Tabellen Monat für Monat geladen. Noch hat keine echte Rechnung die Nachrechnung bestätigt.",
cov3_h: "Referenzschätzung",
cov3_p: "Wir rechnen Ihre Rechnung gegen die acht geladenen Netzentgelttabellen und zeigen Ihnen die Spanne. Wenn Sie die Analyse anfordern, laden wir die Tabelle Ihres Versorgers.",
get_eyebrow: "Was Sie bekommen", get_h: "Von einer groben Spanne zum unterschriebenen Vertrag.",
get1_h: "Schätzung. Jetzt, auf dieser Seite.",
get1_p: "Drei Zahlen aus einer Rechnung, dreißig Sekunden. Sie sehen, was Sie heute pro MWh zahlen, was der Großhandelsmarkt kostet und wo der Wechsel landen könnte.",
get2_h: "Analyse. Wir machen die Arbeit.",
team_btn: "20 Minuten buchen", cta_btn2_mail: "Camila schreiben",
get2_p: "Sie schicken uns Ihre Rechnungen, ab da ist es unsere Arbeit: Wir laden die offiziellen Tabellen Ihres Versorgers und rechnen jede Rechnung Position für Position nach. Sie erhalten einen PDF-Bericht mit der genauen Ersparnis, dem Preis, zu dem heute Verträge unterschrieben werden, und einer Prüfung von Vertragsleistung und Leistungsfaktor.",
get3_h: "Wechsel. Wir machen ihn mit Ihnen.",
get3_p: "Lastganganalyse, um die Reserveleistung zu bemessen, die Sie bei CAMMESA einkaufen. Vertragsverhandlung mit Erzeugern. Anmeldung bei der Secretaría de Energía und bei CAMMESA.",
photo_h: "Der Wechsel des Regimes ist nur die halbe Ersparnis.",
photo_p: "An zwei Standorten in Tucumán brachte die Anpassung der Vertragsleistung sechsmal so viel wie der Wechsel an den Großhandelsmarkt. Wir prüfen alle Hebel, auch Ihre eigene Erzeugung.",
photo_cap: "Solardach auf dem Hilton Pilar, Provinz Buenos Aires. Ein Projekt von everyray.",
alt_hilton: "Luftaufnahme des Hotels Hilton Pilar mit Solarmodulen auf den Dächern",
six_eyebrow: "Warum eine Analyse", six_h: "Vier Dinge, die Ihnen eine Rechnung nicht sagen kann.",
six1_h: "Die Kosten des Wechsels",
six1_p: "Zulassung als Marktteilnehmer, Sicherheiten, von CAMMESA zugelassene Messung und ein Händler oder eigenes Fahrplanmanagement.",
six3_h: "Ihr Anteil am Leistungsentgelt",
six3_p: "Die Schätzung nutzt einen Marktdurchschnitt. Unregelmäßiger Verbrauch zahlt mehr: In einem Bewässerungsfall in San Luis waren es 23 USD/MWh, die gesamte Ersparnis war damit aufgezehrt.",
six5_h: "Wo der Vertragspreis gemessen wird",
six5_p: "Wird er am Knoten des Erzeugers angeboten, tragen Sie Transport und Verluste: zwischen 2 und 5 USD/MWh.",
six6_h: "Ihre eigene Solarerzeugung",
six6_p: "Wenn Sie Module haben oder planen, muss der Vertrag zusammen mit ihnen ausgelegt werden, nicht vorher.",
team_eyebrow: "Mit wem Sie sprechen", team_h: "Sie schreiben den Menschen, die rechnen.",
team_lead: "Wir sehen uns Ihre Rechnungen an und sagen Ihnen mit Zahlen, ob sich der Wechsel in Ihrem Fall lohnt. Wenn nicht, sagen wir Ihnen auch das.",
team_c_role: "Ingenieurin · Argentinien", team_i_role: "Direktorin für Argentinien",
team_c_bio: "Master of Science in Renewable Energy, University of Southern California.",
team_i_bio: "Mehr als 20 Jahre Leitung von EPC-Projekten in Industrie und Energie in Lateinamerika und Europa.",
faq_h: "Bevor Sie fragen.",
faq1_q: "Ändert sich physisch etwas?",
faq1_a: "Nein. Der Strom kommt über dasselbe Netz und in derselben Qualität. Ihr Versorger betreibt das Netz weiter und berechnet ein reguliertes Netzentgelt.",
faq2_q: "Wer darf am Großhandelsmarkt einkaufen?",
faq2_a: "Unternehmen ab 30 kW Leistung. Bis 2.000 kW als Gran Usuario Menor (GUME). Darüber als Gran Usuario Mayor (GUMA): Der Vertrag muss mindestens die Hälfte Ihres Bedarfs decken, der Rest wird zum Tagespreis gekauft.",
faq3_q: "Lohnt es sich für einen kleinen Anschluss?",
faq3_a: "Unter etwa 1.000 MWh pro Jahr ist der Großhandelsmarkt fast nie der Hebel: Die Fixkosten als Marktteilnehmer verteilen sich auf sehr wenige MWh. Vertragsleistung und Leistungsfaktor bringen meist früher etwas, und wir prüfen beides.",
faq4_q: "Wie sicher ist die Schätzung?",
faq4_a: "Die Rechnung selbst stammt aus offiziellen Tarifblättern und Ihren eigenen Zahlen. Die Unsicherheit liegt in der Zukunft, und sie ist zweifach: zu welchem Preis Sie den Energievertrag abschließen, den Sie selbst verhandeln, und wie sich die Tarifblätter Ihres Versorgers in den kommenden Jahren entwickeln — genau das, was Sie nicht mehr zahlen würden. Die Ersparnis ist die Differenz zwischen beidem.",
faq5_q: "Kann ich zurück?",
faq5_a: "Ja. Bedingung ist, mindestens zwölf Monate am Großhandelsmarkt zu kaufen, bevor Sie zu Ihrem Versorger zurückkehren.",
cta_eyebrow: "Sprechen wir über Energie", cta_h: "Kennen Sie Ihre Zahl, bevor Sie verhandeln.", cta_btn2: "20 Minuten buchen",
foot_imprint: "Impressum", foot_privacy: "Datenschutz",
foot_src: "Großhandelspreise: Monatsbericht von CAMMESA, Spotmarkt. FNEE: Res. SE 190/2026. Liste der Versorger: Secretaría de Energía. Die Schätzung liest eine Rechnung als Durchschnittsmonat und ersetzt keine Analyse.",
foot_note: "Die Beispielfälle sind modelliert: Sie entsprechen keinem Kunden. Schlussfoto: Solarpark Jettenbach, Deutschland."
}
};

/* ── textos que dependen del cálculo ───────────────────────────────────── */
const DYN = {
es: {
title: "Pagá hasta 42% menos por tu energía eléctrica — everyray",
desc: "Comprá la energía de tu empresa directamente en el Mercado Eléctrico Mayorista en lugar de a la distribuidora. Con tres números de una factura estimás tu ahorro, para cualquier distribuidora del país.",
meses: ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],
sel_ph: "Elegí tu distribuidora", grp_nat: "Jurisdicción nacional",
via_alg_txt: "Mandanos las que tengas, de dos en adelante. Cuantas más nos mandes, más preciso es el resultado: con varias facturas la estimación es bastante mejor que con una sola, y no tenés que cargar un solo número.",
via_doce_txt: "Es el análisis completo, sin estimar nada: reconstruimos cada factura concepto por concepto, verificamos que cierre con lo que pagaste y te decimos el número exacto.",
st_ok: "Verificada contra facturas reales.", st_pre: "Cuadros oficiales cargados. Falta validarlos con una factura real.",
st_ref: "Su cuadro de peaje todavía no está cargado: te damos una estimación de referencia.",
b_ok: "Verificada", b_pre: "Falta validar", b_ref: "Estimación de referencia",
res_eyebrow: n => `Tu estimación · ${n}`,
mega: (a, b) => `${a} <small>a</small> ${b} <small>USD por año</small>`,
mega1: a => `${a} <small>USD por año</small>`,
mega_neg: p => `A ${p} USD/MWh el cambio no se paga solo.`,
mega_juego: a => `<small>hasta</small> ${a} <small>USD por año</small>`,
sub_juego: n => `Es lo que está en juego en tu factura, para un lado o para el otro: de qué lado caés lo define el cuadro de peaje de ${n}, que todavía no cargamos.`,
sub_pos: (a, b) => a === b ? `Cerca del ${a}% de lo que pagás hoy por la electricidad.` : `Entre ${a}% y ${b}% de lo que pagás hoy por la electricidad.`,
sub_mix: "Con tu consumo el resultado está en el límite: depende de tu perfil horario.",
sub_mix_ref: (n, t) => `Con tu factura, el cambio conviene en ${n} de los ${t} cuadros de peaje que tenemos cargados.`,
sub_neg: (a, b) => `Tu precio de equilibrio está entre ${a} y ${b} USD/MWh: con un contrato por debajo de eso, ahorrás.`,
sub_neg_ref: t => `A este precio, el cambio no conviene en ninguno de los ${t} cuadros de peaje cargados.`,
bar_zero: "0 = igual que hoy", bar_unit: "USD por año", bar_pt: (n, v) => `Con el peaje de ${n}: ${v} USD por año`,
unit_p: "USD/MWh",
t1k: "Hoy pagás", t1s: v => `${v} USD al año`,
t2k: "En el mercado mayorista", t2s: p => `todo incluido, con contrato a ${p} USD`,
t3k: "Precio de equilibrio", t3s: "con un contrato por debajo de ese precio, ahorrás",
t4k: "Tu consumo", t4v: v => `${v} MWh al año`, t4s_gume: "Entrás como Gran Usuario Menor (GUME)", t4s_guma: "Entrarías como Gran Usuario Mayor (GUMA)",
s_ok: n => `Usamos los cuadros oficiales de ${n}, verificados contra facturas reales. Lo que queda abierto es tu perfil de consumo: por eso ves un rango y no un número.`,
s_pre: n => `Usamos los cuadros oficiales de ${n}, cargados mes a mes. Todavía no los cerramos contra una factura real: tomá el rango como orientación.`,
s_ref: (n, t) => `Todavía no cargamos el cuadro de peaje de ${n}. Corrimos tu factura contra los ${t} cuadros que sí tenemos: cada punto es una distribuidora de referencia. El ancho del rango es lo que falta saber de tu peaje.`,
n_edet: "En Tucumán ya analizamos dos locales reales (24 facturas) con el cuadro de peaje de EDET: el cambio daba una pérdida del 7,5% y ajustar la potencia contratada valía más. Por eso conviene mirar tus facturas antes de decidir.",
n_epe: "En Santa Fe ya reconstruimos dos casos reales de la EPE al peso. Falta confirmar la vigencia de su cuadro de peaje para sumarla al cálculo automático.",
f_guma: kw => `<b>Con ${kw} kW no entrarías como Gran Usuario Menor sino como Mayor.</b> Como GUMA el contrato tiene que cubrir al menos la mitad de tu demanda y el resto se compra al precio del día. El ahorro suele ser mayor que el de esta estimación, y el trámite más exigente.`,
f_small: "<b>Tu consumo es chico para este camino.</b> Con menos de 1.000 MWh al año, los costos fijos de ser agente del mercado se reparten entre pocos MWh. La potencia contratada y el factor de potencia suelen rendir antes.",
f_hi: (kw, kwh, max) => `<b>Los kWh no cierran con los kW.</b> Con ${kw} kW contratados no se pueden consumir ${kwh} kWh en un mes: el máximo teórico son ${max}. Revisá si el consumo que copiaste es del mes o del año.`,
f_lo: h => `<b>Usás muy poco de la potencia que contratás.</b> ${h} horas equivalentes en el mes sobre 730 posibles. Antes del mercado mayorista, lo primero es bajar la potencia contratada.`,
blk_h: kw => `Con ${kw} kW este camino no está disponible.`,
blk_p: "Para comprar en el mercado mayorista hace falta llegar a 30 kW de potencia demandada. En un suministro de este tamaño, lo que suele dejar plata es revisar la potencia contratada y el factor de potencia: las dos se corrigen sin cambiar de régimen.",
none_h: "No pudimos estimar con esos números.", none_p: "Revisá los tres datos de la factura o escribinos y lo miramos con vos.",
as_own: (t, a, b, p) => `Supuestos: una factura leída como mes promedio; tres perfiles horarios y tres estacionales; potencia registrada entre el 85% y el 100% de la contratada; tarifa ${t}; cuadros de ${a} a ${b}; contrato a ${p} USD/MWh; impuestos incluidos. No incluye los costos de ser agente del mercado.`,
as_ref: (t, p) => `Supuestos: una factura leída como mes promedio; tres perfiles horarios y tres estacionales; potencia registrada entre el 85% y el 100% de la contratada; los ${t} cuadros de peaje cargados, de media tensión; contrato a ${p} USD/MWh; impuestos incluidos. No incluye los costos de ser agente del mercado.`,
p_pos_t: "Ya sabés que hay algo. Falta saber a cuánto podés firmar.", p_pos_p: "Esa parte no sale de ninguna factura: es el precio al que se están firmando los contratos hoy, para tu tamaño y tu zona. Lo ponemos sobre tus números y te decimos el ahorro exacto.",
p_ref_t: n => `Cargamos el cuadro de ${n} para vos.`, p_ref_p: "Lo que decide tu resultado es el cuadro de peaje de tu distribuidora, y todavía no lo tenemos cargado. Con tus 12 facturas lo cargamos, lo verificamos y la estimación pasa a ser un número con signo.",
p_fix_t: "Revisá los datos y probá de nuevo.", p_fix_p: "Si los números de tu factura no cierran, mandánosla y la leemos con vos.",
p_neg_t: "Tu plata está en otro lado, y te decimos dónde.", p_neg_p: "A este precio el cambio de régimen no se paga solo, pero casi nunca es la única palanca. En dos locales de Tucumán, ajustar la potencia contratada y el factor de potencia fue la mitad del ahorro total, sin cambiar de régimen y sin firmar ningún contrato. Eso lo vemos en tus facturas.",
attach: s => `Va con tu estimación: ${s}.`,
attach_via: "Estás pidiendo el análisis completo: subí acá tus facturas y arrancamos de una.",
files_big: "más de 10 MB", files_quitar: "Quitar", files_fuera: "Los que pasan los 10 MB no se mandan: sacalos o mandánoslos aparte.",
done_files: n => n === 1 ? "Tu factura llegó con el pedido." : `Tus ${n} facturas llegaron con el pedido.`,
done_files_mal: (n, c) => n === 1 ? `Una factura no se pudo subir: mandánosla a ${c}.` : `${n} facturas no se pudieron subir: mandánoslas a ${c}.`, files_many: n => `Nos quedamos con los primeros ${n} archivos.`,
files_up: (i, n) => `Mandando la factura ${i} de ${n}…`, files_fail: "no se pudo mandar",
inf_subj: "Informe mensual de precios del MEM",
done_h_mail: n => n ? `Un paso más, ${n}.` : "Un paso más.",
done_p_mail: c => `Tu mensaje para Camila quedó escrito en tu programa de correo: falta enviarlo. Si no se abrió, copiá el mensaje y mandalo a <a href="mailto:${c}" style="color:#fff">${c}</a>.`,
done_h_sent: n => n ? `Gracias, ${n}.` : "Gracias.", done_p_sent: e => `Recibimos tu pedido. Camila o Iciar te escriben a ${e}.`,
copied: "Copiado", sending: "Enviando…",
th: ["Mes", "Hoy", "Contrato a 60", "Sin contrato"],
sk_today: "Hoy, a tu distribuidora", sk_mem: "En el mercado mayorista, con contrato a 60 USD",
sk_toll: "peaje", sk_gen: "generador y mercado", sk_keep: "te queda",
sk_line: (k, pct) => `Te quedan ${k} USD por cada MWh: ${pct}%.`,
sk_small: (toll, mkt, fnee, iva, tot, hoy) => `Peaje ${toll} + contrato 60 + cargos de mercado ${mkt} + FNEE ${fnee} + IVA ${iva} = ${tot} USD/MWh. Hoy: ${hoy}. Mismo ejemplo modelado que arriba.`
},
en: {
title: "Pay up to 42% less for electricity — everyray",
desc: "Buy your company's electricity directly on Argentina's wholesale market instead of from the distributor. Three numbers from one bill give you a savings estimate, for any distributor in the country.",
meses: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
sel_ph: "Choose your distributor", grp_nat: "National jurisdiction",
via_alg_txt: "Send us the ones you have, from two upwards. The more you send, the sharper the result: with several bills the estimate is considerably better than with just one, and you type nothing.",
via_doce_txt: "The full analysis, nothing estimated: we rebuild every bill charge by charge, check it against what you actually paid, and give you the exact number.",
st_ok: "Verified against real bills.", st_pre: "Official tables loaded. Not yet validated against a real bill.",
st_ref: "Its toll table is not loaded yet: you get a reference estimate.",
b_ok: "Verified", b_pre: "Not yet validated", b_ref: "Reference estimate",
res_eyebrow: n => `Your estimate · ${n}`,
mega: (a, b) => `<small>USD</small> ${a} <small>to</small> ${b} <small>a year</small>`,
mega1: a => `<small>USD</small> ${a} <small>a year</small>`,
mega_neg: p => `At ${p} USD/MWh, switching does not pay for itself.`,
mega_juego: a => `<small>up to USD</small> ${a} <small>a year</small>`,
sub_juego: n => `That is what is at stake in your bill, in one direction or the other: which side you land on is decided by the ${n} toll table, which we have not loaded yet.`,
sub_pos: (a, b) => a === b ? `About ${a}% of what you pay for electricity today.` : `Between ${a}% and ${b}% of what you pay for electricity today.`,
sub_mix: "With your consumption the result is borderline: it depends on your hourly profile.",
sub_mix_ref: (n, t) => `With your bill, switching pays under ${n} of the ${t} toll tables we have loaded.`,
sub_neg: (a, b) => `Your break-even price is between ${a} and ${b} USD/MWh: with a contract below that, you save.`,
sub_neg_ref: t => `At this price, switching does not pay under any of the ${t} toll tables loaded.`,
bar_zero: "0 = same as today", bar_unit: "USD a year", bar_pt: (n, v) => `With the ${n} toll: ${v} USD a year`,
unit_p: "USD/MWh",
t1k: "You pay today", t1s: v => `USD ${v} a year`,
t2k: "On the wholesale market", t2s: p => `all-in, with a ${p} USD contract`,
t3k: "Break-even price", t3s: "with a contract below this price, you save",
t4k: "Your consumption", t4v: v => `${v} MWh a year`, t4s_gume: "You enter as a Gran Usuario Menor (GUME)", t4s_guma: "You would enter as a Gran Usuario Mayor (GUMA)",
s_ok: n => `We use the official ${n} tables, verified against real bills. What stays open is your consumption profile: that is why you see a range and not one number.`,
s_pre: n => `We use the official ${n} tables, loaded month by month. We have not yet closed them against a real bill: take the range as guidance.`,
s_ref: (n, t) => `We have not loaded the ${n} toll table yet. We ran your bill against the ${t} tables we do have: each dot is one reference distributor. The width of the range is what we still need to learn about your toll.`,
n_edet: "In Tucumán we have already analysed two real sites (24 bills) with the EDET toll table: switching produced a loss of 7.5%, and adjusting contracted power was worth more. That is why your bills should be looked at before you decide.",
n_epe: "In Santa Fe we have already rebuilt two real EPE cases to the peso. The validity period of its toll table still has to be confirmed before it joins the automatic calculation.",
f_guma: kw => `<b>With ${kw} kW you would not enter as a Gran Usuario Menor but as a Mayor.</b> As a GUMA the contract must cover at least half of your demand and the rest is bought at the daily price. Savings tend to be higher than this estimate, and the process more demanding.`,
f_small: "<b>Your consumption is small for this route.</b> Below 1,000 MWh a year, the fixed costs of being a market agent are spread over few MWh. Contracted power and power factor usually pay off first.",
f_hi: (kw, kwh, max) => `<b>The kWh do not fit the kW.</b> With ${kw} kW contracted you cannot consume ${kwh} kWh in a month: the theoretical maximum is ${max}. Check whether the consumption you entered is for the month or the year.`,
f_lo: h => `<b>You use very little of the power you contract.</b> ${h} equivalent hours in the month out of 730 possible. Before the wholesale market, the first step is to lower your contracted power.`,
blk_h: kw => `With ${kw} kW this route is not available.`,
blk_p: "Buying on the wholesale market requires at least 30 kW of demand. For a supply of this size, what usually pays is a review of contracted power and power factor: both can be corrected without changing regime.",
none_h: "We could not estimate with those numbers.", none_p: "Check the three figures from the bill, or write to us and we will look at it with you.",
as_own: (t, a, b, p) => `Assumptions: one bill read as an average month; three hourly and three seasonal profiles; registered power between 85% and 100% of contracted power; tariff ${t}; tables from ${a} to ${b}; contract at ${p} USD/MWh; taxes included. Excludes the cost of being a market agent.`,
as_ref: (t, p) => `Assumptions: one bill read as an average month; three hourly and three seasonal profiles; registered power between 85% and 100% of contracted power; the ${t} medium-voltage toll tables loaded; contract at ${p} USD/MWh; taxes included. Excludes the cost of being a market agent.`,
p_pos_t: "You know there is something there. What is missing is the price you can sign at.", p_pos_p: "That part is on no bill: it is the price contracts are being signed at today, for your size and your region. We put it against your figures and give you the exact saving.",
p_ref_t: n => `We load the ${n} table for you.`, p_ref_p: "What decides your result is your distributor's toll table, and we have not loaded it yet. With your 12 bills we load it, verify it, and the estimate becomes one number with a sign.",
p_fix_t: "Check the figures and try again.", p_fix_p: "If the numbers on your bill do not add up, send it to us and we will read it with you.",
p_neg_t: "Your money is somewhere else, and we will tell you where.", p_neg_p: "At this price a change of regime does not pay for itself, but it is almost never the only lever. In two sites in Tucumán, adjusting contracted power and power factor was half of the total saving, with no change of regime and no contract to sign. We find that in your bills.",
attach: s => `Sent with your estimate: ${s}.`,
done_h_mail: n => n ? `One more step, ${n}.` : "One more step.",
done_p_mail: c => `Your message to Camila is written in your mail program: it still has to be sent. If it did not open, copy the message and send it to <a href="mailto:${c}" style="color:#fff">${c}</a>.`,
done_h_sent: n => n ? `Thank you, ${n}.` : "Thank you.", done_p_sent: e => `We have received your request. Camila or Iciar will write to ${e}.`,
copied: "Copied", sending: "Sending…",
th: ["Month", "Today", "60 USD contract", "No contract"],
sk_today: "Today, to your distributor", sk_mem: "On the wholesale market, with a 60 USD contract",
sk_toll: "toll", sk_gen: "generator and market", sk_keep: "you keep",
sk_line: (k, pct) => `You keep ${k} USD on every MWh: ${pct}%.`,
sk_small: (toll, mkt, fnee, iva, tot, hoy) => `Toll ${toll} + contract 60 + market charges ${mkt} + FNEE ${fnee} + VAT ${iva} = ${tot} USD/MWh. Today: ${hoy}. Same modelled example as above.`
},
de: {
title: "Bis zu 42 % weniger für Strom zahlen — everyray",
desc: "Kaufen Sie den Strom Ihres Unternehmens direkt am argentinischen Großhandelsmarkt statt beim Versorger. Drei Zahlen aus einer Rechnung ergeben eine Schätzung Ihrer Ersparnis, für jeden Versorger des Landes.",
meses: ["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],
sel_ph: "Versorger wählen", grp_nat: "Nationale Zuständigkeit",
via_alg_txt: "Schicken Sie uns, was Sie haben, ab zwei Rechnungen. Je mehr es sind, desto genauer das Ergebnis: Mit mehreren Rechnungen wird die Schätzung deutlich besser als mit einer einzigen – und Sie tippen keine einzige Zahl ein.",
via_doce_txt: "Die vollständige Analyse, nichts geschätzt: Wir bauen jede Rechnung Posten für Posten nach, prüfen sie gegen das, was Sie gezahlt haben, und nennen Ihnen die genaue Zahl.",
st_ok: "Mit echten Rechnungen verifiziert.", st_pre: "Offizielle Tabellen geladen. Noch nicht mit einer echten Rechnung validiert.",
st_ref: "Die Netzentgelttabelle ist noch nicht geladen: Sie erhalten eine Referenzschätzung.",
b_ok: "Verifiziert", b_pre: "Validierung steht aus", b_ref: "Referenzschätzung",
res_eyebrow: n => `Ihre Schätzung · ${n}`,
mega: (a, b) => `${a} <small>bis</small> ${b} <small>USD pro Jahr</small>`,
mega1: a => `${a} <small>USD pro Jahr</small>`,
mega_neg: p => `Bei ${p} USD/MWh trägt sich der Wechsel nicht.`,
mega_juego: a => `<small>bis zu</small> ${a} <small>USD pro Jahr</small>`,
sub_juego: n => `So viel steht in Ihrer Rechnung auf dem Spiel – in die eine oder die andere Richtung: Welche Seite es wird, entscheidet die Netzentgelttabelle von ${n}, die uns noch fehlt.`,
sub_pos: (a, b) => a === b ? `Rund ${a} % dessen, was Sie heute für Strom zahlen.` : `Zwischen ${a} % und ${b} % dessen, was Sie heute für Strom zahlen.`,
sub_mix: "Bei Ihrem Verbrauch liegt das Ergebnis an der Grenze: Es hängt von Ihrem Stundenprofil ab.",
sub_mix_ref: (n, t) => `Mit Ihrer Rechnung lohnt sich der Wechsel in ${n} der ${t} geladenen Netzentgelttabellen.`,
sub_neg: (a, b) => `Ihr Break-even-Preis liegt zwischen ${a} und ${b} USD/MWh: Mit einem Vertrag darunter sparen Sie.`,
sub_neg_ref: t => `Bei diesem Preis lohnt sich der Wechsel in keiner der ${t} geladenen Netzentgelttabellen.`,
bar_zero: "0 = wie heute", bar_unit: "USD pro Jahr", bar_pt: (n, v) => `Mit dem Netzentgelt von ${n}: ${v} USD pro Jahr`,
unit_p: "USD/MWh",
t1k: "Heute zahlen Sie", t1s: v => `${v} USD pro Jahr`,
t2k: "Am Großhandelsmarkt", t2s: p => `alles inklusive, mit Vertrag zu ${p} USD`,
t3k: "Break-even-Preis", t3s: "mit einem Vertrag unter diesem Preis sparen Sie",
t4k: "Ihr Verbrauch", t4v: v => `${v} MWh pro Jahr`, t4s_gume: "Einstieg als Gran Usuario Menor (GUME)", t4s_guma: "Einstieg als Gran Usuario Mayor (GUMA)",
s_ok: n => `Wir nutzen die offiziellen Tabellen von ${n}, verifiziert mit echten Rechnungen. Offen bleibt Ihr Verbrauchsprofil: Deshalb sehen Sie eine Spanne und keine einzelne Zahl.`,
s_pre: n => `Wir nutzen die offiziellen Tabellen von ${n}, Monat für Monat geladen. Mit einer echten Rechnung sind sie noch nicht abgeglichen: Nehmen Sie die Spanne als Orientierung.`,
s_ref: (n, t) => `Die Netzentgelttabelle von ${n} haben wir noch nicht geladen. Wir haben Ihre Rechnung gegen die ${t} vorhandenen Tabellen gerechnet: Jeder Punkt ist ein Referenzversorger. Die Breite der Spanne ist das, was wir über Ihr Netzentgelt noch nicht wissen.`,
n_edet: "In Tucumán haben wir bereits zwei echte Standorte (24 Rechnungen) mit der Netzentgelttabelle von EDET analysiert: Der Wechsel ergab einen Verlust von 7,5 %, die Anpassung der Vertragsleistung brachte mehr. Deshalb sollten Ihre Rechnungen geprüft werden, bevor Sie entscheiden.",
n_epe: "In Santa Fe haben wir bereits zwei echte Fälle der EPE auf den Peso genau nachgerechnet. Die Gültigkeit der Netzentgelttabelle muss noch bestätigt werden, bevor sie in die automatische Berechnung kommt.",
f_guma: kw => `<b>Mit ${kw} kW steigen Sie nicht als Gran Usuario Menor ein, sondern als Mayor.</b> Als GUMA muss der Vertrag mindestens die Hälfte Ihres Bedarfs decken, der Rest wird zum Tagespreis gekauft. Die Ersparnis ist meist höher als in dieser Schätzung, das Verfahren anspruchsvoller.`,
f_small: "<b>Ihr Verbrauch ist für diesen Weg klein.</b> Unter 1.000 MWh pro Jahr verteilen sich die Fixkosten als Marktteilnehmer auf wenige MWh. Vertragsleistung und Leistungsfaktor bringen meist früher etwas.",
f_hi: (kw, kwh, max) => `<b>kWh und kW passen nicht zusammen.</b> Mit ${kw} kW Vertragsleistung lassen sich in einem Monat keine ${kwh} kWh verbrauchen: Das theoretische Maximum sind ${max}. Bitte prüfen Sie, ob der Verbrauch für den Monat oder das Jahr gilt.`,
f_lo: h => `<b>Sie nutzen sehr wenig der bestellten Leistung.</b> ${h} Volllaststunden im Monat von 730 möglichen. Vor dem Großhandelsmarkt steht die Senkung der Vertragsleistung.`,
blk_h: kw => `Mit ${kw} kW steht dieser Weg nicht offen.`,
blk_p: "Für den Einkauf am Großhandelsmarkt sind mindestens 30 kW Leistung nötig. Bei einem Anschluss dieser Größe lohnt sich meist die Prüfung von Vertragsleistung und Leistungsfaktor: Beides lässt sich ohne Wechsel des Regimes korrigieren.",
none_h: "Mit diesen Zahlen war keine Schätzung möglich.", none_p: "Bitte prüfen Sie die drei Angaben aus der Rechnung, oder schreiben Sie uns und wir sehen es gemeinsam an.",
as_own: (t, a, b, p) => `Annahmen: eine Rechnung als Durchschnittsmonat gelesen; drei Stunden- und drei Saisonprofile; gemessene Leistung zwischen 85 % und 100 % der Vertragsleistung; Tarif ${t}; Tabellen von ${a} bis ${b}; Vertrag zu ${p} USD/MWh; Steuern enthalten. Ohne die Kosten als Marktteilnehmer.`,
as_ref: (t, p) => `Annahmen: eine Rechnung als Durchschnittsmonat gelesen; drei Stunden- und drei Saisonprofile; gemessene Leistung zwischen 85 % und 100 % der Vertragsleistung; die ${t} geladenen Netzentgelttabellen der Mittelspannung; Vertrag zu ${p} USD/MWh; Steuern enthalten. Ohne die Kosten als Marktteilnehmer.`,
p_pos_t: "Dass da etwas ist, wissen Sie. Offen ist, zu welchem Preis Sie unterschreiben können.", p_pos_p: "Das steht auf keiner Rechnung: Es ist der Preis, zu dem heute Verträge unterschrieben werden – für Ihre Größe und Ihre Region. Wir legen ihn über Ihre Zahlen und nennen Ihnen die genaue Ersparnis.",
p_ref_t: n => `Wir laden die Tabelle von ${n} für Sie.`, p_ref_p: "Über Ihr Ergebnis entscheidet die Netzentgelttabelle Ihres Versorgers, die uns noch fehlt. Mit Ihren 12 Rechnungen laden und prüfen wir sie, und aus der Schätzung wird eine Zahl mit Vorzeichen.",
p_fix_t: "Bitte prüfen Sie die Angaben und versuchen Sie es erneut.", p_fix_p: "Wenn die Zahlen Ihrer Rechnung nicht zusammenpassen, schicken Sie sie uns und wir lesen sie gemeinsam.",
p_neg_t: "Ihr Geld liegt woanders – und wir sagen Ihnen, wo.", p_neg_p: "Bei diesem Preis trägt sich der Regimewechsel nicht, aber er ist fast nie der einzige Hebel. An zwei Standorten in Tucumán war die Anpassung von Vertragsleistung und Leistungsfaktor die Hälfte der gesamten Ersparnis – ohne Regimewechsel und ohne Vertrag. Das sehen wir in Ihren Rechnungen.",
attach: s => `Ihre Schätzung geht mit: ${s}.`,
done_h_mail: n => n ? `Noch ein Schritt, ${n}.` : "Noch ein Schritt.",
done_p_mail: c => `Ihre Nachricht an Camila steht in Ihrem E-Mail-Programm: Sie muss noch gesendet werden. Falls es sich nicht geöffnet hat, kopieren Sie die Nachricht und senden Sie sie an <a href="mailto:${c}" style="color:#fff">${c}</a>.`,
done_h_sent: n => n ? `Vielen Dank, ${n}.` : "Vielen Dank.", done_p_sent: e => `Ihre Anfrage ist bei uns eingegangen. Camila oder Iciar schreiben Ihnen an ${e}.`,
copied: "Kopiert", sending: "Wird gesendet…",
th: ["Monat", "Heute", "Vertrag zu 60", "Ohne Vertrag"],
sk_today: "Heute, an Ihren Versorger", sk_mem: "Am Großhandelsmarkt, mit Vertrag zu 60 USD",
sk_toll: "Netzentgelt", sk_gen: "Erzeuger und Markt", sk_keep: "bleibt bei Ihnen",
sk_line: (k, pct) => `Von jeder MWh bleiben ${k} USD bei Ihnen: ${pct} %.`,
sk_small: (toll, mkt, fnee, iva, tot, hoy) => `Netzentgelt ${toll} + Vertrag 60 + Marktentgelte ${mkt} + FNEE ${fnee} + MwSt. ${iva} = ${tot} USD/MWh. Heute: ${hoy}. Dasselbe Modellbeispiel wie oben.`
}
};

/* El pedido le llega al equipo de Argentina: en español, o en inglés si la página no está en español. */
const MAIL = {
es: {subj: e => `Mercado mayorista: quiero mi número exacto (${e})`, hola: "Hola Camila:", intro: "Usé la estimación de mem.everyray.com y quiero el número exacto.",
  nombre: "Nombre", empresa: "Empresa", email: "Email", fact: "Tengo mis 12 facturas a mano", si: "sí", no: "no",
  dist: "Distribuidora", ars: "Factura del mes", kwh: "Consumo del mes", kw: "Potencia contratada", precio: "Precio de contrato usado",
  est: "Estimación de la página", rango: (a, b) => `entre ${a} y ${b} USD por año`, sin: "sin estimación",
  via: "Qué pidió", vias: {una: "estimación de una factura", algunas: "análisis con algunas facturas", doce: "análisis con las doce facturas"},
  tipo: {ok: "cuadros propios, verificados", pre: "cuadros propios, sin validar", ref: "estimación de referencia, sin cuadro propio"}},
en: {subj: e => `Wholesale market: I would like my exact number (${e})`, hola: "Hello Camila,", intro: "I used the estimate on mem.everyray.com and would like the exact number.",
  nombre: "Name", empresa: "Company", email: "Email", fact: "I have my 12 bills at hand", si: "yes", no: "no",
  dist: "Distributor", ars: "Monthly bill", kwh: "Monthly consumption", kw: "Contracted power", precio: "Contract price used",
  est: "Estimate shown on the page", rango: (a, b) => `between ${a} and ${b} USD a year`, sin: "no estimate",
  via: "What they asked for", vias: {una: "estimate from one bill", algunas: "analysis with some bills", doce: "analysis with all twelve bills"},
  tipo: {ok: "own tables, verified", pre: "own tables, not yet validated", ref: "reference estimate, no own table"}}
};

/* ── utilidades ─────────────────────────────────────────────────────────── */
const $ = id => document.getElementById(id);
const LOC = {es: "es-AR", en: "en-US", de: "de-DE"};
let lang = "es";
const T = () => DYN[lang];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const nf = (v, d) => (v == null || !isFinite(v)) ? "–"
  : v.toLocaleString(LOC[lang], {minimumFractionDigits: d || 0, maximumFractionDigits: d || 0});
const neg = v => (v < 0 ? "−" : "") + nf(Math.abs(v));
const sig = v => (v > 0 ? "+" : v < 0 ? "−" : "") + nf(Math.abs(v));
// Una estimación no se muestra al dólar: se redondea según su tamaño.
const nice = v => { const a = Math.abs(v), s = a < 10000 ? 100 : a < 100000 ? 500 : 1000; return Math.round(v / s) * s; };
const calmo = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function leer(id){
  let s = $(id).value.replace(/[^\d.,]/g, "").replace(/[.,]\d{1,2}$/, "");
  const v = parseInt(s.replace(/\D/g, ""), 10);
  return isFinite(v) ? v : 0;
}
const mes = per => { const es = DYN.es.meses, i = es.indexOf(per.slice(0, 3)); return T().meses[i] + " " + per.slice(4); };

/* ── idioma ─────────────────────────────────────────────────────────────── */
I18N.es = {};
document.querySelectorAll("[data-i18n]").forEach(el => { I18N.es[el.dataset.i18n] = el.innerHTML; });
document.querySelectorAll("[data-i18n-alt]").forEach(el => { I18N.es[el.dataset.i18nAlt] = el.alt; });

function setLang(l, guardar){
  lang = I18N[l] ? l : "es";
  document.documentElement.lang = lang === "es" ? "es-AR" : lang;
  document.querySelectorAll("[data-i18n]").forEach(el => { const v = I18N[lang][el.dataset.i18n]; if(v != null) el.innerHTML = v; });
  document.querySelectorAll("[data-i18n-alt]").forEach(el => { const v = I18N[lang][el.dataset.i18nAlt]; if(v != null) el.alt = v; });
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  document.title = T().title;
  $("meta-desc").setAttribute("content", T().desc);
  if(guardar){ try{ localStorage.setItem("mem-lang", lang); }catch(e){} }
  ["ars", "kwh", "kw"].forEach(id => { const v = leer(id); if(v > 0) $(id).value = nf(v); });
  pintarSelect(); pintarEstado(); pintarCondiciones(); pintarGrafico(); pintarPila();
  if(typeof pintarVia === "function") pintarVia();
  if(S.visto) pintarResultado();
}

/* ── distribuidoras ─────────────────────────────────────────────────────── */
const MOTORES = Object.keys(M.JUR);
const clase = k => { const d = M.DIST[k]; return !d.motor ? "ref" : d.estado === "operativa" ? "ok" : "pre"; };
const PUNTO = {ok: "var(--mint-ink)", pre: "var(--blue)", ref: "var(--soft)"};
// La estimación no pregunta la categoría tarifaria: toma la de media tensión de cada distribuidora.
const categoria = (j, kw) => j === "edesal" ? (kw >= 300 ? "MT132_ge" : "MT132_lt") : null;
function tarifa(j, kw){
  const c = categoria(j, kw), J = M.JUR[j];
  if(c && J.cats){ const o = J.cats.filter(x => x.k === c)[0]; if(o) return o.n; }
  return M.DIST[j].tarifa;
}

function pintarSelect(){
  const sel = $("dist"), cur = sel.value;
  let h = `<option value="" disabled${cur ? "" : " selected"}>${esc(T().sel_ph)}</option>`;
  for(const [prov, claves] of M.ORDEN_PROV){
    const et = prov === "Jurisdicción nacional" ? T().grp_nat : prov;
    h += `<optgroup label="${esc(et)}">` + claves.map(k =>
      `<option value="${k}">${esc(M.DIST[k].nombre)} — ${esc(M.DIST[k].prov)}</option>`).join("") + "</optgroup>";
  }
  sel.innerHTML = h;
  if(cur) sel.value = cur;
}
function pintarEstado(){
  const k = $("dist").value;
  $("st-dot").style.background = k ? PUNTO[clase(k)] : "transparent";
  $("st-txt").textContent = k ? T()["st_" + clase(k)] : "";
}
function pintarCinta(){
  if(!$("ticker")) return;   // la cinta vivía en la sección "Tu distribuidora", que ya no está
  const it = [];
  for(const [, claves] of M.ORDEN_PROV) for(const k of claves)
    it.push(`<span class="it"><i style="background:${PUNTO[clase(k)]}"></i>${esc(M.DIST[k].nombre)} <small>${esc(M.DIST[k].prov)}</small></span>`);
  $("ticker").innerHTML = it.join("") + `<span aria-hidden="true" style="display:contents">${it.join("")}</span>`;
}
function pintarCondiciones(){
  const c = CONFIG.condiciones[lang] || "";
  ["terms-1", "terms-2"].forEach(id => { $(id).textContent = c; $(id).hidden = !c; });
  /* Los tres botones de agenda comparten el link de CONFIG; sin link, los dos de la página
     vuelven al comportamiento viejo en vez de quedar muertos. */
  const a = $("cal-link");
  a.hidden = !CONFIG.agenda;
  if(CONFIG.agenda) a.href = CONFIG.agenda;
  for(const id of ["cal-link", "team-cal", "cta-cal"])
    if($(id) && !$(id).dataset.medido){ $(id).dataset.medido = "1";
      $(id).addEventListener("click", () => marca("Agenda", {desde: id})); }
  for(const id of ["team-cal", "cta-cal"]){
    const e = $(id); if(!e) continue;
    e.href = CONFIG.agenda || (id === "team-cal" ? "#estimate" : "mailto:" + CONFIG.correo);
    if(CONFIG.agenda){ e.target = "_blank"; e.rel = "noopener"; }
    else{ e.removeAttribute("target"); e.removeAttribute("rel");
          e.textContent = T()[id === "team-cal" ? "nav_cta" : "cta_btn2_mail"] || e.textContent; }
  }
}

/* ── la estimación ──────────────────────────────────────────────────────── */
const S = {d: "", ars: 0, kwh: 0, kw: 0, p: M.PRECIO_REF, visto: false, R: null, msg: "", enviado: false, nombre: "", email: ""};

function calcular(){
  const D = M.DIST[S.d];
  if(S.kw < M.GUME_MIN) return {modo: "bloque"};
  if(S.kwh / S.kw > 730) return {modo: "horas"};   // más kWh de los que caben en un mes con esa potencia
  const correr = j => M.estimar(j, categoria(j, S.kw), S.ars, S.kwh, S.kw, S.p, "");
  const min = a => Math.min.apply(null, a), max = a => Math.max.apply(null, a);
  const prom = a => a.reduce((x, y) => x + y, 0) / a.length;
  if(D.motor){
    const E = correr(D.motor);
    if(!E) return {modo: "nada"};
    return {modo: clase(S.d), lo: E.ahorro[0], hi: E.ahorro[1], um: E.umbral, gudi: E.gudi, mono: E.monomico, mwh: E.mwh,
            pts: [], n: 1, pos: E.ahorro[0] > 0 ? 1 : 0};
  }
  const rs = MOTORES.map(j => ({j, E: correr(j)})).filter(o => o.E);
  if(!rs.length) return {modo: "nada"};
  const pts = rs.map(o => ({j: o.j, v: (o.E.ahorro[0] + o.E.ahorro[1]) / 2}));
  return {modo: "ref", lo: min(rs.map(o => o.E.ahorro[0])), hi: max(rs.map(o => o.E.ahorro[1])),
          um: [min(rs.map(o => o.E.umbral[0])), max(rs.map(o => o.E.umbral[1]))],
          gudi: prom(rs.map(o => o.E.gudi)), mono: prom(rs.map(o => o.E.monomico)), mwh: rs[0].E.mwh,
          pts, n: rs.length, pos: pts.filter(o => o.v > 0).length};
}

function barra(R){
  const a = Math.min(R.lo, 0), b = Math.max(R.hi, 0), an = (b - a) || 1, m = an * 0.06;
  const x = v => ((v - (a - m)) / (an + 2 * m)) * 100;
  const x0 = x(0), xz = Math.min(90, Math.max(10, x0));
  let h = `<div class="trk"></div><div class="pos" style="left:${x0.toFixed(2)}%"></div>`;
  if(R.modo === "ref")
    h += R.pts.map((o, i) => `<span class="pt a" style="left:${x(o.v).toFixed(2)}%;animation-delay:${(i * 0.06).toFixed(2)}s" title="${esc(T().bar_pt(M.DIST[o.j].nombre, sig(nice(o.v))))}"></span>`).join("");
  else
    h += `<div class="band" style="left:${x(R.lo).toFixed(2)}%;width:${Math.max(0.8, x(R.hi) - x(R.lo)).toFixed(2)}%"></div>`;
  h += `<div class="zero" style="left:${x0.toFixed(2)}%"></div><span class="zl" style="left:${xz.toFixed(2)}%">${esc(T().bar_zero)}</span>`;
  return `<div class="pan"><div class="bar" role="img" aria-label="${esc(sig(nice(R.lo)) + " … " + sig(nice(R.hi)) + " " + T().bar_unit)}">${h}</div>` +
         `<div class="ends"><span>${sig(nice(R.lo))} ${esc(T().bar_unit)}</span><span>${sig(nice(R.hi))} ${esc(T().bar_unit)}</span></div></div>`;
}

function resumen(R){   // el rango en una línea, para el formulario y el correo
  if(!R || R.lo == null) return "";
  return M.DIST[S.d].nombre + ", " + sig(nice(R.lo)) + " … " + sig(nice(R.hi)) + " " + T().bar_unit;
}

function pintarResultado(){
  const D = M.DIST[S.d], R = S.R = calcular(), t = T();
  const top = $("res-top"), bot = $("res-bottom"), pan = $("price-pan");
  $("price").value = S.p; $("price-out").textContent = S.p + " " + t.unit_p;
  const cabeza = `<p class="eyebrow">${esc(t.res_eyebrow(D.nombre))}</p>`;

  if(R.modo === "bloque" || R.modo === "nada" || R.modo === "horas"){
    pan.hidden = true; bot.innerHTML = "";
    top.innerHTML = cabeza + (R.modo === "horas"
      ? `<div class="block"><p>${t.f_hi(nf(S.kw), nf(S.kwh), nf(S.kw * 730))}</p></div>`
      : `<div class="block"><h3>${esc(R.modo === "bloque" ? t.blk_h(nf(S.kw)) : t.none_h)}</h3><p>${esc(R.modo === "bloque" ? t.blk_p : t.none_p)}</p></div>`);
    const arreglar = R.modo !== "bloque";
    $("pitch-t").textContent = arreglar ? t.p_fix_t : t.p_neg_t; $("pitch-p").textContent = arreglar ? t.p_fix_p : t.p_neg_p;
    $("lead-attach").textContent = "";
    return;
  }
  pan.hidden = false;
  $("result").classList.remove("solo");
  const lo = nice(R.lo), hi = nice(R.hi), ref = R.modo === "ref";
  /* Sin cuadro propio, el signo del resultado lo decide el peaje — que es justo lo que no
     sabemos de este visitante. Mostrar el extremo bueno del rango sería dar el mejor de los
     ocho casos cuando la mitad son pérdida, así que se muestra cuánto está en juego. */
  const mezcla = ref && R.pts.length && R.pos > 0 && R.pos < R.n;
  let mega, sub;
  if(mezcla){
    // El máximo es el extremo del rango, no el punto más alto: así el número del titular
    // es uno de los dos que se leen debajo de la barra.
    const mag = Math.max(Math.abs(lo), Math.abs(hi));
    mega = t.mega_juego(nf(mag));
    sub = t.sub_juego(D.nombre) + " " + t.sub_mix_ref(R.pos, R.n);
  } else if(R.lo > 0){
    mega = lo === hi ? t.mega1(nf(lo)) : t.mega(nf(lo), nf(hi));
    sub = t.sub_pos(nf(Math.round(R.lo / R.gudi * 100)), nf(Math.round(R.hi / R.gudi * 100)));
    if(ref) sub += " " + t.sub_mix_ref(R.pos, R.n);
  } else if(R.hi > 0){
    mega = t.mega(neg(lo), "+" + nf(hi));
    sub = ref ? t.sub_mix_ref(R.pos, R.n) : t.sub_mix;
  } else {
    mega = `<span style="font-size:.72em">${esc(t.mega_neg(S.p))}</span>`;
    sub = ref ? t.sub_neg_ref(R.n) : t.sub_neg(neg(Math.round(R.um[0])), neg(Math.round(R.um[1])));
  }
  top.innerHTML = cabeza + `<p class="mega">${mega}</p><p class="lead">${esc(sub)}</p>` + barra(R);

  const memLo = R.mono - R.hi / R.mwh, memHi = R.mono - R.lo / R.mwh;
  const rango = (a, b) => { const A = neg(Math.round(a)), B = neg(Math.round(b)); return A === B ? A : A + "–" + B; };
  const tile = (k, v, s) => `<div class="pan tile"><span class="k">${esc(k)}</span><span class="v">${v}</span><span class="s">${esc(s)}</span></div>`;
  const tiles = `<div class="tiles">` +
    tile(t.t1k, nf(R.mono) + " " + t.unit_p, t.t1s(nf(nice(R.gudi)))) +
    tile(t.t2k, rango(memLo, memHi) + " " + t.unit_p, t.t2s(S.p)) +
    tile(t.t3k, rango(R.um[0], R.um[1]) + " " + t.unit_p, t.t3s) +
    tile(t.t4k, esc(t.t4v(nf(R.mwh))), S.kw > M.GUME_MAX ? t.t4s_guma : t.t4s_gume) + `</div>`;

  const nota = R.modo === "ok" ? t.s_ok(D.nombre) : R.modo === "pre" ? t.s_pre(D.nombre) : t.s_ref(D.nombre, R.n);
  const extra = S.d === "edet" ? t.n_edet : S.d === "epe" ? t.n_epe : "";
  const estado = `<div class="pan stat"><span class="badge"><i style="background:${PUNTO[R.modo]}"></i>${esc(t["b_" + R.modo])}</span><p>${esc(nota)}${extra ? " " + esc(extra) : ""}</p></div>`;

  const av = [];
  if(S.kw > M.GUME_MAX) av.push(t.f_guma(nf(S.kw)));
  if(R.mwh < 1000) av.push(t.f_small);
  if(S.kwh / S.kw < 60) av.push(t.f_lo(nf(S.kwh / S.kw)));
  const avisos = av.map(a => `<div class="pan flag"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0e3189" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.01"/></svg><p>${a}</p></div>`).join("");

  let sup;
  if(ref) sup = t.as_ref(R.n, S.p);
  else { const ps = M.periodos(D.motor); sup = t.as_own(tarifa(D.motor, S.kw), mes(ps[0]), mes(ps[ps.length - 1]), S.p); }
  bot.innerHTML = tiles + estado + avisos + `<p class="small">${esc(sup)}</p>`;

  const flojo = R.hi <= 0 || R.mwh < 1000;
  $("pitch-t").textContent = flojo ? t.p_neg_t : ref ? t.p_ref_t(D.nombre) : t.p_pos_t;
  $("pitch-p").textContent = flojo ? t.p_neg_p : ref ? t.p_ref_p : t.p_pos_p;
  $("lead-attach").textContent = t.attach(resumen(R));
}

/* ── facturas que sube el visitante ─────────────────────────────────────── */
const MAX_ARCH = 15, MAX_MB = 10;
let archivos = [];   // los File elegidos, ya filtrados por tamaño

/* La empresa es opcional, pero el asunto del correo la necesita para ser útil:
   sin ella vale el dominio del email, que casi siempre es la empresa. */
function dominio(email){
  const d = String(email).split("@")[1] || "";
  return d.replace(/^(www\.)?/, "").split(".")[0] || "—";
}
function pesoMB(f){ return f.size / 1048576; }
function sumar(lista){
  const t = T(), nuevos = Array.from(lista);
  let truncado = false;
  for(const f of nuevos){
    if(archivos.length >= MAX_ARCH){ truncado = true; break; }
    /* Los grandes entran igual pero marcados: así el visitante ve cuál sacar,
       en vez de que el archivo desaparezca sin explicación. */
    if(archivos.some(x => x.name === f.name && x.size === f.size)) continue;
    archivos.push(f);
  }
  pintarArchivos(truncado ? t.files_many(MAX_ARCH) : "");
}
function pintarArchivos(aviso){
  const t = T(), ul = $("l-list");
  ul.innerHTML = "";
  archivos.forEach((f, i) => {
    const grande = pesoMB(f) > MAX_MB, li = document.createElement("li");
    if(grande) li.className = "mal";
    const nm = document.createElement("span");
    nm.className = "nm"; nm.textContent = f.name;
    const sz = document.createElement("span");
    sz.className = "sz"; sz.textContent = grande ? t.files_big : pesoMB(f).toFixed(1) + " MB";
    const x = document.createElement("button");
    x.type = "button"; x.className = "x"; x.textContent = "\u00d7";
    x.setAttribute("aria-label", t.files_quitar + " " + f.name);
    x.addEventListener("click", () => { archivos.splice(i, 1); pintarArchivos(""); });
    li.append(nm, sz, x); ul.appendChild(li);
  });
  /* Pintarlos de rojo no alcanza: hay que decir que esos no viajan. */
  const nota = [archivos.length > aMandar().length ? t.files_fuera : "", aviso].filter(Boolean).join(" ");
  if(nota){ const li = document.createElement("li"); li.className = "mal"; li.textContent = nota; ul.appendChild(li); }
}
/* Los que pasan el límite no se mandan; el pedido sale igual y lo decimos en el correo. */
function aMandar(){ return archivos.filter(f => pesoMB(f) <= MAX_MB); }

function leerArchivo(f){
  return new Promise((ok, mal) => {
    const r = new FileReader();
    r.onload = () => { const i = String(r.result).indexOf(","); ok(String(r.result).slice(i + 1)); };
    r.onerror = () => mal(new Error("lectura"));
    r.readAsDataURL(f);
  });
}
/* Suben de a uno y DESPUÉS de que el pedido quedó registrado: si una subida falla,
   se pierde un archivo, nunca el contacto. El lote lo da el servidor, no la página. */
async function subir(lote){
  const t = T(), btn = $("btn-send"), lista = aMandar();
  let fallados = 0;
  for(let i = 0; i < lista.length; i++){
    btn.textContent = t.files_up(i + 1, lista.length);
    try{
      const datos = await leerArchivo(lista[i]);
      const r = await fetch(CONFIG.endpoint, {method: "POST", headers: {"Content-Type": "text/plain;charset=utf-8"},
        body: JSON.stringify({pedido: "archivo", lote: lote, nombre: lista[i].name, tipo: lista[i].type || "application/pdf", datos: datos})});
      const j = await r.json();
      if(!j || j.ok !== true) throw new Error("rechazado");
    }catch(e){ fallados++; }
  }
  return fallados;
}

/* ── pedido de evaluación ───────────────────────────────────────────────── */
function panel(cual){
  ["pitch", "lead", "done"].forEach(p => { $("pane-" + p).hidden = p !== cual; });
}
function mensaje(f){
  const L = MAIL[lang === "es" ? "es" : "en"], D = M.DIST[S.d], R = S.R;
  const l = [L.hola, "", L.intro, "",
    L.email + ": " + f.email];
  if(f.nombre) l.push(L.nombre + ": " + f.nombre);
  if(f.empresa) l.push(L.empresa + ": " + f.empresa);
  /* Por correo los archivos no viajan: el visitante los adjunta a mano. */
  l.push(L.fact + ": " + (f.archivos ? String(f.archivos) : L.no), L.via + ": " + L.vias[viaElegida], "");
  /* Por el camino de varias facturas no hay distribuidora ni números: el pedido sale igual. */
  if(D) l.push(L.dist + ": " + D.nombre + " — " + D.prov,
    L.ars + ": $ " + nf(S.ars), L.kwh + ": " + nf(S.kwh) + " kWh", L.kw + ": " + nf(S.kw) + " kW");
  if(R && R.lo != null){
    l.push(L.precio + ": " + S.p + " USD/MWh",
           L.est + ": " + L.rango(sig(nice(R.lo)), sig(nice(R.hi))) + " (" + L.tipo[R.modo] + ")");
  } else l.push(L.est + ": " + L.sin);
  return {asunto: L.subj(f.empresa || dominio(f.email)), cuerpo: l.join("\n")};
}
function listo(enviado){
  const t = T();
  $("done-h").textContent = (enviado ? t.done_h_sent : t.done_h_mail)(S.nombre);
  if(enviado){
    /* Si alguna factura no llegó, se dice acá y no en un correo que quizá no lean. */
    const n = aMandar().length, mal = S.fallados || 0;
    $("done-p").textContent = t.done_p_sent(S.email)
      + (n && !mal ? " " + t.done_files(n) : "")
      + (mal ? " " + t.done_files_mal(mal, CONFIG.correo) : "");
  }
  else $("done-p").innerHTML = t.done_p_mail(CONFIG.correo);
  $("btn-copy").hidden = enviado;
  $("btn-copy").textContent = I18N[lang].done_copy;
  panel("done");
}
function pedir(ev){
  ev.preventDefault();
  /* Del estimado ya sabemos consumo, potencia, distribuidora y ahorro probable, que es
     lo que califica al contacto. Lo único que falta es dónde contestarle. */
  const suben = aMandar().length;
  const f = {nombre: $("l-name").value.trim(), empresa: $("l-company").value.trim(), email: $("l-email").value.trim(),
             archivos: suben, descartados: archivos.length - suben};
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email);
  $("lead-err").hidden = !!ok;
  if(!ok){ $("l-email").focus(); return; }
  const m = mensaje(f);
  S.msg = m.cuerpo; S.nombre = f.nombre; S.email = f.email;
  marca("Pedido", {via: viaElegida, archivos: suben});
  // Plan B, para que el pedido no se pierda si el envío automático falla.
  const porCorreo = () => {
    window.location.href = "mailto:" + CONFIG.correo + "?" + (CONFIG.copia ? "cc=" + encodeURIComponent(CONFIG.copia) + "&" : "") +
      "subject=" + encodeURIComponent(m.asunto) + "&body=" + encodeURIComponent(m.cuerpo);
    listo(false);
  };
  if(!CONFIG.endpoint){ porCorreo(); return; }
  const R = S.R || {}, D = M.DIST[S.d] || {nombre: "", prov: ""}, con = R.lo != null, red = v => v == null ? null : Math.round(v);
  const datos = Object.assign({}, f, {web: $("l-web").value, idioma: lang, pagina: window.location.origin + window.location.pathname,
    dominio: dominio(f.email),
    via: viaElegida, distribuidora: D.nombre, provincia: D.prov, clave: S.d, tipo: R.modo || "nada",
    ars: S.ars, kwh: S.kwh, kw: S.kw, mwh: Math.round(S.kwh * 12 / 1000), precio: con ? S.p : null,
    ahorroMin: con ? nice(R.lo) : null, ahorroMax: con ? nice(R.hi) : null,
    pctMin: con ? red(R.lo / R.gudi * 100) : null, pctMax: con ? red(R.hi / R.gudi * 100) : null,
    hoyUSDMWh: con ? red(R.mono) : null, hoyUSD: con ? nice(R.gudi) : null,
    umbralMin: con ? red(R.um[0]) : null, umbralMax: con ? red(R.um[1]) : null,
    positivos: R.modo === "ref" ? R.pos : null, cuadros: R.modo === "ref" ? R.n : null});
  /* Sale como text/plain a propósito: así el navegador no hace la consulta previa (preflight),
     que las aplicaciones web de Google Apps Script no contestan. El script lee el JSON igual. */
  const btn = $("btn-send"), ctl = new AbortController(), reloj = setTimeout(() => ctl.abort(), 20000);
  btn.disabled = true; btn.textContent = T().sending;
  fetch(CONFIG.endpoint, {method: "POST", headers: {"Content-Type": "text/plain;charset=utf-8"}, body: JSON.stringify(datos), signal: ctl.signal})
    .then(r => r.json())
    .then(j => {
      if(!j || j.ok !== true) throw new Error((j && j.error) || "sin respuesta");
      clearTimeout(reloj);
      /* El pedido ya está registrado y el correo salió. Recién ahora suben las facturas:
         el servidor devuelve el lote donde van, y una subida fallida no cuesta el contacto. */
      if(!j.lote || !aMandar().length) return listo(true);
      return subir(j.lote).then(fallados => { S.fallados = fallados; listo(true); });
    })
    .catch(porCorreo)
    .then(() => { clearTimeout(reloj); btn.disabled = false; btn.innerHTML = I18N[lang].lead_btn; });
}
function copiar(){
  const fin = () => { $("btn-copy").textContent = T().copied; };
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(S.msg).then(fin, () => {}); return; }
  const ta = document.createElement("textarea");
  ta.value = S.msg; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try{ if(document.execCommand("copy")) fin(); }catch(e){}
  document.body.removeChild(ta);
}

/* ── el ejemplo modelado: gráfico de líneas y pila de precios ───────────── */
const EJ = (function(){
  const R = M.analizar(M.EJEMPLO, "edenor", null, M.impActivo("edenor"), 0);
  return R.vent.map(r => {
    const tot = r.contrato(M.PRECIO_REF) / r.mwh, peaje = r.peajeUSD / r.mwh, fnee = r.fneeUSD / r.mwh;
    return {per: r.periodo, g: r.monomicoGUDI, c: tot, s: r.spotUSD / r.mwh, peaje, fnee, noE: r.mem.noE,
            iva: 0.27 * (M.PRECIO_REF + r.mem.noE + fnee), usd: r.gudiUSD - r.contrato(M.PRECIO_REF)};
  });
})();
const YMAX = 300;

function pintarGrafico(){
  const t = T(), n = EJ.length, W = 1000, H = 300;
  const x = i => (i + 0.5) / n * W, y = v => H - v / YMAX * H;
  const linea = (k, col, extra) => `<polyline points="${EJ.map((o, i) => x(i).toFixed(1) + "," + y(o[k]).toFixed(1)).join(" ")}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"${extra || ""}/>`;
  const guias = [0, 100, 200, 300].map(v => `<line x1="0" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="#d4d4d4" stroke-width="1" vector-effect="non-scaling-stroke"/>`).join("");
  const ult = EJ[n - 1];
  const fin = (v, col) => `<span class="endl" style="top:${(100 - v / YMAX * 100).toFixed(2)}%;color:var(--navy)"><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${col};margin-right:4px"></i>${nf(v)}</span>`;
  const bot = EJ.map((o, i) => `<button type="button" data-i="${i}" style="left:${(i / n * 100).toFixed(3)}%;width:${(100 / n).toFixed(3)}%" aria-label="${esc(mes(o.per) + ": " + t.th[1] + " " + nf(o.g) + ", " + t.th[2] + " " + nf(o.c) + ", " + t.th[3] + " " + nf(o.s) + " USD/MWh")}"></button>`).join("");
  $("plot").innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${guias}` +
    linea("s", "#6b7280", ' stroke-dasharray="6 5"') + linea("c", "#12a594") + linea("g", "#0064ff") + `</svg>` +
    fin(ult.g, "#0064ff") + fin(ult.c, "#12a594") + `<div id="hov"></div>` + bot;
  $("xax").innerHTML = EJ.map((o, i) => `<span>${esc(i === 0 || o.per.slice(0, 3) === "ene" ? mes(o.per) : T().meses[DYN.es.meses.indexOf(o.per.slice(0, 3))])}</span>`).join("");
  $("numtable").innerHTML = `<thead><tr>${t.th.map(h => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>` +
    EJ.map(o => `<tr><th scope="row">${esc(mes(o.per))}</th><td>${nf(o.g, 1)}</td><td>${nf(o.c, 1)}</td><td>${nf(o.s, 1)}</td></tr>`).join("") + "</tbody>";
}
function hover(i){
  const h = $("hov");
  if(!h) return;
  if(i == null){ h.innerHTML = ""; return; }
  const t = T(), o = EJ[i], n = EJ.length, px = (i + 0.5) / n * 100, top = v => (100 - v / YMAX * 100).toFixed(2);
  const fila = (col, et, v) => `<div><i style="background:${col}"></i>${esc(et)}: <b>${nf(v)}</b></div>`;
  const lado = i < n / 2 ? `left:calc(${px.toFixed(2)}% + 12px)` : `right:calc(${(100 - px).toFixed(2)}% + 12px)`;
  h.innerHTML = `<span class="vl" style="left:${px.toFixed(2)}%"></span>` +
    `<span class="mk" style="left:${px.toFixed(2)}%;top:${top(o.s)}%;background:#6b7280"></span>` +
    `<span class="mk" style="left:${px.toFixed(2)}%;top:${top(o.c)}%;background:#12a594"></span>` +
    `<span class="mk" style="left:${px.toFixed(2)}%;top:${top(o.g)}%;background:#0064ff"></span>` +
    `<div class="tip" style="${lado}"><b>${esc(mes(o.per))}</b>` + fila("#0064ff", t.th[1], o.g) + fila("#12a594", t.th[2], o.c) + fila("#6b7280", t.th[3], o.s) + `</div>`;
}
function pintarPila(){
  const t = T(), o = EJ[EJ.length - 1], gen = o.c - o.peaje, queda = o.g - o.c, pct = queda / o.g * 100;
  const u = " " + t.unit_p;
  $("stack").innerHTML =
    `<div class="srow"><div class="t"><span>${esc(t.sk_today)}</span><span>${nf(o.g)}${u}</span></div><div class="segs wp"><div class="seg-d" style="flex:1 1 0">${nf(o.g)}</div></div></div>` +
    `<div class="srow"><div class="t"><span>${esc(t.sk_mem)}</span><span>${nf(o.c)}${u}</span></div><div class="segs wp">` +
      `<div class="seg-d" style="flex:${o.peaje.toFixed(1)} 1 0" title="${esc(t.sk_toll)}">${nf(o.peaje)}</div>` +
      `<div class="seg-g" style="flex:${gen.toFixed(1)} 1 0" title="${esc(t.sk_gen)}">${nf(gen)}</div>` +
      `<div class="seg-k" style="flex:${queda.toFixed(1)} 1 0">${esc(t.sk_keep)} ${nf(queda)}</div></div></div>` +
    `<div class="stack-b"><p class="disp">${esc(t.sk_line(nf(queda), nf(pct)))}</p><p class="small">${esc(t.sk_small(nf(o.peaje), nf(o.noE, 1), nf(o.fnee, 1), nf(o.iva, 1), nf(o.c), nf(o.g)))}</p></div>`;
}

/* ── el resultado se puede mandar ───────────────────────────────────────────
   Quien corre la estimación casi nunca es quien firma. Los datos viajan en la
   dirección, así el número llega entero a quien decide. */
function guardarEnURL(){
  try{
    const q = new URLSearchParams({d: S.d, ars: S.ars, kwh: S.kwh, kw: S.kw, p: S.p});
    history.replaceState(null, "", location.pathname + "?" + q);
  }catch(e){}
}
function leerDeURL(){
  let q;
  try{ q = new URLSearchParams(location.search); }catch(e){ return false; }
  const d = q.get("d"), ars = +q.get("ars"), kwh = +q.get("kwh"), kw = +q.get("kw"), pr = +q.get("p");
  if(!d || !M.DIST[d] || !(ars > 0) || !(kwh > 0) || !(kw > 0)) return false;
  $("dist").value = d; pintarEstado();
  $("ars").value = nf(ars); $("kwh").value = nf(kwh); $("kw").value = nf(kw);
  if(pr >= 50 && pr <= 70){ S.p = pr; $("price").value = pr; }
  Object.assign(S, {d, ars, kwh, kw, visto: true});
  $("result").hidden = false; panel("pitch"); pintarResultado();
  return true;
}
function copiarLink(){
  const btn = $("btn-link"), fin = () => { btn.textContent = T().copied; marca("Link copiado"); };
  guardarEnURL();
  const url = location.href;
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(url).then(fin, () => {}); return; }
  const ta = document.createElement("textarea");
  ta.value = url; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try{ if(document.execCommand("copy")) fin(); }catch(e){}
  document.body.removeChild(ta);
}

/* ── analítica ──────────────────────────────────────────────────────────── */
/* Un solo lugar para medir. Sin dominio configurado, marca() no hace nada: la página
   funciona igual y no se carga ningún script de terceros. */
function marca(ev, props){
  if(!CONFIG.analitica) return;
  try{ (window.plausible = window.plausible || function(){ (window.plausible.q = window.plausible.q || []).push(arguments); })(ev, props ? {props} : undefined); }
  catch(e){}
}
if(CONFIG.analitica){
  const sc = document.createElement("script");
  sc.defer = true; sc.src = "https://plausible.io/js/script.js";
  sc.setAttribute("data-domain", CONFIG.analitica);
  document.head.appendChild(sc);
}

/* ── eventos ────────────────────────────────────────────────────────────── */
document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang, true)));
$("dist").addEventListener("change", pintarEstado);
["ars", "kwh", "kw"].forEach(id => $(id).addEventListener("blur", () => { const v = leer(id); if(v > 0) $(id).value = nf(v); }));

$("estimate").addEventListener("submit", ev => {
  ev.preventDefault();
  const d = $("dist").value, ars = leer("ars"), kwh = leer("kwh"), kw = leer("kw");
  const ok = d && ars > 0 && kwh > 0 && kw > 0;
  $("form-err").hidden = !!ok;
  if(!ok) return;
  Object.assign(S, {d, ars, kwh, kw, visto: true});
  marca("Estimación", {distribuidora: M.DIST[d].nombre, via: viaElegida});
  guardarEnURL();
  panel("pitch");
  $("result").hidden = false;
  pintarResultado();
  $("result").scrollIntoView({behavior: calmo() ? "auto" : "smooth", block: "start"});
});
$("btn-example").addEventListener("click", () => {
  if(!$("dist").value){ $("dist").value = "edenor"; pintarEstado(); }
  $("ars").value = nf(52845450); $("kwh").value = nf(243667); $("kw").value = nf(600);
  $("form-err").hidden = true;
});
$("price").addEventListener("input", ev => { S.p = +ev.target.value; pintarResultado(); });
$("btn-lead").addEventListener("click", () => { panel("lead"); $("l-email").focus(); });

/* Elegir y arrastrar archivos. */
$("l-pick").addEventListener("click", () => $("l-files").click());
$("l-files").addEventListener("change", e => { sumar(e.target.files); e.target.value = ""; });
(function(){
  const z = $("l-drop");
  const parar = e => { e.preventDefault(); e.stopPropagation(); };
  ["dragenter", "dragover"].forEach(n => z.addEventListener(n, e => { parar(e); z.classList.add("on"); }));
  ["dragleave", "drop"].forEach(n => z.addEventListener(n, e => { parar(e); z.classList.remove("on"); }));
  z.addEventListener("drop", e => { if(e.dataTransfer && e.dataTransfer.files) sumar(e.dataTransfer.files); });
  /* Sin esto el navegador abre el archivo al soltarlo fuera del recuadro. */
  ["dragover", "drop"].forEach(n => window.addEventListener(n, e => { if(!z.contains(e.target)) e.preventDefault(); }));
})();
$("btn-back").addEventListener("click", () => panel("pitch"));
$("pane-lead").addEventListener("submit", pedir);

/* El pedido chico: el que no está listo para mandar facturas sigue el precio igual.
   Viaja por el mismo canal, con tipo "informe" para que se distinga en el correo. */
$("pane-inf").addEventListener("submit", ev => {
  ev.preventDefault();
  const f = {nombre: $("i-name").value.trim(), empresa: $("i-company").value.trim(),
             email: $("i-email").value.trim(), web: $("i-web").value};
  const ok = f.nombre && f.empresa && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email);
  $("inf-err").hidden = !!ok;
  if(!ok) return;
  const btn = $("btn-inf");
  marca("Informe mensual");
  const fin = () => { $("inf-ok").hidden = false; $("pane-inf").querySelectorAll(".f").forEach(e => e.hidden = true); btn.hidden = true; };
  if(!CONFIG.endpoint){
    window.location.href = "mailto:" + CONFIG.correo + "?subject=" + encodeURIComponent(T().inf_subj) +
      "&body=" + encodeURIComponent(f.nombre + " — " + f.empresa + " — " + f.email);
    fin(); return;
  }
  const ctl = new AbortController(), reloj = setTimeout(() => ctl.abort(), 20000);
  btn.disabled = true; btn.textContent = T().sending;
  fetch(CONFIG.endpoint, {method: "POST", headers: {"Content-Type": "text/plain;charset=utf-8"},
    body: JSON.stringify(Object.assign({}, f, {pedido: "informe", via: "informe", facturas: false,
      idioma: lang, pagina: window.location.origin + window.location.pathname})), signal: ctl.signal})
    .then(r => r.json())
    .then(j => { if(!j || j.ok !== true) throw new Error("sin respuesta"); })
    /* Si el canal falla, el pedido no se pierde: se abre el correo del visitante. */
    .catch(() => { window.location.href = "mailto:" + CONFIG.correo + "?subject=" + encodeURIComponent(T().inf_subj) +
        "&body=" + encodeURIComponent(f.nombre + " — " + f.empresa + " — " + f.email); })
    .then(() => { clearTimeout(reloj); btn.disabled = false; btn.textContent = I18N[lang].inf_btn; fin(); });
});
$("btn-copy").addEventListener("click", copiar);
$("btn-link").addEventListener("click", copiarLink);
$("btn-reset").addEventListener("click", () => {
  S.visto = false; $("result").hidden = true; $("result").classList.remove("solo"); panel("pitch");
  $("estimate").scrollIntoView({behavior: calmo() ? "auto" : "smooth", block: "center"});
  $("dist").focus();
});
$("plot").addEventListener("pointerover", ev => { const b = ev.target.closest("button"); if(b) hover(+b.dataset.i); });
$("plot").addEventListener("focusin", ev => { const b = ev.target.closest("button"); if(b) hover(+b.dataset.i); });
$("plot").addEventListener("pointerleave", () => hover(null));
$("plot").addEventListener("focusout", () => hover(null));

/* ── cuántas facturas tiene el visitante ──────────────────────────────────
   Con una, la estimación se hace acá mismo. Con algunas o con las doce hace falta la
   tabla mes a mes, que vive en la calculadora: el enlace la abre ya parada en ese
   camino, así no tiene que volver a elegir. */
let viaElegida = "una";
function pintarVia(){
  for(const b of document.querySelectorAll(".vias .via"))
    b.setAttribute("aria-pressed", String(b.dataset.via === viaElegida));
  const otra = viaElegida !== "una";
  $("via-una").hidden = otra;
  $("via-otra").hidden = !otra;
  if(otra) $("via-txt").textContent = T()[viaElegida === "algunas" ? "via_alg_txt" : "via_doce_txt"];
}
for(const b of document.querySelectorAll(".vias .via"))
  b.addEventListener("click", () => { viaElegida = b.dataset.via; pintarVia(); });

/* El que ya juntó varias facturas es el mejor contacto del día: va derecho al formulario,
   y no a hacerse el trabajo solo en la calculadora. La calculadora sigue en el pie. */
$("via-ir").addEventListener("click", () => {
  S.visto = false; S.R = null; S.d = ""; S.ars = 0; S.kwh = 0; S.kw = 0;
  $("result").hidden = false;
  $("result").classList.add("solo");
  $("res-top").innerHTML = ""; $("res-bottom").innerHTML = ""; $("price-pan").hidden = true;
  $("lead-attach").textContent = T().attach_via;
  panel("lead");
  $("result").scrollIntoView({behavior: calmo() ? "auto" : "smooth", block: "start"});
  $("l-email").focus({preventScroll: true});
});

/* ── arranque: ?lang= manda, después lo que el visitante eligió antes; si no, español ── */
let inicial = "es";
try{ inicial = localStorage.getItem("mem-lang") || "es"; }catch(e){}
const q = new URLSearchParams(window.location.search).get("lang");
if(q && I18N[q]) inicial = q;
pintarCinta();
setLang(inicial, false);
pintarVia();
/* Si la dirección trae una estimación, se abre directamente en el resultado. */
if(leerDeURL()) setTimeout(() => $("result").scrollIntoView({block: "start"}), 60);
window.MEM_LANDING = {S, EJ, CONFIG, calcular, setLang};   // para las pruebas
})();
