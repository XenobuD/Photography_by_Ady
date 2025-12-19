# 🚀 Instrucțiuni Deploy Site Photography by Ady

## Opțiunea Recomandată: Netlify (GRATIS)

### Pasul 1: Creează Cont Netlify
1. Mergi pe [https://netlify.com](https://netlify.com)
2. Click pe **"Sign up"**
3. Alege **"Sign up with GitHub"** (cel mai simplu)
4. Autorizează Netlify să acceseze repo-urile tale GitHub

### Pasul 2: Deploy Site-ul
1. După login, click pe **"Add new site"** → **"Import an existing project"**
2. Selectează **"Deploy with GitHub"**
3. Caută și selectează repo-ul tău: **Photography-by-Ady**
4. Configurare build:
   - **Branch to deploy**: `master`
   - **Publish directory**: `.` (lasă gol sau pune punct)
   - Click pe **"Deploy site"**

### Pasul 3: Așteaptă Deploy-ul
- Netlify va construi și publica site-ul (durează 30-60 secunde)
- Când e gata, vei vedea mesaj **"Site is live"** ✅

### Pasul 4: Obține URL-ul Site-ului
- Netlify îți dă automat un URL gen: `https://random-name-123456.netlify.app`
- Poți schimba numele: **Site settings** → **Change site name**
  - Exemplu: `visan-adrian-photography.netlify.app`

---

## Opțiunea 2: Vercel (Alternativă GRATIS)

### Pasul 1: Creează Cont Vercel
1. Mergi pe [https://vercel.com](https://vercel.com)
2. Click pe **"Sign Up"**
3. Alege **"Continue with GitHub"**

### Pasul 2: Deploy Site-ul
1. După login, click pe **"Add New..."** → **"Project"**
2. Selectează repo-ul **Photography-by-Ady**
3. Click pe **"Import"**
4. Lasă setările default și click pe **"Deploy"**

---

## Opțiunea 3: GitHub Pages (Limitări)

⚠️ **NU RECOMANDAT** pentru acest proiect deoarece:
- Nu suportă Supabase/Cloudinary (backend API-uri)
- Limitări stricte cu fișierele mari

---

## După Deploy - Verificări

✅ **Verifică că funcționează:**
1. Deschide URL-ul site-ului (ex: `https://photography-by-ady.netlify.app`)
2. Testează navigarea: Acasă, Galerie, Despre
3. Verifică că imaginile se încarcă corect
4. **IMPORTANT**: Testează Admin Panel:
   - Mergi pe `https://SITE-URL/admin.html`
   - Login cu parola: **Adita2025!**
   - Încearcă să urci o imagine de test
   - Verifică că apare în galerie

---

## Actualizări Viitoare

După ce site-ul e live pe Netlify/Vercel:

1. **Modifici ceva în cod** (local pe PC)
2. **Commit și push pe GitHub**:
   ```bash
   git add .
   git commit -m "Descriere modificare"
   git push
   ```
3. **Deploy automat**: Netlify/Vercel detectează modificările și redeploy-ază automat! 🎉

---

## Configurare Custom Domain (Opțional)

Dacă vrei domeniu personalizat (ex: `www.visanadrian.ro`):

1. Cumpără domeniu de pe [GoDaddy](https://godaddy.com) sau [Namecheap](https://namecheap.com)
2. În Netlify: **Domain settings** → **Add custom domain**
3. Urmează instrucțiunile pentru configurare DNS

---

## Link-uri Utile

- 📊 **Netlify Dashboard**: https://app.netlify.com
- 📊 **Vercel Dashboard**: https://vercel.com/dashboard
- 📸 **Cloudinary Dashboard**: https://cloudinary.com/console
- 🗄️ **Supabase Dashboard**: https://supabase.com/dashboard

---

## Troubleshooting

### Site-ul nu se încarcă după deploy:
- Verifică că branch-ul `master` e selectat în settings
- Verifică că `netlify.toml` e în repo
- Verifică logs-urile de deploy

### Admin panel nu funcționează:
- Verifică că `config.js` E EXCLUS din .gitignore (NU trebuie urcat pe GitHub)
- PROBLEMA: Trebuie să creezi Environment Variables în Netlify!

---

## ⚠️ IMPORTANT: Environment Variables

Deoarece `config.js` NU e pe GitHub (e în .gitignore), trebuie să setezi API keys-urile în Netlify:

1. În Netlify Dashboard → **Site settings** → **Environment variables**
2. Adaugă următoarele variabile:
   - `SUPABASE_URL` = `https://pikxiocodpkklqdbbdbk.supabase.co`
   - `SUPABASE_ANON_KEY` = `sb_publishable_GxoIgUFgZMw3fo5BhGtQzg_-h66RdR-`
   - `CLOUDINARY_CLOUD_NAME` = `dl0drwkfg`
   - `CLOUDINARY_UPLOAD_PRESET` = `photography_gallery`
   - `ADMIN_PASSWORD` = `Adita2025!`

3. Modifică `config.js` să folosească aceste variabile (DOAR pentru production)

SAU

**Soluție mai simplă**: Creează un `config.js` separat DOAR pentru production și urca-l manual în Netlify (nu pe GitHub).

---

## Final Step: TEST COMPLET

După deploy, testează:
- ✅ Pagina principală (index.html)
- ✅ Galerie (Galerie.html) - imaginile statice
- ✅ Despre (Despre.html)
- ✅ Admin Panel (admin.html) - login și upload
- ✅ Galerie dinamică - imaginile din Supabase

---

🎉 **Succes cu deploy-ul!**
