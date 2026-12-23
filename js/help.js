/* help.js: short user-facing help, no technical detail */
(function(){
const H=(k,fa,en)=>{if(HP[k]){HP[k].fa=fa;HP[k].en=en;delete HP[k].ar}};
const L=a=>'• '+a.join('<br>• ');
H('home',L(['مبدا و مقصد را تعیین کنید تا نام استان‌های مسیر را ببینید.','مدت پرواز را وارد کنید تا هواپیما مسیر را طی کند.','با آیکون سطل زباله، همه را پاک کنید.','برای جابه‌جا کردن کاشی‌ها، کاشی را نگه دارید و بکشید.','مسیر پرواز آفلاین و تخمینی است و جای طرح پرواز رسمی را نمی‌گیرد.']),
 L(['Choose origin and destination to see the provinces along the route.','Enter the flight time to make the plane move.','The bin icon clears everything.','Press and hold a tile to move it.','The route is an offline estimate, not the official flight plan.']));
H('ann',L(['ستاره، انانس را به پرکاربردها اضافه یا از آن حذف می‌کند.','آیکون ↺ پرکاربردها را به حالت اولیه برمی‌گرداند.','روی جای خالی بزنید و مقدار را بنویسید. جمله‌های کم‌رنگ اختیاری‌اند.','با A− و A+ اندازه‌ی متن را تغییر دهید.','پیش از خواندن، حالت پرواز گوشی را روشن کنید.']),
 L(['The star adds or removes a frequently used announcement.','↺ restores the original frequently used list.','Tap a blank to fill it in. Faded sentences are optional.','A− and A+ change the text size.','Turn on airplane mode before reading.']));
H('wx',L(['پیش از پرواز و با اینترنت، اطلاعات را دریافت کنید؛ بعد بدون اینترنت هم دیده می‌شود.','زمان آخرین به‌روزرسانی را بالای صفحه ببینید.','استان‌های مسیر تخمینی است.','برای تلاطم و وضعیت رسمی هوا از کابین خلبان بپرسید.']),
 L(['Get the data while online before the flight; it stays available offline.','Check the last update time at the top.','Provinces along the route are an estimate.','Ask the flight deck for turbulence and official weather.']));
H('rep',L(['فرم را انتخاب و پر کنید؛ نوشته‌ها خودکار ذخیره می‌شوند.','تاریخ را به شمسی انتخاب کنید.','می‌توانید گزارش را چاپ کنید یا به‌صورت PDF ایمیل کنید.','ایمیل گیرنده را در تنظیمات وارد کنید و در برنامه‌ی ایمیل دکمه‌ی ارسال را بزنید.']),
 L(['Choose a form and fill it in; it saves automatically.','Pick dates in the Iranian (Shamsi) calendar.','Print it, or email it as a PDF.','Set the recipient in Settings, then press Send in your mail app.']));
H('docs',L(['«باز کردن PDF» فایل اصلی را نشان می‌دهد.']),
 L(['“Open PDF” shows the original file.']));
H('pax',L(['ولوم بالا: بزرگسال. ولوم پایین: نوزاد.','«برگشت» آخرین شمارش را لغو و «صفر کردن» همه را پاک می‌کند.']),
 L(['Volume up: adult. Volume down: infant.','Undo cancels the last count; Reset clears all.']));
H('notes',L(['برای هر روز پرواز یادداشت بنویسید.','روزهای دارای یادداشت بالای صفحه دیده می‌شوند.']),
 L(['Write a note for each flying day.','Days with notes are listed at the top.']));
H('compass',L(['عقربه‌ی قرمز شمال و عقربه‌ی سبز قبله را نشان می‌دهد.','شهر را انتخاب کنید یا «موقعیت من» را بزنید تا قبله و اوقات شرعی نمایش داده شود.','برای دقت بیشتر، گوشی را چند بار به شکل عدد 8 حرکت دهید.']),
 L(['The red needle points north, the green one to the qibla.','Choose a city or tap “My location” for qibla and prayer times.','For accuracy, move the phone in a figure 8 a few times.']));
H('alarm',L(['ساعت را تعیین کنید؛ سه آلارم (همان ساعت، 5 و 10 دقیقه بعد) در ساعت گوشی ساخته می‌شود.','آلارم‌های قبلی را خودتان از لیست آلارم‌ها پاک کنید.','پس از تنظیم، ساعت گوشی را یک بار بررسی کنید.']),
 L(['Set a time; three alarms (on time, +5 and +10 minutes) are created in the phone clock.','Delete old alarms yourself from the alarm list.','Check the clock app once after setting.']));
H('set',L(['ایمیل دریافت گزارش‌ها را اینجا وارد کنید.','برای ACMS و پورتال VPN را خاموش کنید. رمز یک بار وارد و امن ذخیره می‌شود؛ «فراموش کردن ورود» آن را پاک می‌کند.','نسخه‌ی جدید COM و CCQRH را با انتخاب فایل PDF جایگزین کنید.','ویرایش انانس‌ها فقط برای اپراتور مجاز است؛ مهمانداران فایل او را وارد کنند.']),
 L(['Enter the report email here.','Turn VPN off for ACMS and Portal. Your login is saved securely once; “Forget saved login” removes it.','Update COM and CCQRH by choosing the new PDF.','Only the authorised operator edits announcements; crew import that file.']));
H('annedit',L(['جای خالی را با ___ بنویسید.','برای کم‌رنگ کردن یک جمله (اختیاری)، اول آن {{ و آخرش }} بگذارید؛ مثال: {{در صورت تأخیر پوزش می‌خواهیم.}}','برای پررنگ کردن دوباره، {{ و }} را پاک کنید.','✕ جمله را حذف و ＋ اضافه می‌کند.','اگر اشتباه شد، در تنظیمات «بازگشت به نسخه پیش‌فرض» را بزنید.']),
 L(['Write ___ for a blank.','To fade an optional sentence, put {{ before it and }} after it, e.g. {{We apologise for the delay.}}','Remove {{ and }} to make it normal again.','✕ removes a sentence, ＋ adds one.','To undo mistakes, use “Return to default” in Settings.']));
H('lib',L(['روی جلد بزنید تا کتاب باز شود.','با ＋ فایل PDF دیگر اضافه کنید.','با ⋯ نام کتاب را تغییر دهید یا آن را از کتابخانه حذف کنید (فایل پاک نمی‌شود).','علامت ! یعنی فایل پیدا نشد.']),
 L(['Tap a cover to open a book.','Use ＋ to add another PDF.','⋯ renames a book or removes it from the library (the file is kept).','! means the file was not found.']));
})();
