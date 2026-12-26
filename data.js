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

  // doneAt = when the ride is over, in Paris time (used for the "done" mark)
  flights: [
    { date: "23.12", no: "LY323", from: "תל אביב", to: "פריז CDG", dep: "09:00", arr: "13:00" },
    { date: "29.12", no: "LY320", from: "פריז CDG", to: "תל אביב", dep: "11:00", arr: "16:30", doneAt: "15:30" }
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
    { site: "https://all.accor.com/hotel/1106/index.en.shtml", city: "strasbourg", dates: "23–25.12", nights: "2 לילות", name: "Mercure Strasbourg Centre", addr: "25 Rue Thomann, 67000 Strasbourg", img: "hotel-mercure",
      notes: ["לבדוק אם ארוחת הבוקר כלולה"] },
    { site: "https://grand-hotel-bristol.com/fr/", city: "colmar", dates: "25–26.12", nights: "לילה אחד", name: "Grand Hôtel Bristol By Stay Collection", addr: "7 Place de la Gare, 68000 Colmar", img: "hotel-bristol",
      notes: ["ביטול חינם", "המלון מול תחנת הרכבת", "המלון שומר את המזוודות ב-26.12 אחרי הצ'ק-אאוט, עד הרכבת של 19:44"] },
    { site: "https://www.hotellondon.fr/", city: "paris", dates: "26–29.12", nights: "3 לילות", name: "Hotel London", addr: "32 Boulevard des Italiens, 75009 Paris", img: "hotel-london",
      notes: ["ביטול חינם", "אופרה, הרובע ה-9", "מגיעים ל-Gare de l'Est ב-22:13: לוודא שהמלון מקבל צ'ק-אין מאוחר"] }
  ],

  todos: [
    { id: "cocottes", text: "להזמין שולחן לשניים ב-Le Bistrot des Cocottes ל-24.12 ב-19:15 (טל' 03 67 07 09 38, נדרשת ערבות בכרטיס אשראי)", due: "15.12" },
    { id: "cocottes-menu", text: "לוודא מול המסעדה את תפריט החג והמחיר (באתר ב-13.12: 89 € לאדם)", due: "15.12" },
    { id: "janou28", text: "להזמין שולחן לשניים ב-Chez Janou ל-28.12 ב-20:30 (דרך האתר או 01 42 72 28 41)", due: "22.12" },
    { id: "dinner23b", text: "ב-23.12: לבטל ב-Binchstub Broglie את ההזמנה שלא נשתמש בה (19:00 או 21:30)" },
    { id: "c26-lunch", day: "d26", text: "26.12 בצהריים: להתקשר ל-La Cigogne במונסטר, לוודא שפתוח ולהזמין שולחן לשניים ל-12:10 (טל' 03 89 77 32 27)", due: "26.12" },
    { id: "c26-dinner", day: "d26", text: "26.12 בערב: להתקשר ל-Le Mar's בקולמר, לוודא שהמטבח עובד ב-17:00 ולהזמין שולחן לשניים (טל' 03 69 45 03 89)", due: "26.12" },
    { id: "c26-ter", day: "d26", text: "26.12: לבדוק ב-SNCF Connect ולקנות כרטיסי TER: קולמר–טורקהיים 09:34, טורקהיים–מונסטר 11:44, מונסטר–קולמר 16:28", due: "26.12" },
    { id: "p27-eiffel", day: "d27", text: "אם רוצים לעלות למגדל אייפל ב-27.12: להזמין כרטיסים מראש באתר הרשמי (הביקור מתוכנן ל-09:50–11:50)", due: "22.12" },
    { id: "p27-lunch", day: "d27", text: "27.12 בצהריים: לוודא ש-Bistro Saint-Dominique פתוח בראשון ולהזמין שולחן לשניים ל-12:15 (טל' 01 45 55 80 42 או TheFork)", due: "24.12" },
    { id: "p27-nd", day: "d27", text: "לשריין כניסה חינם לנוטרדאם ל-27.12 ב-16:30, לשני אנשים, באתר או באפליקציה הרשמיים. החלונות נפתחים בהדרגה, רק כמה שעות לפני הביקור: לבדוק ב-27.12 מ-08:00 כל שעה, ובמיוחד סביב 12:30. לא חובה, אפשר להיכנס גם בלי שריון", due: "27.12" },
    { id: "p27-ice", day: "d27", text: "לבחור אם להחליק על הקרח ב-Grand Palais. אחר הצהריים (14:00–19:00) 32 € לאדם, בערב (20:00–02:00) 39 €, כולל מחליקיים. כרטיסים רק באתר הרשמי, בלי החזר. חובה כפפות", due: "26.12" },
    { id: "p27-dinner", day: "d27", text: "להחליט על הערב של 27.12 (שייט ו-Allard, או Saint-Germain ו-Semilla) ולהזמין שולחן לשניים", due: "24.12" },
    { id: "p28-lunch", day: "d28", text: "להזמין שולחן לשניים ב-Les Canailles Pigalle ל-28.12 ב-12:15 (דרך האתר או 01 48 74 10 48)", due: "24.12" },
    { id: "p28-louvre", day: "d28", text: "רק אם רוצים להיכנס ללובר ב-28.12: להזמין חלון זמן מראש (חובה בין 19.12 ל-4.1, 32 € לאדם)", due: "26.12" },
    { id: "insurance", text: "ביטוח נסיעות" },
    { id: "clothes", text: "להכין בגדים חמים ונעליים עמידות למים: מעיל, שכבה תרמית, כפפות, כובע, צעיף, מטרייה" },
    { id: "breakfast", text: "לבדוק אם ארוחת הבוקר כלולה בהזמנה ב-Mercure Strasbourg Centre", due: "20.12" },
    { id: "pack24", text: "24.12 בערב: לארוז את התיקים לקראת הרכבת לקולמר ב-07:21", due: "24.12" }
  ],

  days: [
    {
      id: "d23", n: "23", date: "23.12", weekday: "רביעי", city: "strasbourg",
      title: "טיסה, רכבת לשטרסבורג ושוק ערב ראשון",
      note: "הערב היחיד עם שווקים מוארים בשטרסבורג.",
      items: [
        { map: "Aéroport Paris-Charles de Gaulle Terminal 2", t: "09:00", doneAt: "13:00", kind: "transport", status: "booked", what: "טיסת אל על LY323 תל אביב ← פריז CDG", note: "המראה 09:00, נחיתה 13:00", img: "flight" },
        { map: "Gare de l'Est, Paris", t: "13:45", doneAt: "14:45", kind: "transport", status: "plan", what: "מהשדה ל-Gare de l'Est", place: "CDG ← Gare du Nord ← Gare de l'Est", guide: "cdg",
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
      facts: ["הליכה כ-7.1 ק\"מ, כ-83 דקות נטו (הערכה)", "שקיעה בערך 16:37", "8 שווקים", "מופעי אור 16:00–21:00 (אנחנו ב-17:00 וב-18:00)"],
      alert: "כל השווקים נסגרים סופית ב-18:00. שעות השווקים ב-24.12: 11:30–18:00 לפי התוכנית הרשמית 2026. הקתדרלה סגורה ב-24.12 אחר הצהריים.",
      parts: [
        {
          name: "חלק א'", range: "09:10–11:45", title: "אטרקציות באור יום",
          rows: [
            { map: "Mercure Strasbourg Centre, 25 Rue Thomann, Strasbourg", t: "09:10", end: "09:45", kind: "breakfast", what: "ארוחת בוקר במלון", note: "לבדוק אם כלולה, ועד איזו שעה מגישים. לצאת עד 09:45", img: "strasbourg" },
            { t: "09:45", end: "10:00", kind: "sight", what: "יציאה מהמלון והליכה לתצפית", img: "strasbourg" },
            { site: "https://www.strasbourg.eu/lieu/-/entity/id/685990/grande-ecluse-de-fortification-barrage-vauban", map: "Barrage Vauban, Strasbourg", t: "10:00", end: "10:15", kind: "sight", what: "Barrage Vauban, מרפסת התצפית, חינם", walk: "15 דק'", pri: "גבוהה", note: "מרפסת הגג פתוחה בחורף 08:30–16:00, המעבר התחתון 06:00–21:00. הביקור ב-10:00 מתאים. אומת ב-20.12.", img: "vauban" },
            { map: "Ponts Couverts, Strasbourg", t: "10:20", end: "10:30", kind: "sight", what: "Ponts Couverts", walk: "3 דק'", pri: "גבוהה", img: "ponts-couverts" },
            { map: "Petite France, Strasbourg", t: "10:35", end: "10:50", kind: "sight", what: "La Petite France", walk: "4 דק'", pri: "חובה", note: "Rue du Bain-aux-Plantes, Maison des Tanneurs, Pont du Faisan, Place Benjamin Zix, Grand'Rue", img: "tanneurs" },
            { map: "Place Gutenberg, Strasbourg", t: "11:00", end: "11:05", kind: "sight", what: "Place Gutenberg", walk: "7 דק'", pri: "אפשר לקצר", img: "gutenberg" },
            { map: "Rue Mercière, Strasbourg", t: "11:05", end: "11:15", kind: "sight", what: "Rue du Maroquin ו-Rue Mercière", walk: "2 דק'", pri: "גבוהה", img: "merciere" },
            { site: "https://www.cathedrale-strasbourg.fr/", map: "Cathédrale Notre-Dame de Strasbourg", t: "11:15", end: "11:45", kind: "sight", what: "קתדרלת נוטרדאם, ביקור בפנים, כניסה חופשית", walk: "צמוד", pri: "חובה", note: "בתקופת השוק פתוח שני עד שבת ברצף 08:30–17:45, כניסה מצד Place du Château. ב-24.12 הביקור בבוקר בסדר, אבל אחר הצהריים הקתדרלה סגורה למבקרים (מיסות ב-17:00 ובחצות), אז לא לתכנן כניסה נוספת. השעון האסטרונומי לא פועל בתקופת השוק. אומת ב-20.12.", img: "cathedral" }
          ]
        },
        {
          name: "חלק ב'", range: "11:45–15:00", title: "שווקים וצהריים",
          rows: [
            { map: "Place du Château, Strasbourg", t: "11:45", end: "12:10", kind: "market", what: "שוק הקתדרלה ו-Place du Château", walk: "צמוד", pri: "גבוהה", note: "לצאת עד 12:10 כדי להגיע בזמן ל-Bravo, השולחן הוזמן ל-12:30.", img: "chateau" },
            { map: "Place Saint-Thomas, Strasbourg", t: "13:40", end: "14:00", kind: "market", what: "שוק Place Saint-Thomas", walk: "כ-10 דק' מהמסעדה", pri: "גבוהה", img: "saint-thomas" },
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
            { map: "Place Broglie, Strasbourg", t: "16:55", end: "17:40", kind: "market", what: "Christkindelsmärik, Place Broglie + מופע אור על בניין העירייה ב-17:00", walk: "כ-10–12 דק'", pri: "חובה", show: true, note: "תוכנית 24.12 הרשמית (נבדק ב-18.12): סיפור ותאורה על חזית בניין העירייה 16:00–21:00, והחזית מוארת עד חצות. המופע חוזר בכל שעה עגולה, אז ב-17:00 מתאים.", img: "broglie" },
            { map: "Place Kléber, Strasbourg", t: "17:45", end: "18:20", kind: "sight", what: "Place Kléber, מופע האור והמוזיקה של העץ ב-18:00", walk: "5 דק'", pri: "חובה", show: true, note: "תוכנית 24.12 הרשמית (נבדק ב-18.12): מופע אור עם מוזיקה של העץ 16:00–21:00, ובלי מוזיקה 22:00–24:00. המופע חוזר בכל שעה עגולה, אז ב-18:00 מתאים", img: "kleber" }
          ]
        },
        {
          name: "חלק ד'", range: "18:20–21:30", title: "ארוחת חג וסיבוב אחרון",
          rows: [
            { t: "21:00", end: "21:30", kind: "sight", what: "סיבוב אחרון באורות (רשות)", img: "maroquin" },
            { map: "Mercure Strasbourg Centre, 25 Rue Thomann, Strasbourg", t: "21:30", kind: "stay", what: "חזרה למלון ואריזה לקראת הרכבת של 07:21", img: "sxb-gare" }
          ]
        }
      ]
    },
    {
      id: "d25", n: "25", date: "25.12", weekday: "שישי", city: "colmar", live: true, done: true,
      title: "קולמר בחג המולד – עיר עתיקה, שווקי כריסמס, תעלות ותאורת חג",
      note: "קולמר פתוחה ב-25.12 (שטרסבורג כבר סגורה). כל ששת השווקים פתוחים 10:00–20:00 לפי עמוד השעות הרשמי ועמודי השווקים, השוק הגורמה והגלגל הענק 11:00–22:00. שקיעה בסביבות 16:40.",
      facts: ["🏨 Grand Hôtel Bristol, ‏7 Place de la Gare, מול התחנה", "🚆 TER ‏07:21 ← 07:57, הוזמן", "🎄 שווקים 10:00–20:00", "🍴 שוק גורמה וגלגל ענק 11:00–22:00", "🎠 Place Rapp ‏11:00–20:00", "🌅 שקיעה ~16:40"],
      alert: "Musée Unterlinden סגור ב-25.12 ולכן לא בתכנית. Maison des Têtes לא נכלל. מיסת חג המולד ב-Saint-Martin היא 11:00–12:30, והביקור שלנו ב-14:05, אחרי המיסה.",
      parts: [
        {
          name: "חלק א'", range: "06:15–10:00", title: "מעבר לקולמר והעיר העתיקה באור יום",
          rows: [
            { t: "06:15", end: "06:40", kind: "stay", status: "plan", dur: "25 דק'", what: "התארגנות וצ'ק-אאוט ב-Mercure Strasbourg Centre", note: "המזוודות ארוזות מהערב.", img: "strasbourg" },
            { t: "06:40", end: "07:00", kind: "walk", status: "plan", dur: "20 דק'", what: "הליכה לתחנת הרכבת Gare de Strasbourg", img: "sxb-gare" },
            { map: "Gare de Colmar", stopKind: "transport", t: "07:21", end: "07:57", kind: "transport", status: "booked", dur: "36 דק'", what: "רכבת TER שטרסבורג ← קולמר", note: "מחלקה שנייה, ישיבה חופשית (בלי מקומות מסומנים).", img: "tgv" },
            { site: "https://grand-hotel-bristol.com/fr/", map: "Grand Hôtel Bristol, 7 Place de la Gare, Colmar", t: "08:05", end: "08:20", kind: "stay", status: "booked", dur: "15 דק'", walk: "2 דק' (מול התחנה)", what: "השארת מזוודות ב-Grand Hôtel Bristol", note: "המלון מול תחנת הרכבת.", unverified: "שאפשר להשאיר מזוודות לפני הצ'ק-אין, לאשר מול המלון", img: "colmar-gare" },
            { map: "Grand Hôtel Bristol, 7 Place de la Gare, Colmar", t: "08:20", end: "08:45", kind: "breakfast", status: "plan", dur: "25 דק'", what: "ארוחת בוקר בקולמר", note: "המקום עוד לא נבחר: בוחרים בקולמר בבוקר, לפי מה שפתוח.", img: "turenne" },
            { t: "08:45", end: "09:05", kind: "walk", status: "plan", dur: "20 דק'", what: "הליכה מהמלון לעיר העתיקה", note: "עד Quai de la Poissonnerie, כ-1.5 ק\"מ (כ-20 דק' לפי מסלול הולכי רגל)." },
            { map: "Quai de la Poissonnerie, Colmar", t: "09:05", end: "09:30", kind: "sight", status: "plan", pri: "גבוהה", dur: "25 דק'", what: "Quai de la Poissonnerie", place: "רובע הדייגים",
              notesTitle: "מה עושים", notes: ["בתי הדייגים הצבעוניים", "השתקפויות במים", "Marché Couvert מבחוץ", "הליכה לאורך התעלה"],
              photo: "ההשתקפויות של הבתים בתעלה, בעיקר מהגדה שמול הבתים.", hours: "אזור פתוח, בלי שעות", img: "poissonnerie" },
            { map: "Petite Venise, Colmar", t: "09:35", end: "10:00", kind: "sight", status: "plan", pri: "חובה", dur: "25 דק'", walk: "4 דק'", what: "La Petite Venise", place: "התעלות ו-Rue de Turenne",
              notesTitle: "מה עושים", notes: ["הליכה לאורך התעלות", "בתי העץ הצבעוניים (קולומבאז')", "הסמטאות מסביב לפני שהשווקים נפתחים"],
              photo: "הגשר ב-Rue de Turenne: התצפית הקלאסית על התעלה. בבוקר כמעט אין אנשים.", hours: "אזור פתוח, בלי שעות", img: "turenne" }
          ]
        },
        {
          name: "חלק ב'", range: "10:00–14:00", title: "שווקי כריסמס וארוחת צהריים",
          rows: [
            { site: "https://www.noel-colmar.com/fr/agenda-de-noel/F235007624_marche-de-noel-des-enfants-petite-venise-colmar", map: "Place des Six Montagnes Noires, Colmar", t: "10:00", end: "10:40", kind: "market", mk: 1, status: "plan", pri: "חובה", dur: "40 דק'", walk: "דקה, צמוד לגשר", what: "שוק Petite Venise", place: "Place des Six Montagnes Noires",
              notesTitle: "מה עושים", notes: ["בקתות צבעוניות, קישוטים וקרוסלה, אווירה משפחתית", "לטעום מיץ תפוחים חם ומתובל", "חוזרים לכאן בחושך (17:00 בערך)"], hours: "25.12: 10:00–20:00", img: "six-montagnes" },
            { map: "Maison Pfister, 11 Rue des Marchands, Colmar", t: "10:50", end: "11:15", kind: "sight", status: "plan", pri: "גבוהה", dur: "25 דק'", walk: "8 דק', דרך Rue des Tanneurs", what: "Maison Pfister ו-Rue des Marchands", place: "11 Rue des Marchands",
              notesTitle: "מה עושים", notes: ["Maison Pfister, בית רנסנס משנת 1537: מרפסת עץ מגולפת וחזית מצוירת", "Maison Schongauer והבתים ההיסטוריים מסביב", "הליכה ב-Rue des Marchands המקושט"],
              photo: "Maison Pfister מהפינה של Rue Mercière, כך רואים את המרפסת ואת המגדל.", hours: "מבחוץ בלבד", img: "pfister" },
            { site: "https://www.noel-colmar.com/fr/agenda-de-noel/F235007623_marche-de-noel-place-des-dominicains-colmar", map: "Place des Dominicains, Colmar", t: "11:20", end: "12:00", kind: "market", mk: 2, status: "plan", pri: "חובה", dur: "40 דק'", walk: "5 דק'", what: "שוק Place des Dominicains", place: "Place des Dominicains",
              notesTitle: "מה עושים", notes: ["אחד השווקים החשובים בקולמר, כ-60 בקתות", "קישוטי חג, מתנות ומלאכת יד מקומית", "כנסיית הדומיניקנים מבחוץ", "חוזרים בערב לראות את הכנסייה והוויטראז'ים מוארים"], hours: "25.12: 10:00–20:00", img: "dominicains" },
            { site: "https://www.noel-colmar.com/fr/agenda-de-noel/F235007979_marche-de-noel-place-jeanne-darc-colmar", map: "Place Jeanne d'Arc, Colmar", t: "12:05", end: "12:40", kind: "market", mk: 3, status: "plan", pri: "גבוהה", dur: "35 דק'", walk: "6 דק'", what: "שוק Place Jeanne d'Arc", place: "Place Jeanne d'Arc",
              notesTitle: "מה עושים", notes: ["אווירה של כפר אלזסי מסורתי", "גבינות, יינות, עוגיות חג, פן דפיס ומתנות אוכל", "חוזרים בערב (18:30)"], hours: "25.12: 10:00–20:00", img: "jeanne-darc" }
          ]
        },
        {
          name: "חלק ג'", range: "14:05–16:30", title: "כנסיית Saint-Martin והשווקים הנוספים",
          rows: [
            { site: "https://www.noel-colmar.com/fr/agenda-de-noel/F235013745_messe-du-jour-de-noel-collegiale-saint-martin-colmar", map: "Collégiale Saint-Martin, Colmar", t: "14:05", end: "14:35", kind: "sight", status: "plan", pri: "גבוהה", dur: "30 דק'", walk: "8 דק', דרך Grand'Rue", what: "Collégiale Saint-Martin", place: "Place de la Cathédrale",
              notesTitle: "מה עושים", notes: ["ביקור בפנים: אדריכלות גותית, ויטראז'ים, עוגב וקישוטי חג", "אם הכניסה מוגבלת, מבחוץ ובכיכר מסביב"],
              hours: "25.12: הכנסייה פתוחה 10:00–19:00, מיסת חג 11:00–12:30, כניסה חופשית", note: "הביקור שלנו אחרי המיסה, כך שלא אמור להיות טקס בזמן הביקור.", unverified: "שעות 2026 הסופיות לא פורסמו במפורש. לוודא במקום", img: "saint-martin" },
            { site: "https://www.noel-colmar.com/fr/agenda-de-noel/F235007664_marche-de-noel-des-artisans-au-koifhus-colmar", map: "Koïfhus, Colmar", t: "14:40", end: "15:15", kind: "market", mk: 4, status: "plan", pri: "גבוהה", dur: "35 דק'", walk: "2 דק'", what: "שוק האומנים המקורה ב-Koïfhus", place: "29 Grand'Rue, בבית המכס ההיסטורי",
              notesTitle: "מה עושים", notes: ["תכשיטים, קרמיקה, עבודות עץ ואמנות בעבודת יד", "הפסקה קצרה מהקור"], hours: "25.12: 10:00–20:00", img: "koifhus" },
            { site: "https://www.noel-colmar.com/fr/agenda-de-noel/F235007626_marche-de-noel-place-de-lancienne-douane-colmar", map: "Place de l'Ancienne Douane, Colmar", t: "15:15", end: "16:00", kind: "market", mk: 5, status: "plan", pri: "חובה", dur: "45 דק'", walk: "צמוד", what: "שוק Place de l'Ancienne Douane", place: "ליד ה-Koïfhus",
              notesTitle: "מה עושים", notes: ["בקתות העץ של חג המולד, כ-50 בקתות", "מזרקת Schwendi", "נשנושים מקומיים ויין חם", "חוזרים בחושך (19:30)"],
              photo: "ה-Koïfhus עם הגג הצבעוני מעל הכיכר, והתעלה מאחור.", hours: "25.12: 10:00–20:00", img: "ancienne-douane" },
            { site: "https://www.noel-colmar.com/fr/agenda-de-noel/F235017350_noel-feerique-colmar", map: "Place Rapp, Colmar", t: "16:10", end: "16:30", kind: "sight", extra: true, status: "opt", dur: "20 דק'", walk: "7 דק'", what: "Noël Féérique ב-Place Rapp", place: "Place Rapp",
              notesTitle: "מה עושים", notes: ["אזור אטרקציות חגיגי: Carrousel 1900, הקרוסלה הגדולה מסוסי עץ בצרפת", "מתקנים לילדים ולמבוגרים וקישוטי חג", "סיבוב בקרוסלה, אם רוצים (בתשלום)"],
              hours: "25.12: 11:00–20:00 לפי עמוד השעות הרשמי (נבדק ב-18.12)", unverified: "מחיר הקרוסלה לא פורסם. אפשר לברר בטלפון 03 89 29 64 39", note: "זה אזור אטרקציות, לא אחד מששת השווקים הרשמיים.", img: "rapp" }
          ]
        },
        {
          name: "חלק ד'", range: "16:40–19:50", title: "שקיעה, הגלגל הענק והשווקים המוארים",
          rows: [
            { map: "Rue de Turenne, Colmar", t: "16:40", end: "17:20", kind: "photo", status: "plan", pri: "חובה", dur: "40 דק'", walk: "12 דק', דרך Rue des Tanneurs", what: "La Petite Venise בשקיעה ובחושך", place: "הגשר ב-Rue de Turenne, Quai de la Poissonnerie ו-Place des Six Montagnes Noires",
              notesTitle: "מה עושים", notes: ["חוזרים לגשר ב-Rue de Turenne", "הבתים הצבעוניים בשעה הכחולה", "הליכה לאורך Quai de la Poissonnerie: השתקפויות של אורות החג בתעלות", "חוזרים לשוק Petite Venise המואר"],
              photo: "⭐ אחת מהזדמנויות הצילום והווידאו הטובות בטיול: השעה הכחולה מיד אחרי השקיעה (~16:40–17:15).", img: "turenne-nuit" },
            { site: "https://sweet-narcisse.fr/fr", map: "Sweet Narcisse, Pont Saint-Pierre, 10 Rue de la Herse, Colmar", t: "16:40", end: "17:05", kind: "sight", extra: true, status: "opt", dur: "כ-25 דק'", walk: "ליד Petite Venise", what: "אופציה: שייט בתעלות עם Sweet Narcisse", place: "יציאה מ-Pont Saint-Pierre", unverified: "זמינות ושעות ב-25.12 לא אומתו" },
            { site: "https://www.noel-colmar.com/fr/marches-de-noel-de-colmar/a-voir-et-a-faire/la-grande-roue", map: "Grande Roue, 2 Rue de la Montagne Verte, Colmar", t: "17:30", end: "18:00", kind: "sight", status: "opt", dur: "30 דק', כולל תור", walk: "5 דק'", what: "Grande Roue – הגלגל הענק", place: "Montagne Verte, ליד השוק הגורמה",
              notesTitle: "מה עושים", notes: ["גגות קולמר ואורות החג מלמעלה", "אם התור ארוך, הראות גרועה או מזג האוויר לא מתאים: לדחות או לוותר"],
              hours: "כל יום 11:00–22:00 (גם 25.12)", note: "מחיר: מבוגר 10 €, ילד מתחת ל-1.20 מ' 8 €, לפי האתר הרשמי.", img: "grande-roue" },
            { site: "https://www.noel-colmar.com/fr/agenda-de-noel/F235015379_marche-de-noel-marche-gourmand-colmar", map: "Plateau sportif de la Montagne Verte, Colmar", t: "18:00", end: "18:25", kind: "market", mk: 6, status: "plan", dur: "25 דק'", walk: "צמוד", what: "Marché Gourmand – השוק הגורמה", place: "Plateau sportif de la Montagne Verte, ‏2 Rue de la Montagne Verte",
              notesTitle: "מה עושים", notes: ["דוכני האוכל של השפים (9 בקתות שפים)", "נשנוש קטן או משקה", "לא אוכלים כאן ארוחת ערב"], hours: "כל יום 11:00–22:00 (גם 25.12)", img: "colmar-noel" },
            { map: "Place Jeanne d'Arc, Colmar", t: "18:30", end: "18:50", kind: "market", mk: 3, night: true, status: "plan", dur: "20 דק'", walk: "4 דק'", what: "Place Jeanne d'Arc בחושך", notesTitle: "מה עושים", notes: ["הבתים המוארים ודוכני האוכל", "להשלים קניות של אוכל מקומי ומתנות"], hours: "עד 20:00", img: "jeanne-darc" },
            { map: "Rue des Clefs, Colmar", t: "18:50", end: "19:00", kind: "photo", status: "plan", dur: "10 דק', כולל הליכה", walk: "3 דק'", what: "Rue des Clefs", notesTitle: "מה עושים", notes: ["רחוב הקניות המקושט", "לצלם את אורות החג ואת חלונות הראווה"], img: "colmar-nuit" },
            { map: "Place des Dominicains, Colmar", t: "19:00", end: "19:20", kind: "market", mk: 2, night: true, status: "plan", pri: "גבוהה", dur: "20 דק'", walk: "3 דק'", what: "Place des Dominicains בחושך",
              notesTitle: "מה עושים", notes: ["כנסיית הדומיניקנים והוויטראז'ים מוארים", "השוק בלילה, צילומים והשלמת מזכרות"], hours: "עד 20:00", img: "dominicains" },
            { map: "Rue des Marchands, Colmar", t: "19:20", end: "19:30", kind: "photo", status: "plan", dur: "10 דק', כולל הליכה", walk: "4 דק'", what: "Rue des Marchands ו-Maison Pfister בחושך", notesTitle: "מה עושים", notes: ["החזיתות ההיסטוריות עם אורות החג"], img: "pfister" },
            { map: "Place de l'Ancienne Douane, Colmar", t: "19:30", end: "19:50", kind: "market", mk: 5, night: true, status: "plan", pri: "חובה", dur: "20 דק'", walk: "2 דק'", what: "Place de l'Ancienne Douane בחושך",
              notesTitle: "מה עושים", notes: ["ה-Koïfhus והמדרגות ההיסטוריות מוארים", "לצלם את מזרקת Schwendi", "האווירה האחרונה של השוק לפני שהבקתות נסגרות ב-20:00"], hours: "עד 20:00", img: "ancienne-douane" }
          ]
        },
        { name: "חלק ה'", range: "20:00–22:00", title: "ארוחת ערב (עוד לא נבחר איפה)", rows: [
          { t: "20:00", end: "21:30", kind: "dinner", status: "idea", what: "ארוחת ערב בקולמר, עוד לא נבחר איפה",
            notesTitle: "פתוחות ב-25.12 בערב לפי הרשימה הרשמית", notes: ["Chez Hansi, 23 Rue des Marchands: בלי הזמנות בתקופת השווקים", "Au Koïfhus, 2 Place de l'Ancienne Douane: בלי הזמנות בתקופת השווקים", "Brasserie chez Jeanne, 4 Place Jeanne d'Arc: מקבלים הזמנות", "L'Alsako, 50 Grand Rue", "Au Fer Rouge, 52 Grand Rue", "Le Stam, 1 Place des Dominicains", "Brasserie le Schwendi, 23-25 Grand Rue"],
            site: "https://www.noel-colmar.com/images/2026/Liste-restaurants_noel_2026_Colmar.pdf", img: "ancienne-douane" },
          { map: "Grand Hôtel Bristol, 7 Place de la Gare, Colmar", t: "21:30", end: "22:00", kind: "stay", status: "booked", dur: "30 דק'", walk: "20 דק' (1.5 ק\"מ) מ-Ancienne Douane", what: "חזרה למלון וצ'ק-אין", unverified: "שאפשר לעשות צ'ק-אין מאוחר, לאשר מול המלון", img: "colmar-gare" }
        ] }
      ],
      routes: [
        { name: "בוקר", km: 1.5, min: 20, stops: ["Grand Hôtel Bristol, 7 Place de la Gare, Colmar", "Rue de Turenne, Colmar", "Quai de la Poissonnerie, Colmar"] },
        { name: "שווקי הבוקר", km: 2.0, min: 26, stops: ["Quai de la Poissonnerie, Colmar", "Place des Six Montagnes Noires, Colmar", "Rue des Tanneurs, Colmar", "Maison Pfister, 11 Rue des Marchands, Colmar", "Place des Dominicains, Colmar", "Place Jeanne d'Arc, Colmar", "La Cour des Anges, 4 Place de l'Ancienne Douane, Colmar"] },
        { name: "אחר הצהריים", km: 1.3, min: 18, stops: ["La Cour des Anges, 4 Place de l'Ancienne Douane, Colmar", "Grand'Rue, Colmar", "Collégiale Saint-Martin, Colmar", "Koïfhus, Colmar", "Place de l'Ancienne Douane, Colmar", "Place Rapp, Colmar"] },
        { name: "שקיעה", km: 1.3, min: 18, stops: ["Place Rapp, Colmar", "Rue des Tanneurs, Colmar", "Rue de Turenne, Colmar", "Place des Six Montagnes Noires, Colmar", "Quai de la Poissonnerie, Colmar", "Grande Roue, 2 Rue de la Montagne Verte, Colmar", "Plateau sportif de la Montagne Verte, Colmar"] },
        { name: "השווקים המוארים", km: 1.3, min: 17, stops: ["Plateau sportif de la Montagne Verte, Colmar", "Place Jeanne d'Arc, Colmar", "Rue des Clefs, Colmar", "Place des Dominicains, Colmar", "Rue des Marchands, Colmar", "Maison Pfister, 11 Rue des Marchands, Colmar", "Place de l'Ancienne Douane, Colmar"] },
        { name: "חזרה למלון", km: 1.5, min: 20, stops: ["Place de l'Ancienne Douane, Colmar", "Grand Hôtel Bristol, 7 Place de la Gare, Colmar"] }
      ],
      streets: {
        title: "הרחובות המקושטים ונקודות הצילום שאסור לפספס",
        times: [["🌄 בוקר מוקדם, לפני ההמונים", "09:00–10:00"], ["🌅 שקיעה", "~16:40"], ["🔵 השעה הכחולה, מיד אחרי השקיעה", "~16:40–17:15"], ["✨ אורות החג בחושך", "מ-17:00"]],
        list: [
          { name: "Rue des Marchands", map: "Rue des Marchands, Colmar", img: "pfister", what: "בתים היסטוריים וחזיתות מקושטות, כולל Maison Pfister ו-Maison Schongauer.", when: "10:50 ושוב ב-19:20 בחושך" },
          { name: "Grand'Rue", map: "Grand'Rue, Colmar", img: "grandrue-colmar", what: "הרחוב המרכזי, עם אורות חג וחנויות. מחבר בין ה-Koïfhus לכיכר של Saint-Martin.", when: "בהליכה מהצהריים ל-Saint-Martin (14:00) ובחזרה ל-Koïfhus" },
          { name: "Rue des Tanneurs", map: "Rue des Tanneurs, Colmar", img: "tanneurs-colmar", what: "רובע הבורסקאים ההיסטורי: בתי עץ גבוהים עם עליות גג פתוחות לייבוש עורות.", when: "בדרך ל-Maison Pfister (10:45) ובדרך לשקיעה (16:30)" },
          { name: "Rue de Turenne", map: "Rue de Turenne, Colmar", img: "turenne", what: "הגשר המפורסם של Petite Venise, עם התצפית על התעלה.", when: "09:35 בבוקר, ושוב בשקיעה 16:40" },
          { name: "Quai de la Poissonnerie", map: "Quai de la Poissonnerie, Colmar", img: "poissonnerie", what: "בתי הדייגים הצבעוניים והשתקפויות במים.", when: "09:05, ושוב בשעה הכחולה" },
          { name: "Rue des Clefs", map: "Rue des Clefs, Colmar", img: "colmar-nuit", what: "רחוב קניות מקושט עם אורות וחלונות ראווה.", when: "18:50 בחושך" }
        ]
      },
      taste: {
        title: "מה לטעום בקולמר",
        phrase: { fr: "Est-ce possible de préparer ce plat sans porc et sans lardons, s'il vous plaît ?", he: "האם אפשר להכין את המנה ללא חזיר וללא בייקון, בבקשה?" },
        where: [["Place Jeanne d'Arc", "מוצרי אוכל מקומיים, גבינות ועוגיות"], ["Place des Six Montagnes Noires", "מיץ תפוחים חם ונשנושים מתוקים"], ["Place de l'Ancienne Douane", "נשנושים חגיגיים ויין חם"], ["Marché Gourmand", "מנות של שפים וקינוחים"]],
        list: [
          { id: "rosti", fr: "Rösti", he: "לביבות תפוחי אדמה פריכות, לפעמים עם גבינה. לבחור גרסה בלי חזיר.", img: "rosti" },
          { id: "kougelhopf", fr: "Kougelhopf", he: "עוגת שמרים אלזסית מסורתית עם שקדים.", img: "kougelhopf" },
          { id: "marrons", fr: "Marrons chauds", he: "ערמונים קלויים וחמים.", img: "marrons" },
          { id: "jus-pomme", fr: "Jus de pomme chaud", he: "מיץ תפוחים חם ומתובל, בלי אלכוהול.", emoji: "🍎" },
          { id: "bredele", fr: "Bredele", he: "עוגיות חג אלזסיות.", img: "bredele" },
          { id: "crepe", fr: "Crêpe", he: "קרפ צרפתי חם ומתוק.", img: "crepe" },
          { id: "mannele", fr: "Mannele", he: "בריוש בצורת דמות קטנה. אופים אותו לחג סנט ניקולס (6.12), אז ייתכן שכבר לא יימכר.", emoji: "🥯" },
          { id: "vinblanc", fr: "Vin chaud blanc", he: "יין לבן חם ומתובל.", img: "vinblanc" },
          { id: "vinrouge", fr: "Vin chaud rouge", he: "יין אדום חם ומתובל.", img: "vinrouge" },
          { id: "tarte", fr: "Tarte flambée", he: "מאפה אלזסי דק ופריך. להזמין רק גרסה בלי חזיר.", img: "flammekueche" },
          { id: "raclette", fr: "Raclette", he: "גבינה מותכת עם תפוחי אדמה או לחם, בלי בשר חזיר.", img: "raclette" },
          { id: "munster", fr: "Munster", he: "גבינה אלזסית מקומית.", img: "munster" },
          { id: "paindepices", fr: "Pain d'épices", he: "עוגת דבש ותבלינים.", img: "paindepices" },
          { id: "spatzle", fr: "Spätzle", he: "בצקניות אלזסיות, רצוי ברוטב שמנת ופטריות.", img: "spatzle" },
          { id: "bretzel", fr: "Bretzel", he: "פרעצל אלזסי מסורתי.", img: "bretzel" }
        ]
      },
      mkSum: [
        { mk: 1, name: "Petite Venise", place: "Place des Six Montagnes Noires", hours: "10:00–20:00", visits: ["10:00–10:40", "שוב בשקיעה, ~17:00"], total: "35 דק' + ביקור ערב", what: "קרוסלה, בקתות צבעוניות, אווירה משפחתית" },
        { mk: 2, name: "Place des Dominicains", hours: "10:00–20:00", visits: ["11:20–12:00", "19:00–19:20"], total: "60 דק'", what: "כ-60 בקתות, הכנסייה המוארת" },
        { mk: 3, name: "Place Jeanne d'Arc", hours: "10:00–20:00", visits: ["12:05–12:40", "18:30–18:50"], total: "55 דק'", what: "אוכל מקומי, גבינות, יין, עוגיות" },
        { mk: 4, name: "Koïfhus (מקורה)", hours: "10:00–20:00", visits: ["14:40–15:15"], total: "35 דק'", what: "אומנים, מלאכת יד, מקום חם" },
        { mk: 5, name: "Place de l'Ancienne Douane", hours: "10:00–20:00", visits: ["15:15–16:00", "19:30–19:50"], total: "65 דק'", what: "כ-50 בקתות, מזרקת Schwendi, ה-Koïfhus מואר" },
        { mk: 6, name: "Marché Gourmand", place: "Montagne Verte", hours: "11:00–22:00", visits: ["18:00–18:25"], total: "25 דק'", what: "9 בקתות שפים, ליד הגלגל הענק" },
        { extra: true, name: "Noël Féérique", place: "Place Rapp", hours: "11:00–20:00", visits: ["16:10–16:30"], total: "20 דק'", what: "Carrousel 1900 ומתקנים, אטרקציה ולא שוק" }
      ]
    },
    {
      id: "d26", n: "26", date: "26.12", weekday: "שבת", city: "colmar", city2: "paris", live: true, area: "בטורקהיים, במונסטר ובקולמר",
      zooms: [{ name: "טורקהיים", has: "Turckheim" }, { name: "מונסטר", has: "68140" }, { name: "קולמר", has: "Colmar" }],
      title: "טורקהיים (Turckheim), מונסטר (Munster) ורכבת ערב לפריז",
      note: "צ'ק-אאוט בבוקר, המזוודות נשארות במלון בקולמר. רכבת מקומית לטורקהיים, ממנה למונסטר, וחזרה לקולמר ב-16:53. TGV לפריז ב-19:44, הגעה ב-22:13.",
      facts: ["🚆 קולמר 09:34 ← טורקהיים 09:43", "🚆 טורקהיים 11:44 ← מונסטר 11:57", "🚆 מונסטר 16:28 ← קולמר 16:53", "🎄 שוק טורקהיים 10:00–20:00", "🎄 שוק מונסטר 14:00–19:00", "🚄 TGV לפריז 19:44", "🌫️ טורקהיים בבוקר: ערפל, 5 עד 8 מעלות", "🌤️ מונסטר בצהריים: 8 עד 11 מעלות, יבש"],
      alert: "26.12 הוא חג באלזס, והרכבות המקומיות נוסעות רק בערך פעם בשעתיים. לבדוק את השעות בבוקר ב-SNCF Connect. אם מפספסים את 16:28 ממונסטר, הרכבת הבאה היא 18:29 ומגיעה לקולמר ב-18:53: מספיק בשביל המזוודות וה-TGV, אבל בלי זמן לארוחת הערב.",
      transport: {
        note: "🚆 רכבת TER · 🚌 אוטובוס, מתחנת קולמר לתחנת République בטורקהיים (כ-100 מטר מתחנת הרכבת)",
        unverified: "השעות ממאגר תחבורה פתוח ל-26.12, שהוא חג באלזס. לבדוק בבוקר ב-SNCF Connect",
        lateFor: "19:20",
        legs: [
          {"id": "ct", "a": "קולמר", "b": "טורקהיים", "plan": "09:34", "rows": [["07:54", "08:03", "TER"], ["09:34", "09:43", "TER"], ["09:35", "09:55", "A"], ["09:40", "10:00", "815"], ["10:35", "10:55", "A"], ["11:34", "11:43", "TER"], ["11:35", "11:55", "A"], ["12:35", "12:55", "A"], ["13:34", "13:43", "TER"], ["13:35", "13:55", "A"], ["14:35", "14:55", "A"], ["15:34", "15:43", "TER"], ["15:35", "15:55", "A"], ["16:35", "16:55", "815"], ["16:35", "16:56", "A"], ["17:34", "17:43", "TER"], ["17:35", "17:57", "A"], ["18:35", "18:55", "A"], ["19:34", "19:43", "TER"], ["19:35", "19:55", "A"], ["21:32", "21:42", "TER"]]},
          {"id": "tm", "a": "טורקהיים", "b": "מונסטר", "plan": "11:44", "rows": [["08:04", "08:18", "TER"], ["09:44", "09:58", "TER"], ["11:44", "11:57", "TER"], ["13:44", "13:58", "TER"], ["15:45", "15:58", "TER"], ["17:44", "18:00", "TER"], ["19:44", "19:57", "TER"], ["21:43", "21:57", "TER"]]},
          {"id": "mc", "a": "מונסטר", "b": "קולמר", "plan": "16:28", "note": "18:29 היא האחרונה שמספיקה ל-TGV של 19:44.", "rows": [["07:18", "07:44", "TER"], ["08:50", "09:15", "TER"], ["10:30", "10:53", "TER"], ["12:42", "13:07", "TER"], ["14:30", "14:53", "TER"], ["16:28", "16:53", "TER"], ["18:29", "18:53", "TER"], ["20:28", "20:53", "TER"]]},
          {"id": "tc", "a": "טורקהיים", "b": "קולמר", "note": "הרכבת של 18:45 היא האחרונה שמספיקה ל-TGV של 19:44.", "rows": [["07:35", "07:44", "TER"], ["09:06", "09:15", "TER"], ["09:15", "09:35", "A"], ["10:15", "10:35", "A"], ["10:44", "10:53", "TER"], ["11:06", "11:21", "815"], ["11:15", "11:35", "A"], ["12:14", "12:35", "A"], ["12:57", "13:07", "TER"], ["13:14", "13:35", "A"], ["14:13", "14:34", "A"], ["14:45", "14:53", "TER"], ["15:14", "15:35", "A"], ["16:14", "16:35", "A"], ["16:44", "16:53", "TER"], ["17:11", "17:34", "A"], ["18:01", "18:15", "815"], ["18:14", "18:34", "A"], ["18:45", "18:53", "TER"], ["19:14", "19:34", "A"], ["20:44", "20:53", "TER"]]},
          {"id": "mt", "a": "מונסטר", "b": "טורקהיים", "rows": [["07:18", "07:33", "TER"], ["08:50", "09:04", "TER"], ["10:30", "10:42", "TER"], ["12:42", "12:55", "TER"], ["14:30", "14:42", "TER"], ["16:28", "16:42", "TER"], ["18:29", "18:43", "TER"], ["20:28", "20:42", "TER"]]},
          {"id": "cm", "a": "קולמר", "b": "מונסטר", "note": "רכבת ישירה, עוברת דרך טורקהיים.", "rows": [["07:54", "08:18", "TER"], ["09:34", "09:58", "TER"], ["11:34", "11:57", "TER"], ["13:34", "13:58", "TER"], ["15:34", "15:58", "TER"], ["17:34", "18:00", "TER"], ["19:34", "19:57", "TER"], ["21:32", "21:57", "TER"]]}
        ]
      },
      parts: [
        { name: "חלק א'", range: "08:45–09:43", title: "יציאה מקולמר", rows: [
          { site: "https://grand-hotel-bristol.com/fr/", map: "Grand Hôtel Bristol, 7 Place de la Gare, Colmar", t: "08:45", end: "09:10", kind: "stay", status: "plan", dur: "25 דק'", what: "צ'ק-אאוט והשארת המזוודות במלון", note: "לומר בקבלה שחוזרים לקחת אותן בסביבות 19:00.", img: "hotel-bristol" },
          { map: "Gare de Colmar", stopKind: "transport", t: "09:34", end: "09:43", kind: "transport", status: "plan", dur: "9 דק'", walk: "2 דק' מהמלון", what: "רכבת TER קולמר ← טורקהיים", leg: "ct", note: "קו Colmar–Munster–Metzeral. לקנות כרטיסים מראש ב-SNCF Connect או במכונה בתחנה, ולהיות ברציף ב-09:25.", site: "https://www.sncf-connect.com/", img: "colmar-gare" }
        ] },
        { name: "חלק ב'", range: "09:43–11:57", title: "טורקהיים", zoom: 0, rows: [
          { map: "Porte de France, Turckheim", t: "09:45", end: "10:00", kind: "photo", status: "plan", pri: "חובה", dur: "15 דק'", walk: "2 דק' מהתחנה", what: "Porte de France ו-Place Turenne", place: "השער הצרפתי, הכניסה לעיירה המוקפת חומה, מהמאה ה-14",
            notesTitle: "מה עושים", notes: ["נכנסים לעיר דרך השער", "Corps de Garde, בית המשמר, והמזרקה שלידו", "בתי העץ הצבעוניים סביב הכיכר, לפני שהשוק נפתח"], hours: "אזור פתוח, בלי שעות", img: "turckheim-porte" },
          { site: "https://www.turckheim.fr/noel-a-turckheim/", map: "Hôtel de Ville, Turckheim", t: "10:00", end: "10:30", kind: "market", status: "plan", pri: "חובה", dur: "30 דק'", walk: "2 דק'", what: "Marché des Lutins – שוק הגמדים", place: "Place de l'Hôtel de Ville",
            notesTitle: "מה עושים", notes: ["בקתות עקומות ומיוחדות של אומנים מקומיים", "לוח השנה הענק של חג המולד על הכיכר (החלונות נפתחו עד 24.12)"], hours: "26.12: 10:00–20:00", img: "turckheim-hdv" },
          { site: "https://www.turckheim.fr/noel-a-turckheim/", map: "Hôtel de Ville, Turckheim", t: "10:30", end: "10:55", kind: "food", status: "plan", dur: "25 דק'", walk: "צמוד", what: "Wiehnacht's Stewala – בית הקפה של חג המולד", place: "בתוך בניין העירייה",
            notesTitle: "מה עושים", notes: ["קפה, שוקו חם או יין חם עם עוגיות bredala", "תערוכת צעצועים ישנים", "כדורי הזכוכית של Meisenthal"], hours: "26.12: 10:00–20:00", img: "bredele" },
          { map: "Église Sainte-Anne, Turckheim", t: "10:55", end: "11:05", kind: "sight", status: "plan", dur: "10 דק'", walk: "2 דק'", what: "Église Sainte-Anne", note: "מגדל פעמונים שתחילתו ב-1190.", unverified: "שהכנסייה פתוחה לביקור בפנים", img: "turckheim-eglise" },
          { map: "Porte de Munster, Turckheim", t: "11:05", end: "11:25", kind: "sight", status: "plan", pri: "גבוהה", dur: "20 דק', כולל הליכה", what: "Grand'Rue עד Porte de Munster", place: "הרחוב הראשי של העיר העתיקה",
            notesTitle: "מה עושים", notes: ["Sentier des Contes: עמדות עם סיפורי חג לאורך הרחוב", "תיבת הדואר של סנטה ליד סדנת הגמדים", "השער מהמאה ה-14 בקצה הרחוב"], hours: "אזור פתוח, בלי שעות", img: "turckheim-munster" },
          { t: "11:25", end: "11:40", kind: "walk", status: "plan", dur: "15 דק'", what: "חזרה לתחנת הרכבת של טורקהיים", note: "לא לאחר: הרכבת הבאה למונסטר היא רק ב-13:44." },
          { map: "Gare de Turckheim", stopKind: "transport", t: "11:44", end: "11:57", kind: "transport", status: "plan", dur: "13 דק'", what: "רכבת TER טורקהיים ← מונסטר", leg: "tm", site: "https://www.sncf-connect.com/", img: "turckheim-gare" }
        ] },
        { name: "חלק ג'", range: "11:57–16:53", title: "מונסטר", zoom: 1, rows: [
          { t: "11:57", end: "12:10", kind: "walk", status: "plan", dur: "כ-10 דק'", what: "הליכה מהתחנה ל-Place du Marché" },
          { site: "https://www.munster.alsace/visiter-munster-et-sa-vallee/decouvrir-la-ville/", map: "Abbaye Saint-Grégoire, 68140 Munster", t: "13:25", end: "13:45", kind: "sight", status: "plan", pri: "גבוהה", dur: "20 דק'", walk: "2 דק'", what: "שרידי מנזר Saint-Grégoire", note: "המנזר נוסד ב-660, וסביבו צמחה העיר.", hours: "פתוח 24 שעות לפי Google Maps", img: "munster-abbaye" },
          { map: "Église Saint-Léger, 68140 Munster", t: "13:45", end: "14:00", kind: "sight", status: "plan", dur: "15 דק'", walk: "3 דק'", what: "Église Saint-Léger והרחובות סביבה", note: "בדרך להסתכל על הגגות: לפי אתר העירייה חסידות מקננות במרכז העיר.", unverified: "שהכנסייה פתוחה לביקור, ושרואים חסידות בחורף", img: "munster-leger" },
          { site: "https://www.noel-colmar.com/fr/agenda-de-noel/F231001855_marche-de-noel-au-coeur-des-montagnes-munster", map: "Place du Marché, 68140 Munster", t: "14:00", end: "15:15", kind: "market", status: "plan", pri: "חובה", dur: "75 דק'", walk: "3 דק'", what: "שוק חג המולד של מונסטר", place: "Place du Marché, ליד הכנסייה הפרוטסטנטית",
            notesTitle: "מה עושים", notes: ["דוכנים של עמק מונסטר", "לטעום ולקנות גבינת Munster (לקחת ארוזה היטב, הריח חזק)", "הכנסייה הפרוטסטנטית מ-1867–1873, מבחוץ"], hours: "26.12: נפתח רק ב-14:00, עד 19:00", img: "munster-noel" },
          { t: "15:15", end: "16:10", kind: "walk", status: "opt", dur: "55 דק'", what: "זמן חופשי במונסטר", notesTitle: "רעיונות", notes: ["להסתובב לאט סביב הכיכר המרכזית וליהנות מהאווירה השקטה של העמק", "קפה ועוגה במרכז", "Parc André Hartmann, בצד של תחנת הרכבת", "שוק האומנים של העמק, 12 Rue Saint-Grégoire (עד 27.12)"], unverified: "שעות שוק האומנים ב-26.12" },
          { map: "Gare de Munster, 68140 Munster", stopKind: "transport", t: "16:28", end: "16:53", kind: "transport", status: "plan", dur: "25 דק'", walk: "להיות בתחנה ב-16:20", what: "רכבת TER מונסטר ← קולמר", leg: "mc", site: "https://www.sncf-connect.com/", img: "munster-gare" }
        ] },
        { name: "חלק ד'", range: "16:53–19:30", title: "ארוחת ערב ליד המלון והתחנה", rows: [
          { map: "Gare de Colmar", stopKind: "transport", t: "16:53", kind: "walk", status: "plan", dur: "כ-12 דק'", what: "מהתחנה ישר לארוחת הערב" },
          { map: "Grand Hôtel Bristol, 7 Place de la Gare, Colmar", t: "19:00", end: "19:15", kind: "stay", status: "plan", dur: "15 דק'", walk: "כ-12 דק' מהמסעדה, לצאת ב-18:45", what: "איסוף המזוודות מהמלון", note: "משם לתחנה ממול. להיות ברציף עד 19:30.", img: "hotel-bristol" }
        ] },
        { name: "חלק ה'", range: "19:30–23:00", title: "רכבת לפריז", rows: [
          { map: "Gare de Colmar", t: "19:44", end: "22:13", kind: "transport", status: "booked", what: "TGV קולמר ← Paris Gare de l'Est", note: "קרון 6, מושבים 632, 633. להיות ברציף עד 19:30.", img: "tgv" },
          { site: "https://www.hotellondon.fr/", map: "Hôtel London, 32 Boulevard des Italiens, Paris", t: "22:45", kind: "stay", status: "booked", what: "צ'ק-אין: Hotel London", note: "32 Boulevard des Italiens. לוודא שהמלון מקבל צ'ק-אין מאוחר.", img: "italiens" }
        ] }
      ]
    },
    {
      id: "d27", n: "27", date: "27.12", weekday: "ראשון", city: "paris", live: true,
      title: "פריז הקלאסית – מגדל אייפל, נוטרדאם ושווקי הכריסמס",
      note: "יום ראשון מלא בפריז: האתרים האייקוניים של העיר ושלושה שווקי כריסמס.",
      facts: ["🏨 Hôtel London, ‏32 Boulevard des Italiens", "🚇 מטרו 9 מ-Richelieu–Drouot", "🗼 מגדל אייפל 09:30–00:45", "🎄 3 שווקים: Champs-Élysées, נוטרדאם, Hôtel de Ville", "🌆 חושך מ-~17:00"],
      alert: "שוק נוטרדאם נסגר סופית היום, ולכן הוא בעדיפות. שום דבר עוד לא הוזמן: לא כרטיסים למגדל אייפל, לא ארוחת צהריים ולא ארוחת ערב.",
      parts: [
        {
          name: "חלק א'", range: "08:35–12:10", title: "טרוקדרו, מגדל אייפל ו-Champ de Mars",
          rows: [
            { site: "https://www.hotellondon.fr/", map: "Hôtel London, 32 Boulevard des Italiens, Paris", t: "08:35", end: "08:40", kind: "stay", status: "plan", dur: "5 דק'", what: "יציאה מ-Hôtel London", note: "ארוחת בוקר לפני היציאה (המקום לא נקבע).", img: "italiens" },
            { t: "08:40", end: "09:00", kind: "transport", status: "plan", dur: "כ-20 דק'", what: "מטרו 9 מ-Richelieu–Drouot ל-Trocadéro", note: "התחנה Richelieu–Drouot ליד המלון. קו 9 ישיר, כיוון Pont de Sèvres, 9 תחנות, כ-15 דק' נסיעה. כרטיס Métro-Train-RER (‏2.55 € ב-2026).", unverified: "זמן הנסיעה מאתר מסלולים חיצוני (אתר RATP לא היה נגיש לבדיקה). לבדוק ב-Google Maps ביום", img: "step-station" },
            { map: "Place du Trocadéro, Paris", t: "09:00", end: "09:35", kind: "photo", status: "plan", pri: "חובה", dur: "35 דק'", walk: "יציאה מתחנת Trocadéro", what: "Place du Trocadéro", place: "הרחבה של Palais de Chaillot",
              notesTitle: "מה עושים", notes: ["התצפית הקלאסית על מגדל אייפל", "Palais de Chaillot והגנים שיורדים לסיין", "בבוקר עוד שקט: כפר החורף ומשטח ההחלקה בגנים נפתחים רק ב-10:00"],
              photo: "מהרחבה העליונה, בין שני האגפים של Palais de Chaillot, מול המגדל.", hours: "אזור פתוח, בלי שעות", unverified: "תאריכי כפר החורף ומשטח ההחלקה שונים בין המקורות", img: "trocadero" },
            { site: "https://ticket.toureiffel.paris/en", map: "Tour Eiffel, Paris", t: "09:50", end: "11:50", kind: "sight", status: "plan", pri: "חובה", dur: "שעתיים", walk: "כ-17 דק' (1.3 ק\"מ) דרך Pont d'Iéna", what: "מגדל אייפל", place: "Champ de Mars",
              notesTitle: "מה עושים", notes: ["הליכה מתחת למגדל ובגנים מסביב", "רשות: עלייה למגדל, רק עם כרטיס שהוזמן מראש", "בקומה הראשונה יש מרפסת חג"],
              hours: "27.12: 09:30–00:45 (שעות החופשה 18.12–2.1, לפי paris.fr)", note: "מחירים למבוגר לפי paris.fr: מעלית לקומה 2 – 23.50 €, מעלית עד הפסגה – 36.70 €, מדרגות לקומה 2 – 14.80 €. לא הוזמנו כרטיסים.",
              unverified: "זמינות כרטיסים ל-27.12 לא נבדקה (אתר הכרטיסים לא היה נגיש). הפסגה עלולה להיסגר במזג אוויר רע או בעומס", img: "eiffel" },
            { map: "Champ de Mars, Paris", t: "11:50", end: "12:10", kind: "photo", status: "plan", dur: "20 דק'", walk: "6 דק'", what: "Champ de Mars", place: "הגן שמתחת למגדל",
              notesTitle: "מה עושים", notes: ["הליכה בגן הארוך", "תמונה של המגדל מהצד השני"], photo: "מאמצע הגן, עם הדשא והשבילים בחזית.", hours: "גן פתוח", img: "champ-de-mars" }
          ]
        },
        {
          name: "חלק ב'", range: "12:15–16:00", title: "ארוחת צהריים, Invalides, Pont Alexandre III ושוק Champs-Élysées",
          rows: [
            { site: "https://www.musee-armee.fr/", map: "Les Invalides, Paris", t: "13:45", end: "14:15", kind: "sight", status: "plan", pri: "גבוהה", dur: "30 דק'", walk: "16 דק' (1.2 ק\"מ)", what: "Les Invalides", place: "Esplanade des Invalides",
              notesTitle: "מה עושים", notes: ["החזית של Hôtel des Invalides והכיפה המוזהבת", "הליכה ב-Esplanade לכיוון הסיין", "רשות: מוזיאון הצבא וקבר נפוליאון (בתשלום, דורש יותר זמן)"],
              hours: "מוזיאון הצבא וקבר נפוליאון: כל יום 10:00–18:00, פתוח ב-27.12 (Paris je t'aime, Offi). כרטיס מלא 17 €", note: "בתכנית: מבחוץ.",
              unverified: "מסמך של משרד ההגנה נותן 10:00–17:00; השעות לא אומתו באתר הרשמי", img: "invalides" },
            { map: "Pont Alexandre III, Paris", t: "14:30", end: "14:45", kind: "photo", status: "plan", pri: "גבוהה", dur: "15 דק'", walk: "13 דק'", what: "Pont Alexandre III", place: "מעל הסיין",
              notesTitle: "מה עושים", notes: ["הפנסים והפסלים המוזהבים", "התצפית על הסיין לשני הכיוונים"], photo: "מאמצע הגשר: מגדל אייפל מצד אחד, הכיפה של Invalides מהצד השני.", hours: "גשר פתוח", img: "pont-alexandre" },
            { site: "https://legrandpalaisdeglace.fr/", map: "Grand Palais, Paris", t: "14:50", end: "15:05", kind: "sight", status: "plan", dur: "15 דק'", walk: "4 דק'", what: "Grand Palais", place: "Avenue Winston-Churchill",
              notesTitle: "מה עושים", notes: ["חזית הזכוכית והפלדה מבחוץ", "בפנים יש משטח החלקה, Grand Palais de Glace. עוד לא החלטנו אם להחליק", "החלקה: 10:00–13:00 (27 €), 14:00–19:00 (32 €), 20:00–02:00 (39 €), כולל מחליקיים. כרטיסים רק באתר הרשמי, חובה כפפות"],
              hours: "מבחוץ. ההחלקה פתוחה 12.12–6.1", img: "grand-palais" },
            { site: "https://xmaschampselysees.com/", map: "Rond-Point des Champs-Élysées, Paris", t: "15:10", end: "16:00", kind: "market", mk: 1, status: "plan", pri: "חובה", dur: "50 דק'", walk: "10 דק'", what: "שוק Champs-Élysées", place: "בגנים שבתחתית השדרה, בין Concorde ל-Rond-Point",
              notesTitle: "מה עושים", notes: ["חוזר השנה אחרי עשר שנים, כמאתיים בקתות", "נשנוש חם ויין חם", "אורות השדרה נדלקים ב-17:00, ואנחנו כבר בדרך לנוטרדאם"], hours: "27.12: 10:00–23:00 (נבדק ב-18.12)", img: "champs" }
          ]
        },
        {
          name: "חלק ג'", range: "16:00–18:45", title: "נוטרדאם, השוק האחרון ו-Hôtel de Ville",
          rows: [
            { t: "16:00", end: "16:30", kind: "transport", status: "plan", dur: "כ-25 דק'", what: "מטרו לנוטרדאם", note: "מ-Franklin D. Roosevelt בקו 1 ל-Châtelet, ואז קו 4 ל-Cité (כ-17 דק' נסיעה). אפשר גם קו 1 ישיר ל-Hôtel de Ville ומשם ללכת.", unverified: "זמן הנסיעה מאתר מסלולים חיצוני. לבדוק ב-Google Maps ביום", img: "step-signs" },
            { site: "https://resa.notredamedeparis.fr/en/", map: "Cathédrale Notre-Dame de Paris", t: "16:30", end: "16:50", kind: "sight", status: "plan", pri: "גבוהה", dur: "20 דק'", walk: "יציאה מתחנת Cité", what: "קתדרלת נוטרדאם", place: "Parvis Notre-Dame",
              notesTitle: "מה עושים", notes: ["החזית והמגדלים אחרי השחזור", "כניסה חינם. אפשר לשריין חלון בחינם באתר או באפליקציה הרשמיים", "החלונות נפתחים בהדרגה, רק כמה שעות לפני הביקור. לבדוק מ-08:00 כל שעה, ובמיוחד סביב 12:30. אם כתוב Sold out, לבדוק שוב אחר כך", "אפשר להיכנס גם בלי שריון. לפי האתר הרשמי ממתינים בממוצע פחות מ-20 דק', אבל בחופשות זה יכול להיות ארוך יותר. אם ארוך: מבחוץ בלבד"],
              hours: "ראשון: 08:15–19:30 (Sortiraparis). מיסות ב-08:30, 10:00, 11:30 ו-18:00", unverified: "לוח מיוחד ל-27.12", img: "notredame" },
            { site: "https://www.marche-de-noel-paris-notre-dame.fr/", map: "Square René Viviani, Paris", t: "16:50", end: "17:35", kind: "market", mk: 2, status: "plan", pri: "חובה", dur: "45 דק'", walk: "5 דק'", what: "שוק נוטרדאם – היום האחרון", place: "Square René-Viviani",
              notesTitle: "מה עושים", notes: ["⭐ היום האחרון של השוק השנה", "שוק אומנים קטן, רק תוצרת צרפתית: הכי טוב למתנות", "הקתדרלה מוארת מעבר לנהר"], hours: "27.12: 10:00–21:00 (נבדק ב-18.12)", night: true, img: "notredame" },
            { site: "https://www.shakespeareandcompany.com/", map: "Shakespeare and Company, 37 Rue de la Bûcherie, Paris", t: "17:35", end: "18:00", kind: "sight", status: "plan", dur: "25 דק'", walk: "3 דק'", what: "Shakespeare and Company", place: "37 Rue de la Bûcherie",
              notesTitle: "מה עושים", notes: ["חנות הספרים האנגלית המפורסמת", "📚 לבדוק אם יש: The Housemaid's Wedding", "📚 לבדוק אם יש: Water for Elephants", "הקפה הצמוד"], hours: "ראשון: חנות הספרים 12:00–19:00, הקפה 09:00–19:00 (האתר הרשמי). עלולה להיסגר מוקדם בערבי אירועים", img: "shakespeare" },
            { site: "https://www.paris.fr/evenements/venez-visiter-le-village-de-noel-sur-le-parvis-de-l-hotel-de-ville-127485", map: "Parvis de l'Hôtel de Ville, Paris", t: "18:10", end: "18:45", kind: "market", mk: 3, night: true, status: "plan", pri: "גבוהה", dur: "35 דק'", walk: "10 דק'", what: "כפר חג המולד ב-Hôtel de Ville", place: "הרחבה מול העירייה",
              notesTitle: "מה עושים", notes: ["הכפר ברחבה מול בניין העירייה", "הבניין המואר בחושך"], hours: "27.12: 11:00–21:00 (נבדק ב-18.12)", img: "hotel-de-ville" }
          ]
        },
        { name: "חלק ד'", range: "18:45–22:30", title: "ערב: שייט או Saint-Germain (לבחור אפשרות)", dinner: true, rows: [] }
      ],
      dinner: {
        def: "B",
        options: [
          { id: "A", label: "א'", title: "שייט בסיין וארוחת ערב ב-Allard", where: "Vedettes du Pont Neuf ו-Allard, ‏41 Rue Saint-André-des-Arts", time: "19:15–22:00", img: "bateaux", status: "idea",
            desc: ["שייט של שעה עם הסבר, מקצה האי Île de la Cité", "לא חוזרים לאייפל: ב-Bateaux Parisiens היציאה בדצמבר רק מרגלי המגדל", "אחרי השייט: ארוחת ערב צרפתית מסורתית ב-Allard"],
            pros: ["פריז המוארת מהמים", "סלון פנימי מחומם בסירה", "Allard פתוחה בראשון בערב לפי מישלן"],
            cons: ["לוח היציאות בערב לא אומת", "ארוחה מאוחרת, ב-20:30", "צריך להזמין את Allard"],
            budget: "שייט: 15 € לאדם אונליין (17 € במחיר מלא) לפי האתר. ארוחה: €€€ לפי מישלן", unverified: "שעות השייט בערב 27.12 ופתיחת Allard באותו ערב",
            rows: [
              { site: "https://www.vedettesdupontneuf.com/", map: "Vedettes du Pont Neuf, Square du Vert-Galant, Paris", tel: "+33146339838", t: "19:15", end: "20:15", kind: "sight", status: "opt", dur: "שעה", walk: "14 דק' מ-Hôtel de Ville", what: "שייט בסיין עם Vedettes du Pont Neuf", place: "1 Square du Vert-Galant",
                hours: "לפי Offi: כל יום 10:15–22:45, כל 30 דק', משתנה לפי עונה", unverified: "לוח היציאות לדצמבר לא נטען באתר הרשמי. לבדוק לפני", img: "bateaux" },
              { site: "https://www.restaurant-allard.fr/", map: "Allard, 41 Rue Saint-André-des-Arts, 75006 Paris", tel: "+33143264823", t: "20:30", end: "21:50", kind: "dinner", status: "idea", dur: "80 דק'", walk: "8 דק'", what: "ארוחת ערב ב-Allard", place: "41 Rue Saint-André-des-Arts",
                hours: "ראשון בערב 19:00–22:00 (לפי מישלן)", note: "ביסטרו צרפתי מסורתי של קבוצת Ducasse, ברשימת מישלן. לא הוזמן. לשאול: Est-ce que ce plat contient du porc ou des lardons ?", unverified: "פתיחה ב-27.12 לא אושרה מול המסעדה", img: "steakfrites" },
              { map: "Hôtel London, 32 Boulevard des Italiens, Paris", t: "22:00", end: "22:30", kind: "stay", status: "plan", dur: "כ-30 דק'", what: "חזרה למלון", note: "מ-Pont Neuf בקו 7 ל-Opéra, ואז קו 8 תחנה אחת ל-Richelieu–Drouot (כ-12 דק' נסיעה). או מונית.", unverified: "זמן הנסיעה לא אומת ב-RATP", img: "italiens" }
            ] },
          { id: "B", label: "ב'", title: "Saint-Germain-des-Prés וארוחת ערב ב-Semilla", where: "Semilla, ‏54 Rue de Seine", time: "19:45–21:15", img: "stgermain", status: "idea",
            desc: ["הליכה לגדה השמאלית", "כנסיית Saint-Germain-des-Prés, אחת העתיקות בפריז", "Café de Flore ו-Les Deux Magots, מבחוץ או למשקה חם", "ארוחת ערב ב-Semilla"],
            pros: ["מתאים לתכנית המקורית: ארוחה ב-19:45", "Semilla פתוחה בראשון בערב 19:00–22:30 לפי מישלן", "חזרה פשוטה במטרו"],
            cons: ["הליכה של כ-23 דק' (1.7 ק\"מ) מ-Hôtel de Ville", "צריך להזמין"],
            budget: "€€€ לפי מישלן", unverified: "פתיחת Semilla ב-27.12",
            rows: [
              { map: "Église Saint-Germain-des-Prés, Paris", t: "19:10", end: "19:40", kind: "sight", status: "plan", dur: "30 דק'", walk: "23 דק' (1.7 ק\"מ) מ-Hôtel de Ville", what: "Saint-Germain-des-Prés", place: "הכנסייה, Café de Flore ו-Les Deux Magots",
                notesTitle: "מה עושים", notes: ["הכנסייה מבחוץ, או בפנים אם פתוחה", "Café de Flore ו-Les Deux Magots", "שוק חג המולד הקטן ליד הכנסייה: כעשרים בקתות, פתוח 11:00–21:00"], img: "stgermain" },
              { site: "https://www.semillaparis.com/", map: "Semilla, 54 Rue de Seine, 75006 Paris", tel: "+33143543450", t: "19:45", end: "21:15", kind: "dinner", status: "idea", dur: "90 דק'", walk: "5 דק'", what: "ארוחת ערב ב-Semilla", place: "54 Rue de Seine",
                hours: "ראשון בערב 19:00–22:30 (לפי מישלן)", note: "ברשימת מישלן. מישלן מזכירים דג (Maigre) צלוי ברוטב Noilly Prat ומרק ארטישוק ירושלמי. לא הוזמן. לשאול: Est-ce que ce plat contient du porc ou des lardons ?", unverified: "פתיחה ב-27.12 לא אושרה מול המסעדה", img: "stgermain" },
              { map: "Hôtel London, 32 Boulevard des Italiens, Paris", t: "21:15", end: "21:45", kind: "stay", status: "plan", dur: "כ-30 דק'", what: "חזרה למלון", note: "מ-Saint-Germain-des-Prés בקו 4 ל-Strasbourg–Saint-Denis, ואז קו 8 (כיוון Balard) שלוש תחנות ל-Richelieu–Drouot, כ-23 דק'.", unverified: "זמן הנסיעה מאתר מסלולים חיצוני. לבדוק ב-Google Maps", img: "italiens" }
            ] }
        ]
      },
      routes: [
        { name: "נסיעה בבוקר", mode: "transit", how: "מטרו 9, כ-15 דק' נסיעה", stops: ["Hôtel London, 32 Boulevard des Italiens, Paris", "Place du Trocadéro, Paris"] },
        { name: "בוקר", km: 2.1, min: 29, stops: ["Place du Trocadéro, Paris", "Tour Eiffel, Paris", "Champ de Mars, Paris", "Bistro Saint-Dominique, 131 Rue Saint-Dominique, 75007 Paris"] },
        { name: "אחר הצהריים", km: 3.1, min: 42, stops: ["Bistro Saint-Dominique, 131 Rue Saint-Dominique, 75007 Paris", "Les Invalides, Paris", "Pont Alexandre III, Paris", "Grand Palais, Paris", "Rond-Point des Champs-Élysées, Paris"] },
        { name: "מעבר לנוטרדאם", mode: "transit", how: "מטרו 1 ואז 4, כ-25 דק'", stops: ["Rond-Point des Champs-Élysées, Paris", "Cathédrale Notre-Dame de Paris"] },
        { name: "נוטרדאם ו-Hôtel de Ville", km: 1.3, min: 17, stops: ["Cathédrale Notre-Dame de Paris", "Square René Viviani, Paris", "Shakespeare and Company, 37 Rue de la Bûcherie, Paris", "Parvis de l'Hôtel de Ville, Paris"] },
        { name: "אפשרות א': שייט ו-Allard", km: 1.7, min: 22, opt: "A", stops: ["Parvis de l'Hôtel de Ville, Paris", "Vedettes du Pont Neuf, Square du Vert-Galant, Paris", "Allard, 41 Rue Saint-André-des-Arts, 75006 Paris"] },
        { name: "אפשרות א': חזרה למלון", mode: "transit", opt: "A", how: "מטרו 7 ואז 8", stops: ["Allard, 41 Rue Saint-André-des-Arts, 75006 Paris", "Hôtel London, 32 Boulevard des Italiens, Paris"] },
        { name: "אפשרות ב': Saint-Germain", km: 2.1, min: 28, opt: "B", stops: ["Parvis de l'Hôtel de Ville, Paris", "Église Saint-Germain-des-Prés, Paris", "Semilla, 54 Rue de Seine, 75006 Paris"] },
        { name: "אפשרות ב': חזרה למלון", mode: "transit", opt: "B", how: "מטרו 4 ואז 8, כ-23 דק'", stops: ["Semilla, 54 Rue de Seine, 75006 Paris", "Hôtel London, 32 Boulevard des Italiens, Paris"] }
      ],
      mkHint: "3 שווקים היום. שוק נוטרדאם פתוח היום בפעם האחרונה.",
      mkSum: [
        { mk: 1, name: "Champs-Élysées", place: "בין Concorde ל-Rond-Point", hours: "10:00–23:00", visits: ["15:10–16:00"], total: "50 דק'", what: "כמאתיים בקתות, חוזר אחרי עשר שנים" },
        { mk: 2, name: "Notre-Dame", place: "Square René-Viviani", hours: "10:00–21:00", visits: ["16:50–17:35"], total: "45 דק'", what: "⭐ היום האחרון. אומנים ותוצרת צרפתית" },
        { mk: 3, name: "Hôtel de Ville", place: "הרחבה מול העירייה", hours: "11:00–21:00", visits: ["18:10–18:45"], total: "35 דק'", what: "כפר חג המולד במרכז העיר" }
      ]
    },
    {
      id: "d28", n: "28", date: "28.12", weekday: "שני", city: "paris", live: true,
      title: "פריז – מונמארטר, הלובר ושווקי הכריסמס",
      note: "יום נוסף בפריז עם שכונות היסטוריות, אמנות ושני שווקי כריסמס שונים.",
      facts: ["🏨 Hôtel London, ‏32 Boulevard des Italiens", "⛪ Sacré-Cœur ‏06:30–22:30", "🖼️ הלובר: רק עם הזמנה מראש", "🎄 2 שווקים: Tuileries ו-La Défense", "✨ אורות Champs-Élysées מ-17:00"],
      alert: "ביום שני רוב הביסטרואים במונמארטר סגורים, וגם La Maison Rose (צילום מבחוץ בלבד). הכניסה ללובר דורשת הזמנה מראש (19.12–4.1), ולכן היא לא בתכנית.",
      parts: [
        {
          name: "חלק א'", range: "09:00–12:05", title: "בוקר במונמארטר",
          rows: [
            { site: "https://www.hotellondon.fr/", map: "Hôtel London, 32 Boulevard des Italiens, Paris", t: "09:00", end: "09:00", kind: "stay", status: "plan", what: "יציאה מ-Hôtel London", note: "ארוחת בוקר לפני היציאה (המקום לא נקבע).", img: "italiens" },
            { t: "09:00", end: "09:25", kind: "transport", status: "plan", dur: "כ-25 דק'", what: "מטרו 12 ל-Abbesses", note: "כ-8–10 דק' הליכה ל-Notre-Dame-de-Lorette, ואז 3 תחנות בקו 12. Abbesses תחנה עמוקה: לעלות במעלית. אפשר גם ללכת כל הדרך: כ-23 דק' (1.7 ק\"מ), בעלייה בסוף.", unverified: "זמני הנסיעה הם הערכה. לבדוק ב-Google Maps", img: "step-station" },
            { map: "Square Jehan-Rictus, Paris", t: "09:25", end: "09:45", kind: "photo", status: "plan", pri: "גבוהה", dur: "20 דק'", walk: "יציאה מתחנת Abbesses", what: "Le Mur des Je t'aime", place: "Square Jehan-Rictus, Place des Abbesses",
              notesTitle: "מה עושים", notes: ["הקיר עם \"אני אוהב אותך\" ביותר מ-250 שפות", "Place des Abbesses והכניסה הישנה למטרו"],
              hours: "28.12 (שני): הגן פתוח 08:00–17:30 (paris.fr)", unverified: "בעמוד של paris.fr יש הודעה בלי תאריך שהקיר סגור מטעמי בטיחות. לבדוק במקום", img: "mur-jetaime" },
            { map: "La Maison Rose, 2 Rue de l'Abreuvoir, Paris", t: "09:55", end: "10:05", kind: "photo", status: "plan", dur: "10 דק'", walk: "7 דק'", what: "La Maison Rose", place: "2 Rue de l'Abreuvoir",
              notesTitle: "מה עושים", notes: ["הבית הוורוד המפורסם", "Rue de l'Abreuvoir, אחד הרחובות היפים במונמארטר"], photo: "מהפינה של Rue de l'Abreuvoir ו-Rue des Saules.", hours: "המסעדה סגורה בימי שני (האתר הרשמי): צילום מבחוץ בלבד", img: "maison-rose" },
            { map: "Place du Tertre, Paris", t: "10:10", end: "10:40", kind: "sight", status: "plan", dur: "30 דק'", walk: "4 דק'", what: "Place du Tertre", place: "כיכר הציירים",
              notesTitle: "מה עושים", notes: ["הציירים וכני הציור בכיכר", "בתי הקפה מסביב"], hours: "כיכר פתוחה", unverified: "האם הציירים כבר שם בבוקר של יום שני בדצמבר", img: "tertre" },
            { site: "https://www.sacre-coeur-montmartre.com/", map: "Basilique du Sacré-Cœur, Paris", t: "10:45", end: "11:35", kind: "sight", status: "plan", pri: "חובה", dur: "50 דק'", walk: "5 דק'", what: "Sacré-Cœur", place: "35 Rue du Chevalier de la Barre",
              notesTitle: "מה עושים", notes: ["הבזיליקה מבפנים, כניסה חופשית", "התצפית על פריז מהמדרגות", "המדרגות של Rue Foyatier ממש מתחת", "רשות: עלייה לכיפה (כ-300 מדרגות, בלי מעלית, 8 € למבוגר, כרטיסים רק במקום)"],
              hours: "הבזיליקה: כל יום 06:30–22:30. הכיפה: 10:15–17:30, כניסה אחרונה 17:00 (האתר הרשמי)", unverified: "שעות החורף של הכיפה לא פורסמו", img: "sacre-coeur" },
            { map: "Moulin Rouge, Paris", t: "11:50", end: "12:05", kind: "photo", status: "opt", dur: "15 דק'", walk: "16 דק' (1.2 ק\"מ)", what: "Moulin Rouge מבחוץ", place: "82 Boulevard de Clichy",
              notesTitle: "מה עושים", notes: ["הטחנה האדומה מבחוץ, בדרך לארוחת הצהריים"], hours: "מבחוץ", img: "montmartre" }
          ]
        },
        {
          name: "חלק ב'", range: "12:15–16:55", title: "ארוחת צהריים, Palais-Royal, הלובר, Tuileries ו-Concorde",
          rows: [
            { t: "13:30", end: "14:00", kind: "transport", status: "plan", dur: "כ-25 דק'", what: "מטרו ל-Palais-Royal–Musée du Louvre", note: "מ-Saint-Georges או Pigalle בקו 12 ל-Concorde ואז קו 1 שתי תחנות. או קו 12 ל-Madeleine ואז קו 14 ל-Pyramides.", unverified: "זמן הנסיעה הוא הערכה. לבדוק ב-Google Maps", img: "step-signs" },
            { site: "https://www.domaine-palais-royal.fr/", map: "Palais-Royal, Paris", t: "14:00", end: "14:30", kind: "sight", status: "plan", pri: "גבוהה", dur: "30 דק'", walk: "יציאה מתחנת Palais-Royal", what: "Palais-Royal ו-Colonnes de Buren", place: "הגן והחצר",
              notesTitle: "מה עושים", notes: ["העמודים בפסים שחור-לבן בחצר", "הגן והארקדות"], photo: "מלמעלה, בין העמודים בגבהים שונים.", hours: "1.10–31.3: ‏08:00–20:30, חינם (האתר הרשמי)", img: "palais-royal" },
            { site: "https://www.louvre.fr/en/visit/hours-admission", map: "Pyramide du Louvre, Paris", t: "14:35", end: "15:05", kind: "photo", status: "plan", pri: "חובה", dur: "30 דק'", walk: "6 דק'", what: "פירמידת הלובר ו-Cour Napoléon", place: "Cour Napoléon",
              notesTitle: "מה עושים", notes: ["הפירמידה והחצר מבחוץ", "הכניסה למוזיאון לא בתכנית"],
              hours: "המוזיאון: שני 28.12 ‏09:00–18:00, כניסה אחרונה 17:00. בין 19.12 ל-4.1 חובה להזמין מראש חלון זמן; 32 € למבקרים מחוץ לאזור הכלכלי האירופי (louvre.fr)", unverified: "החצר בדרך כלל פתוחה לציבור, אבל לא נמצאו לה שעות רשמיות", img: "louvre" },
            { site: "https://www.paris.fr/evenements/edition-2026-de-la-magie-de-noel-des-tuileries-127134", map: "Jardin des Tuileries, Paris", t: "15:15", end: "16:35", kind: "market", mk: 4, status: "plan", pri: "חובה", dur: "80 דק'", walk: "12 דק' דרך הגן", what: "La Magie de Noël ב-Tuileries", place: "Jardin des Tuileries",
              notesTitle: "מה עושים", notes: ["95 בקתות, כולל כ-20 דוכני אוכל אזורי", "גלגל ענק של כ-80 מ'", "משטח החלקה של 250 מ\"ר", "המתקנים בתשלום, הכניסה חופשית"], hours: "28.12: 11:00–23:45 (paris.fr)", note: "הגן עצמו פתוח בדצמבר 07:30–19:30; ליריד שעות משלו.", img: "tuileries" },
            { map: "Place de la Concorde, Paris", t: "16:40", end: "16:55", kind: "photo", status: "plan", dur: "15 דק'", walk: "8 דק'", what: "Place de la Concorde", place: "בקצה המערבי של Tuileries",
              notesTitle: "מה עושים", notes: ["האובליסק והמזרקות", "מבט לאורך Champs-Élysées: אורות השדרה נדלקים ב-17:00 (22.11–4.1, paris.fr)"], img: "concorde" }
          ]
        },
        {
          name: "חלק ג'", range: "16:55–19:30", title: "השוק הגדול של La Défense",
          rows: [
            { t: "16:55", end: "17:25", kind: "transport", status: "plan", dur: "כ-25 דק'", what: "מטרו 1 מ-Concorde ל-La Défense", note: "קו 1 ישיר, כיוון La Défense. כרטיס Métro-Train-RER רגיל מספיק: מאז 2025 יש מחיר אחד לכל אזור פריז, חוץ משדות התעופה.", unverified: "זמן הנסיעה הוא הערכה. לבדוק ב-Google Maps", img: "step-signs" },
            { site: "https://xmasparisladefense.com/en/homepage/", map: "Marché de Noël Paris La Défense, Parvis de La Défense, Puteaux", t: "17:30", end: "19:30", kind: "market", mk: 5, night: true, status: "plan", pri: "חובה", dur: "שעתיים", walk: "יציאה מתחנת La Défense", what: "שוק חג המולד של La Défense", place: "Parvis de La Défense",
              notesTitle: "מה עושים", notes: ["השוק הגדול באזור פריז: יותר מ-300 בקתות", "Le Sommet: אזור חגיגי של 15,000 מ\"ר עם תקלוטים ומופעים", "משטח החלקה של 504 מ\"ר סביב עץ מואר בגובה 20 מ'"],
              hours: "שני 28.12: ‏11:00–21:00 (האתר הרשמי)", note: "החלקה: כ-12.50 € למבוגר בתקופת החופשות, ועוד 2.50 € להשכרת מחליקיים.", unverified: "מחירי ההחלקה ממקור לא רשמי", img: "ladefense" }
          ]
        },
        { name: "חלק ד'", range: "19:30–22:30", title: "ארוחת ערב (לבחור אפשרות)", dinner: true, rows: [] }
      ],
      dinner: {
        def: "B",
        options: [
          { id: "A", label: "א'", title: "ארוחת ערב בשוק La Défense", where: "דוכני האוכל בשוק", time: "19:30–20:30", img: "ladefense", status: "plan",
            desc: ["Délices du Sud-Ouest: פואה גרא, מגרה ברווז ו-Aligot, בלי חזיר", "Le comptoir des îles: אוכל קריאולי ו-Bokits", "Spécialités Québécoises: פוטין והמבורגרים", "להיזהר: Tartiflette (עם לארדונים) והדוכן האלזסי"],
            pros: ["בלי הזמנה", "בלי עוד נסיעה לפני האוכל", "אווירת שוק"],
            cons: ["השוק נסגר ב-21:00 בימי שני", "אוכלים בעמידה, בחוץ"],
            budget: "לא נבדק", unverified: "אין באתר מידע על אוכל צמחוני",
            rows: [
              { site: "https://xmasparisladefense.com/en/where-to-eat/", map: "Marché de Noël Paris La Défense, Parvis de La Défense, Puteaux", t: "19:30", end: "20:30", kind: "dinner", status: "plan", dur: "שעה", walk: "בתוך השוק", what: "ארוחת ערב בדוכני השוק", hours: "עד 21:00", img: "ladefense" },
              { map: "Hôtel London, 32 Boulevard des Italiens, Paris", t: "20:30", end: "21:05", kind: "stay", status: "plan", dur: "כ-35 דק'", what: "חזרה למלון", note: "RER A מ-La Défense ל-Auber, 2 תחנות (כ-10–12 דק'), ואז 7–10 דק' הליכה למלון.", unverified: "זמן הנסיעה הוא הערכה", img: "italiens" }
            ] },
          { id: "B", label: "ב'", title: "Chez Janou ב-Marais (המלצה של דריזין)", where: "Chez Janou, ‏2 Rue Roger Verlomme", time: "20:30–22:00", img: "seine", status: "tobook",
            desc: ["ההמלצה של דריזין", "להזמין: סטייק ותפוחי אדמה, ולקינוח המוס שוקולד המפורסם", "פתוח כל יום בצהריים ובערב לפי האתר"],
            pros: ["מסעדה שבחרנו מראש", "ארוחה בישיבה, בחום"],
            cons: ["נסיעה של כ-40 דק' מ-La Défense", "צריך להזמין"],
            budget: "לא נבדק", unverified: "הסטייק לא מופיע בתפריט שבאתר. שעות בערב 28.12",
            rows: [
              { t: "19:35", end: "20:20", kind: "transport", status: "plan", dur: "כ-45 דק'", what: "מטרו 1 מ-La Défense ל-Saint-Paul", note: "קו 1 ישיר, ומשם הליכה קצרה ל-Rue Roger Verlomme.", unverified: "זמן הנסיעה הוא הערכה. לבדוק ב-Google Maps", img: "step-signs" },
              { site: "https://www.chezjanou.com/", map: "Chez Janou, 2 Rue Roger Verlomme, 75003 Paris", tel: "+33142722841", t: "20:30", end: "22:00", kind: "dinner", status: "tobook", dur: "90 דק'", what: "ארוחת ערב ב-Chez Janou", place: "2 Rue Roger Verlomme (Le Marais)",
                note: "להזמין דרך האתר או בטלפון 01 42 72 28 41. לא הוזמן.", unverified: "שעות בערב 28.12", img: "seine" },
              { map: "Hôtel London, 32 Boulevard des Italiens, Paris", t: "22:00", end: "22:30", kind: "stay", status: "plan", dur: "כ-30 דק'", what: "חזרה למלון", note: "במטרו או במונית.", unverified: "המסלול לא נבדק. לבדוק ב-Google Maps", img: "italiens" }
            ] },
          { id: "C", label: "ג'", title: "Bouillon Chartier ליד המלון", where: "Bouillon Chartier Grands Boulevards, ‏7 Rue du Faubourg Montmartre", time: "20:10–21:30", img: "chartier", status: "plan",
            desc: ["Bouillon פריזאי קלאסי ולא יקר", "כ-8 דק' הליכה מהמלון", "פתוח 365 יום בשנה, 11:30–24:00 (האתר הרשמי)"],
            pros: ["קרוב למלון", "פתוח עד חצות", "זול"],
            cons: ["אין הזמנות: ייתכן תור", "רועש ועמוס"],
            budget: "לא נבדק",
            rows: [
              { t: "19:35", end: "20:05", kind: "transport", status: "plan", dur: "כ-30 דק'", what: "RER A מ-La Défense ל-Auber", note: "2 תחנות, כ-10–12 דק', ואז הליכה.", unverified: "זמן הנסיעה הוא הערכה", img: "step-rerb" },
              { site: "https://www.bouillon-chartier.com/en/", map: "Bouillon Chartier, 7 Rue du Faubourg Montmartre, Paris", t: "20:10", end: "21:30", kind: "dinner", status: "plan", dur: "80 דק'", what: "ארוחת ערב ב-Bouillon Chartier", place: "7 Rue du Faubourg Montmartre", hours: "כל יום 11:30–24:00, בלי הזמנות", note: "לשאול: Est-ce que ce plat contient du porc ou des lardons ?", img: "chartier" },
              { map: "Hôtel London, 32 Boulevard des Italiens, Paris", t: "21:30", end: "21:40", kind: "stay", status: "plan", dur: "10 דק'", walk: "8 דק'", what: "חזרה למלון ברגל", img: "italiens" }
            ] }
        ]
      },
      routes: [
        { name: "נסיעה למונמארטר", mode: "transit", how: "מטרו 12, כ-25 דק'", stops: ["Hôtel London, 32 Boulevard des Italiens, Paris", "Square Jehan-Rictus, Paris"] },
        { name: "מונמארטר", km: 2.9, min: 38, stops: ["Square Jehan-Rictus, Paris", "La Maison Rose, 2 Rue de l'Abreuvoir, Paris", "Place du Tertre, Paris", "Basilique du Sacré-Cœur, Paris", "Moulin Rouge, Paris", "Les Canailles Pigalle, 25 Rue La Bruyère, 75009 Paris"] },
        { name: "נסיעה ללובר", mode: "transit", how: "מטרו 12 ואז 1, כ-25 דק'", stops: ["Les Canailles Pigalle, 25 Rue La Bruyère, 75009 Paris", "Palais-Royal, Paris"] },
        { name: "הלובר עד Concorde", km: 1.9, min: 25, stops: ["Palais-Royal, Paris", "Pyramide du Louvre, Paris", "Jardin des Tuileries, Paris", "Place de la Concorde, Paris"] },
        { name: "נסיעה ל-La Défense", mode: "transit", how: "מטרו 1, כ-25 דק'", stops: ["Place de la Concorde, Paris", "Marché de Noël Paris La Défense, Parvis de La Défense, Puteaux"] },
        { name: "אפשרות א': חזרה למלון", mode: "transit", opt: "A", how: "RER A ל-Auber", stops: ["Marché de Noël Paris La Défense, Parvis de La Défense, Puteaux", "Hôtel London, 32 Boulevard des Italiens, Paris"] },
        { name: "אפשרות ב': ל-Chez Janou", mode: "transit", opt: "B", how: "מטרו 1 ל-Saint-Paul", stops: ["Marché de Noël Paris La Défense, Parvis de La Défense, Puteaux", "Chez Janou, 2 Rue Roger Verlomme, 75003 Paris"] },
        { name: "אפשרות ב': חזרה למלון", mode: "transit", opt: "B", how: "מטרו או מונית", stops: ["Chez Janou, 2 Rue Roger Verlomme, 75003 Paris", "Hôtel London, 32 Boulevard des Italiens, Paris"] },
        { name: "אפשרות ג': ל-Chartier", mode: "transit", opt: "C", how: "RER A ל-Auber", stops: ["Marché de Noël Paris La Défense, Parvis de La Défense, Puteaux", "Bouillon Chartier, 7 Rue du Faubourg Montmartre, Paris"] }
      ],
      mkHint: "2 שווקים היום, שניהם פתוחים ב-28.12.",
      mkSum: [
        { mk: 4, name: "Tuileries", place: "Jardin des Tuileries", hours: "11:00–23:45", visits: ["15:15–16:35"], total: "80 דק'", what: "95 בקתות, גלגל ענק ומשטח החלקה" },
        { mk: 5, name: "La Défense", place: "Parvis de La Défense", hours: "11:00–21:00", visits: ["17:30–19:30", "+ ארוחת ערב באפשרות א'"], total: "שעתיים", what: "יותר מ-300 בקתות, Le Sommet ומשטח החלקה" }
      ]
    },
    {
      id: "d29", n: "29", date: "29.12", weekday: "שלישי", city: "paris",
      title: "טיסה הביתה",
      note: "יציאה מוקדמת לשדה.",
      items: [
        { map: "Aéroport Paris-Charles de Gaulle Terminal 2", t: "07:30", doneAt: "08:30", kind: "transport", status: "plan", what: "יציאה לשדה התעופה CDG", note: "RER B מ-Gare du Nord או Châtelet, כ-35–45 דקות, או מונית במחיר קבוע. להגיע שלוש שעות לפני הטיסה.", img: "gare-est" },
        { map: "Aéroport Paris-Charles de Gaulle Terminal 2", t: "11:00", end: "16:30", doneAt: "15:30", kind: "transport", status: "booked", what: "טיסת אל על LY320 פריז CDG ← תל אביב", note: "המראה 11:00, נחיתה 16:30", img: "flight" }
      ]
    }
  ],

  // שווקים: כל שורה שוק אחד. score: 3 חובה, 2 שווה מאוד, 1 אם יש זמן, 0 לא פתוח כשאנחנו שם (ההמלצה שלנו)
  markets: [
    // שטרסבורג: כל השווקים פתוחים 23.12 11:30–21:00, 24.12 11:30–18:00 ואז נסגרים סופית
    { score: 3, site: "https://noel.strasbourg.eu/", map: "Place Broglie, Strasbourg", city: "strasbourg", name: "Christkindelsmärik, Place Broglie", img: "broglie", why: "השוק ההיסטורי והמפורסם של העיר, והגדול שבהם. מופע אור על בניין העירייה.", hours: { "23.12": "11:30–21:00", "24.12": "11:30–18:00" } },
    { score: 3, site: "https://noel.strasbourg.eu/", map: "Place de la Cathédrale, Strasbourg", planMap: "Place du Château, Strasbourg", city: "strasbourg", name: "הקתדרלה ו-Place du Château", img: "chateau", why: "דוכנים למרגלות הקתדרלה ובין חזיתות מימי הביניים. הכי יפה אחרי רדת החשכה.", hours: { "23.12": "11:30–21:00", "24.12": "11:30–18:00" } },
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
    { score: 2, site: "https://www.noel-colmar.com/", map: "Plateau sportif de la Montagne Verte, Colmar", city: "colmar", name: "Marché gourmand, Montagne Verte", img: "colmar-nuit", why: "דוכני אוכל של שפים מקומיים. היחיד שפתוח עד 22:00, טוב לנשנוש גם בערב.", note: "2 Rue de la Montagne Verte. כל יום 11:00–22:00 עד 3.1, וב-31.12 עד 17:00.", hours: { "25.12": "11:00–22:00", "26.12": "11:00–22:00" } },
    { score: 3, site: "https://www.turckheim.fr/noel-a-turckheim/", map: "Hôtel de Ville, Turckheim", city: "colmar", name: "טורקהיים, Marché des Lutins", img: "turckheim-hdv", why: "שוק גמדים קטן עם בקתות עקומות בלב עיירה מוקפת חומה, 9 דק' ברכבת מקולמר.", note: "פתוח 27.11–30.12. ב-26.12 ערב מוזיקה 18:00–20:00.", hours: { "25.12": "סגור", "26.12": "10:00–20:00" } },
    { score: 2, site: "https://www.noel-colmar.com/fr/agenda-de-noel/F231001855_marche-de-noel-au-coeur-des-montagnes-munster", map: "Place du Marché, 68140 Munster", city: "colmar", name: "מונסטר, Place du Marché", img: "munster-noel", why: "שוק של עמק הגבינות, בין ההרים, 25 דק' ברכבת מקולמר.", note: "ב-26.12 נפתח רק ב-14:00.", hours: { "25.12": "סגור", "26.12": "14:00–19:00" } },
    { score: 1, site: "https://www.noel-colmar.com/", map: "Place Rapp, Colmar", city: "colmar", name: "Noël Féérique, Place Rapp", img: "colmar-nuit", why: "גלגל ענק ואטרקציות. לא שוק, אבל נחמד לערב.", note: "לפי עמוד השעות הרשמי: 25.12 ‏11:00–20:00, ובסופי שבוע 10:00–20:00. השעות 11:00–22:00 הופיעו רק באתרים לא רשמיים.", hours: { "25.12": "11:00–20:00", "26.12": "10:00–20:00" }, unverified: "26.12 מחושב לפי השעות של סוף שבוע, אין שורה מפורשת ליום הזה" },

    // פריז: 27.12 יום ראשון, 28.12 יום שני
    { score: 3, site: "https://www.paris.fr/evenements/edition-2026-de-la-magie-de-noel-des-tuileries-127134", map: "Jardin des Tuileries, Paris", city: "paris", name: "La Magie de Noël, Tuileries", img: "tuileries", note: "כל יום 11:00–23:45 לפי paris.fr.", why: "הגדול במרכז העיר, בין הלובר ל-Concorde: דוכנים, מתקנים, גלגל ענק והחלקה על הקרח.", hours: { "27.12": "11:00–23:45", "28.12": "11:00–23:45" } },
    { score: 3, site: "https://xmaschampselysees.com/", map: "Rond-Point des Champs-Élysées, Paris", city: "paris", name: "Champs-Élysées", img: "champs", why: "חוזר השנה אחרי עשר שנים: כמאתיים בקתות בגנים שבתחתית השדרה, בין Concorde ל-Rond-Point.", hours: { "27.12": "10:00–23:00", "28.12": "10:00–22:00" } },
    { score: 2, site: "https://www.marche-de-noel-paris-notre-dame.fr/", map: "Square René Viviani, Paris", city: "paris", name: "Notre-Dame, Square René-Viviani", img: "notredame", why: "שוק אומנים קטן מול הקתדרלה, רק תוצרת צרפתית. הכי טוב למתנות.", note: "27.12 הוא היום האחרון.", hours: { "27.12": "10:00–21:00", "28.12": "סגור" } },
    { score: 2, site: "https://www.paris.fr/evenements/venez-visiter-le-village-de-noel-sur-le-parvis-de-l-hotel-de-ville-127485", map: "Parvis de l'Hôtel de Ville, Paris", city: "paris", name: "כפר חג המולד, Hôtel de Ville", img: "hotel-de-ville", why: "כפר חג המולד ברחבה מול בניין העירייה, במרכז, קרוב ל-Marais ולנוטרדאם.", hours: { "27.12": "11:00–21:00", "28.12": "11:00–21:00" } },
    { score: 2, site: "https://xmasparisladefense.com/marche-de-noel-de-la-defense/infos-pratiques/", map: "Marché de Noël Paris La Défense, Parvis de La Défense, Puteaux", city: "paris", name: "La Défense", img: "ladefense", why: "הגדול באזור פריז, מעל שלוש מאות בקתות ומשטח החלקה. מחוץ למרכז, כעשרים דקות במטרו 1.", hours: { "27.12": "11:00–21:30", "28.12": "11:00–21:00" } },
    { score: 1, site: "https://mairie06.paris.fr/pages/avant-noel-les-marches-de-l-avent-illuminent-le-6e-37246", map: "Église Saint-Germain-des-Prés, Paris", city: "paris", name: "Saint-Germain-des-Prés", img: "stgermain", why: "קטן ואלגנטי: כעשרים בקתות של אומנים ואוכל לאורך השדרה, ליד הכנסייה. משתלב טוב עם ערב ברובע.", hours: { "27.12": "11:00–21:00", "28.12": "11:00–21:00" }, note: "פתוח 27.11–3.1, לפי עיריית הרובע ה-6 (נבדק ב-25.12)." },
    { score: 1, map: "Quai Jacques-Chirac, Paris", city: "paris", name: "השוק ליד מגדל אייפל", img: "paris", why: "שוק ב-Quai Jacques-Chirac, למרגלות מגדל אייפל. 5.12–3.1 (תאריכים זמניים).", hours: { "27.12": "לא פורסם", "28.12": "לא פורסם" }, unverified: "שעות לא פורסמו (נבדק ב-18.12). התאריכים עוד זמניים" },
    { score: 1, map: "Jardins du Trocadéro, Paris", city: "paris", name: "Trocadéro, כפר החורף", img: "paris", why: "משטח החלקה ודוכנים מול מגדל אייפל.", hours: { "27.12": "לא פורסם", "28.12": "לא פורסם" }, note: "החלקה 5.12–10.1 לפי paris.fr. סגירה ב-22:00 לפי כל המקורות.", unverified: "שעת הפתיחה 10:00 או 11:00, המקורות סותרים (נבדק ב-18.12)" },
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
      { t: "מעיל חם ועמיד לגשם", bag: "case" },
      { t: "שכבה תרמית (חולצה ומכנס)", bag: "case" },
      { t: "סוודרים / פליז", bag: "case" },
      { t: "מכנסיים", bag: "case" },
      { t: "טייץ", bag: "case" },
      { t: "חולצות", bag: "case" },
      { t: "חזיית ספורט", bag: "case" },
      { t: "גרביים חמות", bag: "case" },
      { t: "תחתונים", bag: "case" },
      { t: "פיג'מה", bag: "case" },
      { t: "בגד אחד יפה לארוחת החג ב-24.12", bag: "case" }
    ]},
    { cat: "נעליים ואביזרי חורף", icon: "🧤", items: [
      { t: "נעליים עמידות למים שלא מחליקות", bag: "case" },
      { t: "נעלי ספורט", bag: "case" },
      { t: "זוג נעליים נוסף", bag: "case" },
      { t: "כפפות", bag: "case" },
      { t: "כובע גרב", bag: "case" },
      { t: "חם צוואר", bag: "case" },
      { t: "צעיף", bag: "case" },
      { t: "מטרייה מתקפלת", bag: "case" },
      { t: "מחממי ידיים", bag: "case" }
    ]},
    { cat: "טואלטיקה", icon: "🧴", items: [
      { t: "מברשת שיניים", bag: "case" },
      { t: "משחת שיניים", bag: "case" },
      { t: "שמפו ומרכך", bag: "case" },
      { t: "דאודורנט", bag: "case" },
      { t: "בושם", bag: "case" },
      { t: "קרם לחות ושפתון לחות (קר ויבש)", bag: "case" },
      { t: "מגבונים וג'ל לחיטוי ידיים", bag: "case" }
    ]},
    { cat: "תרופות", icon: "💊", items: [
      { t: "תרופות קבועות (בתיק היד)", bag: "back" },
      { t: "משככי כאבים", bag: "back" }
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

  // מאכלים שחייב לטעום בכל עיר. מקומות מומלצים רק כשמקור ממליץ עליהם (קישור "מקור")
  dishes: [
    { id: "s-tarte", city: "strasbourg", name: "Tarte flambée / Flammekueche", he: "טארט פלמבה", img: "flammekueche", pork: "usually",
      what: "בצק דק ופריך מאוד, מרוח בקרם פרש עם בצל, ונאפה בתנור לוהט. המאכל שהכי מזוהה עם שטרסבורג, והראשון שכל מדריך ממליץ עליו.",
      porkNote: "בגרסה הקלאסית יש קוביות בייקון. להזמין Munster או Gratinée בלי בייקון, או גרסה מתוקה עם תפוחים וקינמון. גם ב-Forestière לבקש sans lardons",
      best: [{ name: "Mama Bubbele", addr: "2 Quai des Bateliers, Strasbourg", why: "Enjoy Strasbourg כותב שזו כנראה מסעדת הטארט פלמבה הטובה בעיר", src: "https://www.enjoystrasbourg.com/best-tarte-flambee-strasbourg/" },
             { name: "La Binchstub", addr: "6 Rue du Tonnelet Rouge, Strasbourg", why: "מתמחה רק בטארט פלמבה, כולל גרסאות מתוקות. יש לנו הזמנה בסניף Broglie ב-23.12", src: "https://www.enjoystrasbourg.com/best-tarte-flambee-strasbourg/" }] },
    { id: "s-choucroute", city: "strasbourg", name: "Choucroute aux poissons", he: "שוקרוט (כרוב כבוש) עם דגים", img: "choucroute-mer", pork: "yes",
      what: "כרוב כבוש שמתבשל ביין לבן אלזסי, המנה הלאומית של אלזס. בשטרסבורג מקובל לאכול גם גרסה עם דגים.",
      porkNote: "ב-Choucroute garnie הקלאסית יש נקניקיות ובשר חזיר. הגרסה בלי חזיר: Choucroute aux poissons / de la mer",
      best: [{ name: "Maison Kammerzell", addr: "16 Place de la Cathédrale, Strasbourg", why: "Choucroute aux Trois Poissons בתפריט, לפי Gault&Millau. בית משנת 1427 ליד הקתדרלה", src: "https://fr.gaultmillau.com/fr/restaurant/maison-kammerzell" }] },
    { id: "s-vinchaud", city: "strasbourg", name: "Vin chaud blanc", he: "יין חם לבן", img: "vinblanc", pork: "no",
      what: "יין חם מתובל, ובשטרסבורג בדרך כלל מיין לבן אלזסי עם הדרים וקינמון. המשקה של שוק חג המולד.", season: "בשווקים. משלמים פיקדון על הכוס (לרוב כ-1 €), כדאי מטבעות", best: [] },
    { id: "s-bredele", city: "strasbourg", name: "Bredele", he: "ברדלה, עוגיות החג האלזסיות", img: "bredele", pork: "no",
      what: "עוגיות קטנות של חג המולד בעשרות סוגים: חמאה, אניס, קינמון, שקדים ועוד. ממליצים לקנות מבחר במשקל במאפייה מסורתית.", season: "עונת האדוונט",
      best: [{ name: "Maison Naegel", addr: "9 Rue des Orfèvres, Strasbourg", why: "מאפייה כמעט בת מאה. מדריכי חג ממליצים לקנות בה ברדלה במשקל", src: "https://doeatbetterexperience.com/blog/strasbourg-christmas-baking-bredele-kougelhopf/" }] },
    { id: "s-paindepices", city: "strasbourg", name: "Pain d'épices", he: "פן דפיס, עוגת דבש ותבלינים", img: "paindepices", pork: "no",
      what: "עוגת דבש רכה עם ציפורן, קינמון ואגוז מוסקט, בעשרות גרסאות. מזכרת קלאסית מהעיר.",
      best: [{ name: "Mireille Oster", addr: "14 Rue des Dentelles, Strasbourg", why: "Gault&Millau מגדיר אותה כתובת סמלית בשטרסבורג. בפטיט פראנס", src: "https://fr.gaultmillau.com/fr/artisans/pains-d-epices-mireille-oste" }] },
    { id: "s-foiegras", city: "strasbourg", name: "Foie gras de Strasbourg", he: "כבד אווז של שטרסבורג", img: "foiegras", pork: "varies",
      what: "שטרסבורג נחשבת למקום שבו נולד הפואה גרא בצורתו המודרנית. מגישים אותו כטרין עם לחם ופן דפיס, בעיקר בחגים.",
      porkNote: "הפואה גרא עצמו בלי חזיר. Pâté en croûte ופטה בקרום מכילים לרוב בשר חזיר, אז עדיף טרין או Bloc de foie gras",
      best: [{ name: "Maison Georges Bruck (Boutique du Gourmet)", mapq: "Boutique du Gourmet Georges Bruck, 26 Rue des Orfèvres, Strasbourg", addr: "26 Rue des Orfèvres, Strasbourg", why: "מייצרים ומוכרים פואה גרא בשטרסבורג מאז 1852", src: "https://www.completefrance.com/travel/self-catering-eat-like-a-king-without-eating-out-in-6246302/" }] },
    { id: "s-bretzel", city: "strasbourg", name: "Bretzel", he: "ברצל, בייגלה אלזסי", img: "bretzel", pork: "no",
      what: "בייגלה רך עם קרום חום מבריק ומלח גס. בכל מאפייה ודוכן, הנשנוש הזול והמקומי ביותר.", porkNote: "יש גם גרסאות ממולאות (garni) עם בייקון או נקניק, לבדוק", best: [] },
    { id: "s-stollen", city: "strasbourg", name: "Christstollen", he: "כריסטשטולן, לחם חג המולד", img: "stollen", pork: "no",
      what: "לחם-עוגה מתוק וכבד עם פירות יבשים, צימוקים ולפעמים מרציפן, מכוסה אבקת סוכר. אופים אותו באלזס רק לקראת חג המולד.", season: "רק בעונת חג המולד", best: [] },

    { id: "c-kougelhopf", city: "colmar", name: "Kougelhopf", he: "קוגלהופף", img: "kougelhopf", pork: "no",
      what: "עוגת שמרים בצורת כתר עם צימוקים ושקדים, מאובקת בסוכר. סמל של אלזס.", porkNote: "יש גם קוגלהופף מלוח עם בייקון, להימנע",
      best: [{ name: "Pâtisserie Gilg", addr: "60 Grand'Rue, Colmar", why: "Gault&Millau ו-france.fr ממליצים על הקוגלהופף שלהם", src: "https://fr.gaultmillau.com/fr/artisans/patisserie-gilg-shop" }] },
    { id: "c-baeckeoffe", city: "colmar", name: "Baeckeoffe", he: "בקאוף, תבשיל בשר ותפוחי אדמה ביין", img: "baeckeoffe", pork: "yes",
      what: "שכבות של בשר מושרה ביין לבן, תפוחי אדמה ובצל, שמתבשלות שעות בכלי חרס סגור. תבשיל החורף האלזסי הקלאסי.",
      porkNote: "בדרך כלל שלושה בשרים: חזיר, בקר וכבש. אין גרסה מקובלת בלי חזיר, לשאול. במסעדה המומלצת יש גם שוקרוט דגים", season: "מנת חורף, בחלק מהמקומות צריך להזמין מראש",
      best: [{ name: "Restaurant du Marché", addr: "20 Place de la Cathédrale, Colmar", why: "ברשימת 10 הכתובות למאכלים אלזסיים של Gault&Millau", src: "https://fr.gaultmillau.com/en/news/10-adresses-pour-decouvrir-les-specialites-alsaciennes" }] },
    { id: "c-munster", city: "colmar", name: "Munster", he: "גבינת מונסטר", img: "munster", pork: "no",
      what: "גבינה רכה וריחנית מאוד עם קליפה כתומה, מעמקי ההרים שליד קולמר. אוכלים אותה עם קימל ותפוחי אדמה, ושותים לצדה גוורצטרמינר.",
      best: [{ name: "Fromagerie Saint-Nicolas", addr: "18 Rue Saint-Nicolas, Colmar", why: "גבינייה עם מרתפי הבשלה משלה. מבקר האוכל ז'יל פודלובסקי כתב עליה. לא אומת: הכתובת מכתבה מ-2016, ו-Google Maps לא מוצא את החנות בכתובת הזו (מופיעים סניפים ב-13 Rue des Écoles, השוק המקורה, וב-64 Rue du Logelbach)", src: "https://www.gillespudlowski.com/2636/produits/colmar-la-lecon-de-fromage-de-jacky-quesnot" }] },
    { id: "c-vins", city: "colmar", name: "Vins d'Alsace: Riesling, Gewurztraminer", he: "יינות אלזס", img: "vins-colmar", pork: "no",
      what: "קולמר היא בירת היין של אלזס. יינות לבנים ארומטיים כמו ריסלינג, גוורצטרמינר ופינו גרי. כדאי לטעום אצל יינן בעיר העתיקה.",
      best: [{ name: "Domaine Martin Jund", addr: "12 Rue de l'Ange, Colmar", why: "france.fr ממליץ: יקב אורגני בעיר העתיקה עם טעימות", src: "https://www.france.fr/en/article/colmar/" }] },
    { id: "c-coq", city: "colmar", name: "Coq au Riesling", he: "עוף בריסלינג", img: "coq-riesling", pork: "varies",
      what: "עוף ברוטב קרמי של ריסלינג ופטריות, בדרך כלל עם שפצלה. הגרסה האלזסית הלבנה של קוק או ון.", porkNote: "יש מתכונים עם קוביות בייקון, לבקש sans lardons",
      best: [{ name: "Chez Hansi", addr: "23 Rue des Marchands, Colmar", why: "Poulet fermier au Riesling עם שפצלה, 22.50 € לפי התפריט באתר. פתוח ב-25.12", src: "https://www.brasseriechezhansi.fr/menus-carte/" }] },
    { id: "c-cremant", city: "colmar", name: "Crémant d'Alsace", he: "קרמן דאלזס, יין מבעבע", img: "cremant", pork: "no",
      what: "יין מבעבע אלזסי בשיטה המסורתית של שמפניה, במחיר נמוך בהרבה. מקובל לפתוח איתו ארוחה חגיגית.",
      best: [{ name: "Domaine Martin Jund", addr: "12 Rue de l'Ange, Colmar", why: "france.fr מזכיר טעימות קרמן ביקב", src: "https://www.france.fr/en/article/colmar/" }] },
    { id: "c-spatzle", city: "colmar", name: "Spätzle", he: "שפצלה, אטריות ביצים אלזסיות", img: "spatzle", pork: "no",
      what: "אטריות ביצים רכות וקצרות, מוקפצות בחמאה. התוספת הקלאסית לעוף בריסלינג, ויש גם גרסה מוקרמת עם גבינה.", porkNote: "לפעמים מוקפצות עם בייקון, לבדוק", best: [] },

    { id: "p-croissant", city: "paris", name: "Croissant au beurre", he: "קרואסון חמאה", img: "croissant", pork: "no",
      what: "קרואסון חמאה פריך בשכבות, טרי מהבוקר מבולנז'רי שכונתי. הטעם הבסיסי של פריז.",
      best: [{ name: "Boulangerie du Sentier", addr: "47 Rue du Caire, Paris 2e", why: "מקום ראשון בתחרות הקרואסון של פריז רבתי 2026", src: "https://lebonbon.fr/paris/actu/meilleur-croissant-grand-paris-2e/" }] },
    { id: "p-baguette", city: "paris", name: "Baguette de tradition", he: "באגט טראדיסיון", img: "baguette", pork: "no",
      what: "באגט מקמח, מים, מלח ושמרים בלבד, עם קרום פריך ופנים אוורירי. העירייה בוחרת כל שנה את הבאגט הטוב בעיר.",
      best: [{ name: "Fournil Didot", addr: "103 Rue Didot, Paris 14e", why: "זוכת הגראנד פרי של עיריית פריז לבאגט הטוב ביותר 2026", src: "https://www.paris.fr/pages/la-meilleure-baguette-de-paris-2026-se-deguste-dans-le-14e-arrondissement-34064" }] },
    { id: "p-macarons", city: "paris", name: "Macarons", he: "מקרונים", img: "macarons", pork: "no",
      what: "זוג עוגיות שקדים קלילות עם מילוי קרם או גנאש. Ladurée הקלאסית ופייר ארמה הנועז: ממליצים לטעום אצל שניהם.",
      best: [{ name: "Pierre Hermé Bonaparte", addr: "72 Rue Bonaparte, Paris 6e", why: "החנות הראשונה של פייר ארמה בפריז, ליד Saint-Germain", src: "https://parisjetaime.com/eng/shopping/pierre-herme-bonaparte-p2388" },
             { name: "Ladurée Royale", addr: "16 Rue Royale, Paris 8e", why: "הבית שנחשב לממציא המקרון הפריזאי המודרני", src: "https://www.davidlebovitz.com/laduree/" }] },
    { id: "p-onion", city: "paris", name: "Soupe à l'oignon gratinée", he: "מרק בצל צרפתי", img: "onion-soup", pork: "no",
      what: "בצלים מקורמלים בציר, עם פרוסת לחם וגבינה מוזהבת מעל. מרק הביסטרו הקלאסי, מושלם לערב קר בדצמבר.", porkNote: "בדרך כלל ציר בקר. המסעדה המומלצת מגישה הרבה חזיר, אבל לא במרק",
      best: [{ name: "Au Pied de Cochon", addr: "6 Rue Coquillière, Paris 1er", why: "ברסרי היסטורית בלה-האל שמפורסמת במרק הבצל, פתוחה כמעט מסביב לשעון", src: "https://www.sortiraparis.com/en/where-to-eat-in-paris/restaurant/guides/290895-where-to-eat-onion-soup-in-paris-our-must-try-addresses" }] },
    { id: "p-steak", city: "paris", name: "Steak frites", he: "סטייק פריט", img: "steakfrites", pork: "no",
      what: "אנטריקוט עם צ'יפס דק, ארוחת הביסטרו הבסיסית. במקום המומלץ יש מנה אחת: סטייק ברוטב סודי, צ'יפס וסלט.",
      best: [{ name: "Le Relais de l'Entrecôte", addr: "20 Rue Saint-Benoît, Paris 6e", why: "Bonjour Paris: הסטייק-פריט המסורתי הטוב בפריז. לא מקבלים הזמנות", src: "https://bonjourparis.com/archives/relais-entrecote-best-steak-frites-paris/" }] },
    { id: "p-crepe", city: "paris", name: "Crêpes & galettes", he: "קרפים וגאלט כוסמת", img: "crepe", pork: "varies",
      what: "גאלט כוסמת מלוח וקרפ מתוק, למשל עם חמאה מלוחה וקרמל, ולצדם סיידר.", porkNote: "ב-Complète יש נקניק חזיר. בלי חזיר: ביצה-גבינה-פטריות, דגים או קרפ מתוק",
      best: [{ name: "Breizh Café, Le Marais", addr: "109 Rue Vieille du Temple, Paris 3e", why: "מדורג אצל מדריכים רבים כמקום הטוב בפריז לגאלט ולקרפים. כדאי להזמין", src: "https://parisjetaime.com/eng/restaurant/breizh-cafe-p414" }] },
    { id: "p-falafel", city: "paris", name: "Falafel, Rue des Rosiers", he: "פלאפל במרה", img: "falafel", pork: "no",
      what: "פיתה פלאפל עם חצילים, כרוב וטחינה ברחוב רוזייה ברובע היהודי. מהמנות הזולות והאהובות בפריז.", season: "לפי Frommer's פתוח א'–ה', בשישי רק עד אחר הצהריים, ובשבת סגור. לבדוק שעות",
      best: [{ name: "L'As du Fallafel", addr: "34 Rue des Rosiers, Paris 4e", why: "Frommer's וטיים אאוט מדרגים אותו בין הטובים בפריז. תורים ארוכים", src: "https://parisjetaime.com/eng/restaurant/l-as-du-fallafel-p455" }] },
    { id: "p-chocolat", city: "paris", name: "Chocolat chaud à l'ancienne", he: "שוקו חם סמיך", img: "chocolat", pork: "no",
      what: "שוקו חם סמיך כמעט כמו פודינג, עם קצפת בצד. בחורף הפריזאי זו חוויה בפני עצמה.",
      best: [{ name: "Angelina", addr: "226 Rue de Rivoli, Paris 1er", why: "השוקו L'Africain נחשב לאמת המידה בפריז. כבר בתכנית ב-28.12", src: "https://www.timeout.com/paris/en/restaurants/angelina" }] },
    { id: "p-parisbrest", city: "paris", name: "Paris-Brest", he: "פריז-ברסט", img: "parisbrest", pork: "no",
      what: "טבעת בצק רבוך ממולאת בקרם פרלינה אגוזי לוז. קינוח קלאסי של הפטיסרי הפריזאית.",
      best: [{ name: "Jacques Genin", addr: "133 Rue de Turenne, Paris 3e", why: "דייוויד לבוביץ': הפריז-ברסט שצריך לנצח. לא בוויטרינה, צריך לבקש או להזמין מראש", src: "https://www.yonder.fr/les-tops/restaurants/meilleurs-paris-brest-paris" }] },
    { id: "p-buche", city: "paris", name: "Bûche de Noël", he: "בוש דה נואל, עוגת בול עץ", img: "buche", pork: "no",
      what: "קינוח חג המולד המסורתי בצרפת, בצורת בול עץ. בדצמבר כל פטיסרי מציגה גרסה מיוחדת משלה.", season: "רק סביב חג המולד וסוף השנה", best: [] }
  ],

  // kind: avg = ממוצע רב-שנתי (לא תחזית), forecast = תחזית
  weather: [
    // Forecast checked 23.12 17:25 on Open-Meteo (best-match, compared with ECMWF and GFS). rain = chance during 07:00-23:00.
    { date: "23.12", city: "strasbourg", hi: 8, lo: 6, cond: "מעונן ויבש בערב, סביב 6°–8°. בגלל הרוח מרגיש כמו 1°–3°", light: "08:19–16:36", kind: "forecast", rain: 0, updated: "23.12" },
    { date: "24.12", city: "strasbourg", hi: 10, lo: 8, cond: "מעונן ולרוב יבש במהלך היום. גשם קל אפשרי בערב, בעיקר מ-20:00", light: "08:19–16:37", kind: "forecast", rain: 50, updated: "23.12",
      caveat: "בגלל הרוח ירגיש כמו 2°–5° ביום, אז שכבה תרמית וכפפות עדיין רלוונטיות. מטרייה כנראה צריך רק לערב.",
      wear: ["נעליים עמידות למים שלא מחליקות", "מעיל חם ועמיד לגשם", "שכבה תרמית", "כפפות, כובע וצעיף", "מטרייה מתקפלת", "מחממי ידיים"],
      rainplan: ["לקצר: Marché OFF, העצירות הקטנות וזמן הצילום", "להוסיף הפסקה בבית קפה", "לא לוותר על: Petite France, הקתדרלה, השווקים המרכזיים ושני מופעי האור"] },
    { date: "25.12", city: "colmar", hi: 9, lo: 7, cond: "מעונן ולרוב יבש. הגשם צפוי בלילה שלפני, ואולי עוד טפטוף בדרך לרכבת בשטרסבורג לפני 07:00", light: "08:19–16:41", kind: "forecast", rain: 5, updated: "23.12" },
    { date: "26.12", city: "colmar", place: "טורקהיים", hi: 9, lo: 4, cond: "בביקור שלנו, 09:45–11:45: ערפל או עננים, 5 עד 8 מעלות. מרגיש כמו 4 עד 7. יבש, כמעט בלי רוח", light: "08:20–16:42", kind: "forecast", rain: 0, updated: "25.12",
      wear: ["מעיל חם, צעיף וכובע: זה החלק הקר של היום"] },
    { date: "26.12", city: "colmar", place: "מונסטר", hi: 11, lo: 4, cond: "בביקור שלנו, 12:00–16:30: 8 עד 11 מעלות, אולי שמש. מרגיש כמו 7 עד 11. יבש, כמעט בלי רוח", light: "08:20–16:43", kind: "forecast", rain: 0, updated: "25.12",
      wear: ["שכבות שאפשר להוריד בצהריים"] },
    { date: "26.12", city: "colmar", hi: 10, lo: 5, cond: "בערב שלנו, 17:00–19:30: 6 עד 9 מעלות. ערפל ועננים בבוקר, ואולי מתבהר אחר הצהריים. יבש כל היום", light: "08:19–16:42", kind: "forecast", rain: 0, updated: "25.12",
      caveat: "התחזיות חלוקות אם השמיים יתבהרו אחר הצהריים, אבל מסכימות שלא יירד גשם באף אחת משלוש הערים." },
    { date: "27.12", city: "paris", hi: 10, lo: 6, cond: "בבוקר עד 11:00 אולי טפטוף, ומהצהריים כנראה יבש ומעונן. ביום 7 עד 10 מעלות, בערב בערך 8. מרגיש כמו 4 עד 8", light: "08:43–16:59", kind: "forecast", rain: 25, updated: "25.12",
      caveat: "הגשם והרוח החזקה צפויים בעיקר בלילה שלפני. ביום משבים של 20–40 קמ\"ש.",
      wear: ["מעיל חם וצעיף, ומטרייה קטנה לבוקר"] },
    { date: "28.12", city: "paris", hi: 12, lo: 8, cond: "היום החם ביותר: 10 עד 12 מעלות ביום, בערב 8 עד 9. מעונן, אולי כמה טיפות, ואולי מתבהר אחר הצהריים. מרגיש כמו 7 עד 9", light: "08:43–17:00", kind: "forecast", rain: 10, updated: "25.12",
      caveat: "רוח מתונה, משבים של 25–35 קמ\"ש." },
    { date: "29.12", city: "paris", hi: 10, lo: 7, cond: "בבוקר, בדרך לשדה ועד הטיסה: 7 עד 9 מעלות, מעונן וכנראה יבש. מרגיש כמו 4 עד 7", light: "08:43–17:01", kind: "forecast", rain: 10, updated: "25.12",
      caveat: "אולי טפטוף קל בצהריים ואחר הצהריים, אחרי הטיסה. זה היום הרחוק ביותר, ולכן פחות בטוח." }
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
    { site: "https://www.binchstub.fr/", city: "strasbourg", name: "Binchstub Broglie", type: "טארט פלמבה", addr: "28 Impasse de l'Écrevisse, Strasbourg", img: "tarte-binchstub",
      when: "23.12, ארוחת ערב: הוזמן ל-19:00 או 21:30", status: "booked",
      note: ["הוזמנו שני מקומות: 19:00 על שם אילנה, ו-21:30 על שם שון", "ב-19:00: אחרי שעה קצרה בשוק ב-Place Kléber, וחוזרים לשוק אחרי הארוחה עד 21:00", "ב-21:30: אחרי השוק ב-Place Kléber, שנסגר ב-21:00", "לבטל את ההזמנה שלא משתמשים בה"], hours: "כל יום צהריים, ערב מ-18:30 (לפי האתר)" },
    { site: "https://www.lebistrotdescocottes.fr/", city: "strasbourg", name: "Le Bistrot des Cocottes", type: "ארוחת חג", addr: "5 Rue du Saumon, Strasbourg", img: "faisan",
      when: "24.12, 19:15–21:00", status: "tobook", tel: "+33367070938", link: "https://www.lebistrotdescocottes.fr/en/menus/",
      note: "להזמין שולחן לשניים ל-19:15, טלפון 03 67 07 09 38 או דרך האתר. לפי האתר, הזמנה לערב 24.12 דורשת ערבות בכרטיס אשראי. ב-TheFork הופיע \"אין זמינות כרגע\", אז כדאי להתקשר.",
      hours: "ימים רגילים: שלישי עד שבת 11:30–14:00 ו-19:00–22:00. ב-24.12 ארוחת חג בהזמנה בלבד.",
      unverified: "שעת ההושבה ב-24.12 (לא כתובה באתר, אולי מופיעה רק במערכת ההזמנות)",
      menuTitle: "תפריט חג (Menu de Noël), 89 € לאדם, נבדק באתר ב-13.12",
      menu: ["מנה ראשונה: אופרה של כבד אווז עם קונפי תאנים", "מנה שנייה: גרבלקס סלמון, צ'יפס אורז תפוח, אבוקדו, וואסאבי", "עיקרית: תרנגול מפוטם (chapon) ממולא פטריות יער, פירה כמהין", "גבינות", "קינוח: קפה או תה גורמה מיוחד לחג"] },
    { map: "Bravo La Tavola Sociale, 4 Rue du Vieux-Marché-aux-Vins, Strasbourg", city: "strasbourg", name: "Bravo! La Tavola Sociale", type: "ארוחת צהריים, איטלקית", addr: "4 Rue du Vieux-Marché-aux-Vins, Strasbourg",
      when: "24.12, צהריים, אפשרות 1: הוזמן ל-12:30", status: "booked",
      note: ["הוזמן ואושר: 12:30, שני אנשים, על שם אילנה", "בלי פיקדון ובלי ערבות בכרטיס, עם בקשה לשולחן בפנים", "אנטיפסטי, פינסה ופסטה טרייה של הבית. בלי חזיר: לבקש senza maiale", "יוצאים משוק הקתדרלה ב-12:10 ומסיימים עד 13:30"],
      hours: "כל יום 11:30–01:30 (לפי מדריכים)" },
    { site: "https://lafignette.com/", map: "La Fignette, 5 Rue de la Vignette, Strasbourg", city: "strasbourg", name: "La Fignette", type: "ארוחת צהריים", img: "spatzle",
      note: "לא מקבלים הזמנות. אפשרות 2 לצהריים ב-24.12, אם לא הולכים ל-Bravo. שני סניפים לפי האתר: Petite France, 5 Rue de la Vignette (03 88 32 91 82), ו-15 Rue du Vieux-Marché-aux-Vins (06 89 09 32 73).",
      when: "24.12, צהריים, אפשרות 2 (בלי הזמנה)", status: "plan", hours: "סניף Petite France: כל יום 11:30–23:00 (לפי האתר, עודכן 13.12)",
      order: ["Schnitzel – €22", "או Spätzle crème champignons – €17.50", "Tarte Flambée Gratinée – רק אם אפשר להוריד את החזיר"],
      unverified: "אין הודעה מיוחדת על 24.12" },
    { site: "https://www.fromagerie-tourrette.com/le-restaurant-la-cloche-a-fromage/", map: "La Cloche à Fromage, 27 Rue des Tonneliers, Strasbourg", city: "strasbourg", name: "La Cloche à Fromage", type: "חלופה לצהריים", img: "raclette", addr: "27 Rue des Tonneliers, Strasbourg", tel: "+33388231319",
      when: "24.12, צהריים (חלופה)", status: "idea",
      note: "האתר לא נטען. ב-PagesJaunes מופיעים רק שני ושלישי 12:00–13:30 ו-19:00–21:30. הופיעה ברשימת המסעדות הפתוחות בחגים של 2024. כדאי להתקשר: 03 88 23 13 19.",
      unverified: "שעות ושפתוח ב-24.12" },
    { site: "https://noel.strasbourg.eu/", city: "strasbourg", name: "Terrasse Rohan, שוק האוכל", type: "דוכני אוכל", map: "Place du Marché-aux-Poissons, Strasbourg", addr: "Place du Marché-aux-Poissons, Strasbourg", img: "rohan",
      when: "24.12, 16:15–16:40 (נשנוש של אחר הצהריים)", status: "plan", link: "https://noel.strasbourg.eu/",
      note: "שוק האוכל על גדת הנהר ליד ארמון Rohan. תקציב: 20–35 € לאדם.",
      hours: "24.12: 11:30–18:00 לפי התוכנית הרשמית של העירייה, ואז סגירה סופית. השם הרשמי ב-2026: Le quai des saveurs et des savoir-faire." },
    { site: "https://www.letirebouchon.fr/", city: "strasbourg", name: "Le Tire-Bouchon", type: "ויינשטוב", addr: "5 Rue des Tailleurs de Pierre, Strasbourg", img: "cathedral",
      status: "idea", note: "ויינשטוב ליד הקתדרלה, בלי הזמנות בתקופת השוק.", hours: "כל יום 11:30–22:00" },
    { city: "colmar", name: "ארוחת ערב 25.12", type: "עוד לא נבחרה מסעדה", img: "ancienne-douane", slot: true,
      when: "25.12, בסביבות 20:00", status: "idea",
      note: "ב-25.12 חלק גדול מהמסעדות סגור. לשכת התיירות פרסמה רשימת מסעדות שפתוחות בחג (עודכנה 9.12), ראו בחלק ב'.", link: "https://www.noel-colmar.com/images/2026/Liste-restaurants_noel_2026_Colmar.pdf", linkLabel: "הרשימה הרשמית ←" },
    { site: "https://lemars.eatbu.com/?lang=fr", map: "Le Mar's, 26 Avenue de la République, Colmar", city: "colmar", name: "Le Mar's", type: "פסטה, פיצה והמבורגרים", addr: "26 Avenue de la République, 68000 Colmar", tel: "+33369450389", img: "rapp",
      when: "26.12, ערב 17:00", status: "tobook", note: "כ-12 דק' הליכה מהתחנה ומהמלון, לפני הרכבת לפריז.", hours: "שבת 10:00–01:30 לפי Google", unverified: "שהמטבח עובד כבר ב-17:00" },
    { site: "https://cigogne-munster.fr/", map: "Restaurant La Cigogne Munster 68140", city: "colmar", name: "La Cigogne, מונסטר", type: "בראסרי על כיכר השוק", addr: "4 Place du Marché, 68140 Munster", tel: "+33389773227", img: "munster-cigogne",
      when: "26.12, צהריים 12:10", status: "tobook", note: "פורל עם שקדים, ירקות וגבינת Munster מקומית. טארט פלמבה עם בייקון, לא להזמין.", hours: "שלישי עד ראשון 12:00–14:30, 19:00–21:30", unverified: "שפתוח ב-26.12",
      link: "https://cigogne-munster.fr/carte-du-restaurant/" },
    { site: "https://wistub-brenner.fr/", city: "colmar", name: "Wistub Brenner", type: "ויינשטוב", addr: "1 Rue Turenne, Colmar", img: "colmar",
      status: "idea",
      note: "סגור ב-24, 25 ו-26.12 (צהריים וערב) לפי רשימת לשכת התיירות. לא מתאים לטיול הזה.",
      hours: "לפי האתר: כל יום 12:00–14:00, תפריט אחר הצהריים עד 15:45, ערב 19:00–22:00.", link: "https://www.noel-colmar.com/images/2026/Liste-restaurants_noel_2026_Colmar.pdf", linkLabel: "הרשימה הרשמית ←" },
    { site: "https://www.noel-colmar.com", map: "Plateau sportif de la Montagne Verte, Colmar", city: "colmar", name: "Marché gourmand", type: "דוכני שפים מקומיים", img: "colmar-nuit",
      when: "נשנוש ב-25.12", status: "idea",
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
    { city: "paris", name: "Chez Janou", type: "ביסטרו פרובנסלי", area: "Le Marais, ליד Place des Vosges", addr: "2 Rue Roger Verlomme, 75003 Paris", site: "https://www.chezjanou.com/", tel: "+33142722841",
      pick: "⭐ המלצה של דריזין",
      why: ["מה מזמינים: סטייק ותפוחי אדמה", "לקינוח: המוס שוקולד המפורסם. לפי מבקרים מגישים אותו בקערה גדולה לשולחן", "לפי האתר, הקינוחים מוגשים רק כחלק מארוחה, אחרי מנה עיקרית", "יש בו מבחר של יותר מ-80 סוגי פסטיס"],
      open: "כל יום, צהריים וערב (לפי האתר)", book: "מומלץ להזמין, בערבים יש תורים. הזמנה דרך האתר (Zenchef) או בטלפון 01 42 72 28 41",
      unverified: "הסטייק לא מופיע בתפריט שבאתר, שנראה כמו תפריט עונתי. מחירים לא פורסמו באתר" },
    { city: "paris", name: "Chez Fernand", type: "ביסטרו צרפתי מסורתי", area: "Saint-Germain-des-Prés, ליד Saint-Sulpice (מטרו Mabillon)", addr: "13 Rue Guisarde, 75006 Paris", tel: "+33143546147",
      pick: "⭐ המלצה של נועה",
      why: ["מאוד צרפתי בוויב: אוכל צרפתי מסורתי וטוב ואווירה חמה", "מתאים לארוחת ערב", "באזור של Saint-Germain-des-Prés, שבו אנחנו ב-28.12"],
      price: "בערך 28–63 € à la carte (לפי Lesrestos)", book: "מומלץ להזמין, בטלפון 01 43 54 61 47",
      open: "צהריים מ-12:00, ערב מ-19:00 עד 23:00", unverified: "המקורות לא מסכימים אם פתוח ביום שני ובימי החג. לבדוק בטלפון" },
    { city: "paris", name: "Carette", type: "סלון תה ופטיסרי, בשביל השוקו", area: "Place des Vosges (Le Marais), ויש סניף גם ב-Trocadéro", addr: "25 Place des Vosges, 75003 Paris", site: "https://www.carette-paris.com/",
      pick: "⭐ המלצה של נועה",
      why: ["מה מזמינים: שוקו חם. מבקרים כותבים שזה מהשוקו הכי טובים בפריז", "סלון תה פריזאי ותיק עם מקרונים ומאפים", "הסניף ב-Place des Vosges כמה דקות הליכה מ-Chez Janou, אז מתאים לפני ארוחת הערב ב-28.12 או לקינוח אחריה", "סניפים נוספים: ‏4 Place du Trocadéro (16e) ו-3 Rue de la Cossonnerie (1er)"],
      open: "כל יום מהבוקר עד הלילה (לפי מדריכים)", book: "לא מקבלים הזמנות. בסופי שבוע ובשעות אחר הצהריים יש תור",
      unverified: "השעות המדויקות שונות בין המקורות, ואין מידע על ימי החג. לבדוק לפני שהולכים" },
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
      why: "צהריים ב-28.12 ביום של Champs-Élysées." },
    // מדורגות: Bib Gourmand של מישלן (ארוחה טובה במחיר נוח) + דירוג Google
    { city: "paris", name: "BRU", type: "ביסטרו צרפתי-קריאולי", area: "Pigalle (9e), אותו רובע כמו המלון", addr: "28 Rue Jean-Baptiste-Pigalle, 75009 Paris", map: "BRU Paris, 28 Rue Jean-Baptiste-Pigalle, 75009 Paris", site: "https://www.bruparis.com/", src: "https://guide.michelin.com/en/best-of/a-selection-of-bib-gourmand-restaurants-in-paris",
      rating: "Michelin: Bib Gourmand · Google 4.8 (851 ביקורות)", price: "€€ לפי מישلן",
      book: "מישלן: חובה להזמין", why: "מטבח \"טרופי-צרפתי\" של השפית Julia de Laguarigue. הדירוג הכי גבוה ב-Google מבין מסעדות ה-Bib כאן.", open: "סגור בשבת 26 וראשון 27.12. שני 28.12: צהריים כנראה פתוח 12:00–14:00, ערב כנראה סגור (לפי מישלן ערב רק רביעי–שישי)", unverified: "האתר הרשמי סותר את עצמו לגבי הימים. לא נמצאה הודעה על סגירה בחגים; לאשר בטלפון" },
    { city: "paris", name: "Le Tire-Bouchon Rodier", type: "ביסטרו ובר יין", area: "9e, אותו רובע כמו המלון", addr: "47 Rue Claude-Rodier, 75009 Paris", site: "https://letirebouchonrodier.com/", src: "https://guide.michelin.com/en/best-of/a-selection-of-bib-gourmand-restaurants-in-paris",
      rating: "Michelin: Bib Gourmand · Google 4.6 (352 ביקורות)", price: "€€ לפי מישלן",
      why: "ביסטרו עם בר ושולחנות לחלוק.", order: "ניוקי דלעת עם מימולט וקארי, בריוש פרדו עם קרמל מלוח (מהתיאור של מישלן)", open: "פתוח בשבת 26.12 (צהריים 12:00–15:00, ערב 19:00–23:00). סגור בראשון 27 ובשני 28.12", unverified: "לא נמצאה הודעה על סגירה בחגים; לאשר בטלפון" },
    { city: "paris", name: "Le Savarin", type: "ביסטרו צרפתי קלאסי", area: "9e, אותו רובע כמו המלון", addr: "4 Rue de Navarin, 75009 Paris", site: "https://www.lapantruchoise.com/lesavarin", src: "https://guide.michelin.com/en/best-of/affordable-restaurants-paris",
      rating: "Michelin: Bib Gourmand (חדש 2026) · Google 4.6 (1,167 ביקורות)", price: "€€ לפי מישלן",
      why: "ביסטרו פריזאי קלאסי, של הקבוצה של Le Coucou.", order: "טרטר בקר בחיתוך יד עם צ'יפס, אי צף פרלינה", open: "פתוח כל יום, צהריים 12:30–14:00 (ראשון עד 15:00), ערב 19:30–21:30: פתוח ב-26, 27 ו-28.12", unverified: "לא נמצאה הודעה על סגירה בחגים; לאשר בטלפון" },
    { city: "paris", name: "Le Coucou", type: "ביסטרו עם הרבה ירקות", area: "9e, אותו רובע כמו המלון", addr: "14 Rue Bochart-de-Saron, 75009 Paris", site: "https://www.lapantruchoise.com/lecoucou", src: "https://guide.michelin.com/en/best-of/affordable-restaurants-paris",
      rating: "Michelin: Bib Gourmand (חדש 2026) · Google 4.6 (599 ביקורות)", price: "€€ לפי מישלן",
      why: "בוחרים תוספת ירקות ואז בשר או דג היום. קל לוותר על חזיר.", open: "שבת 26.12 בראנץ' 12:30–14:30 וערב 19:30–21:30; ראשון 27.12 רק בראנץ' 11:30–15:00; שני 28.12 צהריים וערב", unverified: "לא נמצאה הודעה על סגירה בחגים; לאשר בטלפון" },
    { city: "paris", name: "Adami", type: "איטלקי, פסטה", area: "Pigalle (9e)", addr: "19 bis Rue Pierre-Fontaine, 75009 Paris", map: "Adami, 19bis Rue Pierre Fontaine, 75009 Paris", site: "https://adamiparis.com/", src: "https://guide.michelin.com/en/best-of/affordable-restaurants-paris",
      rating: "Michelin: Bib Gourmand (חדש 2026) · Google 4.5 (685 ביקורות)", price: "€€ לפי מישלן",
      why: "בר ארוך מול המטבח, מנות לחלוק.", order: "ניוקי ריקוטה ומוצרלה מעושנת", open: "שלישי–שבת 12:00–14:00, 19:00–23:00: פתוח רק בשבת 26.12, סגור ב-27 וב-28.12", unverified: "לא נמצאה הודעה על סגירה בחגים; לאשר בטלפון" },
    { city: "paris", name: "Mắm From Hanoï", type: "וייטנאמי", area: "Sentier (2e), קרוב למלון", addr: "39 Rue de Cléry, 75002 Paris", tel: "+33142331231", src: "https://guide.michelin.com/en/best-of/a-selection-of-bib-gourmand-restaurants-in-paris",
      rating: "Michelin: Bib Gourmand · Google 4.7 (2,132 ביקורות)", price: "€€ לפי מישלן",
      book: "רק בטלפון, כמה ימים מראש (מישלן). האתר שלהם כבר לא פעיל", why: "מרק פו של צפון וייטנאם. האגרולים המפורסמים שלהם עם חזיר.", order: "פו (לא האגרולים)", open: "פתוח בשבת 26.12 צהריים וערב. סגור בראשון 27.12. שני 28.12 צהריים פתוח; ערב לא ברור (מישלן: פתוח, Time Out: סגור)", unverified: "לא נמצאה הודעה על סגירה בחגים; לאשר בטלפון" },
    { city: "paris", name: "Le Bistrot des Fables", type: "ביסטרו צרפתי מסורתי", area: "ליד מגדל אייפל (7e)", addr: "139 Rue Saint-Dominique, 75007 Paris", site: "https://bistrotdesfables.fr/", src: "https://guide.michelin.com/en/best-of/a-selection-of-bib-gourmand-restaurants-in-paris",
      rating: "Michelin: Bib Gourmand · Google 4.4 (656 ביקורות)", price: "€€ לפי מישלן",
      why: "הגרסה החדשה של המסעדה של Christian Constant. מתאים ליום של אייפל.", order: "צדפות סן-ז'אק בחמאה, בלנקט עגל, פרופיטרול", open: "פתוח 7 ימים: שבת וראשון ברצף 12:00–22:30 / 22:00, שני 12:00–15:00 ו-18:00–22:00: פתוח ב-26, 27 ו-28.12", unverified: "לא נמצאה הודעה על סגירה בחגים; לאשר בטלפון" },
    { city: "paris", name: "Kodawari Ramen (Yokochō)", type: "ראמן יפני", area: "Saint-Germain (6e)", addr: "29 Rue Mazarine, 75006 Paris", map: "Kodawari Ramen (Yokochō), 29 Rue Mazarine, 75006 Paris", site: "https://www.kodawari-ramen.com/", src: "https://guide.michelin.com/en/best-of/affordable-restaurants-paris",
      rating: "Michelin: Bib Gourmand (חדש 2026) · Google 4.5 (17,776 ביקורות)", price: "€ לפי מישלן",
      book: "בלי הזמנה לפי מישלן: לבוא מוקדם", why: "מרק עוף שיו או שויו. המנה המיוחדת (kurugoma) עם חזיר.", open: "כל יום 11:45–23:00 כל השנה לפי האתר: פתוח ב-26, 27 ו-28.12" }
  ],

  // צהריים וערב בכל יום: איפה אוכלים ומה להזמין
  meals: {
    d23: {
      lunch: { at: "13:30", img: "gare-est", where: "על הדרך: לקנות משהו ולקחת", status: "plan", note: "יום של טיסה (נחיתה 13:00) ורכבת ב-15:55, אז אוכלים משהו קטן בדרך מהשדה או ב-Gare de l'Est." },
      dinner: { site: "https://www.binchstub.fr/", map: "Binchstub Broglie, 28 Impasse de l'Écrevisse, Strasbourg", at: "19:00", img: "tarte-binchstub", where: "Binchstub Broglie, ‏28 Impasse de l'Écrevisse", time: "19:00 או 21:30", status: "booked", order: ["טארט פלמבה"],
        alt: "✅ הוזמנו שני מקומות: 19:00 על שם אילנה, ו-21:30 על שם שון",
        note: "אפשרות 1, ב-19:00: שעה קצרה בשוק ב-Place Kléber, ארוחה, ואחריה חוזרים לשוק עד שנסגר ב-21:00.\nאפשרות 2, ב-21:30: כל השוק ב-Place Kléber מ-18:30 עד 21:00, ואחריו ארוחה.\nהמסעדה כמה דקות הליכה מ-Place Kléber, ליד Place Broglie.\nלבטל את ההזמנה שלא משתמשים בה." }

    },
    d24: {
      lunch: { map: "Bravo La Tavola Sociale, 4 Rue du Vieux-Marché-aux-Vins, Strasbourg", at: "12:30", time: "12:30–13:30", where: "Bravo! La Tavola Sociale",
        options: [
          { map: "Bravo La Tavola Sociale, 4 Rue du Vieux-Marché-aux-Vins, Strasbourg", at: "12:30", time: "12:30–13:30", where: "Bravo! La Tavola Sociale, ‏4 Rue du Vieux-Marché-aux-Vins", status: "booked",
            alt: "✅ הוזמן ואושר: 12:30, שני אנשים, על שם אילנה. בלי פיקדון ובלי ערבות בכרטיס, עם בקשה לשולחן בפנים",
            orderTitle: "מה יש", order: ["מסעדה איטלקית: אנטיפסטי, פינסה ופסטה טרייה של הבית", "בלי חזיר: לוותר על פרושוטו, ספק ונקניקים איטלקיים ולבקש senza maiale"],
            note: "משוק הקתדרלה כרבע שעה הליכה מערבה, אז יוצאים בערך ב-12:10. אחרי הארוחה שוק Saint-Thomas כ-10 דקות הליכה, אז כדאי לסיים עד 13:30. La Fignette לא מקבלת הזמנות, ולכן הוזמן כאן." },
          { site: "https://lafignette.com/", map: "La Fignette, 5 Rue de la Vignette, Strasbourg", time: "12:30–13:30", tel: "+33388329182", img: "spatzle", where: "La Fignette, סניף Petite France (5 Rue de la Vignette)", status: "plan",
            alt: "בלי הזמנה: לא מקבלים הזמנות, מגיעים ומחכים לשולחן",
            order: ["Schnitzel – €22", "או Spätzle crème champignons – €17.50", "Tarte Flambée Gratinée – רק אם אפשר להוריד את החזיר"],
            note: "פתוח כל יום 11:30–23:00 לפי אתר הסניף. משוק הקתדרלה כ-10 דקות הליכה. אחרי הארוחה Saint-Thomas כ-6 דקות הליכה, ו-Zix ממש ליד. אם בוחרים כאן, לבטל את ההזמנה ב-Bravo.",
            unverified: "אין הודעה מיוחדת על 24.12" }
        ] },
      dinner: { site: "https://www.lebistrotdescocottes.fr/", map: "Le Bistrot des Cocottes, 5 Rue du Saumon, Strasbourg", at: "19:15", img: "faisan", where: "Le Bistrot des Cocottes", time: "19:15–21:00", status: "tobook", tel: "+33367070938",
        orderTitle: "תפריט חג (Menu de Noël), 89 € לאדם",
        order: ["אופרה של כבד אווז עם קונפי תאנים", "גרבלקס סלמון, צ'יפס אורז תפוח, אבוקדו, וואסאבי", "תרנגול מפוטם (chapon) ממולא פטריות יער, פירה כמהין", "גבינות", "קפה או תה גורמה מיוחד לחג"],
        note: "5 Rue du Saumon. עוד לא הוזמן: טל' 03 67 07 09 38, נדרשת ערבות בכרטיס אשראי." }
    },
    d25: {
      lunch: { site: "https://www.la-cour-des-anges.com/", map: "La Cour des Anges, 4 Place de l'Ancienne Douane, Colmar", tel: "+33389249802", at: "12:50", time: "12:50–14:00", img: "flammekueche", where: "La Cour des Anges, ‏4 Place de l'Ancienne Douane", status: "tobook",
        orderTitle: "מה להזמין (לפי התפריט באתר)",
        order: ["Tarte flambée au fromage de chèvre (צמחונית: גבינת עיזים, דבש ואגוזי מלך) – 18.90 €", "Tarte flambée à la truite saumonée fumée – 21.90 €", "המבורגר בקר אין בתפריט. במקומו: Pièce du boucher (אנטריקוט) – 28.90 €, או המבורגר פורל מעושן – 28.20 €", "La Jardinette (צמחונית) – 16.50 €", "לבקש sans lardons: בכותרת הטארטים מוזכר בייקון"],
        note: "הליכה של 5–10 דק' מ-Place Jeanne d'Arc. לפי האתר: בזמן השווקים פתוח כל יום חוץ מרביעי, וסגור ב-25.12 בערב, כך שצהריים אמורים להיות פתוחים. הזמנה בטלפון 03 89 24 98 02 לשעה 12:50.",
        unverified: "פתיחה בצהריים ב-25.12 (הנוסח באתר לא חד). המסעדה לא מופיעה ברשימה הרשמית של לשכת התיירות",
        alt: "חלופה שפתוחה בוודאות לפי הרשימה הרשמית: Brasserie chez Jeanne, ‏4 Place Jeanne d'Arc (מקבלים הזמנות), או Chez Hansi, ‏23 Rue des Marchands" }
    },
    d26: {
      lunch: { site: "https://cigogne-munster.fr/carte-du-restaurant/", map: "Restaurant La Cigogne Munster 68140", tel: "+33389773227", img: "munster-cigogne", at: "12:10", time: "12:10–13:20", where: "La Cigogne, ‏4 Place du Marché, מונסטר", status: "tobook",
        orderTitle: "מה להזמין (לפי התפריט באתר)",
        order: ["Truite aux amandes: פורל עם שקדים, אורז וסלט – 22.50 €", "Assiette de crudités: ירקות העונה – 7.90 / 10.90 €", "Munster fermier: גבינה מקומית – 4.90 €", "Crème brûlée – ‏6.50 €", "לא להזמין: טארט פלמבה, Salade au Munster chaud וגם Oeuf cocotte (עם בייקון)"],
        note: "על הכיכר של השוק. בשבת צהריים 12:00–14:30. להזמין שולחן לשניים בטלפון 03 89 77 32 27.",
        unverified: "שהמסעדה פתוחה ב-26.12 (חג באלזס). לא נמצאה הודעה על סגירה",
        alt: "חלופות: La Table des Malker, ‏4 Grand Rue (שבת 11:30–22:00, טל' 03 89 77 06 17), או Côté Gare, ‏1 Rue de la Gare (שבת 12:00–13:30, טל' 03 89 77 30 37; מבקשים להתקשר לגבי ימי החג). Winstub S'Stewla סגור מ-22.12 עד 6.1." },
      dinner: { site: "https://lemars.eatbu.com/?lang=fr", map: "Le Mar's, 26 Avenue de la République, Colmar", tel: "+33369450389", img: "rapp", at: "17:00", time: "17:00–18:45", where: "Le Mar's בקולמר, ליד Place Rapp", status: "tobook",
        orderTitle: "מה יש שם",
        order: ["פסטות, פיצות והמבורגרים, וגם Flammkuchen", "לבקש בלי חזיר: sans porc, sans lardons"],
        note: "כ-12 דק' הליכה מהתחנה ומהמלון. Google ‏4.1 (161 ביקורות). שבת 10:00–01:30 לפי Google. לצאת ב-18:45 למלון.",
        unverified: "שהמטבח עובד כבר ב-17:00, לשאול בטלפון. לפי רשימת לשכת התיירות פתוח ב-26.12 בצהריים ובערב",
        alt: "חלופה: Brasserie L'Auberge במלון עצמו (7 Place de la Gare, טל' 03 89 23 59 59), אבל בערב היא נפתחת רק ב-18:45 וזה צפוף לפני הרכבת." }
    },
    d27: {
      lunch: { map: "Bistro Saint-Dominique, 131 Rue Saint-Dominique, 75007 Paris", at: "12:15", time: "12:15–13:30", where: "Bistro Saint-Dominique",
        options: [
          { site: "https://www.bistrostdominique.com/restaurant.htm", map: "Bistro Saint-Dominique, 131 Rue Saint-Dominique, 75007 Paris", tel: "+33145558042", at: "12:15", time: "12:15–13:30", img: "steakfrites", where: "Bistro Saint-Dominique, ‏131 Rue Saint-Dominique", status: "plan",
            alt: "בתכנית, לא הוזמן. אפשר להזמין ב-TheFork: https://www.thefork.com/restaurant/bistro-saint-dominique-r9559",
            orderTitle: "מה להזמין (המנות והמחירים לא אומתו)", order: ["פילה סלמון – כ-26 €", "לינגוויני כמהין – כ-22 €", "לחי בקר – כ-28 €", "קינוח: מוס שוקולד או טארט תפוחים", "לוותר על Jambon persillé (חזיר)"],
            note: "6 דק' הליכה מ-Champ de Mars. Google ‏4.0 (2,851 ביקורות), TheFork ‏9.3/10. לפי מקורות משניים פתוח כל יום, 07:30–23:30. לשאול: Est-ce que ce plat contient du porc ou des lardons ?",
            unverified: "שעות הצהריים בראשון, התפריט והמחירים (האתר הרשמי לא היה נגיש)" },
          { site: "https://bistrotdesfables.fr/", map: "Le Bistrot des Fables, 139 Rue Saint-Dominique, 75007 Paris", time: "12:15–13:30", img: "steakfrites", where: "Le Bistrot des Fables, ‏139 Rue Saint-Dominique (Bib Gourmand)", status: "idea",
            alt: "חלופה ממישלן, באותו רחוב", order: ["צדפות סן-ז'אק בחמאה", "בלנקט עגל", "פרופיטרול"],
            note: "Google ‏4.4 (656 ביקורות). פתוח בראשון ברצף 12:00–22:00 לפי הבדיקה הקודמת.", unverified: "לא נמצאה הודעה על סגירה בחגים; לאשר בטלפון" }
        ] }
    },
    d28: {
      lunch: { map: "Les Canailles Pigalle, 25 Rue La Bruyère, 75009 Paris", at: "12:15", time: "12:15–13:30", where: "Les Canailles Pigalle",
        options: [
          { site: "https://restaurantlescanailles.fr/", map: "Les Canailles Pigalle, 25 Rue La Bruyère, 75009 Paris", tel: "+33148741048", at: "12:15", time: "12:15–13:30", img: "montmartre", where: "Les Canailles Pigalle, ‏25 Rue La Bruyère", status: "tobook",
            alt: "לא הוזמן. הזמנה דרך האתר (Zenchef) או בטלפון, האתר ממליץ להזמין",
            orderTitle: "בלי חזיר (לפי מישלן)", order: ["טרטר סלמון עם צנון שחור", "פילה Saint-Pierre צלוי", "לברק צלוי", "סופלה Grand Marnier"],
            note: "ברשימת מישלן. Google ‏4.8 (1,160 ביקורות). שני–שישי צהריים 12:00–14:00. כ-8 דק' הליכה מ-Moulin Rouge. רוב המסעדות במונמארטר עצמה סגורות בימי שני.",
            unverified: "לא נמצאה הודעה על סגירה בין החגים; לאשר בטלפון" },
          { site: "https://lapantruchoise.com/lepantruche", map: "Le Pantruche, 3 Rue Victor-Massé, 75009 Paris", tel: "+33148785560", time: "12:30–13:30", img: "montmartre", where: "Le Pantruche, ‏3 Rue Victor-Massé", status: "idea",
            alt: "חלופה, גם היא ברשימת מישלן", order: ["התפריט לא מתפרסם באתר. מישלן מזכירים סופלה Grand Marnier"],
            note: "Google ‏4.7 (1,366 ביקורות). שני–שישי צהריים 12:30–14:00. כ-10 דק' הליכה מ-Moulin Rouge.", unverified: "לא נמצאה הודעה על סגירה בין החגים; לאשר בטלפון" }
        ] }
    },
    d29: {
      lunch: { at: "09:45", img: "flight", where: "בשדה התעופה CDG, לפני הטיסה", note: "אוכלים בשדה אחרי הבידוק הביטחוני. הטיסה ב-11:00." },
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
  ],
  // Summary card of how the Paris markets are split between the two days (rendered on the city and markets pages)
  mkSplit: {
    paris: { title: "סיכום חלוקת שווקי הכריסמס בפריז", note: "בנוסף לאטרקציות המרכזיות, לארוחות ולזמן חופשי בפריז.",
      days: [
        { day: "d27", label: "27.12 – יום ראשון", markets: [{ n: 1, name: "Champs-Élysées" }, { n: 2, name: "Notre-Dame", note: "היום האחרון" }, { n: 3, name: "Hôtel de Ville" }] },
        { day: "d28", label: "28.12 – יום שני", markets: [{ n: 4, name: "Tuileries" }, { n: 5, name: "La Défense" }] }
      ] }
  }
};
