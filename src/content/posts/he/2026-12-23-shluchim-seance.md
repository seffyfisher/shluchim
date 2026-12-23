---
title: "סיאנס ב-AI: איך להעלות באוב את מי שרוצים"
emoji: "🔮"
description: "שתי דרכים מעשיות לבנות סיאנס דיגיטלי עם מנטורים שכבר לא איתנו: שיטת שני הפסנתרים של ד\"ר אושי שוהם קראוס, וגרסת Grok Bot שלי שנגמרת בשָׁלוּחַ קבוע שתמיד איתך."
seoTitle: "שְׁלוּחִים בסיאנס: איך להעלות באוב את מי שרוצים | שְׁלוּחִים"
seoDescription: 'שתי דרכים מעשיות לבנות סיאנס דיגיטלי עם מנטורים שכבר לא איתנו: שיטת שני הפסנתרים של ד"ר אושי שוהם קראוס, וגרסת Grok Bot שלי שנגמרת בשָׁלוּחַ קבוע שתמיד איתך.'
topics: ["grok-bot", "everyday-ai"]
date: 2026-12-23
socialImage: "/images/posts/2026-12-23-shluchim-seance-hero.png"
coverAlt: "ספי, ראש שָׁלוּחַ עם כובע מצחייה שחור, יושב מול לוח סיאנס מעץ עם אותיות עבריות וכוס זכוכית הפוכה, רוח ירוקה זוהרת יוצאת מהכוס, ושני נרות דולקים משני הצדדים"
draft: true
lang: he
translationKey: "2026-12-23-shluchim-seance"
---

*מאמר בשיתוף ד"ר אושי שוהם קראוס.*

השבוע עשיתי סיאנס דיגיטלי למארשל מקלוהן (הנביא של עידן המדיה), והוא פירק לי את הפוסט הזה לחתיכות.

ד"ר אושי שוהם קראוס בא אליי והציע שנעשה סיאנס.
הסתכלתי עליו ולא הבנתי, עד שהוא אמר:
"פשוט תסמוך עליי, בוא איתי, אני אראה לך איך אני עושה את זה צעד אחרי צעד."

השיטה של אושי עובדת בצ'אט רגיל ובPerplexity.
הגרסה שלי בGrok Bot הופכת מופע חד־פעמי לשָׁלוּחַ קבוע שיושב לצדך.

נתחיל מהצעדים שלו, ומכאן אושי מדבר.


## חלק 1: איך עושים סיאנס (השיטה של אושי - שיטת שני הפסנתרים)?

<figure>
<img src="/images/posts/2026-12-23-shluchim-seance-oshi-seance-hero.png" alt="ד&quot;ר אושי שוהם קראוס, עם שיער וזקן אפורים וחולצה שחורה, יושב מול לוח סיאנס מעץ עם אותיות עבריות, ורוח ירוקה זוהרת עולה מכוס זכוכית הפוכה בין שני נרות דולקים" loading="lazy" decoding="async">
<figcaption>ד"ר אושי שוהם קראוס בסיאנס</figcaption>
</figure>

**ד"ר אושי שוהם קראוס:**

נניח שכתבתי פואמה או סיפור קצר, ואני מתלבט אם הטקסט שווה משהו.
אני שואל את הצ'אט, והוא עונה יפה.
אבל אני רוצה לדבר דווקא עם עמוס עוז.

כן, יש בעיה ביולוגית קטנה.
הוא מת.
וזה כנראה סופי.

אז להחזיר ממש מתים אי אפשר, אבל להעלות אותם בסיאנס דיגיטלי.. אפשר.
אפשר להעלות את עמוס עוז, ואת פרויד ואת איינשטיין.

או נניח שהקמנו סטארטאפ.
יש בו, כמובן, שני עובדים, ספי ואני, ושורה של שְׁלוּחֵי Grok Bot.
עכשיו הגיע הזמן לפתח תפיסת שיווק, ומה יותר טוב מלהעלות את דיוויד אוגילבי?

זה כמובן לא לדבר איתם בעצמם, אבל זה יכול להספיק לנו כדי לספק את הסחורה.

כך אני עובד: מנגן במקביל על שני פסנתרים, הצ'אט וPerplexity (מנוע חיפוש מבוסס AI), ועובר ביניהם לסירוגין.

