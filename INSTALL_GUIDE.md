# Nexora — New System & New URL Setup Guide (English & සිංහල)

Every person who installs **Nexora** gets their **own completely separate system, unique Sync Key, and own Web/Mobile URL**.

---

## PART 1: ENGLISH GUIDE

### 1. Install on Windows PC
1. Extract **`Nexora.zip`** to a folder (e.g., `C:\Nexora`).
2. Double-click **`Install.bat`** (or **`Nexora.exe`**).
3. On first launch, the **Welcome to Nexora — Create Your New System** wizard opens automatically:
   - Enter your **Company Name**, **Phone**, and **Currency**
   - Keep the auto-generated **Unique System Key** (e.g. `nexora-k8m4p2`)
   - Optionally enter a **Security PIN**

### 2. Get Your Own New 24/7 Web & Mobile URL (100% Separate)
- **Fastest Way (10 Seconds — Netlify Drop):**
  1. Open [https://app.netlify.com/drop](https://app.netlify.com/drop)
  2. Drag & drop the **`Web-Upload-For-New-URL`** folder inside this package onto the page.
  3. You immediately get your own brand-new HTTPS URL (e.g., `https://your-shop-123.netlify.app`).
- **Or via GitHub Pages:**
  1. Create a new Public GitHub repository and upload all 8 files from **`Web-Upload-For-New-URL`**.
  2. Enable **Settings → Pages → Branch: `main` / `(root)`** to get `https://yourname.github.io/nexora/`.
- **Free Cloud Database (Firebase):**
  1. Create a free Firebase Realtime Database at [console.firebase.google.com](https://console.firebase.google.com/) (`Singapore` region).
  2. In Firebase **Rules**, set:
     ```json
     {
       "rules": {
         "nexora_sync": {
           "$channel": {
             ".read": true,
             ".write": true
           }
         },
         "users": {
           "$uid": {
             ".read": "auth != null && auth.uid == $uid",
             ".write": "auth != null && auth.uid == $uid"
           }
         }
       }
     }
     ```
  3. Paste your new **Firebase Database URL** and new **Web App URL** into **Settings & Backup → Cloud Sync** (or the Setup Wizard) and click **Copy Home / Mobile Link**.

---

## PART 2: සිංහල උපදෙස් (අලුත් කෙනෙකුට අලුත් URL එකක් එක්ක හදාගන්නා විදිය)

### 1. Windows PC එකේ Install කිරීම
1. **`Nexora.zip`** extract කර **`Install.bat`** double-click කරන්න.
2. පළවෙනි පාර open වෙද්දීම **Create Your New System** screen එක එනවා — එතන ඔබේ ව්‍යාපාරයේ නම, දුරකථන අංකය, අලුත් **Unique System Key** එක සහ අවශ්‍ය නම් **Security PIN** එක දාලා ආරම්භ කරන්න.

### 2. ඔබේම අලුත් 24/7 Web / Mobile URL එකක් හදාගැනීම
- **ලේසිම ක්‍රමය (තත්පර 10න් — Netlify Drop):**
  1. [https://app.netlify.com/drop](https://app.netlify.com/drop) වෙත යන්න.
  2. මේ package එක ඇතුළේ තියෙන **`Web-Upload-For-New-URL`** folder එක ඒ page එක උඩට drag & drop කරන්න.
  3. එවෙලේම ඔබටම වෙනම අලුත් HTTPS URL එකක් ලැබෙනවා!
- **නැත්නම් GitHub Pages හරහා:**
  1. අලුත් Public GitHub repository එකක් හදලා **`Web-Upload-For-New-URL`** ඇතුළේ තියෙන files 8 upload කරන්න.
  2. **Settings → Pages → `main` / `(root)`** Save කරලා ඔබේම URL එක ගන්න.
- **Firebase Cloud Connect කිරීම:**
  1. ඔබේම Google ගිණුමෙන් [console.firebase.google.com](https://console.firebase.google.com/) එකේ නොමිලේ Realtime Database එකක් හදාගන්න.
  2. උඩ English කොටසේ තියෙන `nexora_sync` / `users` Rules paste කරලා **Publish** කරන්න.
  3. Nexora → **Settings & Backup → Cloud Sync** වලට ඔබේ අලුත් Firebase URL එකයි අලුත් Web URL එකයි දාලා Save කර **Copy Home / Mobile Link** ගන්න.
