# 📸 Admin Panel - Instrucțiuni de Utilizare

## Acces Admin Panel

1. Deschide în browser: `admin.html`
2. Introdu parola: **Adita2025!** (sau cea pe care ai setat-o în config.js)

## Upload Imagini Noi

1. Completează **Titlu** (ex: "Nunta Ana si Ion")
2. Selectează **Categoria** (Nuntă, Botez, Cununie, Majorate, Albume)
3. **Drag & Drop** imagini în zona albastră SAU click pentru a selecta
4. Verifică preview-ul imaginilor
5. Click pe **"Upload Imagini"**
6. Așteaptă confirmarea "X imagini încărcate cu succes!"

## Ștergere Imagini

1. Scroll jos la secțiunea "Galerie Existentă"
2. Filtrează după categorie (opțional)
3. Click pe butonul **"🗑️ Șterge"** de sub imaginea dorită
4. Confirmă ștergerea

## Verificare Upload Preset Cloudinary

**IMPORTANT**: Înainte de primul upload, verifică că ai creat Upload Preset în Cloudinary:

1. Login pe Cloudinary: https://cloudinary.com
2. Mergi la **Settings** → **Upload** tab
3. Scroll jos la **"Upload presets"**
4. Verifică că există un preset numit: **photography_gallery**
   - Dacă NU există, click pe **"Add upload preset"**
   - **Name**: `photography_gallery`
   - **Signing Mode**: **Unsigned** ✅ (FOARTE IMPORTANT!)
   - **Folder**: `adita-gallery`
   - **Save**

## Parolă Admin

Pentru a schimba parola de admin:

1. Deschide fișierul `config.js`
2. Găsește secțiunea:
   ```javascript
   admin: {
     password: 'Adita2025!' // Schimbă această parolă
   }
   ```
3. Salvează fișierul

## Notă Importantă

- **NU urca** fișierul `config.js` pe GitHub (este deja în .gitignore)
- Imaginile sunt stocate pe **Cloudinary** (gratuit până la 25GB/lună)
- Database-ul cu metadata este pe **Supabase** (gratuit 500MB)
- Galeria publică ([Galerie.html](Galerie.html)) se actualizează automat cu noile imagini

## Troubleshooting

### Upload nu funcționează:
- Verifică că ai creat Upload Preset în Cloudinary (unsigned)
- Verifică consola browser-ului (F12) pentru erori
- Verifică că ai internet stabil

### Imaginile nu apar în galerie:
- Așteaptă câteva secunde și reîmprospătează pagina
- Verifică că ai selectat categoria corectă
- Verifică Supabase Table Editor că datele sunt acolo

### Parolă uitată:
- Deschide `config.js` și citește parola din:
  ```javascript
  admin: { password: 'PAROLA_TA' }
  ```