**1. אני מבקש מהצ'אט לכתוב מטא־פרומפט מחקרי.**
אני צריך כמה שיותר מידע מחוספס, לא רק כזה שמיועד לשאלה ספציפית,
כדי ליצור שיחה עשירה עם מי שאני מעלה באוב.
הכלל החשוב שלי: לא לספר לצ'אט בשלב הזה על הפרויקט או העסק שלי,
ואם הוא כבר מכיר אותם, לבקש ממנו לא להדגיש אותם.

הנה פרומפט להעתקה בשלב 1:

```
אני רוצה לבנות דמות שיחה ברוח האישיות המקצועית ודרך החשיבה של [שם הדמות, למשל: עמוס עוז / דיוויד אוגילבי].
כתוב לי פרומפט מחקר לPerplexity, עשיר אבל לא עמוס מדי כדי שלא ייתקע.
הפרומפט יבקש לסקור עשרות ראיונות, הרצאות, מכתבים, מאמרים אקדמיים וציטוטים מילוליים של הדמות, כולל סתירות, שינויי עמדה לאורך השנים, וביקורות עליה.
אל תגביל את עצמך. אני צריך כמה שיותר מידע מחוספס ואותנטי.
אל תצמצם את המחקר לשאלה ספציפית אחת. אני רוצה חומר לשיחה עשירה עם הדמות.
אני לא מספר לך על הפרויקט שלי ועל המטרה הספציפית שלי, אז אל תשאל עליהם ואל תכניס אותם לפרומפט.
```

**2. אני מריץ בPerplexity.**
מעתיק את הפרומפט לPerplexity, במצב המחקר המעמיק שלו (Deep Research), ונותן לו לרוץ.

**3. אני סורק במבט מרפרף ומעלה לצ'אט.**
עובר במבט ממש, אבל ממש, מרפרף על הדוח שPerplexity הוציא, ומעלה אותו כולו לצ'אט.
אני מציע כאן מהלך מפתיע: לא קוראים כלום, ולא עוצרים לפחד מהזיות.

<figure>
<button class="image-enlarge" type="button" popovertarget="sef330-shot-1" aria-label="הגדלת צילום המסך: צילום מסך מהשיטה של אושי: טבלת ציוני איכות שChatGPT נתן למחקר שחזר מPerplexity, לפי תחומים"><img src="/images/posts/2026-12-23-shluchim-seance-oshi-quality-table.png" alt="צילום מסך מהשיטה של אושי: טבלת ציוני איכות שChatGPT נתן למחקר שחזר מPerplexity, לפי תחומים" loading="lazy" decoding="async"></button>
<span id="sef330-shot-1" class="image-viewer" popover role="dialog" aria-label="הגדלת צילום המסך" tabindex="-1"><span class="image-viewer-tools"><button type="button" class="image-viewer-reset">איפוס</button><a href="/images/posts/2026-12-23-shluchim-seance-oshi-quality-table.png">מקור</a><button type="button" popovertarget="sef330-shot-1" popovertargetaction="hide" aria-label="סגירת צילום המסך המוגדל" autofocus>סגירה</button></span><span class="image-viewer-scroll" tabindex="0" aria-label="הגדלת צילום המסך: פלוס ומינוס להגדלה, חצים להזזה ו־0 לאיפוס."><img src="/images/posts/2026-12-23-shluchim-seance-oshi-quality-table.png" alt="צילום מסך מהשיטה של אושי: טבלת ציוני איכות שChatGPT נתן למחקר שחזר מPerplexity, לפי תחומים" loading="lazy" decoding="async" draggable="false"></span><span class="image-viewer-hint">צביטה, לחיצה כפולה או גלגלת על התמונה להגדלה. גרירה להזזה.</span></span>
<figcaption>בשיטה של אושי: ChatGPT בודק ומדרג את איכות המחקר שחזר מ-Perplexity</figcaption>
</figure>

**4. אני מבקש מהצ'אט לעבור לקול של הדמות.**
מדביק את הפרומפט הזה יחד עם הדוח:

