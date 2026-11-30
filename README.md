# תנועת רגבים – אתר סטטי למתכנת

מסירה של העיצוב המאושר כאב-טיפוס פרונטאנד עצמאי: HTML סמנטי, CSS חיצוני ו-JavaScript נקי. **אין תלות ב-Claude Design, ב-`support.js` או ב-runtime כלשהו.** מיועד להטמעה עתידית בתבנית WordPress (Astra Child Theme + ACF + Contact Form 7), אבל **לא נבנו כאן קבצי PHP, שדות ACF או אינטגרציית CF7.**

## הרצה
כל שרת סטטי מספיק (לא נדרש build):

```
cd regavim-site
npx serve .        # או: python3 -m http.server 8000
```
לפרסום ב-Vercel: Framework Preset = **Other**, בלי Build Command ובלי Output Directory. הקובץ `vercel.json` כבר בפרויקט (מטמון של שעה-יום לנכסים, בלי כתובות "נקיות" – הקישורים הם לקבצי `.html`).

העלאה ל-GitHub: להעלות את **תוכן** התיקייה (`index.html` בשורש הריפו), ואז לחבר את הריפו ב-Vercel (Add New → Project → Import). אפשר גם `vercel` ב-CLI מתוך התיקייה.

## מבנה
```
regavim-site/
  index.html  about.html  district.html  department.html  publications.html  donate.html
  assets/
    css/   main.css (בסיס + רכיבים, mobile-first)   responsive.css (דסקטופ ונקודות שבירה)
    js/    config.js  content.js  main.js  map.js  home.js  about.js
           district.js  department.js  publications.js  donate.js  newsletter-demo.js
    images/  icons/  map/
  README.md  CONTENT_MAP.md  QA_CHECKLIST.md
```

## גריד ונקודות שבירה
| רוחב | עמודות | Gutter | שוליים |
|---|---|---|---|
| ‎< 760px (מובייל)‎ | 6 | 16px | 20px |
| ‎≥ 760px (דסקטופ)‎ | 12 | 24px | 80px |

רוחב עמוד מרבי: 1920px, ממורכז. אין מצב טאבלט. נקודות שבירה נוספות:
- **1300px** – מעל: תפריט עליון מלא, והלוגו קטן בגלילה. מתחת: תפריט המבורגר והלוגו תמיד קטן.
- **600px** – שלושת כרטיסי "דרכים נוספות לתרומה" בשורה אחת.
- **1464px** – בעמוד התרומה, עמודת הטקסט וה-iframe זה לצד זה.

מבנה DOM אחד לכל הרוחבים (אין שכפול תוכן בין דסקטופ למובייל). הכול RTL (`<html dir="rtl">`).

## קבצי JavaScript
כל קובץ עצמאי, ללא ספריות. מופעל רק אם האלמנטים שלו קיימים בעמוד.
- `config.js` – הגדרות: **כתובת ה-iframe של Peach** (`peachIframeUrl`) ושם הפרמטר ליעד התרומה (`peachFundParam`).
- `content.js` – תוכן לעמודים שמתחלפים לפי פרמטר ב-URL (מחוזות, מחלקות, יעדי תרומה). מצב ברירת המחדל קיים גם ב-HTML.
- `main.js` – כותרת (כיווץ בגלילה), תפריט המבורגר (מקלדת, Escape), כפתורי שפה (מצב ויזואלי בלבד).
- `map.js` – מפת המחוזות: מעבר עכבר/פוקוס על שם מחוז מציג אותו (`data-region`).
- `home.js` – ספירת המספרים ב-Hero (2.6 שניות, מכבדת `prefers-reduced-motion`) וטאבי המחלקות.
- `about.js`, `district.js`, `department.js`, `publications.js`, `donate.js` – לוגיקה פר עמוד.
- `newsletter-demo.js` – **הדגמה בלבד** של הודעות שגיאה בטופס הניוזלטר. למחיקה בעת חיבור CF7 (המארקאפ לא תלוי בה).

עמודים עם תוכן דינמי: `district.html?d=north|yosh|jerusalem|center|negev`, `department.html?d=field|research|parliament|media|legal|intl|green`, `donate.html?d=general|research|field|...`.

