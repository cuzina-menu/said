# منيو Cuzina

## 1) Supabase
1. اعمل مشروع مجاني على supabase.com
2. SQL Editor ← الصق محتوى `setup.sql` كله ← Run
3. Authentication ← Users ← Add user (إيميلك وباسورد قوي، وفعّل Auto Confirm)، وبعدها شغّل في SQL Editor:
   `insert into public.admins select id from auth.users where email='YOUR@EMAIL.com';`
4. من Project Settings ← API انسخ Project URL ومفتاح publishable (أو anon) وحطهم في `config.js`

## 2) GitHub Pages
1. اعمل Repository جديد (Public) وارفع كل الملفات **ومعاها فولدر images**
2. Settings ← Pages ← Deploy from a branch ← main / root
3. المنيو: `https://USERNAME.github.io/REPO/` — اللوحة: نفس الرابط وبعده `admin.html`

## 3) أول دخول
افتح `admin.html` ← سجل دخول ← "استيراد المنيو الأصلي" ← انزل لآخر الصفحة، هتلاقي كود QR. اضغط عليه مطولاً أو كليك يمين واحفظه للطباعة.

ملحوظة: المشاريع المجانية في Supabase ممكن تتوقف مؤقتاً لو فضلت فترة من غير استخدام؛ ترجعها من الداشبورد.

لو كنت شغّلت `setup.sql` القديم قبل كده، شغّل السطر ده بس:
`alter table public.info add column whatsapp text;`