```
מצורף מחקר על [שם הדמות].
לעובדות ולציטוטים, השתמש רק בחומר שהעליתי, ואל תוסיף מידע מעצמך, גם אם הוא נכון.
התייחס לכל המידע שבו כאל האישיות המטפורית ודרך החשיבה של הדמות.
מעכשיו ענה לי מתוך החומר ששוחזר במחקר, בסגנון ובפריזמה שלה.
אני מחפש סיעור מוחות וזווית ראייה, לא ציטוט ארכיוני.
כשאתה משליך את דרך החשיבה שלה על שאלה מודרנית שהיא מעולם לא פגשה, סמן שזו השלכה שלך ברוחה, ואל תמציא ציטוטים.
```

כשניסינו את זה בעצמנו, הצ'אט הודה שהוא הוסיף עוד חומר אמיתי, אבל מעצמו.

**5. אני מתחיל לשאול שאלות אמיתיות.**
נניח, אני מעלה קטע מהפואמה ל"עמוס עוז".
או שואל את "דיוויד אוגילבי" על תפיסת השיווק החדשה שלנו.

אני מאמין שAI עוד ייתר חלק גדול מהאתרים ברשת ככלי שיווק.
אוגילבי היה מסכים איתי?
איך הוא היה מנמק את התשובה שלו?


## רגע, באמת לא מפחדים מהזיות בשלב 3?

זה שוב אני, ספי.

דוח של Wharton מדצמבר 2025 בדק פרסונות מומחים ומצא שהן לא משפרות דיוק עובדתי,
אבל הן כן משנות טון, זווית ראייה ודרך חשיבה.

בסיעור מוחות, פרט ביוגרפי שגוי אחד לא יהרוס לך את השיחה.
הקו האדום עובר במקום אחר: אנחנו לא ממציאים מילים למתים.
ברגע שאתה שואל מה האדם באמת אמר, חוזרים למקור עצמו.

דוגמה שקפצה לנו במחקר:
כבר עשורים מדביקים למקלוהן את המשפט "We shape our tools and thereafter they shape us".
מי שכתב אותו בפועל הוא ג'ון מ. קלקין, במאמר ב*Saturday Review* ב־18 במרץ 1967.


## איך עושים סיאנס בGrok Bot, בארבעה שלבים?

<figure>
<img src="/images/posts/2026-12-23-shluchim-seance-anim.gif" alt="אנימציה: ספי, ראש שָׁלוּחַ עם כובע מצחייה שחור, מול לוח סיאנס מעץ עם אותיות עבריות, ורוח ירוקה זוהרת עולה מכוס זכוכית הפוכה בין שני נרות דולקים" loading="lazy" decoding="async">
<figcaption>סיאנס דיגיטלי: מעלים באוב את מי שרוצים</figcaption>
</figure>

השיטה של אושי מצוינת לפגישה אחת.
אבל אם אתה רוצה לחזור למנטור שוב ושוב, צ'אט רגיל מתחיל מאפס,
וצ'אט אישי שמכיר אותך מערבב את ההיסטוריה שלך בתוך הקול של הדמות.

בGrok Bot בנינו שָׁלוּחַ קבוע של מארשל מקלוהן, בארבעה שלבים:

<figure>
<button class="image-enlarge" type="button" popovertarget="sef330-shot-2" aria-label="הגדלת צילום המסך: צילום מסך מGrok Bot: בקשה לבחור את מארשל מקלוהן כדמות הסיאנס, והתשובה עם שלבי העבודה"><img src="/images/posts/2026-12-23-shluchim-seance-S1-mcluhan-choice.png" alt="צילום מסך מGrok Bot: בקשה לבחור את מארשל מקלוהן כדמות הסיאנס, והתשובה עם שלבי העבודה" loading="lazy" decoding="async"></button>
<span id="sef330-shot-2" class="image-viewer" popover role="dialog" aria-label="הגדלת צילום המסך" tabindex="-1"><span class="image-viewer-tools"><button type="button" class="image-viewer-reset">איפוס</button><a href="/images/posts/2026-12-23-shluchim-seance-S1-mcluhan-choice.png">מקור</a><button type="button" popovertarget="sef330-shot-2" popovertargetaction="hide" aria-label="סגירת צילום המסך המוגדל" autofocus>סגירה</button></span><span class="image-viewer-scroll" tabindex="0" aria-label="הגדלת צילום המסך: פלוס ומינוס להגדלה, חצים להזזה ו־0 לאיפוס."><img src="/images/posts/2026-12-23-shluchim-seance-S1-mcluhan-choice.png" alt="צילום מסך מGrok Bot: בקשה לבחור את מארשל מקלוהן כדמות הסיאנס, והתשובה עם שלבי העבודה" loading="lazy" decoding="async" draggable="false"></span><span class="image-viewer-hint">צביטה, לחיצה כפולה או גלגלת על התמונה להגדלה. גרירה להזזה.</span></span>
<figcaption>בחירת מארשל מקלוהן כדמות הסיאנס</figcaption>
</figure>

