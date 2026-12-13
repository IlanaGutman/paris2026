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
      alert: "כל השווקים נסגרים סופית ב-18:00. שעות השווקים ב-24.12: 11:30–18:00 (לאמת בבוקר).",
      parts: [
        {
          name: "חלק א'", range: "08:00–11:30", title: "אטרקציות באור יום",
          rows: [
            { map: "Mercure Strasbourg Centre, 25 Rue Thomann, Strasbourg", t: "08:00", end: "08:45", kind: "food", what: "ארוחת בוקר במלון", note: "לבדוק אם כלולה", img: "strasbourg" },
            { t: "08:45", end: "09:00", kind: "sight", what: "יציאה מהמלון והליכה לתצפית", img: "strasbourg" },
            { site: "https://www.strasbourg.eu/lieu/-/entity/id/685990/grande-ecluse-de-fortification-barrage-vauban", map: "Barrage Vauban, Strasbourg", t: "09:00", end: "09:25", kind: "sight", what: "Barrage Vauban, מרפסת התצפית, חינם", walk: "15 דק'", pri: "גבוהה", note: "בחורף 08:30–16:00", unverified: "השעות ל-24.12", img: "vauban" },
            { map: "Ponts Couverts, Strasbourg", t: "09:30", end: "09:45", kind: "sight", what: "Ponts Couverts", walk: "3 דק'", pri: "גבוהה", img: "ponts-couverts" },
            { map: "Petite France, Strasbourg", t: "09:50", end: "10:10", kind: "sight", what: "La Petite France", walk: "4 דק'", pri: "חובה", note: "Rue du Bain-aux-Plantes, Maison des Tanneurs, Pont du Faisan, Place Benjamin Zix, Grand'Rue", img: "tanneurs" },
            { map: "Place Gutenberg, Strasbourg", t: "10:20", end: "10:30", kind: "sight", what: "Place Gutenberg", walk: "7 דק'", pri: "אפשר לקצר", img: "gutenberg" },
            { site: "https://www.cathedrale-strasbourg.fr/", map: "Cathédrale Notre-Dame de Strasbourg", t: "10:35", end: "11:15", kind: "sight", what: "קתדרלת נוטרדאם, ביקור בפנים, כניסה חופשית", walk: "3 דק'", pri: "חובה", note: "ימים רגילים 08:30–11:15 ו-12:45–17:45", unverified: "השעות ל-24.12", img: "cathedral" },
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
            { site: "https://noel.strasbourg.eu/", map: "Place du Marché-aux-Poissons, Strasbourg", t: "16:15", end: "16:40", kind: "market", what: "Terrasse Rohan (Quai des Délices), שוק האוכל: יין חם ונשנושים", walk: "כ-5 דק'", pri: "גבוהה", note: "לצאת בזמן: כ-10–12 דק' הליכה ל-Broglie למופע של 17:00. ב-24.12 השווקים נסגרים ב-18:00.", img: "rohan" },
            { map: "Place Broglie, Strasbourg", t: "16:55", end: "17:40", kind: "market", what: "Christkindelsmärik, Place Broglie + מופע אור על בניין העירייה ב-17:00", walk: "כ-10–12 דק'", pri: "חובה", show: true, unverified: "מופע האור ל-24.12", img: "broglie" },
            { map: "Place Kléber, Strasbourg", t: "17:45", end: "18:20", kind: "sight", what: "Place Kléber, מופע האור והמוזיקה של העץ ב-18:00", walk: "5 דק'", pri: "חובה", show: true, note: "מופעי האור: כל שעה עגולה 16:00–21:00 לפי התוכנית הרשמית", unverified: "ל-24.12", img: "kleber" }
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
        { map: "Place des Dominicains, Colmar", t: "10:00", kind: "market", status: "plan", what: "שווקי קולמר: Dominicains ו-Ancienne Douane", place: "Place des Dominicains", hours: "25.12: 10:00–20:00", note: "קולמר היא החריגה באלזס: פתוח ב-25.12.", unverified: "Dominicains: מקור אחד ציין שהוא נסגר ב-23.12", img: "dominicains" },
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
        { site: "https://www.marche-de-noel-paris-notre-dame.fr/", map: "Square René Viviani, Paris", t: "11:00", kind: "market", status: "plan", what: "שוק נוטרדאם, היום האחרון", place: "Square René-Viviani", note: "שוק אומנים קטן מול הקתדרלה, רק תוצרת צרפתית.", hours: "27.12 (ראשון): 10:00–20:00", img: "notredame" },
      ]
    },
    {
      id: "d28", n: "28", date: "28.12", weekday: "שני", city: "paris",
      title: "שווקי פריז",
      note: "Tuileries, Champs-Élysées ו-Saint-Germain.",
      items: [
        { site: "https://haussmann.galerieslafayette.com/", map: "Galeries Lafayette Haussmann, Paris", t: "10:00", kind: "sight", status: "plan", what: "חלונות הראווה והעץ של Galeries Lafayette", place: "Boulevard Haussmann", note: "להגיע בפתיחה, מתמלא מהר. מרפסת הגג בחינם.", hours: "28.12 (שני): 10:00–20:30", img: "lafayette" },
        { map: "Jardin des Tuileries, Paris", t: "11:30", kind: "market", status: "plan", what: "La Magie de Noël", place: "Jardin des Tuileries", note: "דוכנים, מתקנים וגלגל ענק.", hours: "11:00–23:45", img: "tuileries" },
        { site: "https://www.paris.fr/pages/installation-d-un-marche-de-noel-sur-l-avenue-des-champs-elysees-8e-35808", map: "Rond-Point des Champs-Élysées, Paris", t: "14:30", kind: "market", status: "plan", what: "שוק Champs-Élysées", place: "בין Concorde ל-Rond-Point", note: "חוזר השנה אחרי עשר שנים, כ-200 דוכנים.", hours: "שני עד חמישי: 10:00–22:00 (משוער)", img: "champs" },
        { map: "Église Saint-Germain-des-Prés, Paris", t: "17:00", kind: "market", status: "idea", what: "שוק Saint-Germain-des-Prés", place: "Boulevard Saint-Germain", note: "קטן ואלגנטי, סביב הכנסייה.", hours: "השעות לא פורסמו", img: "stgermain" },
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

  // שווקים: שעות לכל יום בטיול
  markets: [
    { map: "Strasbourg marché de Noël", city: "strasbourg", name: "שטרסבורג, כל המתחמים", img: "hero", link: "https://noel.strasbourg.eu/",
      note: "8 מתחמים: Broglie, Kléber, הקתדרלה ו-Château, Carré d'Or (Temple Neuf), Petite France (Zix ו-Saint-Thomas), Terrasse Rohan, Square Louise Weiss, Marché OFF. נסגר סופית ב-24.12 ב-18:00.",
      hours: { "23.12": "11:30–21:00", "24.12": "11:30–18:00", "25.12": "סגור", "26.12": "סגור", "27.12": "סגור", "28.12": "סגור", "29.12": "סגור" } },
    { map: "Colmar marché de Noël", city: "colmar", name: "קולמר, ששת השווקים", img: "colmar-noel", link: "https://www.noel-colmar.com",
      note: "פתוח גם ב-25 וב-26.12. עד 29.12.",
      hours: { "23.12": "11:00–19:00", "24.12": "11:00–17:00", "25.12": "10:00–20:00", "26.12": "10:00–20:00", "27.12": "10:00–20:00", "28.12": "11:00–19:00", "29.12": "11:00–19:00" } },
    { map: "Colmar marché gourmand Noël", city: "colmar", name: "קולמר, השוק הגורמה", img: "colmar-nuit", link: "https://www.noel-colmar.com",
      note: "אוכל ויין, פתוח עד 3.1.",
      hours: { "23.12": "11:00–22:00", "24.12": "לאמת", "25.12": "11:00–22:00", "26.12": "11:00–22:00", "27.12": "11:00–22:00", "28.12": "11:00–22:00", "29.12": "11:00–22:00" } },
    { site: "https://ot-eguisheim.fr/En/To-Do/Events/Christmas-Market-f253000413.html", map: "Eguisheim, France", city: "colmar", name: "Eguisheim", img: "eguisheim",
      note: "כפר ליד קולמר. סגור 24–26.12, חוזר 27–30.12. בתכנית הנוכחית עוזבים את קולמר ב-26.12 בערב, אז השוק לא יוצא.",
      hours: { "23.12": "12:00–19:00", "24.12": "סגור", "25.12": "סגור", "26.12": "סגור", "27.12": "10:00–19:00", "28.12": "12:00–19:00", "29.12": "12:00–19:00" } },
    { site: "https://www.noel-colmar.com/fr/ribeauville-riquewihr", site2: "https://www.kaysersberg.com/visiter/noel-dans-la-vallee-de-kaysersberg/", map: "Riquewihr, France", city: "colmar", name: "Riquewihr ו-Kaysersberg", img: "riquewihr",
      note: "השווקים הסתיימו ב-20.12. הכפרים עצמם עדיין שווים ביקור.",
      hours: { "23.12": "סגור", "24.12": "סגור", "25.12": "סגור", "26.12": "סגור", "27.12": "סגור", "28.12": "סגור", "29.12": "סגור" } },
    { map: "Jardin des Tuileries, Paris", city: "paris", name: "Tuileries, La Magie de Noël", img: "tuileries", link: "https://parisjetaime.com/evenement/la-magie-de-noel-aux-tuileries-e2680",
      note: "עד 3.1. ב-24.12 סגירה מוקדמת (בשנה שעברה 19:30).",
      hours: { "23.12": "11:00–23:45", "24.12": "11:00–19:30", "25.12": "11:00–23:45", "26.12": "11:00–23:45", "27.12": "11:00–23:45", "28.12": "11:00–23:45", "29.12": "11:00–23:45" } },
    { site: "https://www.paris.fr/pages/installation-d-un-marche-de-noel-sur-l-avenue-des-champs-elysees-8e-35808", map: "Rond-Point des Champs-Élysées, Paris", city: "paris", name: "Champs-Élysées", img: "champs",
      note: "חוזר אחרי עשר שנים, עד 4.1. שעות משוערות.",
      hours: { "23.12": "10:00–22:00", "24.12": "10:00–20:00", "25.12": "פתוח, לאמת", "26.12": "10:00–23:00", "27.12": "10:00–23:00", "28.12": "10:00–22:00", "29.12": "10:00–22:00" } },
    { site: "https://www.marche-de-noel-paris-notre-dame.fr/", map: "Square René Viviani, Paris", city: "paris", name: "נוטרדאם (Square Viviani)", img: "notredame",
      note: "שוק אומנים קטן. היום האחרון הוא 27.12.",
      hours: { "23.12": "10:00–20:00", "24.12": "לאמת", "25.12": "לאמת", "26.12": "10:00–21:00", "27.12": "10:00–20:00", "28.12": "סגור", "29.12": "סגור" } },
    { map: "Église Saint-Germain-des-Prés, Paris", city: "paris", name: "Saint-Germain-des-Prés", img: "stgermain",
      note: "עד תחילת ינואר, שעות לא פורסמו.",
      hours: { "23.12": "פתוח", "24.12": "פתוח", "25.12": "פתוח", "26.12": "פתוח", "27.12": "פתוח", "28.12": "פתוח", "29.12": "פתוח" } },
    { site: "https://www.parisladefense.com/fr/infos-pratiques/actualites/noel-en-grand-2026", map: "Parvis de La Défense", city: "paris", name: "La Défense", img: "ladefense",
      note: "הגדול באזור פריז, עד 31.12. מחוץ למרכז, כעשרים דקות במטרו 1.",
      hours: { "23.12": "פתוח", "24.12": "11:00–18:00", "25.12": "15:00–23:00", "26.12": "פתוח", "27.12": "פתוח", "28.12": "פתוח", "29.12": "פתוח" } }
  ],

  // מתחמי השווקים בכל עיר
  picks: [
    { site: "https://noel.strasbourg.eu/", map: "Place Broglie, Strasbourg", city: "strasbourg", name: "Christkindelsmärik, Place Broglie", img: "broglie", why: "השוק ההיסטורי של העיר, פועל מאז 1570, והגדול שבהם. מכאן מתחילים.", when: "23.12 עד 21:00, 24.12 עד 18:00" },
    { site: "https://noel.strasbourg.eu/", map: "Place de la Cathédrale, Strasbourg", city: "strasbourg", name: "סביב הקתדרלה: Place de la Cathédrale ו-Place du Château", img: "chateau", why: "דוכנים למרגלות הקתדרלה ובין חזיתות מימי הביניים. הכי יפה אחרי רדת החשכה.", when: "23.12 עד 21:00, 24.12 עד 18:00" },
    { map: "Place Kléber, Strasbourg", city: "strasbourg", name: "Place Kléber, העץ הגדול", img: "sapin", why: "לב העיר, עם עץ חג המולד בגובה כ-30 מטר שהוא הסמל של שטרסבורג.", when: "23.12 עד 21:00, 24.12 עד 18:00" },
    { map: "Place Benjamin Zix, Strasbourg", city: "strasbourg", name: "Petite France: Place Benjamin Zix ו-Place Saint-Thomas", img: "zix", why: "שוק קטן בין בתי העץ והתעלות. הסמטאות צרות, הכי נעים מיד אחרי הפתיחה.", when: "24.12, 11:30–18:00" },
    { map: "Place du Marché-aux-Poissons, Strasbourg", city: "strasbourg", name: "Quai des Délices, Terrasse Rohan", img: "rohan", why: "על גדת הנהר ליד ארמון Rohan: אוכל, יין ומוצרים מקומיים. טוב לצהריים.", when: "24.12, 11:30–18:00" },
    { map: "Place du Temple Neuf, Strasbourg", city: "strasbourg", name: "Carré d'Or, Place du Temple Neuf", img: "temple-neuf", why: "שוק קטן בלב הרחובות המקושטים, ליד Rue des Orfèvres.", when: "24.12, 11:30–18:00" },
    { map: "Square Louise Weiss, Strasbourg", city: "strasbourg", name: "Square Louise Weiss, היצרנים הקטנים", img: "louiseweiss", why: "יצרנים מקומיים מאלזס (Les Irréductibles Petits Producteurs d'Alsace).", when: "24.12, 11:30–18:00" },
    { site: "https://www.strasbourg.eu/web/noel/w/marche-off-solidaire-inclusif", map: "Place Grimmeissen, Strasbourg", city: "strasbourg", name: "Marché OFF, Place Grimmeissen", img: "grimmeissen", why: "השוק האלטרנטיבי. הראשון לקיצור אם אין זמן.", when: "24.12, 11:30–18:00" },
    { site: "https://www.noel-colmar.com", map: "Place de l'Ancienne Douane, Colmar", city: "colmar", name: "Place de l'Ancienne Douane", img: "ancienne-douane", why: "כחמישים בקתות סביב מזרקת Schwendi ולאורך התעלה, מול החזית המוארת של ה-Koïfhus.", when: "25–27.12: 10:00–20:00" },
    { site: "https://www.noel-colmar.com", map: "Place des Dominicains, Colmar", city: "colmar", name: "Place des Dominicains", img: "dominicains", why: "כשישים בקתות למרגלות הכנסייה הגותית, שהוויטראז'ים שלה מוארים בלילה.", when: "25–27.12: 10:00–20:00", unverified: "מקור אחד ציין סגירה ב-23.12" },
    { site: "https://www.noel-colmar.com", map: "Koïfhus, Colmar", city: "colmar", name: "Koïfhus, השוק המקורה", img: "ancienne-douane", why: "אומנים מקומיים בתוך בניין המכס מהמאה ה-15. מקום טוב להתחמם.", when: "25.12: 10:00–20:00, 26.12 מ-11:00" },
    { site: "https://www.noel-colmar.com", map: "Place des Six Montagnes Noires, Colmar", city: "colmar", name: "Petite Venise, שוק הילדים", img: "colmar", why: "ב-Place des Six-Montagnes-Noires, התפאורה הכי ציורית בעיר לאורך התעלה.", when: "25.12: 10:00–20:00, 26–27.12 מ-11:00" },
    { site: "https://www.noel-colmar.com", map: "Place Jeanne d'Arc, Colmar", city: "colmar", name: "Place Jeanne d'Arc", img: "colmar-noel", why: "מוצרי אזור לטעימה במקום או לקחת: גבינות, נקניקים, יין אלזסי, מאפי חג.", when: "25.12: 10:00–20:00, 26.12 מ-11:00" },
    { site: "https://www.noel-colmar.com", map: "Colmar marché gourmand Noël", city: "colmar", name: "Marché gourmand", img: "colmar-nuit", why: "דוכני אוכל של שפים מקומיים. היחיד שפתוח בערב, וממשיך עד 3.1.", when: "כל יום 11:00–22:00", unverified: "מיקום ושעות ל-24.12" },
    { map: "Jardin des Tuileries, Paris", city: "paris", name: "La Magie de Noël, Jardin des Tuileries", img: "tuileries", why: "הגדול במרכז העיר, בין הלובר ל-Concorde: דוכנים, מתקנים, גלגל ענק והחלקה על הקרח.", when: "כל יום 11:00–23:45" },
    { site: "https://www.paris.fr/pages/installation-d-un-marche-de-noel-sur-l-avenue-des-champs-elysees-8e-35808", map: "Rond-Point des Champs-Élysées, Paris", city: "paris", name: "Champs-Élysées", img: "champs", why: "חוזר השנה אחרי עשר שנים: כמאתיים בקתות של אומנים ויוצרים בגנים שבתחתית השדרה.", when: "שני עד חמישי 10:00–22:00 (משוער)" },
    { site: "https://www.marche-de-noel-paris-notre-dame.fr/", map: "Square René Viviani, Paris", city: "paris", name: "Notre-Dame, Square René-Viviani", img: "notredame", why: "שוק אומנים קטן מול הקתדרלה, רק תוצרת צרפתית. הכי טוב למתנות.", when: "נסגר ב-27.12 ב-20:00. משובץ ל-27.12 ב-11:00" },
    { map: "Église Saint-Germain-des-Prés, Paris", city: "paris", name: "Saint-Germain-des-Prés", img: "stgermain", why: "קטן ואלגנטי, סביב הכנסייה. משתלב טוב עם ערב ברובע.", when: "עד תחילת ינואר, השעות לא פורסמו" },
    { site: "https://www.parisladefense.com/fr/infos-pratiques/actualites/noel-en-grand-2026", map: "Parvis de La Défense", city: "paris", name: "La Défense", img: "ladefense", why: "הגדול באזור פריז, מעל שלוש מאות בקתות. מחוץ למרכז, כעשרים דקות במטרו 1.", when: "עד 31.12", unverified: "שעות רגילות" }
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
      intro: "לפי אתרי מעקב טיסות, טיסות אל על בפריז נוחתות בדרך כלל בטרמינל 2B.",
      unverified: "הטרמינל: לבדוק בכרטיס העלייה למטוס",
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
      note: "לא מקבלים הזמנות בתקופת השוק, להגיע מוקדם או לחכות בתור.", unverified: "שעות, לבדוק ב-binchstub.fr" },
    { site: "https://www.lebistrotdescocottes.fr/", city: "strasbourg", name: "Le Bistrot des Cocottes", type: "ארוחת חג", addr: "5 Rue du Saumon, Strasbourg", img: "faisan",
      when: "24.12, 19:15–21:00", status: "tobook", tel: "+33367070938", link: "https://www.lebistrotdescocottes.fr/en/menus/",
      note: "להזמין שולחן לשניים ל-19:15, טלפון 03 67 07 09 38 או דרך האתר. לפי האתר, הזמנה לערב 24.12 דורשת ערבות בכרטיס אשראי. ב-TheFork הופיע \"אין זמינות כרגע\", אז כדאי להתקשר.",
      hours: "ימים רגילים: שלישי עד שבת 11:30–14:00 ו-19:00–22:00. ב-24.12 ארוחת חג בהזמנה בלבד.",
      unverified: "שעת ההושבה ב-24.12",
      menuTitle: "תפריט חג (Menu de Noël), 89 € לאדם, נבדק באתר ב-13.12",
      menu: ["מנה ראשונה: אופרה של כבד אווז עם קונפי תאנים", "מנה שנייה: גרבלקס סלמון, צ'יפס אורז תפוח, אבוקדו, וואסאבי", "עיקרית: תרנגול מפוטם (chapon) ממולא פטריות יער, פירה כמהין", "גבינות", "קינוח: קפה או תה גורמה מיוחד לחג"] },
    { site: "https://lafignette.com/", map: "La Fignette, 5 Rue de la Vignette, Strasbourg", city: "strasbourg", name: "La Fignette", type: "ארוחת צהריים", img: "spatzle",
      note: "שני סניפים לפי האתר: Petite France, 5 Rue de la Vignette (03 88 32 91 82), ו-15 Rue du Vieux-Marché-aux-Vins (06 89 09 32 73).",
      when: "24.12, 12:35–13:35, סניף Petite France", status: "plan",
      order: ["Schnitzel – €22", "או Spätzle crème champignons – €17.50", "Tarte Flambée Gratinée – רק אם אפשר להוריד את החזיר"],
      unverified: "שעות ושפתוח ב-24.12" },
    { site: "https://www.fromagerie-tourrette.com/le-restaurant-la-cloche-a-fromage/", map: "La Cloche à Fromage, 27 Rue des Tonneliers, Strasbourg", city: "strasbourg", name: "La Cloche à Fromage", type: "חלופה לצהריים", img: "raclette", addr: "27 Rue des Tonneliers, Strasbourg", tel: "+33388231319",
      when: "24.12, צהריים (חלופה ל-La Fignette)", status: "idea",
      unverified: "שעות ושפתוח ב-24.12" },
    { site: "https://noel.strasbourg.eu/", city: "strasbourg", name: "Terrasse Rohan, שוק האוכל", type: "דוכני אוכל", addr: "Place du Marché-aux-Poissons, Strasbourg", img: "rohan",
      when: "24.12, 16:15–16:40 (נשנוש של אחר הצהריים)", status: "plan", link: "https://noel.strasbourg.eu/",
      note: "שוק האוכל על גדת הנהר ליד ארמון Rohan. תקציב: 20–35 € לאדם.",
      hours: "24.12: 11:30–18:00 לפי התוכנית הרשמית של העירייה, ואז סגירה סופית.", unverified: "מקור רשמי אחר כותב פתיחה ב-11:00" },
    { site: "https://www.letirebouchon.fr/", city: "strasbourg", name: "Le Tire-Bouchon", type: "ויינשטוב", addr: "5 Rue des Tailleurs de Pierre, Strasbourg", img: "cathedral",
      status: "idea", note: "ויינשטוב ליד הקתדרלה, בלי הזמנות בתקופת השוק.", hours: "כל יום 11:30–22:00" },
    { city: "colmar", name: "ארוחת ערב 25.12", type: "עוד לא נבחרה מסעדה", img: "colmar-noel", slot: true,
      when: "25.12, 19:30", status: "tobook",
      note: "ב-25.12 חלק גדול מהמסעדות סגור, להזמין מקום מראש. חלופה: השוק הגורמה פתוח עד 22:00." },
    { site: "https://wistub-brenner.fr/", city: "colmar", name: "Wistub Brenner", type: "ויינשטוב", addr: "1 Rue Turenne, Colmar", img: "colmar",
      status: "idea",
      note: "היה מתוכנן לערב 26.12, אבל הרכבת לפריז יוצאת ב-19:44 והמסעדה נפתחת לערב רק ב-19:00. אפשר לשבץ לצהריים. להזמין מראש.",
      hours: "לפי לשכת התיירות: צהריים 12:00–16:00, ערב 19:00–22:00.", unverified: "שפתוח ב-26.12" },
    { site: "https://www.noel-colmar.com", map: "Colmar marché gourmand Noël", city: "colmar", name: "Marché gourmand", type: "דוכני שפים מקומיים", img: "colmar-nuit",
      when: "חלופה ל-25.12 בערב, צהריים 26.12", status: "idea",
      note: "דוכני אוכל של שפים מקומיים. היחיד שפתוח בערב, וממשיך עד 3.1.", hours: "כל יום 11:00–22:00", unverified: "מיקום ושעות ל-24.12" },
    { site: "https://www.angelina-paris.fr/", city: "paris", name: "Angelina", type: "שוקו חם", addr: "226 Rue de Rivoli, Paris", img: "angelina",
      when: "28.12, 13:00", status: "idea", hours: "שני עד חמישי: 08:00–19:00" },
    { site: "https://www.bouillon-chartier.com/", city: "paris", name: "Bouillon Chartier", type: "ביסטרו קלאסי", addr: "7 Rue du Faubourg Montmartre, Paris", img: "chartier",
      status: "idea", note: "קלאסי וזול, בלי הזמנות.", hours: "כל יום 11:30–24:00" },
    { city: "paris", name: "ארוחת ערב ראשונה בפריז", type: "עוד לא נבחרה מסעדה", img: "opera", slot: true, when: "27.12, 20:30", status: "idea" },
    { city: "paris", name: "ארוחת ערב אחרונה", type: "עוד לא נבחרה מסעדה", img: "seine", slot: true, when: "28.12, 20:30", status: "tobook", note: "להזמין מקום." }
  ],

  // צהריים וערב בכל יום: איפה אוכלים ומה להזמין
  meals: {
    d23: {
      lunch: { at: "13:30", img: "gare-est", where: "על הדרך: לקנות משהו ולקחת", status: "plan", note: "יום של טיסה (נחיתה 13:00) ורכבת ב-15:55, אז אוכלים משהו קטן בדרך מהשדה או ב-Gare de l'Est." },
      dinner: { site: "https://www.binchstub.fr/", map: "La Binchstub, 6 Rue du Tonnelet Rouge, Strasbourg", at: "20:30", img: "tarte-binchstub", where: "La Binchstub", time: "20:30", status: "idea", order: ["טארט פלמבה"],
        note: "6 Rue du Tonnelet Rouge. לא מקבלים הזמנות בתקופת השוק, להגיע מוקדם או לחכות בתור.", unverified: "שעות" }
    },
    d24: {
      lunch: { site: "https://lafignette.com/", map: "La Fignette, 5 Rue de la Vignette, Strasbourg", at: "12:35", time: "12:35–13:35", tel: "+33388329182", img: "spatzle", where: "La Fignette, סניף Petite France (5 Rue de la Vignette)", status: "plan",
        order: ["Schnitzel – €22", "או Spätzle crème champignons – €17.50", "Tarte Flambée Gratinée – רק אם אפשר להוריד את החזיר"],
        alt: "או La Cloche à Fromage", note: "אחרי הצהריים השווקים Saint-Thomas ו-Zix ממש ליד.", unverified: "שעות ושפתוח ב-24.12" },
      dinner: { site: "https://www.lebistrotdescocottes.fr/", map: "Le Bistrot des Cocottes, 5 Rue du Saumon, Strasbourg", at: "19:15", img: "faisan", where: "Le Bistrot des Cocottes", time: "19:15–21:00", status: "tobook", tel: "+33367070938",
        orderTitle: "תפריט חג (Menu de Noël), 89 € לאדם",
        order: ["אופרה של כבד אווז עם קונפי תאנים", "גרבלקס סלמון, צ'יפס אורז תפוח, אבוקדו, וואסאבי", "תרנגול מפוטם (chapon) ממולא פטריות יער, פירה כמהין", "גבינות", "קפה או תה גורמה מיוחד לחג"],
        note: "5 Rue du Saumon. עוד לא הוזמן: טל' 03 67 07 09 38, נדרשת ערבות בכרטיס אשראי." }
    },
    d25: {
      lunch: { at: "12:30", img: "colmar", where: "עוד לא נקבע", note: "השווקים פתוחים 10:00–20:00. בבוקר החג בתי קפה רבים סגורים." },
      dinner: { at: "19:30", img: "colmar-noel", where: "עוד לא נבחרה מסעדה", time: "19:30", status: "tobook",
        note: "ב-25.12 חלק גדול מהמסעדות סגור, להזמין מקום מראש.", alt: "חלופה: Marché gourmand, פתוח עד 22:00" }
    },
    d26: {
      lunch: { site: "https://www.noel-colmar.com", map: "Colmar marché gourmand Noël", at: "12:30", img: "colmar", where: "Marché gourmand", time: "12:30", status: "idea", note: "דוכני אוכל של שפים מקומיים, 11:00–22:00.",
        alt: "או Wistub Brenner (1 Rue Turenne): צהריים 12:00–16:00 לפי לשכת התיירות, להזמין מראש", unverified: "ש-Wistub Brenner פתוח ב-26.12" },
      dinner: { site: "https://www.noel-colmar.com", map: "Colmar marché gourmand Noël", at: "17:30", img: "colmar-nuit", where: "ארוחה מוקדמת ב-Marché gourmand", time: "אחרי 17:00", status: "plan",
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
