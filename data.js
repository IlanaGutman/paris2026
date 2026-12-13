// כל הנתונים של הטיול. כל השעות בשעון מקומי (צרפת).
// unverified = מוצג באתר כתג "לא אומת".
// status: booked = הוזמן, plan = בתכנית, idea = רעיון, tobook = להזמין
// kind: transport / stay / sight / market / food
window.TRIP = {
  title: "חג המולד",
  titleEm: "באלזס ובפריז",
  dates: "23–29 בדצמבר 2026",
  travelers: "אילנה ושון",
  start: "2026-12-23T09:00:00+02:00",

  cities: {
    strasbourg: { name: "שטרסבורג", color: "var(--strasbourg)", dates: "23–25.12", nights: "2 לילות", img: "hero", days: ["d23", "d24"] },
    colmar:     { name: "קולמר",    color: "var(--colmar)",     dates: "25–26.12", nights: "לילה אחד", img: "colmar-nuit", days: ["d25", "d26"] },
    paris:      { name: "פריז",     color: "var(--paris)",      dates: "26–29.12", nights: "3 לילות", img: "paris", days: ["d27", "d28", "d29"] }
  },

  flights: [
    { date: "23.12", no: "LY323", from: "תל אביב", to: "פריז CDG", dep: "09:00", arr: "13:00" },
    { date: "29.12", no: "LY320", from: "פריז CDG", to: "תל אביב", dep: "11:00", arr: "16:30" }
  ],

  trains: [
    {
      date: "23.12", type: "TGV", from: "Paris Gare de l'Est", to: "Strasbourg", dep: "15:55", arr: "17:41",
      seat: "קרון 3, קומה תחתונה, מושבים 324, 327", img: "tgv",
      notes: [
        "תנאי שינוי: עד 15:25 שינוי ב-19 € לאדם.",
        "15:25–15:55: שינוי ב-19 € לאדם, פעם אחת בלבד וללא החזר אחר כך.",
        "אחרי 15:55 אי אפשר להחליף.",
        "מהשדה לתחנה: RER B ל-Gare du Nord ועוד כ-10 דקות הליכה, כ-50 דקות בסך הכול."
      ]
    },
    { date: "25.12", type: "TER", from: "Strasbourg", to: "Colmar", dep: "07:21", arr: "07:57", seat: "מחלקה שנייה, ישיבה חופשית", img: "sxb-gare" },
    { date: "26.12", type: "TGV", from: "Colmar", to: "Paris Gare de l'Est", dep: "19:44", arr: "22:13", seat: "קרון 6, מושבים 632, 633", img: "colmar-gare" }
  ],

  hotels: [
    { site: "https://all.accor.com/hotel/1106/index.en.shtml", city: "strasbourg", dates: "23–25.12", nights: "2 לילות", name: "Mercure Strasbourg Centre", addr: "25 Rue Thomann, 67000 Strasbourg", img: "strasbourg",
      notes: ["לבדוק אם ארוחת הבוקר כלולה"] },
    { site: "https://grand-hotel-bristol.com/fr/", city: "colmar", dates: "25–26.12", nights: "לילה אחד", name: "Grand Hôtel Bristol By Stay Collection", addr: "7 Place de la Gare, 68000 Colmar", img: "colmar-gare",
      notes: ["ביטול חינם", "המלון מול תחנת הרכבת", "לוודא שאפשר להשאיר מזוודות לפני הצ'ק-אין, וגם אחרי הצ'ק-אאוט ב-26.12 עד הרכבת של 19:44"] },
    { site: "https://www.hotellondon.fr/", city: "paris", dates: "26–29.12", nights: "3 לילות", name: "Hotel London", addr: "32 Boulevard des Italiens, 75009 Paris", img: "italiens",
      notes: ["ביטול חינם", "אופרה, הרובע ה-9", "מגיעים ל-Gare de l'Est ב-22:13: לוודא שהמלון מקבל צ'ק-אין מאוחר"] }
  ],

  todos: [
    { id: "cocottes", text: "להזמין שולחן לשניים ב-Le Bistrot des Cocottes ל-24.12 ב-19:15 (טל' 03 67 07 09 38, נדרשת ערבות בכרטיס אשראי)", due: "15.12" },
    { id: "cocottes-menu", text: "לוודא מול המסעדה את תפריט החג והמחיר (באתר ב-13.12: 89 € לאדם)", due: "15.12" },
    { id: "dinner23", text: "להחליט על ארוחת ערב ב-23.12 (רעיון: La Binchstub)" },
    { id: "dinner25", text: "להזמין ארוחת ערב ל-25.12 בקולמר", due: "10.12" },
    { id: "insurance", text: "ביטוח נסיעות" },
    { id: "clothes", text: "להכין בגדים חמים ונעליים עמידות למים: מעיל, שכבה תרמית, כפפות, כובע, צעיף, מטרייה" },
    { id: "breakfast", text: "לבדוק אם ארוחת הבוקר כלולה בהזמנה ב-Mercure Strasbourg Centre", due: "20.12" },
    { id: "cathedral", text: "לוודא שעות פתיחה של הקתדרלה בערב החג, 24.12", due: "22.12" },
    { id: "vauban", text: "לוודא שעות פתיחה של תצפית Barrage Vauban ב-24.12", due: "22.12" },
    { id: "markets24", text: "לוודא את שעות כל השווקים בשטרסבורג ב-24.12 (מתוכנן 11:30–18:00)", due: "22.12" },
    { id: "lights24", text: "לוודא את שעות מופעי האור ב-24.12: Place Broglie ב-17:00 והעץ ב-Place Kléber ב-18:00", due: "22.12" },
    { id: "weather", text: "לבדוק שוב את תחזית מזג האוויר לשטרסבורג", due: "22.12" },
    { id: "pack24", text: "24.12 בערב: לארוז את התיקים לקראת הרכבת לקולמר ב-07:21", due: "24.12" }
  ],

  days: [
    {
      id: "d23", n: "23", date: "23.12", weekday: "רביעי", city: "strasbourg",
      title: "טיסה, רכבת לשטרסבורג ושוק ערב ראשון",
      note: "הערב היחיד עם שווקים מוארים בשטרסבורג.",
      items: [
        { map: "Paris Charles de Gaulle Airport Terminal 2", t: "09:00", kind: "transport", status: "booked", what: "טיסת אל על LY323 תל אביב ← פריז CDG", note: "המראה 09:00, נחיתה 13:00", img: "flight" },
        { map: "Gare de l'Est, Paris", t: "13:45", kind: "transport", status: "plan", what: "מהשדה ל-Gare de l'Est", place: "CDG ← Gare du Nord ← Gare de l'Est", guide: "cdg",
          note: "כ-50 דקות: RER B ל-Gare du Nord (כ-35 דקות) ועוד כ-10 דקות הליכה.",
          notes: [
            "הנחיתה ב-13:00 והרכבת ב-15:55, כלומר שעתיים ו-55 דקות לביקורת דרכונים, מזוודות והדרך לתחנה. זה מספיק ביום רגיל, אבל איחור של שעה בטיסה מסכן את הרכבת.",
            "אם רואים שלא מספיקים: אפשר להחליף את כרטיס הרכבת עד 15:55 בעמלה של 19 € לאדם. אחרי 15:55 כבר אי אפשר.",
            "חלופה: מונית ישר לתחנה."
          ], img: "step-rerb" },
        { map: "Gare de l'Est, Paris", t: "15:55", end: "17:41", kind: "transport", status: "booked", what: "TGV פריז Gare de l'Est ← שטרסבורג",
          note: "קרון 3, קומה תחתונה, מושבים 324, 327. הרכבת יוצאת מתחנה בפריז ולא משדה התעופה.",
          notesTitle: "תנאי שינוי",
          notes: [
            "עד 15:25: שינוי בעמלה של 19 € לאדם.",
            "15:25–15:55: שינוי בעמלה של 19 € לאדם, פעם אחת בלבד, ואחר כך אין אפשרות לקבל החזר.",
            "אחרי 15:55: לא ניתן להחליף את הכרטיס."
          ], img: "tgv" },
        { site: "https://all.accor.com/hotel/1106/index.en.shtml", map: "Mercure Strasbourg Centre, 25 Rue Thomann, Strasbourg", t: "18:00", kind: "stay", status: "booked", what: "צ'ק-אין במלון Mercure", note: "25 Rue Thomann", img: "strasbourg" },
        { map: "Place Kléber, Strasbourg", t: "18:30", kind: "market", status: "plan", what: "שוק ערב ב-Place Kléber והעץ הגדול", note: "ב-23.12 הדוכנים פתוחים 11:30–21:00", img: "sapin" },
      ]
    },
    {
      id: "d24", n: "24", date: "24.12", weekday: "חמישי", city: "strasbourg",
      title: "חג המולד בשטרסבורג: אטרקציות, שווקים ותאורת חג",
      note: "מתחילים ומסיימים במלון: Mercure Strasbourg Centre, 25 Rue Thomann.",
      facts: ["הליכה כ-7.1 ק\"מ, כ-83 דקות נטו (הערכה)", "שקיעה בערך 16:37", "8 שווקים", "מופעי אור: 17:00 ו-18:00"],
      alert: "כל השווקים נסגרים סופית ב-18:00. שעות השווקים ב-24.12: 11:30–18:00 לפי התוכנית הרשמית 2026. הקתדרלה סגורה ב-24.12 אחר הצהריים.",
      parts: [
        {
          name: "חלק א'", range: "08:00–11:30", title: "אטרקציות באור יום",
          rows: [
            { map: "Mercure Strasbourg Centre, 25 Rue Thomann, Strasbourg", t: "08:00", end: "08:45", kind: "food", what: "ארוחת בוקר במלון", note: "לבדוק אם כלולה", img: "strasbourg" },
            { t: "08:45", end: "09:00", kind: "sight", what: "יציאה מהמלון והליכה לתצפית", img: "strasbourg" },
            { site: "https://www.strasbourg.eu/lieu/-/entity/id/685990/grande-ecluse-de-fortification-barrage-vauban", map: "Barrage Vauban, Strasbourg", t: "09:00", end: "09:25", kind: "sight", what: "Barrage Vauban, מרפסת התצפית, חינם", walk: "15 דק'", pri: "גבוהה", note: "מרפסת הגג: נובמבר עד פברואר 08:30–16:00 לפי אתר העירייה. אין חריגה מפורסמת ל-24.12.", img: "vauban" },
            { map: "Ponts Couverts, Strasbourg", t: "09:30", end: "09:45", kind: "sight", what: "Ponts Couverts", walk: "3 דק'", pri: "גבוהה", img: "ponts-couverts" },
            { map: "Petite France, Strasbourg", t: "09:50", end: "10:10", kind: "sight", what: "La Petite France", walk: "4 דק'", pri: "חובה", note: "Rue du Bain-aux-Plantes, Maison des Tanneurs, Pont du Faisan, Place Benjamin Zix, Grand'Rue", img: "tanneurs" },
            { map: "Place Gutenberg, Strasbourg", t: "10:20", end: "10:30", kind: "sight", what: "Place Gutenberg", walk: "7 דק'", pri: "אפשר לקצר", img: "gutenberg" },
            { site: "https://www.cathedrale-strasbourg.fr/", map: "Cathédrale Notre-Dame de Strasbourg", t: "10:35", end: "11:15", kind: "sight", what: "קתדרלת נוטרדאם, ביקור בפנים, כניסה חופשית", walk: "3 דק'", pri: "חובה", note: "בתקופת השוק פתוח שני עד שבת ברצף 08:30–17:45, כניסה מצד Place du Château. ב-24.12 הקתדרלה סגורה אחר הצהריים (לפי אתר הקתדרלה). מיסות ב-24.12: 09:00, 17:00, 23:30 וחצות.", unverified: "שאפשר לבקר בבוקר 24.12 (לא כתוב במפורש)", img: "cathedral" },
            { map: "Rue Mercière, Strasbourg", t: "11:15", end: "11:30", kind: "sight", what: "Rue du Maroquin ו-Rue Mercière", walk: "צמוד", pri: "גבוהה", img: "merciere" }
          ]
        },
        {
          name: "חלק ב'", range: "11:30–15:00", title: "שווקים וצהריים",
          rows: [
            { map: "Place du Château, Strasbourg", t: "11:30", end: "12:15", kind: "market", what: "שוק הקתדרלה ו-Place du Château", walk: "צמוד", pri: "גבוהה", img: "chateau" },
            { map: "Place Saint-Thomas, Strasbourg", t: "13:40", end: "14:00", kind: "market", what: "שוק Place Saint-Thomas", walk: "קרוב למסעדה", pri: "גבוהה", img: "saint-thomas" },
            { map: "Place Benjamin Zix, Strasbourg", t: "14:05", end: "14:25", kind: "market", what: "שוק Place Benjamin Zix", walk: "3 דק'", pri: "גבוהה", img: "zix" },
            { map: "Square Louise Weiss, Strasbourg", t: "14:30", end: "15:00", kind: "market", what: "שוק Square Louise Weiss (היצרנים הקטנים)", walk: "3 דק'", pri: "גבוהה", img: "louiseweiss" }
          ]
        },
        {
          name: "חלק ג'", range: "15:00–18:20", title: "שווקים, רחובות מקושטים ומופעי אור",
          rows: [
            { site: "https://www.strasbourg.eu/web/noel/w/marche-off-solidaire-inclusif", map: "Place Grimmeissen, Strasbourg", t: "15:05", end: "15:30", kind: "market", what: "Marché OFF, Place Grimmeissen", walk: "4 דק'", pri: "אפשר לקצר", note: "הראשון לוויתור", img: "grimmeissen" },
            { map: "Place du Temple Neuf, Strasbourg", t: "15:40", end: "16:00", kind: "market", what: "שוק Carré d'Or, Place du Temple Neuf", walk: "כ-10 דק'", pri: "גבוהה", img: "temple-neuf" },
            { map: "Rue des Orfèvres, Strasbourg", t: "16:00", end: "16:10", kind: "sight", what: "Rue des Orfèvres והרחובות המקושטים", walk: "1 דק'", pri: "גבוהה", img: "orfevres" },
            { site: "https://noel.strasbourg.eu/", map: "Place du Marché-aux-Poissons, Strasbourg", t: "16:15", end: "16:40", kind: "market", what: "Terrasse Rohan, שוק האוכל: יין חם ונשנושים", walk: "כ-5 דק'", pri: "גבוהה", note: "לצאת בזמן: כ-10–12 דק' הליכה ל-Broglie למופע של 17:00. ב-24.12 השווקים נסגרים ב-18:00.", img: "rohan" },
            { map: "Place Broglie, Strasbourg", t: "16:55", end: "17:40", kind: "market", what: "Christkindelsmärik, Place Broglie + מופע אור על בניין העירייה ב-17:00", walk: "כ-10–12 דק'", pri: "חובה", show: true, note: "מופע האור על חזית בניין העירייה: כל שעה עגולה 16:00–21:00, כל יום לפי התוכנית הרשמית 2026.", img: "broglie" },
            { map: "Place Kléber, Strasbourg", t: "17:45", end: "18:20", kind: "sight", what: "Place Kléber, מופע האור והמוזיקה של העץ ב-18:00", walk: "5 דק'", pri: "חובה", show: true, note: "מופע האור והמוזיקה של העץ: כל שעה עגולה 16:00–21:00, כל יום לפי התוכנית הרשמית 2026", img: "kleber" }
          ]
        },
        {
          name: "חלק ד'", range: "18:20–21:30", title: "מנוחה וארוחת חג",
          rows: [
            { map: "Mercure Strasbourg Centre, 25 Rue Thomann, Strasbourg", t: "18:20", end: "19:00", kind: "stay", what: "חזרה למלון ומנוחה", img: "strasbourg" },
            { t: "21:00", end: "21:30", kind: "sight", what: "סיבוב אחרון באורות (רשות)", img: "maroquin" },
            { map: "Mercure Strasbourg Centre, 25 Rue Thomann, Strasbourg", t: "21:30", kind: "stay", what: "חזרה למלון ואריזה לקראת הרכבת של 07:21", img: "sxb-gare" }
          ]
        }
      ]
    },
    {
      id: "d25", n: "25", date: "25.12", weekday: "שישי", city: "colmar",
      title: "מעבר לקולמר, השווקים פתוחים בחג",
      note: "קולמר פתוחה ב-25.12, שטרסבורג כבר סגורה.",
      items: [
        { map: "Gare de Strasbourg", t: "07:21", end: "07:57", kind: "transport", status: "booked", what: "רכבת TER שטרסבורג ← קולמר", note: "מחלקה שנייה, ישיבה חופשית. לצאת מהמלון בסביבות 06:55.", img: "sxb-gare" },
        { site: "https://grand-hotel-bristol.com/fr/", map: "Grand Hôtel Bristol, 7 Place de la Gare, Colmar", t: "08:05", kind: "stay", status: "booked", what: "השארת מזוודות: Grand Hôtel Bristol", note: "המלון מול תחנת הרכבת. לוודא שאפשר להשאיר מזוודות לפני הצ'ק-אין.", img: "colmar-gare" },
        { map: "Quai de la Poissonnerie, Colmar", t: "08:45", kind: "sight", status: "plan", what: "Petite Venise", place: "Quai de la Poissonnerie", note: "הליכה לאורך התעלה לפני שהדוכנים נפתחים ב-10:00, כשהרחובות עוד ריקים. בבוקר חג המולד בתי קפה רבים סגורים, אז כדאי לאכול משהו לפני היציאה.", hours: "אזור פתוח, בלי שעות", img: "colmar" },
        { map: "Place des Dominicains, Colmar", t: "10:00", kind: "market", status: "plan", what: "שווקי קולמר: Dominicains ו-Ancienne Douane", place: "Place des Dominicains", hours: "25.12: 10:00–20:00", note: "קולמר היא החריגה באלזס: פתוח ב-25.12. Dominicains פתוח עד 29.12 לפי עמוד השוק הרשמי (הטענה שהוא נסגר ב-23.12 נבעה מטעות בקריאה).", img: "dominicains" },
        { map: "Koïfhus, Colmar", t: "16:30", kind: "market", status: "plan", what: "השוק המקורה ב-Koïfhus ו-Place Jeanne d'Arc", note: "אומנים מקומיים בבניין המכס הישן, מוצרי אזור ב-Jeanne d'Arc.", hours: "25.12: 10:00–20:00", img: "ancienne-douane" },
      ]
    },
    {
      id: "d26", n: "26", date: "26.12", weekday: "שבת", city: "colmar", city2: "paris",
      title: "יום בקולמר ורכבת ערב לפריז",
      note: "צ'ק-אאוט בבוקר, המזוודות נשארות במלון. רכבת ב-19:44, הגעה לפריז ב-22:13.",
      items: [
        { map: "Place de l'Ancienne Douane, Colmar", t: "10:00", kind: "market", status: "plan", what: "בוקר בשווקי קולמר", note: "בבוקר פחות עמוס.", hours: "26.12: 10:00–20:00", img: "colmar-noel" },
        { site: "https://www.musee-unterlinden.com/", map: "Musée Unterlinden, Colmar", t: "14:00", kind: "sight", status: "idea", what: "מוזיאון Unterlinden", note: "מזבח איזנהיים.", hours: "26.12 (שבת): 09:00–18:00, כניסה אחרונה 17:30. סגור בימי שלישי וב-25.12", img: "unterlinden" },
        { map: "Petite Venise, Colmar", t: "17:00", kind: "sight", status: "plan", what: "אורות ערב בעיר העתיקה", note: "התאורה נדלקת עם רדת החשכה. אחרי זה ארוחה מוקדמת בשוק הגורמה, ולאסוף מזוודות עד 19:00.", hours: "מרדת החשכה, בערך 17:00. הדוכנים עד 20:00", img: "colmar-nuit" },
        { map: "Gare de Colmar", t: "19:44", end: "22:13", kind: "transport", status: "booked", what: "TGV קולמר ← Paris Gare de l'Est", note: "קרון 6, מושבים 632, 633. להיות ברציף עד 19:30.", img: "tgv" },
        { site: "https://www.hotellondon.fr/", map: "Hôtel London, 32 Boulevard des Italiens, Paris", t: "22:45", kind: "stay", status: "booked", what: "צ'ק-אין: Hotel London", note: "32 Boulevard des Italiens. לוודא שהמלון מקבל צ'ק-אין מאוחר.", img: "italiens" }
      ]
    },
    {
      id: "d27", n: "27", date: "27.12", weekday: "ראשון", city: "paris",
      title: "יום מלא ראשון בפריז",
      note: "היום האחרון של שוק נוטרדאם. שאר היום עוד פתוח לתכנון.",
      open: true,
      items: [
        { site: "https://www.marche-de-noel-paris-notre-dame.fr/", map: "Square René Viviani, Paris", t: "11:00", kind: "market", status: "plan", what: "שוק נוטרדאם, היום האחרון", place: "Square René-Viviani", note: "שוק אומנים קטן מול הקתדרלה, רק תוצרת צרפתית.", hours: "27.12 (ראשון, היום האחרון): 10:00–21:00", img: "notredame" },
      ]
    },
    {
      id: "d28", n: "28", date: "28.12", weekday: "שני", city: "paris",
      title: "שווקי פריז",
      note: "Tuileries, Champs-Élysées ו-Saint-Germain.",
      items: [
        { site: "https://haussmann.galerieslafayette.com/", map: "Galeries Lafayette Haussmann, Paris", t: "10:00", kind: "sight", status: "plan", what: "חלונות הראווה והעץ של Galeries Lafayette", place: "Boulevard Haussmann", note: "להגיע בפתיחה, מתמלא מהר. מרפסת הגג בחינם.", hours: "28.12 (שני): 10:00–20:30", img: "lafayette" },
        { map: "Jardin des Tuileries, Paris", t: "11:30", kind: "market", status: "plan", what: "La Magie de Noël", place: "Jardin des Tuileries", note: "דוכנים, מתקנים וגלגל ענק.", hours: "11:00–23:45", img: "tuileries" },
        { map: "Rond-Point des Champs-Élysées, Paris", t: "14:30", kind: "market", status: "plan", what: "שוק Champs-Élysées", place: "בין Concorde ל-Rond-Point", note: "חוזר השנה אחרי עשר שנים, כ-200 דוכנים.", hours: "28.12 (שני): 10:00–22:00", site: "https://www.xmaschampselysees.com/", img: "champs" },
        { map: "Église Saint-Germain-des-Prés, Paris", t: "17:00", kind: "market", status: "idea", what: "שוק Saint-Germain-des-Prés", place: "Boulevard Saint-Germain", note: "קטן ואלגנטי, סביב הכנסייה.", hours: "השעות לא פורסמו", unverified: "שעות. גם התאריכים עוד זמניים לפי המארגן", img: "stgermain" },
        { site: "https://www.notredamedeparis.fr/", map: "Cathédrale Notre-Dame de Paris", t: "19:00", kind: "sight", status: "idea", what: "אורות ערב: נוטרדאם והסיין", hours: "הקתדרלה פתוחה ביום שני 07:50–19:00, מבחוץ מוארת כל הערב", img: "seine" },
      ]
    },
    {
      id: "d29", n: "29", date: "29.12", weekday: "שלישי", city: "paris",
      title: "טיסה הביתה",
      note: "יציאה מוקדמת לשדה.",
      items: [
        { map: "Paris Charles de Gaulle Airport Terminal 2", t: "07:30", kind: "transport", status: "plan", what: "יציאה לשדה התעופה CDG", note: "RER B מ-Gare du Nord או Châtelet, כ-35–45 דקות, או מונית במחיר קבוע. להגיע שלוש שעות לפני הטיסה.", img: "gare-est" },
        { map: "Paris Charles de Gaulle Airport Terminal 2", t: "11:00", end: "16:30", kind: "transport", status: "booked", what: "טיסת אל על LY320 פריז CDG ← תל אביב", note: "המראה 11:00, נחיתה 16:30", img: "flight" }
      ]
    }
  ],

  // שווקים: כל שורה שוק אחד. score: 3 חובה, 2 שווה מאוד, 1 אם יש זמן, 0 לא פתוח כשאנחנו שם (ההמלצה שלנו)
  markets: [
    // שטרסבורג: כל השווקים פתוחים 23.12 11:30–21:00, 24.12 11:30–18:00 ואז נסגרים סופית
    { score: 3, site: "https://noel.strasbourg.eu/", map: "Place Broglie, Strasbourg", city: "strasbourg", name: "Christkindelsmärik, Place Broglie", img: "broglie", why: "השוק ההיסטורי והמפורסם של העיר, והגדול שבהם. מופע אור על בניין העירייה.", hours: { "23.12": "11:30–21:00", "24.12": "11:30–18:00" } },
    { score: 3, site: "https://noel.strasbourg.eu/", map: "Place de la Cathédrale, Strasbourg", city: "strasbourg", name: "הקתדרלה ו-Place du Château", img: "chateau", why: "דוכנים למרגלות הקתדרלה ובין חזיתות מימי הביניים. הכי יפה אחרי רדת החשכה.", hours: { "23.12": "11:30–21:00", "24.12": "11:30–18:00" } },
    { score: 3, map: "Place Kléber, Strasbourg", city: "strasbourg", name: "Place Kléber, העץ הגדול", img: "sapin", why: "לב העיר, עם עץ חג המולד הענק שהוא הסמל של שטרסבורג, ומופע אור ומוזיקה.", hours: { "23.12": "11:30–21:00", "24.12": "11:30–18:00" } },
    { score: 3, map: "Place Benjamin Zix, Strasbourg", city: "strasbourg", name: "Petite France, Place Benjamin Zix", img: "zix", why: "שוק קטן בין בתי העץ והתעלות, התפאורה הכי ציורית. הכי נעים מיד אחרי הפתיחה.", hours: { "23.12": "11:30–21:00", "24.12": "11:30–18:00" } },
    { score: 2, map: "Place du Marché-aux-Poissons, Strasbourg", city: "strasbourg", name: "Terrasse Rohan, שוק האוכל", img: "rohan", why: "שוק אוכל על גדת הנהר ליד ארמון Rohan: אוכל, יין חם ומוצרים מקומיים.", note: "השם הרשמי ב-2026: Le quai des saveurs et des savoir-faire.", hours: { "23.12": "11:30–21:00", "24.12": "11:30–18:00" } },
    { score: 2, map: "Place du Temple Neuf, Strasbourg", city: "strasbourg", name: "Carré d'Or, Place du Temple Neuf", img: "temple-neuf", why: "שוק קטן בלב הרחובות המקושטים, ליד Rue des Orfèvres.", hours: { "23.12": "11:30–21:00", "24.12": "11:30–18:00" } },
    { score: 2, map: "Place Saint-Thomas, Strasbourg", city: "strasbourg", name: "Petite France, Place Saint-Thomas", img: "saint-thomas", why: "חלק ממתחם Petite France, ליד כנסיית Saint-Thomas.", hours: { "23.12": "11:30–21:00", "24.12": "11:30–18:00" } },
    { score: 2, map: "Square Louise Weiss, Strasbourg", city: "strasbourg", name: "Square Louise Weiss, היצרנים הקטנים", img: "louiseweiss", why: "יצרנים מקומיים מאלזס (Les Irréductibles Petits Producteurs d'Alsace).", hours: { "23.12": "11:30–21:00", "24.12": "11:30–18:00" } },
    { score: 1, site: "https://www.strasbourg.eu/web/noel/w/marche-off-solidaire-inclusif", map: "Place Grimmeissen, Strasbourg", city: "strasbourg", name: "Marché OFF, Place Grimmeissen", img: "grimmeissen", why: "השוק האלטרנטיבי. הראשון לקיצור אם אין זמן.", hours: { "23.12": "11:30–21:00", "24.12": "11:30–18:00" } },

    // קולמר: לפי האתר הרשמי 25–26.12 10:00–20:00
    { score: 3, site: "https://www.noel-colmar.com/", map: "Place de l'Ancienne Douane, Colmar", city: "colmar", name: "Place de l'Ancienne Douane", img: "ancienne-douane", why: "כחמישים בקתות סביב מזרקת Schwendi ולאורך התעלה, מול החזית המוארת של ה-Koïfhus. מהמפורסמים בעיר.", hours: { "25.12": "10:00–20:00", "26.12": "10:00–20:00" } },
    { score: 3, site: "https://www.noel-colmar.com/", map: "Place des Dominicains, Colmar", city: "colmar", name: "Place des Dominicains", img: "dominicains", note: "פתוח עד 29.12 לפי עמוד השוק הרשמי.", why: "כשישים בקתות למרגלות הכנסייה הגותית, שהוויטראז'ים שלה מוארים בלילה. מהמפורסמים בעיר.", hours: { "25.12": "10:00–20:00", "26.12": "10:00–20:00" } },
    { score: 3, site: "https://www.noel-colmar.com/", map: "Place des Six Montagnes Noires, Colmar", city: "colmar", name: "Petite Venise, שוק הילדים", img: "colmar", why: "ב-Place des Six-Montagnes-Noires, התפאורה הכי ציורית בעיר לאורך התעלה.", hours: { "25.12": "10:00–20:00", "26.12": "11:00–20:00" }, note: "ב-26.12 נפתח ב-11:00 לפי עמוד השוק הרשמי.", unverified: "עמוד השעות הכללי כותב 10:00 ב-26.12" },
    { score: 2, site: "https://www.noel-colmar.com/", map: "Koïfhus, Colmar", city: "colmar", name: "Koïfhus, השוק המקורה", img: "ancienne-douane", why: "אומנים מקומיים בתוך בניין המכס מהמאה ה-15. מקום טוב להתחמם.", hours: { "25.12": "10:00–20:00", "26.12": "11:00–20:00" }, note: "ב-26.12 נפתח ב-11:00 לפי עמוד השוק הרשמי.", unverified: "עמוד השעות הכללי כותב 10:00 ב-26.12" },
    { score: 2, site: "https://www.noel-colmar.com/", map: "Place Jeanne d'Arc, Colmar", city: "colmar", name: "Place Jeanne d'Arc", img: "colmar-noel", why: "מוצרי אזור לטעימה במקום או לקחת: גבינות, נקניקים, יין אלזסי, מאפי חג.", hours: { "25.12": "10:00–20:00", "26.12": "11:00–20:00" }, note: "ב-26.12 נפתח ב-11:00 לפי עמוד השוק הרשמי.", unverified: "עמוד השעות הכללי כותב 10:00 ב-26.12" },
    { score: 2, site: "https://www.noel-colmar.com/", map: "Plateau sportif de la Montagne Verte, Colmar", city: "colmar", name: "Marché gourmand, Montagne Verte", img: "colmar-nuit", why: "דוכני אוכל של שפים מקומיים. היחיד שפתוח עד 22:00, טוב לארוחת ערב מוקדמת.", note: "2 Rue de la Montagne Verte. כל יום 11:00–22:00 עד 30.12.", hours: { "25.12": "11:00–22:00", "26.12": "11:00–22:00" } },
    { score: 1, site: "https://www.noel-colmar.com/", map: "Place Rapp, Colmar", city: "colmar", name: "Noël Féérique, Place Rapp", img: "colmar-nuit", why: "גלגל ענק ואטרקציות. לא שוק, אבל נחמד לערב.", note: "לפי האתר הרשמי, אותן שעות כמו השוק הגורמה.", hours: { "25.12": "11:00–22:00", "26.12": "11:00–22:00" } },
    { score: 0, site: "https://ot-eguisheim.fr/En/To-Do/Events/Christmas-Market-f253000413.html", map: "Eguisheim, France", city: "colmar", name: "Eguisheim", img: "eguisheim", why: "כפר ליד קולמר, מהיפים באלזס.", note: "השוק סגור 24–26.12 וחוזר 27–30.12, כשאנחנו כבר בפריז. הכפר עצמו שווה ביקור.", hours: { "25.12": "סגור", "26.12": "סגור" } },
    { score: 0, site: "https://www.noel-colmar.com/fr/ribeauville-riquewihr", site2: "https://www.kaysersberg.com/visiter/noel-dans-la-vallee-de-kaysersberg/", map: "Riquewihr, France", city: "colmar", name: "Riquewihr ו-Kaysersberg", img: "riquewihr", why: "כפרי יין ציוריים ליד קולמר.", note: "השווקים הסתיימו ב-20.12. הכפרים עצמם עדיין שווים ביקור.", hours: { "25.12": "סגור", "26.12": "סגור" } },

    // פריז: 27.12 יום ראשון, 28.12 יום שני
    { score: 3, site: "https://www.paris.fr/evenements/edition-2026-de-la-magie-de-noel-des-tuileries-127134", map: "Jardin des Tuileries, Paris", city: "paris", name: "La Magie de Noël, Tuileries", img: "tuileries", note: "כל יום 11:00–23:45 לפי paris.fr.", why: "הגדול במרכז העיר, בין הלובר ל-Concorde: דוכנים, מתקנים, גלגל ענק והחלקה על הקרח.", hours: { "27.12": "11:00–23:45", "28.12": "11:00–23:45" } },
    { score: 3, site: "https://xmaschampselysees.com/", map: "Rond-Point des Champs-Élysées, Paris", city: "paris", name: "Champs-Élysées", img: "champs", why: "חוזר השנה אחרי עשר שנים: כמאתיים בקתות בגנים שבתחתית השדרה, בין Concorde ל-Rond-Point.", hours: { "27.12": "10:00–23:00", "28.12": "10:00–22:00" } },
    { score: 2, site: "https://www.marche-de-noel-paris-notre-dame.fr/", map: "Square René Viviani, Paris", city: "paris", name: "Notre-Dame, Square René-Viviani", img: "notredame", why: "שוק אומנים קטן מול הקתדרלה, רק תוצרת צרפתית. הכי טוב למתנות.", note: "27.12 הוא היום האחרון.", hours: { "27.12": "10:00–21:00", "28.12": "סגור" } },
    { score: 2, site: "https://www.paris.fr/evenements/venez-visiter-le-village-de-noel-sur-le-parvis-de-l-hotel-de-ville-127485", map: "Parvis de l'Hôtel de Ville, Paris", city: "paris", name: "כפר חג המולד, Hôtel de Ville", img: "seine", why: "כפר חג המולד ברחבה מול בניין העירייה, במרכז, קרוב ל-Marais ולנוטרדאם.", hours: { "27.12": "11:00–21:00", "28.12": "11:00–21:00" } },
    { score: 2, site: "https://xmasparisladefense.com/marche-de-noel-de-la-defense/infos-pratiques/", map: "Parvis de La Défense", city: "paris", name: "La Défense", img: "ladefense", why: "הגדול באזור פריז, מעל שלוש מאות בקתות ומשטח החלקה. מחוץ למרכז, כעשרים דקות במטרו 1.", hours: { "27.12": "11:00–21:30", "28.12": "11:00–21:00" } },
    { score: 1, map: "Église Saint-Germain-des-Prés, Paris", city: "paris", name: "Saint-Germain-des-Prés", img: "stgermain", why: "קטן ואלגנטי, סביב הכנסייה. משתלב טוב עם ערב ברובע.", hours: { "27.12": "לא פורסם", "28.12": "לא פורסם" }, unverified: "שעות. התאריכים (עד 6.1) עוד זמניים לפי המארגן" },
    { score: 1, map: "Quai Jacques-Chirac, Paris", city: "paris", name: "השוק ליד מגדל אייפל", img: "paris", why: "שוק ב-Quai Jacques-Chirac, למרגלות מגדל אייפל. 5.12–3.1 (תאריכים זמניים).", hours: { "27.12": "לא פורסם", "28.12": "לא פורסם" }, unverified: "שעות, לא פורסמו עדיין" },
    { score: 1, map: "Jardins du Trocadéro, Paris", city: "paris", name: "Trocadéro, כפר החורף", img: "paris", why: "משטח החלקה ודוכנים מול מגדל אייפל.", hours: { "27.12": "לא פורסם", "28.12": "לא פורסם" }, note: "החלקה 5.12–10.1 לפי paris.fr. סגירה ב-22:00 לפי כל המקורות.", unverified: "שעת הפתיחה: 10:00 או 11:00, מקורות סותרים" },
    { score: 1, map: "Parc de la Villette, Paris", city: "paris", name: "כפר חג המולד, La Villette", img: "paris", why: "בצפון-מזרח העיר, רחוק מהמסלול שלנו.", site: "https://www.lavillette.com/manifestations/le-village-de-noel-de-la-villette/", note: "27.12 הוא היום האחרון.", hours: { "27.12": "10:00–22:00", "28.12": "סגור" } }
  ],

  // מה לארוז. bag: "back" = תיק גב (עולה איתנו למטוס), "case" = מזוודה
  packing: [
    { cat: "מסמכים וכסף", icon: "🛂", items: [
      { t: "דרכונים בתוקף", bag: "back" },
      { t: "כרטיסי טיסה / אפליקציית אל על", bag: "back" },
      { t: "כרטיסי הרכבות (TGV) באפליקציה או מודפסים", bag: "back" },
      { t: "אישורי הזמנה של המלונות", bag: "back" },
      { t: "ביטוח נסיעות", bag: "back" },
      { t: "כרטיסי אשראי (שניים, לא באותו מקום)", bag: "back" },
      { t: "קצת מזומן ביורו לדוכנים", bag: "back" },
      { t: "צילום דרכון בטלפון ובמייל", bag: "back" }
    ]},
    { cat: "אלקטרוניקה", icon: "🔌", items: [
      { t: "טלפונים ומטענים", bag: "back" },
      { t: "סוללה ניידת (רק בתיק היד, אסור במזוודה)", bag: "back" },
      { t: "כבלים", bag: "back" },
      { t: "מתאם לשקע צרפתי (לתקע ישראלי של 3 פינים)", bag: "case" },
      { t: "אוזניות", bag: "back" },
      { t: "חבילת גלישה / eSIM לאירופה", bag: "back" }
    ]},
    { cat: "ביגוד חם", icon: "🧥", items: [
      { t: "מעיל חם ועמיד לגשם (ללבוש בטיסה)", bag: "back" },
      { t: "שכבה תרמית (חולצה ומכנס)", bag: "case" },
      { t: "סוודרים / פליז", bag: "case" },
      { t: "מכנסיים", bag: "case" },
      { t: "חולצות", bag: "case" },
      { t: "גרביים חמות", bag: "case" },
      { t: "תחתונים", bag: "case" },
      { t: "פיג'מה", bag: "case" },
      { t: "בגד אחד יפה לארוחת החג ב-24.12", bag: "case" }
    ]},
    { cat: "נעליים ואביזרי חורף", icon: "🧤", items: [
      { t: "נעליים עמידות למים שלא מחליקות (ללבוש בטיסה)", bag: "back" },
      { t: "זוג נעליים נוסף", bag: "case" },
      { t: "כפפות", bag: "back" },
      { t: "כובע", bag: "back" },
      { t: "צעיף", bag: "back" },
      { t: "מטרייה מתקפלת", bag: "back" },
      { t: "מחממי ידיים", bag: "case" }
    ]},
    { cat: "טואלטיקה ותרופות", icon: "🧴", items: [
      { t: "תרופות קבועות (בתיק היד)", bag: "back" },
      { t: "משככי כאבים", bag: "back" },
      { t: "נוזלים עד 100 מ\"ל בשקית שקופה", bag: "back" },
      { t: "מברשות ומשחת שיניים", bag: "case" },
      { t: "שמפו ומרכך", bag: "case" },
      { t: "דאודורנט", bag: "case" },
      { t: "קרם לחות ושפתון לחות (קר ויבש)", bag: "back" },
      { t: "איפור", bag: "case" },
      { t: "מגבונים וג'ל לחיטוי ידיים", bag: "back" }
    ]},
    { cat: "לטיסה ולדרך", icon: "✈️", items: [
      { t: "בקבוק מים ריק (למלא אחרי הבידוק)", bag: "back" },
      { t: "חטיפים", bag: "back" },
      { t: "כרית צוואר", bag: "back" },
      { t: "עט (לטפסים)", bag: "back" },
      { t: "תיק קטן לסיבובים בשווקים", bag: "case" },
      { t: "שקית מתקפלת לקניות ולמתנות", bag: "case" },
      { t: "מקום פנוי במזוודה למתנות מהשווקים", bag: "case" }
    ]}
  ],

  // kind: avg = ממוצע רב-שנתי (לא תחזית), forecast = תחזית
  weather: [
    { date: "23.12", city: "strasbourg", hi: 5, lo: 0, cond: "לרוב מעונן, גשם קל אפשרי", light: "08:20–16:40", kind: "avg", rain: 35 },
    { date: "24.12", city: "strasbourg", hi: 8, lo: 3, cond: "גשם לסירוגין. סוג המשקעים עוד לא ודאי", light: "08:20–16:37", kind: "forecast", rain: 62, updated: "12.12",
      caveat: "תחזית ראשונית לטווח ארוך, נבדקה ב-12.12. לבדוק שוב ב-22.12.",
      wear: ["נעליים עמידות למים שלא מחליקות", "מעיל חם ועמיד לגשם", "שכבה תרמית", "כפפות, כובע וצעיף", "מטרייה מתקפלת", "מחממי ידיים"],
      rainplan: ["לקצר: Marché OFF, העצירות הקטנות וזמן הצילום", "להוסיף הפסקה בבית קפה", "לא לוותר על: Petite France, הקתדרלה, השווקים המרכזיים ושני מופעי האור"] },
    { date: "25.12", city: "colmar", hi: 5, lo: -1, cond: "לרוב מעונן, גשם קל אפשרי", light: "08:20–16:40", kind: "avg", rain: 30 },
    { date: "26.12", city: "colmar", hi: 5, lo: -1, cond: "לרוב מעונן, גשם קל אפשרי", light: "08:20–16:40", kind: "avg", rain: 30 },
    { date: "27.12", city: "paris", hi: 8, lo: 3, cond: "לרוב מעונן, גשם קל אפשרי", light: "08:45–17:00", kind: "avg", rain: 35 },
    { date: "28.12", city: "paris", hi: 8, lo: 3, cond: "לרוב מעונן, גשם קל אפשרי", light: "08:45–17:00", kind: "avg", rain: 35 },
    { date: "29.12", city: "paris", hi: 8, lo: 3, cond: "לרוב מעונן, גשם קל אפשרי", light: "08:45–17:00", kind: "avg", rain: 35 }
  ],

  // מדריך: מהיציאה בשדה CDG לרכבת RER B (מקורות בסוף)
  guides: {
    cdg: {
      title: "איך מגיעים מהשדה לרכבת RER B",
      intro: "לפי עמוד הטרמינלים של אל על ושל Paris Aéroport, אל על פועלת מטרמינל 2B ב-CDG (דלפקים 1–8).",
      unverified: "העמודים הרשמיים נקראו רק דרך תוצאות חיפוש. לוודא בכרטיס העלייה",
      steps: [
        { img: "step-2b", title: "1. אחרי הנחיתה: ביקורת דרכונים ומזוודות",
          text: "עוקבים אחרי השלטים Bagages – Sortie / Baggage – Exit. הטיסה מחוץ לשנגן, אז עוברים ביקורת דרכונים ומכס. האולמות 2B ו-2D חולקים את אזור איסוף המזוודות." },
        { img: "step-signs", title: "2. הולכים לתחנת הרכבת בתוך טרמינל 2",
          text: "מחפשים את השלטים Paris par train / RER B. התחנה נקראת Aéroport Charles de Gaulle 2 – TGV, והיא נמצאת בתוך טרמינל 2, בין 2C ל-2E. כ-10 דקות הליכה מ-2B." },
        { img: "step-navigo", title: "3. קונים כרטיס",
          text: "הכרטיס נקרא Paris Région–Aéroports. מחיר מ-1.1.2026: 14 € לאדם. הכרטיסים דיגיטליים: טוענים אותם על כרטיס Navigo Easy (2 €) במכונות או בקופה בתחנה, או קונים מראש באפליקציה של Île-de-France Mobilités כדי לחסוך תור.",
          warn: "כרטיס מטרו רגיל לא תקף לתחנות השדה ועלול לגרור קנס." },
        { img: "step-station", title: "4. עולים לרכבת RER B לכיוון פריז",
          text: "כל רכבות ה-RER B עוצרות ב-Gare du Nord, התחנה הראשונה בפריז. רכבת כל 6–15 דקות. חלק מהרכבות מהירות וחלק עוצרות בכל תחנה: בכל מקרה זה כ-35 דקות." },
        { img: "step-rerb", title: "5. בנסיעה",
          text: "לשמור על התיקים ולהיות ערניים לכייסים. מזוודות גדולות: לעמוד ליד הדלתות.",
          warn: "לבדוק לפני הנסיעה אם יש עבודות על הקו (בדרך כלל בערבים ובסופי שבוע)." },
        { img: "step-gdn", title: "6. ב-Gare du Nord: הליכה ל-Gare de l'Est",
          text: "רציפי ה-RER B נמצאים בקומה 3-. עולים ויוצאים מהתחנה, ומשם כ-10 דקות הליכה ל-Gare de l'Est. חלופה: מטרו קו 4 לכיוון Bagneux–Lucie Aubrac." }
      ],
      alt: "אם הנחיתה בטרמינל 1: לוקחים את רכבת ה-CDGVAL החינמית (כ-8 דקות) לתחנת Aéroport Charles de Gaulle 1, ליד טרמינל 3 / Roissypôle, ומשם RER B.",
      sources: [
        { name: "cdgfacile: RER B", url: "https://cdgfacile.com/en/getting-there/rer-b/" },
        { name: "cdgfacile: טרמינלים 2B ו-2D", url: "https://cdgfacile.com/en/terminal-4/" },
        { name: "cdgfacile: כרטיסים ומחירים", url: "https://cdgfacile.com/?p=100792" },
        { name: "cdgfacile: Gare de l'Est", url: "https://cdgfacile.com/en/getting-there/gare-de-lest/" }
      ]
    }
  },

  // מסעדות (מתוך התכנון; שעות שלא אומתו מסומנות)
  restaurants: [
    { site: "https://www.binchstub.fr/", city: "strasbourg", name: "La Binchstub", type: "טארט פלמבה", addr: "6 Rue du Tonnelet Rouge, Strasbourg", img: "tarte-binchstub",
      when: "23.12, ארוחת ערב 20:30", status: "idea",
      note: "באתר כתוב: פתוח כל יום בצהריים ובערב מ-18:30. באתר יש כפתור הזמנה (Zenchef), כדאי לנסות להזמין. אם אין מקום: להגיע מוקדם או לחכות בתור.", hours: "כל יום צהריים, ערב מ-18:30 (לפי האתר)" },
    { site: "https://www.lebistrotdescocottes.fr/", city: "strasbourg", name: "Le Bistrot des Cocottes", type: "ארוחת חג", addr: "5 Rue du Saumon, Strasbourg", img: "faisan",
      when: "24.12, 19:15–21:00", status: "tobook", tel: "+33367070938", link: "https://www.lebistrotdescocottes.fr/en/menus/",
      note: "להזמין שולחן לשניים ל-19:15, טלפון 03 67 07 09 38 או דרך האתר. לפי האתר, הזמנה לערב 24.12 דורשת ערבות בכרטיס אשראי. ב-TheFork הופיע \"אין זמינות כרגע\", אז כדאי להתקשר.",
      hours: "ימים רגילים: שלישי עד שבת 11:30–14:00 ו-19:00–22:00. ב-24.12 ארוחת חג בהזמנה בלבד.",
      unverified: "שעת ההושבה ב-24.12 (לא כתובה באתר, אולי מופיעה רק במערכת ההזמנות)",
      menuTitle: "תפריט חג (Menu de Noël), 89 € לאדם, נבדק באתר ב-13.12",
      menu: ["מנה ראשונה: אופרה של כבד אווז עם קונפי תאנים", "מנה שנייה: גרבלקס סלמון, צ'יפס אורז תפוח, אבוקדו, וואסאבי", "עיקרית: תרנגול מפוטם (chapon) ממולא פטריות יער, פירה כמהין", "גבינות", "קינוח: קפה או תה גורמה מיוחד לחג"] },
    { site: "https://lafignette.com/", map: "La Fignette, 5 Rue de la Vignette, Strasbourg", city: "strasbourg", name: "La Fignette", type: "ארוחת צהריים", img: "spatzle",
      note: "שני סניפים לפי האתר: Petite France, 5 Rue de la Vignette (03 88 32 91 82), ו-15 Rue du Vieux-Marché-aux-Vins (06 89 09 32 73).",
      when: "24.12, 12:35–13:35, סניף Petite France", status: "plan", hours: "סניף Petite France: כל יום 11:30–23:00 (לפי האתר, עודכן 13.12)",
      order: ["Schnitzel – €22", "או Spätzle crème champignons – €17.50", "Tarte Flambée Gratinée – רק אם אפשר להוריד את החזיר"],
      unverified: "אין הודעה מיוחדת על 24.12" },
    { site: "https://www.fromagerie-tourrette.com/le-restaurant-la-cloche-a-fromage/", map: "La Cloche à Fromage, 27 Rue des Tonneliers, Strasbourg", city: "strasbourg", name: "La Cloche à Fromage", type: "חלופה לצהריים", img: "raclette", addr: "27 Rue des Tonneliers, Strasbourg", tel: "+33388231319",
      when: "24.12, צהריים (חלופה ל-La Fignette)", status: "idea",
      note: "האתר לא נטען. ב-PagesJaunes מופיעים רק שני ושלישי 12:00–13:30 ו-19:00–21:30. הופיעה ברשימת המסעדות הפתוחות בחגים של 2024. כדאי להתקשר: 03 88 23 13 19.",
      unverified: "שעות ושפתוח ב-24.12" },
    { site: "https://noel.strasbourg.eu/", city: "strasbourg", name: "Terrasse Rohan, שוק האוכל", type: "דוכני אוכל", addr: "Place du Marché-aux-Poissons, Strasbourg", img: "rohan",
      when: "24.12, 16:15–16:40 (נשנוש של אחר הצהריים)", status: "plan", link: "https://noel.strasbourg.eu/",
      note: "שוק האוכל על גדת הנהר ליד ארמון Rohan. תקציב: 20–35 € לאדם.",
      hours: "24.12: 11:30–18:00 לפי התוכנית הרשמית של העירייה, ואז סגירה סופית. השם הרשמי ב-2026: Le quai des saveurs et des savoir-faire." },
    { site: "https://www.letirebouchon.fr/", city: "strasbourg", name: "Le Tire-Bouchon", type: "ויינשטוב", addr: "5 Rue des Tailleurs de Pierre, Strasbourg", img: "cathedral",
      status: "idea", note: "ויינשטוב ליד הקתדרלה, בלי הזמנות בתקופת השוק.", hours: "כל יום 11:30–22:00" },
    { city: "colmar", name: "ארוחת ערב 25.12", type: "עוד לא נבחרה מסעדה", img: "colmar-noel", slot: true,
      when: "25.12, 19:30", status: "tobook",
      note: "ב-25.12 חלק גדול מהמסעדות סגור, להזמין מקום מראש. לשכת התיירות פרסמה רשימת מסעדות שפתוחות בחג (עודכנה 9.12), ראו בחלק ב'. חלופה: השוק הגורמה פתוח עד 22:00.", link: "https://www.noel-colmar.com/images/2026/Liste-restaurants_noel_2026_Colmar.pdf", linkLabel: "הרשימה הרשמית ←" },
    { site: "https://wistub-brenner.fr/", city: "colmar", name: "Wistub Brenner", type: "ויינשטוב", addr: "1 Rue Turenne, Colmar", img: "colmar",
      status: "idea",
      note: "סגור ב-24, 25 ו-26.12 (צהריים וערב) לפי רשימת לשכת התיירות. לא מתאים לטיול הזה.",
      hours: "לפי האתר: כל יום 12:00–14:00, תפריט אחר הצהריים עד 15:45, ערב 19:00–22:00.", link: "https://www.noel-colmar.com/images/2026/Liste-restaurants_noel_2026_Colmar.pdf", linkLabel: "הרשימה הרשמית ←" },
    { site: "https://www.noel-colmar.com", map: "Plateau sportif de la Montagne Verte, Colmar", city: "colmar", name: "Marché gourmand", type: "דוכני שפים מקומיים", img: "colmar-nuit",
      when: "חלופה ל-25.12 בערב, צהריים 26.12", status: "idea",
      addr: "2 Rue de la Montagne Verte, Colmar",
      note: "דוכני אוכל של שפים מקומיים. היחיד שפתוח בערב, וממשיך עד 3.1.", hours: "כל יום 11:00–22:00 (גם 25 ו-26.12), ב-31.12 עד 17:00." },
    { site: "https://www.angelina-paris.fr/", city: "paris", name: "Angelina", type: "שוקו חם", addr: "226 Rue de Rivoli, Paris", img: "angelina",
      when: "28.12, 13:00", status: "idea", hours: "שני עד חמישי: 08:00–19:00" },
    { site: "https://www.bouillon-chartier.com/", city: "paris", name: "Bouillon Chartier", type: "ביסטרו קלאסי", addr: "7 Rue du Faubourg Montmartre, Paris", img: "chartier",
      when: "27.12, ארוחת ערב (רעיון)", status: "idea", note: "קלאסי וזול, בלי הזמנות.", hours: "כל יום 11:30–24:00" },
    { city: "paris", name: "ארוחת ערב ראשונה בפריז", type: "עוד לא נבחרה מסעדה", img: "opera", slot: true, when: "27.12, 20:30", status: "idea" },
    { city: "paris", name: "ארוחת ערב אחרונה", type: "עוד לא נבחרה מסעדה", img: "seine", slot: true, when: "28.12, 20:30", status: "tobook", note: "להזמין מקום." }
  ],

  // חלק ב' בטאב המסעדות: מחקר מ-13.12. דירוגים ושעות כפי שהופיעו במקור. מה שלא צוין מסומן
  recs: [
    // שטרסבורג
    { city: "strasbourg", name: "Maison Kammerzell", type: "בראסרי אלזסית", area: "מול הקתדרלה", addr: "16 Place de la Cathédrale, Strasbourg", site: "https://www.maison-kammerzell.com",
      rating: "Gault&Millau: Selected · Google 4.3 (16,429 ביקורות)", price: "עיקריות 20.95–29.90 €",
      open: "לפי האתר כל יום 08:00–22:00. ב-24.12 בערב תפריט חג (נשארו רק שולחנות ל-4–5 ב-18:30); אין הודעה על צהריים 24.12", book: "מומלץ להזמין",
      why: "בית מ-1427 מול הקתדרלה, \"הבראסרי היפה באלזס\" לפי Gault&Millau. תיירותי.",
      order: "שוקרוט שלושה דגים 29.90 €, שוקרוט סלמון 27.80 €, Coq au Riesling 25.50 €" },
    { city: "strasbourg", name: "Chez Yvonne (S'Burjerstuewel)", type: "ויינשטוב אלזסי", area: "ליד הקתדרלה", addr: "10 Rue du Sanglier, Strasbourg", site: "https://www.restaurant-chez-yvonne.net",
      rating: "Michelin Bib Gourmand · Google 4.3 (3,668 ביקורות)", price: "עיקריות 24.30–26.50 €",
      open: "לפי האתר כל יום 11:45–14:15, 18:00–22:30. ב-24.12 בערב תפריט חג (18:30 או 21:30, תשלום מראש; נשארו שולחנות לשניים ב-18:30); אין הודעה על צהריים 24.12", book: "הזמנה באתר",
      why: "\"מוסד\" ויינשטוב תוסס לפי מישלן.",
      order: "Sandre au Riesling 26.50 €, תרנגול צעיר עם שפצלה 24.30 €, בקר בפינו נואר 25.30 €" },
    { city: "strasbourg", name: "Au Coin des Pucelles", type: "אלזסי מסורתי", area: "ליד הקתדרלה", addr: "12 Rue des Pucelles, Strasbourg", site: "https://www.aucoindespucelles.com",
      rating: "Michelin Bib Gourmand (חדש ב-2026) · Google 4.5 (424 ביקורות)", price: "€€ לפי מישלן",
      open: "שלישי עד שבת 12:00–14:00, 19:00–22:00. 23–24.12 לא צוין", book: "הזמנה באתר",
      why: "ביסטרו מ-1947, אווירה חמה והמלצות יין טובות לפי מישלן.",
      order: "Sandre בחמאה חומה" },
    { city: "strasbourg", name: "Au Crocodile", type: "צרפתי מודרני, כוכב מישלן", area: "ליד Place Kléber", addr: "10 Rue de l'Outre, Strasbourg", site: "https://www.au-crocodile.com", tel: "+33388321302",
      rating: "כוכב מישלן אחד · Google 4.7 (1,361 ביקורות)", price: "תפריטים 112 / 142 / 172 €, בלי שתייה. תפריט הצהריים הזול לא מוגש בתקופת השוק",
      open: "לפי האתר: צהריים חמישי עד שבת, ערב שלישי עד שבת, כלומר פתוח ב-23.12 בערב וב-24.12 בצהריים. אין הודעה מיוחדת לחג", book: "חובה להזמין",
      why: "הכי מדורגת בעיר מבין אלה שפתוחות בימים שלנו. בית היסטורי, השף Romain Brillat.",
      order: "Rouget 56 €, חצי לובסטר 62 €, בקר 54 €, סקלופס 42 €" },
    { city: "strasbourg", name: "La Vieille Enseigne", type: "ויינשטוב אלזסי", area: "ליד Place Gutenberg", addr: "9 Rue des Tonneliers, Strasbourg", site: "https://lavieilleenseigne.com", tel: "+33388759511",
      rating: "ברשימת מישלן ובמדריך הוויינשטובים הטובים שלו · Google 4.6 (462 ביקורות)", price: "€€ לפי מישלן",
      open: "כל יום חוץ משלישי 12:00–14:00, 19:00–22:00. 23–24.12 לא צוין", book: "הזמנה באתר או בטלפון",
      why: "עץ מגולף, הדפסים של Tomi Ungerer וכ-400 יינות.", order: "Sandre על שוקרוט ברוטב ריסלינג 29 €, Bouchée à la reine 27 € (צמחונית 26 €), Ris de veau עם מורל 39 €. התוספת pommes sautées aux lardons היא עם בייקון, לבקש שפצלה או סלט. Cordon bleu בדרך כלל עם נקניק חזיר, לשאול" },
    { city: "strasbourg", name: "Maison des Tanneurs", type: "אלזסי", area: "Petite France, הכי קרוב למלון", addr: "42 Rue du Bain-aux-Plantes, Strasbourg", site: "https://maison-des-tanneurs.com",
      rating: "Gault&Millau 2025: Selected · Google 4.4 (1,511 ביקורות)",
      open: "שלישי עד שבת 12:00–14:00, 19:00–22:00. 23–24.12 לא צוין", book: "בטלפון 03 88 32 79 70",
      price: "עיקריות 25.90–32.50 € (לפי תפריט לא מתוארך באתר)",
      why: "בית עץ מ-1572 על המים.", order: "פנינית עם פלפל ירוק על שוקרוט 28.60 €, שוקרוט דגים 32.50 €, חזה ברווז בדבש ותבלינים 29.80 €", unverified: "התפריט באתר לא מתוארך, המחירים אולי ישנים" },
    { city: "strasbourg", name: "Au Pont Corbeau", type: "ויינשטוב אלזסי", area: "מעבר לנהר מהאי הגדול", addr: "21 Quai Saint-Nicolas, Strasbourg", site: "https://www.aupontcorbeau.fr",
      rating: "Michelin Bib Gourmand · Le Fooding · Google 4.4 (1,910 ביקורות)", price: "36–50 € לאדם לפי Le Fooding",
      open: "שני עד שישי 12:00–14:00, 19:00–22:00. 23–24.12 לא צוין", book: "בטלפון בלבד 03 88 35 60 68",
      why: "מהוויינשטובים הטובים בעיר לפי Le Fooding, שולחנות משותפים ויינות טבעיים.", unverified: "כמעט כל המנות שהוזכרו עם חזיר, לשאול מה יש בלי" },

    // קולמר
    { city: "colmar", name: "Bartholdi", type: "אלזסי", area: "העיר העתיקה", addr: "2 Rue des Boulangers, Colmar", site: "https://restaurant-bartholdi.fr/", tel: "+33389410774",
      rating: "חדש במישלן · Gault&Millau 12/20", price: "29 € לפי Gault&Millau",
      open: "לפי רשימת לשכת התיירות: 25.12 סגור, 26.12 פתוח צהריים וערב. בימים רגילים שישי עד שלישי 12:00–14:00, 19:00–21:00", book: "באתר או בטלפון",
      why: "מנות אלזסיות קלאסיות במחיר טוב.",
      order: "פורל במחבת ברוטב ריסלינג (לא להזמין roïgebrageldi, יש בו חזיר)" },
    { city: "colmar", name: "Bord'eau", type: "מודרני", area: "Petite Venise", addr: "17 Rue de la Poissonnerie, Colmar", site: "https://www.jean-yves-schillinger.com/", tel: "+33389215365",
      rating: "ברשימת מישלן · Gault&Millau 14/20", price: "54–65 € לפי Gault&Millau",
      open: "לפי רשימת לשכת התיירות: 25.12 סגור, 26.12 פתוח צהריים וערב. בימים רגילים רביעי עד שבת 12:00–13:30, 19:00–21:30", book: "בטלפון",
      why: "המסעדה הנגישה יותר של השף בעל שני כוכבי המישלן.",
      order: "קסולט שרימפס, Rouget עם רוי זעפרן" },
    { city: "colmar", name: "JY'S", type: "יצירתי, שני כוכבי מישלן", area: "ליד Champ-de-Mars", addr: "3 Allée du Champ-de-Mars, Colmar", site: "https://www.jean-yves-schillinger.com/",
      rating: "שני כוכבי מישלן · Gault&Millau 16/20", price: "94–275 € לפי Gault&Millau",
      open: "לפי רשימת לשכת התיירות: 25.12 סגור, 26.12 פתוח צהריים וערב. בימים רגילים שישי ושבת 12:00–13:30, 19:00–21:30", book: "חובה להזמין",
      why: "המסעדה הכי מדורגת בקולמר.",
      order: "לובסטר ברטוני" },
    { city: "colmar", name: "פתוחות ב-25.12 (רשימת לשכת התיירות)", type: "רשימה רשמית, עודכנה 9.12", area: "קולמר", site: "https://www.noel-colmar.com/images/2026/Liste-restaurants_noel_2026_Colmar.pdf",
      why: ["פתוחות בצהריים ובערב ב-25.12: L'Alsako (50 Grand Rue), Au Fer Rouge (52 Grand Rue), Chez Hansi (23 Rue des Marchands), Au Koifhus (2 Place de l'Ancienne Douane), Le Stam (1 Place des Dominicains), Brasserie le Schwendi (23-25 Grand Rue), Brasserie chez Jeanne (4 Place Jeanne d'Arc), Savanna Café (30 Rue Vauban), Le Mar's (26 Av. de la République)", "ליד המלון: Brasserie L'Auberge של Grand Hôtel Bristol (7 Place de la Gare)", "Ramloc (13 Rue du Chasseur): תפריט אחד בצהריים ובערב", "A l'Echevin (Hôtel Le Maréchal): לפי בקשה במייל", "רק צהריים: Brasserie l'Amandine, Café Rapp, Kitsuné & Tanuki"],
      unverified: "דירוגים ותפריטים של המסעדות ברשימה" },
    { city: "colmar", name: "La Maison Rouge", type: "אלזסי ומודרני", area: "העיר העתיקה", addr: "9 Rue des Écoles, Colmar", site: "https://www.restaurant-maisonrouge.com/fr", tel: "+33389235322",
      rating: "ברשימת מישלן · Gault&Millau 13/20", price: "€€ לפי מישלן",
      open: "לא מופיעה ברשימת לשכת התיירות. לפי האתר סגור רק ביום חמישי; לפי מישלן סגור רביעי וחמישי", book: "בטלפון",
      why: "שילוב של מטבח אזורי ומודרני.", order: "סלמון 20 €, ריזוטו פטריות 22 €, טרטר בקר 25 €, Bouchée à la reine (עגל ועוף) 26 €, אנטרקוט Angus 34 € (לא: Échine de cochon, שוקרוט, סלמון עם צ'וריסו)" },
    { city: "colmar", name: "Le Comptoir de Georges", type: "בראסרי אלזסית וסטייקים", area: "Petite Venise", addr: "1 Place des Six-Montagnes-Noires, Colmar", site: "https://www.le-comptoir-de-georges.fr",
      rating: "ברשימת מישלן", price: "עיקריות 29–46 €",
      open: "סגור ב-24, 25 ו-26.12 לפי רשימת לשכת התיירות", book: "טופס באתר, מאושר רק כשהמסעדה עונה",
      why: "בראסרי אלזסית ב-Petite Venise עם צהריים עד 16:00 בימים רגילים, אבל סגורה בימים שלנו.",
      order: "טרטר בקר, בקר בפינו נואר, פנינית עם מורל, סלט ברווז, טטאקי סלמון" },
    { city: "colmar", name: "Brasserie Historique (Maison des Têtes)", type: "בראסרי", area: "העיר העתיקה", addr: "19 Rue des Têtes, Colmar", site: "https://www.maisondestetes.com/fr/brasserie-historique.html",
      rating: "Gault&Millau 13.5/20", price: "29–88 € לפי Gault&Millau",
      open: "סגור ב-25 וב-26.12 לפי רשימת לשכת התיירות (ב-24.12 ערב רק לאורחי המלון)", book: "הזמנה באתר",
      why: "המטבח של Girardin (כוכב מישלן) במחירי בראסרי.",
      order: "קנל פייק ברוטב ריסלינג, חזה עוף עם סרטני נהר" },
    { city: "colmar", name: "Le Quai 21", type: "ביסטרונומי", area: "Petite Venise", addr: "15 Quai de la Poissonnerie, Colmar", site: "https://www.restaurant-quai21.fr/",
      rating: "ברשימת מישלן · Gault&Millau 13.5/20", price: "31–65 € לפי Gault&Millau",
      open: "סגור ב-24, 25 ו-26.12 לפי רשימת לשכת התיירות. בימים רגילים שלישי עד שבת 12:00–14:45, 19:00–23:30", book: "להזמין ישירות",
      why: "שולחן על המים מול השוק המקורה.", order: "Lieu jaune 37 €, אנטרקוט עגל 36 €, טלה 36 €, גמבס 25 € (לא: Saint-Jacques עם קרם צ'וריסו)" },
    { city: "colmar", name: "Restaurant Girardin", type: "יצירתי, כוכב מישלן", area: "העיר העתיקה", addr: "19 Rue des Têtes, Colmar", site: "https://www.maisondestetes.com/fr/restaurant-girardin.html",
      rating: "כוכב מישלן אחד · Gault&Millau 15.5/20", price: "תפריטים 135 / 155 €",
      open: "סגור ב-25 וב-26.12 לפי רשימת לשכת התיירות", book: "חובה להזמין, 18 מקומות בלבד",
      why: "תפריט טעימות בבית היסטורי. מתאים לארוחת חג ב-25.12, אם פתוח.",
      order: "פורל \"בשלוש מערכות\", יונה עם כרוב" },

    // פריז
    { city: "paris", name: "Le Bon Georges", type: "ביסטרו צרפתי קלאסי", area: "Opéra, ליד המלון", addr: "45 Rue Saint-Georges, 75009 Paris", site: "https://www.lebongeorges.paris/",
      rating: "Paris by Mouth: שלושה כוכבים · Pudlowski: coup de cœur", price: "בערך 65–105 € לפי Pudlowski",
      open: "כל השבוע 12:00–14:30, 19:00–22:30: פתוח ב-27 וב-28.12", book: "הזמנה באתר",
      why: "הכי מתאים לארוחת ערב ב-20:30 ליד המלון.",
      order: "בקר Polmard, ברווז בר, Rouget" },
    { city: "paris", name: "Allard", type: "ביסטרו מסורתי (מ-1932)", area: "Saint-Germain, ליד נוטרדאם", addr: "41 Rue Saint-André-des-Arts, 75006 Paris", site: "https://www.restaurant-allard.fr", tel: "+33143264823",
      rating: "Michelin: Inspectors' favorite", price: "בלנקט 46 €",
      open: "לפי האתר כל יום 12:00–14:00, 19:00–22:00: פתוח ב-27 וב-28.12", book: "הזמנה ב-Zenchef או בטלפון",
      why: "קלאסיקה פריזאית. מתאים מאוד לארוחת ערב ביום ראשון.",
      order: "ברווזון Challans צלוי עם זיתים" },
    { city: "paris", name: "Semilla", type: "צרפתי מודרני", area: "Saint-Germain", addr: "54 Rue de Seine, 75006 Paris", site: "https://www.semillaparis.com/",
      rating: "ברשימת מישלן: \"בישול וירטואוזי\"", price: "2 מנות 45 €, 3 מנות 55 €, טעימות 80 €",
      open: "ערב כל יום 19:00–22:30; צהריים רק בסופ\"ש 12:30–14:30: ב-27.12 צהריים וערב, ב-28.12 רק ערב", book: "הזמנה ב-Zenchef",
      why: "תפריט עשיר בירקות, קל לוותר על חזיר." },
    { city: "paris", name: "Le Comptoir du Relais", type: "ביסטרונומיה", area: "Odéon", addr: "9 Carrefour de l'Odéon, 75006 Paris", site: "https://www.hotel-paris-relais-saint-germain.com/restaurant-le-comptoir",
      rating: "ברשימת מישלן ובכתבת Saint-Germain שלו",
      open: "לפי מישלן כל יום 12:00–23:00: פתוח ב-27 וב-28.12", book: "בלי הזמנות",
      why: "ביסטרו קלאסי כל היום, נוח אחרי הבוקר ברובע הלטיני.",
      order: "מרק בצל או הייק (לא רגלי חזיר)" },
    { city: "paris", name: "Loulou", type: "איטלקי וים-תיכוני", area: "Tuileries", addr: "107 Rue de Rivoli, 75001 Paris", site: "https://www.loulou-paris.com",
      rating: "ברשימת מישלן וברשימת המסעדות הטרנדיות שלו",
      open: "צהריים כל יום 12:00–16:00, ערב ראשון עד רביעי 19:00–23:00: פתוח ב-27 וב-28.12 (סגור 24–25.12)", book: "ההזמנות נפתחות שבועיים מראש, כלומר בערך עכשיו",
      why: "צהריים ב-28.12 בתוך גני Tuileries.",
      order: "פיקטה עגל, תמנון" },
    { city: "paris", name: "Drouant", type: "צרפתי מסורתי", area: "ליד Opéra", addr: "16-18 Place Gaillon, 75002 Paris", site: "https://www.drouant.com", tel: "+33142651516",
      rating: "ברשימת מישלן", 
      open: "לפי מישלן שני עד חמישי 08:00–22:30, שישי עד ראשון 12:00–22:30: פתוח בשני הימים", book: "TheFork או בטלפון",
      why: "הבית ההיסטורי של פרס גונקור. מתאים לצהריים ב-28.12 לפני Galeries Lafayette.",
      order: "סול מונייר, טרטר, וול-או-וון" },
    { city: "paris", name: "Brasserie des Prés", type: "בראסרי קלאסית במחיר נוח", area: "Saint-Germain", addr: "6 Cour du Commerce Saint-André, 75006 Paris", site: "https://lanouvellegarde.com/en/brasserie-des-pres/",
      rating: "Paris by Mouth: אולי מרק הבצל הכי טוב", price: "30–45 € לפי Pudlowski (2023)",
      open: "כל יום 12:00–24:00: פתוח בשני הימים", book: "SevenRooms, הרבה שולחנות בלי הזמנה",
      why: "הכי זולה ברשימה, יש גם אפשרויות צמחוניות. מספר הבית לפי The Infatuation ו-Paris by Mouth (האתר כותב רק Cour du Commerce)." },
    { city: "paris", name: "Le Relais de l'Entrecôte", type: "סטייק פריט (תפריט אחד)", area: "Saint-Germain (וגם סניף ליד Champs-Élysées)", addr: "20 Rue Saint-Benoît, 75006 Paris", site: "https://www.relaisdelentrecote.com/en",
      open: "שני עד שישי 12:00–14:30, 18:30–23:00; סופ\"ש 12:00–15:00, 18:30–23:00: פתוח בשני הימים",
      book: "לא מקבלים הזמנות (לפי Paris by Mouth)", tel: "+33145491600",
      why: "בלי חזיר מטבעו: סלט אגוזים ואנטרקוט עם צ'יפס. סניף נוסף: 15 Rue Marbeuf, ליד Champs-Élysées.", unverified: "דירוג: לא נמצא במישלן או במדריכים" },
    { city: "paris", name: "Le Mermoz", type: "ניאו-ביסטרו", area: "ליד Champs-Élysées", addr: "16 Rue Jean-Mermoz, 75008 Paris", site: "https://www.lemermozparis.fr/",
      rating: "ברשימת מישלן: \"ניאו-ביסטרו ידידותי\"",
      open: "שני עד שישי 12:15–14:00, 19:15–22:00: סגור ב-27.12, פתוח ב-28.12", book: "Zenchef או 01 45 63 65 26",
      why: "צהריים ב-28.12 ביום של Champs-Élysées." }
  ],

  // צהריים וערב בכל יום: איפה אוכלים ומה להזמין
  meals: {
    d23: {
      lunch: { at: "13:30", img: "gare-est", where: "על הדרך: לקנות משהו ולקחת", status: "plan", note: "יום של טיסה (נחיתה 13:00) ורכבת ב-15:55, אז אוכלים משהו קטן בדרך מהשדה או ב-Gare de l'Est." },
      dinner: { site: "https://www.binchstub.fr/", map: "La Binchstub, 6 Rue du Tonnelet Rouge, Strasbourg", at: "20:30", img: "tarte-binchstub", where: "La Binchstub", time: "20:30", status: "idea", order: ["טארט פלמבה"],
        note: "6 Rue du Tonnelet Rouge. פתוח כל יום, ערב מ-18:30 לפי האתר. כדאי לנסות להזמין דרך האתר; אם אין מקום, להגיע מוקדם או לחכות בתור." }
    },
    d24: {
      lunch: { site: "https://lafignette.com/", map: "La Fignette, 5 Rue de la Vignette, Strasbourg", at: "12:35", time: "12:35–13:35", tel: "+33388329182", img: "spatzle", where: "La Fignette, סניף Petite France (5 Rue de la Vignette)", status: "plan",
        order: ["Schnitzel – €22", "או Spätzle crème champignons – €17.50", "Tarte Flambée Gratinée – רק אם אפשר להוריד את החזיר"],
        alt: "או La Cloche à Fromage", note: "פתוח כל יום 11:30–23:00 לפי אתר הסניף. אחרי הצהריים השווקים Saint-Thomas ו-Zix ממש ליד.", unverified: "אין הודעה מיוחדת על 24.12" },
      dinner: { site: "https://www.lebistrotdescocottes.fr/", map: "Le Bistrot des Cocottes, 5 Rue du Saumon, Strasbourg", at: "19:15", img: "faisan", where: "Le Bistrot des Cocottes", time: "19:15–21:00", status: "tobook", tel: "+33367070938",
        orderTitle: "תפריט חג (Menu de Noël), 89 € לאדם",
        order: ["אופרה של כבד אווז עם קונפי תאנים", "גרבלקס סלמון, צ'יפס אורז תפוח, אבוקדו, וואסאבי", "תרנגול מפוטם (chapon) ממולא פטריות יער, פירה כמהין", "גבינות", "קפה או תה גורמה מיוחד לחג"],
        note: "5 Rue du Saumon. עוד לא הוזמן: טל' 03 67 07 09 38, נדרשת ערבות בכרטיס אשראי." }
    },
    d25: {
      lunch: { at: "12:30", img: "colmar", where: "עוד לא נקבע", note: "השווקים פתוחים 10:00–20:00. בבוקר החג בתי קפה רבים סגורים." },
      dinner: { at: "19:30", img: "colmar-noel", where: "עוד לא נבחרה מסעדה", time: "19:30", status: "tobook",
        note: "ב-25.12 חלק גדול מהמסעדות סגור, להזמין מקום מראש. רשימת המסעדות הפתוחות בחג בטאב המסעדות.", alt: "חלופה: Marché gourmand, פתוח עד 22:00" }
    },
    d26: {
      lunch: { site: "https://www.noel-colmar.com", map: "Plateau sportif de la Montagne Verte, Colmar", at: "12:30", img: "colmar", where: "Marché gourmand", time: "12:30", status: "idea", note: "דוכני אוכל של שפים מקומיים, 11:00–22:00.",
        alt: "או Bartholdi / Bord'eau / JY'S: פתוחות ב-26.12 לפי רשימת לשכת התיירות (Wistub Brenner סגור)" },
      dinner: { site: "https://www.noel-colmar.com", map: "Plateau sportif de la Montagne Verte, Colmar", at: "17:30", img: "colmar-nuit", where: "ארוחה מוקדמת ב-Marché gourmand", time: "אחרי 17:00", status: "plan",
        note: "לפני איסוף המזוודות עד 19:00 והרכבת לפריז ב-19:44." }
    },
    d27: {
      lunch: { at: "13:00", img: "notredame", where: "עוד לא נקבע", note: "בבוקר: שוק נוטרדאם ב-11:00." },
      dinner: { at: "20:30", img: "opera", where: "עוד לא נבחרה מסעדה", time: "20:30", status: "idea", alt: "רעיון מהרשימה: Bouillon Chartier (בלי הזמנות)" }
    },
    d28: {
      lunch: { site: "https://www.angelina-paris.fr/", map: "Angelina, 226 Rue de Rivoli, Paris", at: "13:00", img: "angelina", where: "Angelina", time: "13:00", status: "idea", order: ["שוקו חם"], note: "226 Rue de Rivoli. שני עד חמישי: 08:00–19:00." },
      dinner: { at: "20:30", img: "seine", where: "עוד לא נבחרה מסעדה", time: "20:30", status: "tobook", note: "ארוחת הערב האחרונה. להזמין מקום." }
    },
    d29: {
      lunch: { at: "12:00", img: "flight", where: "עוד לא נקבע", note: "יציאה לשדה ב-07:30, טיסה ב-11:00." },
      dinner: { at: "18:00", where: "בארץ", note: "נחיתה בתל אביב ב-16:30." }
    }
  },

  streets: [
    { map: "Grand'Rue, Strasbourg", name: "Grand'Rue", img: "grandrue" },
    { map: "Rue du Maroquin, Strasbourg", name: "Rue du Maroquin", img: "maroquin" },
    { map: "Rue Mercière, Strasbourg", name: "Rue Mercière", img: "merciere" },
    { map: "Rue des Grandes Arcades, Strasbourg", name: "Rue des Grandes Arcades", img: "grandesarcades" },
    { map: "Rue des Orfèvres, Strasbourg", name: "Rue des Orfèvres", img: "orfevres" },
    { map: "Rue du Chaudron, Strasbourg", name: "Rue du Chaudron", img: "hero" }
  ],

  foods: [
    { id: "flammekueche", name: "Tarte Flambée / Flammekueche", he: "טארט פלמבה", img: "flammekueche" },
    { id: "raclette", name: "Raclette", he: "רקלט", img: "raclette" },
    { id: "spatzle", name: "Spätzle", he: "שפצלה", img: "spatzle" },
    { id: "bretzel", name: "Bretzel", he: "ברצל", img: "bretzel" },
    { id: "bredele", name: "Bredele", he: "עוגיות חג אלזסיות", img: "bredele" },
    { id: "vinblanc", name: "Vin Chaud Blanc", he: "יין חם לבן", img: "vinblanc" },
    { id: "vinrouge", name: "Vin Chaud Rouge", he: "יין חם אדום", img: "vinrouge" },
    { id: "baeckeoffe", name: "Baeckeoffe", he: "בקהאופה", img: "baeckeoffe" }
  ]
};