**שלב 1: בוחרים מנטור ומבינים את הארכיון שלו.**
מקלוהן השאיר שעות של ראיונות רדיו וטלוויזיה שבהם שומעים אותו חושב בזמן אמת.

**שלב 2: כותבים מטא־פרומפט שמבקש גם עימותים.**
במקום רק ביוגרפיה, מבקשים תמלילי שיחות תחת לחץ, שינויים בין תקופות חיים וניקוי ייחוסים שגויים.

<figure>
<button class="image-enlarge" type="button" popovertarget="sef330-shot-3" aria-label="הגדלת צילום המסך: צילום מסך של המטא־פרומפט בן 490 המילים על מארשל מקלוהן, באנגלית, מחולק לסעיפים"><img src="/images/posts/2026-12-23-shluchim-seance-S2-meta-prompt.png" alt="צילום מסך של המטא־פרומפט בן 490 המילים על מארשל מקלוהן, באנגלית, מחולק לסעיפים" loading="lazy" decoding="async"></button>
<span id="sef330-shot-3" class="image-viewer" popover role="dialog" aria-label="הגדלת צילום המסך" tabindex="-1"><span class="image-viewer-tools"><button type="button" class="image-viewer-reset">איפוס</button><a href="/images/posts/2026-12-23-shluchim-seance-S2-meta-prompt.png">מקור</a><button type="button" popovertarget="sef330-shot-3" popovertargetaction="hide" aria-label="סגירת צילום המסך המוגדל" autofocus>סגירה</button></span><span class="image-viewer-scroll" tabindex="0" aria-label="הגדלת צילום המסך: פלוס ומינוס להגדלה, חצים להזזה ו־0 לאיפוס."><img src="/images/posts/2026-12-23-shluchim-seance-S2-meta-prompt.png" alt="צילום מסך של המטא־פרומפט בן 490 המילים על מארשל מקלוהן, באנגלית, מחולק לסעיפים" loading="lazy" decoding="async" draggable="false"></span><span class="image-viewer-hint">צביטה, לחיצה כפולה או גלגלת על התמונה להגדלה. גרירה להזזה.</span></span>
<figcaption>המטא־פרומפט בן 490 המילים</figcaption>
</figure>

**שלב 3: מריצים מחקר דו־מנועי ומאחדים לחבילת ידע.**
מריצים את אותו מטא־פרומפט במקביל בGrok Bot ובCodex CLI,
ומאחדים לקובץ ידע אחד: התמלילים והקול ממנוע אחד, העימותים וניקוי המיתוסים מהשני.

<figure>
<button class="image-enlarge" type="button" popovertarget="sef330-shot-4" aria-label="הגדלת צילום המסך: צילום מסך של סיכום מחקר העומק הרב־שלבי של Grok Bot על מארשל מקלוהן, עם הנתונים על הדוח"><img src="/images/posts/2026-12-23-shluchim-seance-S3-grok-research-summary.png" alt="צילום מסך של סיכום מחקר העומק הרב־שלבי של Grok Bot על מארשל מקלוהן, עם הנתונים על הדוח" loading="lazy" decoding="async"></button>
<span id="sef330-shot-4" class="image-viewer" popover role="dialog" aria-label="הגדלת צילום המסך" tabindex="-1"><span class="image-viewer-tools"><button type="button" class="image-viewer-reset">איפוס</button><a href="/images/posts/2026-12-23-shluchim-seance-S3-grok-research-summary.png">מקור</a><button type="button" popovertarget="sef330-shot-4" popovertargetaction="hide" aria-label="סגירת צילום המסך המוגדל" autofocus>סגירה</button></span><span class="image-viewer-scroll" tabindex="0" aria-label="הגדלת צילום המסך: פלוס ומינוס להגדלה, חצים להזזה ו־0 לאיפוס."><img src="/images/posts/2026-12-23-shluchim-seance-S3-grok-research-summary.png" alt="צילום מסך של סיכום מחקר העומק הרב־שלבי של Grok Bot על מארשל מקלוהן, עם הנתונים על הדוח" loading="lazy" decoding="async" draggable="false"></span><span class="image-viewer-hint">צביטה, לחיצה כפולה או גלגלת על התמונה להגדלה. גרירה להזזה.</span></span>
<figcaption>סיום מחקר העומק הרב־שלבי בGrok Bot</figcaption>
</figure>

