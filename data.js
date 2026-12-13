// כל הנתונים של הטיול. כל השעות בשעון מקומי (צרפת).
// verified:false = מסומן באתר "לא אומת".
window.TRIP = {
  title: "שווקי חג המולד: שטרסבורג, קולמר, פריז",
  dates: "23–29.12.2026",
  travelers: "אילנה ושון",
  start: "2026-12-23T09:00:00+02:00",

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
    { city: "שטרסבורג", dates: "23–25.12", nights: "2 לילות", name: "Mercure Strasbourg Centre", addr: "25 Rue Thomann, 67000 Strasbourg", img: "strasbourg" },
    { city: "קולמר", dates: "25–26.12", nights: "לילה אחד", name: "Grand Hôtel Bristol By Stay Collection", addr: "7 Place de la Gare, 68000 Colmar", img: "colmar-gare" },
    { city: "פריז", dates: "26–29.12", nights: "3 לילות", name: "Hotel London", addr: "32 Boulevard des Italiens, 75009 Paris", img: "italiens" }
  ],

  todos: [
    { id: "cocottes", text: "להזמין ארוחת חג ב-Le Bistrot des Cocottes ל-24.12 (טל' 03 67 07 09 38, נדרשת ערבות בכרטיס אשראי)" },
    { id: "dinner23", text: "להחליט על ארוחת ערב ב-23.12 (רעיון: La Binchstub)" },
    { id: "breakfast", text: "לבדוק אם ארוחת בוקר כלולה במלון Mercure" },
    { id: "markets24", text: "24.12 בבוקר: לאמת את שעות השווקים (11:30–18:00)" },
    { id: "hours24", text: "לאמת שעות ל-24.12: Barrage Vauban, הקתדרלה ומופעי האור" },
    { id: "plan25", text: "לתכנן את 25–28.12 (קולמר ופריז)" }
  ],

  days: [
    {
      id: "d23", date: "23.12", weekday: "יום רביעי", title: "הגעה לשטרסבורג", city: "שטרסבורג", img: "kleber",
      items: [
        { t: "09:00", what: "טיסה LY323 מתל אביב, נחיתה ב-13:00 ב-CDG", img: "flight" },
        { t: "13:45", what: "מהשדה ל-Gare de l'Est", note: "RER B ל-Gare du Nord ועוד כ-10 דקות הליכה, כ-50 דקות בסך הכול", img: "gare-est" },
        { t: "15:55", what: "רכבת TGV לשטרסבורג, הגעה 17:41", note: "קרון 3, קומה תחתונה, מושבים 324, 327", img: "tgv" },
        { t: "18:00", what: "צ'ק-אין במלון Mercure", note: "25 Rue Thomann", img: "strasbourg" },
        { t: "18:30", what: "שוק ערב ב-Place Kléber והעץ הגדול", note: "ב-23.12 הדוכנים פתוחים 11:30–21:00", img: "sapin" },
        { t: "20:30", what: "ארוחת ערב: טארט פלמבה ב-La Binchstub", note: "6 Rue du Tonnelet Rouge. רעיון שעוד לא הוחלט. בלי הזמנות בתקופת השוק.", unverified: "שעות", status: "לא הוחלט", img: "tarte-binchstub" }
      ]
    },
    {
      id: "d24", date: "24.12", weekday: "יום חמישי", title: "חג המולד בשטרסבורג", city: "שטרסבורג", img: "hero", detailed: true,
      facts: [
        "התחלה וסיום במלון",
        "הליכה כ-7.1 ק\"מ, כ-83 דקות נטו (הערכה)",
        "שקיעה בערך 16:37"
      ],
      warning: "כל השווקים נסגרים סופית ב-18:00. שעות השווקים ב-24.12: 11:30–18:00 (לאמת בבוקר).",
      parts: [
        {
          name: "חלק א'", range: "08:00–11:30", title: "אטרקציות באור יום",
          rows: [
            { t: "08:00–08:45", what: "ארוחת בוקר במלון", note: "לבדוק אם כלולה", img: "strasbourg" },
            { t: "08:45–09:00", what: "יציאה מהמלון והליכה לתצפית", img: "strasbourg" },
            { t: "09:00–09:25", what: "Barrage Vauban, מרפסת התצפית, חינם", walk: "15 דק'", pri: "גבוהה", note: "בחורף 08:30–16:00", unverified: "השעות ל-24.12", img: "vauban" },
            { t: "09:30–09:45", what: "Ponts Couverts", walk: "3 דק'", pri: "גבוהה", img: "ponts-couverts" },
            { t: "09:50–10:10", what: "La Petite France", walk: "4 דק'", pri: "חובה", note: "Rue du Bain-aux-Plantes, Maison des Tanneurs, Pont du Faisan, Place Benjamin Zix, Grand'Rue", img: "tanneurs" },
            { t: "10:20–10:30", what: "Place Gutenberg", walk: "7 דק'", pri: "אפשר לקצר", img: "gutenberg" },
            { t: "10:35–11:15", what: "קתדרלת נוטרדאם, ביקור בפנים, כניסה חופשית", walk: "3 דק'", pri: "חובה", note: "ימים רגילים 08:30–11:15 ו-12:45–17:45", unverified: "השעות ל-24.12", img: "cathedral" },
            { t: "11:15–11:30", what: "Rue du Maroquin ו-Rue Mercière", walk: "צמוד", pri: "גבוהה", img: "merciere" }
          ]
        },
        {
          name: "חלק ב'", range: "11:30–15:00", title: "שווקים וצהריים",
          rows: [
            { t: "11:30–12:15", what: "שוק הקתדרלה ו-Place du Château", walk: "צמוד", pri: "גבוהה", img: "chateau" },
            { t: "12:20–13:20", what: "Terrasse Rohan (Quai des Délices), שוק וארוחת צהריים", walk: "4 דק'", pri: "גבוהה", note: "20–35 € לאדם", img: "rohan" },
            { t: "13:30–13:55", what: "שוק Place Saint-Thomas", walk: "8 דק'", pri: "גבוהה", img: "saint-thomas" },
            { t: "14:00–14:25", what: "שוק Place Benjamin Zix", walk: "3 דק'", pri: "גבוהה", img: "zix" },
            { t: "14:30–15:00", what: "שוק Square Louise Weiss (היצרנים הקטנים)", walk: "3 דק'", pri: "גבוהה", img: "louiseweiss" }
          ]
        },
        {
          name: "חלק ג'", range: "15:00–18:20", title: "שווקים, רחובות מקושטים ומופעי אור",
          rows: [
            { t: "15:05–15:30", what: "Marché OFF, Place Grimmeissen", walk: "4 דק'", pri: "אפשר לקצר", note: "הראשון לוויתור", img: "grimmeissen" },
            { t: "15:40–16:10", what: "שוק Place Kléber והעץ הגדול", walk: "7 דק'", pri: "חובה", img: "sapin" },
            { t: "16:15–16:40", what: "שוק Carré d'Or, Place du Temple Neuf", walk: "5 דק'", pri: "גבוהה", img: "temple-neuf" },
            { t: "16:40–16:50", what: "Rue des Orfèvres והרחובות המקושטים", walk: "1 דק'", pri: "גבוהה", img: "orfevres" },
            { t: "16:55–17:40", what: "Christkindelsmärik, Place Broglie + מופע אור על בניין העירייה ב-17:00", walk: "4 דק'", pri: "חובה", unverified: "מופע האור ל-24.12", img: "broglie" },
            { t: "17:45–18:20", what: "Place Kléber, מופע האור והמוזיקה של העץ ב-18:00", walk: "5 דק'", pri: "חובה", note: "מופעי האור: כל שעה עגולה 16:00–21:00 לפי התוכנית הרשמית", unverified: "ל-24.12", img: "kleber" }
          ]
        },
        {
          name: "חלק ד'", range: "18:20–21:30", title: "מנוחה וארוחת חג",
          rows: [
            { t: "18:20–19:00", what: "חזרה למלון ומנוחה", img: "strasbourg" },
            { t: "19:15–21:00", what: "ארוחת חג: Le Bistrot des Cocottes, 5 Rue du Saumon", note: "טל' 03 67 07 09 38. תפריט חג 89 € לאדם. נדרשת ערבות בכרטיס אשראי.", status: "להזמין, עוד לא הוזמן", tel: "+33367070938", img: "faisan" },
            { t: "21:00–21:30", what: "סיבוב אחרון באורות (רשות)", img: "maroquin" },
            { t: "21:30", what: "חזרה למלון ואריזה לקראת הרכבת של 07:21", img: "sxb-gare" }
          ]
        }
      ]
    },
    {
      id: "d25", date: "25.12", weekday: "יום שישי", title: "קולמר", city: "קולמר", img: "colmar", todo: true,
      items: [
        { t: "07:21", what: "רכבת TER משטרסבורג לקולמר, הגעה 07:57", note: "מחלקה שנייה, ישיבה חופשית", img: "sxb-gare" },
        { t: "", what: "לינה: Grand Hôtel Bristol By Stay Collection", note: "7 Place de la Gare, 68000 Colmar", img: "colmar-gare" }
      ]
    },
    {
      id: "d26", date: "26.12", weekday: "יום שבת", title: "קולמר ורכבת ערב לפריז", city: "קולמר ← פריז", img: "colmar-noel", todo: true,
      items: [
        { t: "19:44", what: "רכבת TGV מקולמר ל-Paris Gare de l'Est, הגעה 22:13", note: "קרון 6, מושבים 632, 633", img: "tgv" },
        { t: "", what: "לינה: Hotel London", note: "32 Boulevard des Italiens, 75009 Paris", img: "italiens" }
      ]
    },
    {
      id: "d27", date: "27.12", weekday: "יום ראשון", title: "פריז", city: "פריז", img: "paris", todo: true, items: []
    },
    {
      id: "d28", date: "28.12", weekday: "יום שני", title: "פריז", city: "פריז", img: "paris", todo: true, items: []
    },
    {
      id: "d29", date: "29.12", weekday: "יום שלישי", title: "טיסה הביתה", city: "פריז ← תל אביב", img: "flight",
      items: [
        { t: "11:00", what: "טיסה LY320 מ-CDG לתל אביב, נחיתה 16:30", img: "flight" }
      ]
    }
  ],

  streets: [
    { name: "Grand'Rue", img: "grandrue" },
    { name: "Rue du Maroquin", img: "maroquin" },
    { name: "Rue Mercière", img: "merciere" },
    { name: "Rue des Grandes Arcades", img: "grandesarcades" },
    { name: "Rue des Orfèvres", img: "orfevres" },
    { name: "Rue du Chaudron", img: "hero" }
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