## מפה
המפה מורכבת משכבות בתוך `.map-visual__map`: `assets/map/map-base.svg` (צורות המחוזות, שקיפות 64%), `assets/map/map-texture.png` (המרקם הכחול, מופיע כ-`.map-texture` ב-CSS), וקבצי הדגשה לכל מחוז (`map-north`, `map-yosh`, `map-jerusalem`, `map-center`, `map-negev`). ההדגשה מוצגת בעזרת `mix-blend-mode: hard-light` מעל המרקם, כמו בעיצוב. כל הקבצים באותו גודל ומיקום כך שהם נערמים. שמות המחוזות הם קישורים HTML אמיתיים (`.map-pill`), לא חלק מהתמונה. הקבצים נוצרו מרכיבי Figma שיובאו, לא מקובץ וקטור מקורי של המעצב. מרקם המפה הוקטן ל-640px רוחב לצורך משקל.

## דרישות דפדפן
המפה מתאימה את גודל הטקסט לגודלה באמצעות `cqw` (container query units), `aspect-ratio`, `clip-path`, `subgrid`. נתמך בדפדפנים עדכניים (Chrome/Edge/Safari 16+/Firefox 110+). לא נבדקו דפדפנים ישנים.

## פונטים
Heebo ו-Assistant נטענים מ-Google Fonts (`<link>` ב-`<head>`). אם נדרש self-hosting – להחליף את הקישור ב-`@font-face` מקומי.

## טפסים (CF7)
טופס הניוזלטר הוא **מראה בלבד**. המארקאפ סמנטי, עם `<label>` לכל שדה (מוסתר ויזואלית, כפי שבעיצוב), ו-`novalidate`. שדות מתוכננים:

| שדה | סוג | name | חובה |
|---|---|---|---|
| אימייל | `email` | `email` | כן |
| אישור תנאי שימוש ומדיניות פרטיות | `checkbox` | `consent` | כן |
| כפתור | `submit` | – | – |

נקודת ההחלפה: האלמנט `#newsletterForm` (בסוף כל עמוד, תחת `#newsletter`). ה-CSS של השדות (`.field-input`, `.consent`, `.btn--submit`) מבוסס על מחלקות ולא על מבנה העטיפה, כך שניתן להחיל אותו על האלמנטים ש-CF7 מייצר. טופס/סליקה בעמוד התרומה: ראו Peach להלן.

## עמוד תרומה – Peach
ה-iframe נטען מ-`RG_CONFIG.peachIframeUrl`. כל עוד הכתובת ריקה מוצג שומר מקום. היעד שנבחר מועבר כפרמטר `fund=<מפתח>` (למשל `fund=legal`). **שם הפרמטר שלי ולא של Peach – יש לאשר מול Peach** ולעדכן ב-`peachFundParam`. לא נבנה עמוד תודה.

## מה עדיין חסר / Placeholders
- **קישורים לא סופיים:** כל קישור שמסומן `data-pending="true"` (הוא `href="#"`): רשתות חברתיות, וידאו, דווחו לנו, פודקאסטים, ספרייה משפטית, התנדבות, תחומי הפעילות בפוטר, תקנון/פרטיות/נגישות, וכפתורי "לכתבה המלאה"/"למסמך המלא"/"קרא עוד"/"לכתבות נוספות" וכד'. לא הומצאו כתובות.
- **אנגלית:** כפתורי הדגלים משנים מצב ויזואלי בלבד. אין עמוד אנגלי ואין תרגום.
- **תוכן הדגמה (לא מאושר):** כרטיסי ניירות עמדה/פעילויות/ספרייה משפטית במחוז ובמחלקה, כרטיסי "מחקרים ודוחות", טקסטי המחוזות והמחלקות (מלבד "מחלקת שטח" ו"צפון"), משפטי "על מה התרומה מממנת", טלפון ה-052-000-0000 של דוד אולשבנג, ותמונות זמניות לחלק מהמחוזות/מחלקות. פירוט ב-`CONTENT_MAP.md`.
- **אנשי קשר:** בעמוד מחלקה, אנשי הקשר זהים בכל המחלקות (מקורם ב"מחלקת שטח").
- **ניוזלטר:** אין שירות שליחה.

## הבדלים מכוונים מפרוטוטייפ Claude Design
- נוספו: קישור "דלגו לתוכן", מצב `:focus-visible` נראה, `aria-current` בתפריט, `aria-expanded` בהמבורגר, תוויות נגישות, `<h1>` מוסתר ויזואלית בעמוד מחקרים ודוחות, ו-`prefers-reduced-motion`.
- תמונות תוכן הוחלפו מ-`background-image` ל-`<img>` עם `object-fit` (כרטיסים, תרומה, מחוז).
- תמונת הנוף בקומפוזיציית "אודות" בעמוד הבית נמתחת (`object-fit: fill`) כמו בעיצוב. בעמוד מחוז היא `cover`.
- כפתורי כותרת/חצים/הילות: ללא שינוי.

## לא נבדק – ראו QA_CHECKLIST.md