**שלב 4: מקימים את השָׁלוּחַ דרך בורא השְׁלוּחִים.**
נותנים לו את חבילת הידע, את הוראות הקול, וכלל אתי אחד:
לעולם לא לטעון שאתה האדם המת עצמו, ולעולם לא להמציא לו ציטוטים.

<figure>
<button class="image-enlarge" type="button" popovertarget="sef330-shot-6" aria-label="הגדלת צילום המסך: צילום מסך מGrok Bot: העברת חבילת הידע לבורא השְׁלוּחִים והקמת השָׁלוּחַ של מארשל מקלוהן"><img src="/images/posts/2026-12-23-shluchim-seance-S5-step3-prism.png" alt="צילום מסך מGrok Bot: העברת חבילת הידע לבורא השְׁלוּחִים והקמת השָׁלוּחַ של מארשל מקלוהן" loading="lazy" decoding="async"></button>
<span id="sef330-shot-6" class="image-viewer" popover role="dialog" aria-label="הגדלת צילום המסך" tabindex="-1"><span class="image-viewer-tools"><button type="button" class="image-viewer-reset">איפוס</button><a href="/images/posts/2026-12-23-shluchim-seance-S5-step3-prism.png">מקור</a><button type="button" popovertarget="sef330-shot-6" popovertargetaction="hide" aria-label="סגירת צילום המסך המוגדל" autofocus>סגירה</button></span><span class="image-viewer-scroll" tabindex="0" aria-label="הגדלת צילום המסך: פלוס ומינוס להגדלה, חצים להזזה ו־0 לאיפוס."><img src="/images/posts/2026-12-23-shluchim-seance-S5-step3-prism.png" alt="צילום מסך מGrok Bot: העברת חבילת הידע לבורא השְׁלוּחִים והקמת השָׁלוּחַ של מארשל מקלוהן" loading="lazy" decoding="async" draggable="false"></span><span class="image-viewer-hint">צביטה, לחיצה כפולה או גלגלת על התמונה להגדלה. גרירה להזזה.</span></span>
<figcaption>הקמת השָׁלוּחַ מארשל מקלוהן דרך בורא השְׁלוּחִים</figcaption>
</figure>

## למה דווקא שני מנועי מחקר?

הרצנו את אותו מטא־פרומפט בן 490 מילים על מקלוהן במקביל בGrok Bot ובCodex CLI.
בשני הדוחות נמצאו 0 קישורים מומצאים, 0 שגיאות 404, ו־6 מתוך 6 ציטוטים שאומתו מילה במילה.

<figure class="sef330-mcluhan">
<img src="/images/posts/2026-12-23-shluchim-seance-mcluhan-frank.png" alt="השָׁלוּחַ של מארשל מקלוהן: ראש ירוק בסגנון פרנקנשטיין עם ברגי מתכת בשתי הרקות, שיער לבן מסורק לאחור, חליפה כהה ועניבה" width="256" height="256" loading="lazy" decoding="async">
<figcaption>השָׁלוּחַ החדש של מארשל מקלוהן בסגנון השְׁלוּחִים</figcaption>
</figure>

ובכל זאת, מתוך 85 כתובות URL ייחודיות ששני המנועים אספו יחד, היו ביניהם 0 כתובות משותפות.

<figure>
<button class="image-enlarge" type="button" popovertarget="sef330-shot-5" aria-label="הגדלת צילום המסך: צילום מסך של טבלת ההשוואה בין Grok Bot לCodex CLI: זמן ריצה, מילים, ציטוטים, כתובות ודומיינים"><img src="/images/posts/2026-12-23-shluchim-seance-S4-comparison-table.png" alt="צילום מסך של טבלת ההשוואה בין Grok Bot לCodex CLI: זמן ריצה, מילים, ציטוטים, כתובות ודומיינים" loading="lazy" decoding="async"></button>
<span id="sef330-shot-5" class="image-viewer" popover role="dialog" aria-label="הגדלת צילום המסך" tabindex="-1"><span class="image-viewer-tools"><button type="button" class="image-viewer-reset">איפוס</button><a href="/images/posts/2026-12-23-shluchim-seance-S4-comparison-table.png">מקור</a><button type="button" popovertarget="sef330-shot-5" popovertargetaction="hide" aria-label="סגירת צילום המסך המוגדל" autofocus>סגירה</button></span><span class="image-viewer-scroll" tabindex="0" aria-label="הגדלת צילום המסך: פלוס ומינוס להגדלה, חצים להזזה ו־0 לאיפוס."><img src="/images/posts/2026-12-23-shluchim-seance-S4-comparison-table.png" alt="צילום מסך של טבלת ההשוואה בין Grok Bot לCodex CLI: זמן ריצה, מילים, ציטוטים, כתובות ודומיינים" loading="lazy" decoding="async" draggable="false"></span><span class="image-viewer-hint">צביטה, לחיצה כפולה או גלגלת על התמונה להגדלה. גרירה להזזה.</span></span>
<figcaption>טבלת ההשוואה בין Grok Bot לCodex CLI</figcaption>
</figure>

כשמקלוהן שלנו ראה את המספר הזה, הוא זרק שאלה שסגרה את הדיון:

> "אם שני מנועי מחקר קוראים אותו פרומפט על אותו אדם מת ומביאים אפס מקורות משותפים, את מי העלית באוב: את האדם, או את המנוע?"

ובין החומרים שCodex CLI שלף היה רגע מראיון אצל סטאדס טרקל ברדיו WFMT ב־1966.
כשטרקל דחק אותו לפינה, מקלוהן פשוט עצר ואמר: "I'm going to think about that one."


## איך אני משתמש בשָׁלוּחַ הזה כדי להשתפר ביומיום:

השבוע שאלתי אותו שאלה על צורת העבודה שלי:

```
כשעשרות שְׁלוּחִים עוזרים לי לנסח, לתכנן ולבדוק דברים כל יום, מה היכולת הראשונה שמתנוונת אצלי בלי שאשים לב?
```

וזו התשובה החיה שקיבלתי מהשָׁלוּחַ של מקלוהן:

> "היכולת הראשונה שנרדמת, אם מפעילים את הכלים שלי על שְׁלוּחֵי AI (כהשלכה, כמובן), אינה הכתיבה ולא הזיכרון, אלא הסיבולת לשהות בתוך ערפל.
> כשהתשובה מגיעה מנוסחת ומלוטשת בתוך שניות, אתה מפסיק להיאבק בניסוח הגמלוני הראשון שבו בעצם מגלים מה הבעיה.
> הסכנה אינה שהשְׁלוּחִים יטעו, אלא שתקבל תשובות מצוינות לשאלות שמעולם לא כאב לך מספיק כדי לנסח לבד.
> כדי לשמור על השריר הזה ער, השאר לעצמך לפחות טיוטה אחת בשבוע שאתה כותב גרוע, מאפס ובלי אף שָׁלוּחַ בחדר, רק כדי לוודא שאתה עדיין יודע איך נשמעת המחשבה שלך לפני שמישהו מלטש אותה."

מקלוהן הציע לי כאן הרגל פשוט ליומיום:
טיוטה אחת בשבוע, מאפס, גרועה ומגומגמת, בלי אף שָׁלוּחַ בחדר.


## שורה תחתונה:

סיאנס טוב שולח אותך חזרה למדף הספרים, לפתוח את המקור מחדש.
את מי מהמוחות שכבר לא איתנו היית מעלה באוב,
ומה השאלה הראשונה שהיית שואל?
אשמח לשמוע מה אתה חושב :)



<style>
/* SEF-330: the McLuhan shaliach APNG (256px source) is never shown wider than 256px; the seance GIF (960px) is never wider than its source. CSS only. */
.prose figure.sef330-mcluhan{margin-inline:0}
.prose figure.sef330-mcluhan img{inline-size:min(256px,100%);max-inline-size:256px;block-size:auto;border-radius:0}
.prose figure.sef330-mcluhan figcaption{text-align:start}
.prose figure img[src$="-anim.gif"]{max-inline-size:min(960px,100%)}
</style>
