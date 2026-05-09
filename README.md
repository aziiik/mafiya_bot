# 🎭 Mafia Telegram Bot

Telegram orqali do'stlar bilan o'ynaladigan to'liq Mafiya o'yini boti!

---

## 📦 O'rnatish

### 1. Talablar
- Node.js 18+ o'rnatilgan bo'lishi kerak
- Telegram bot tokeni (@BotFather dan)

### 2. Bot yaratish
1. Telegramda [@BotFather](https://t.me/BotFather) ga yozing
2. `/newbot` buyrug'ini yuboring
3. Botga nom va username bering
4. Sizga token beradi — uni saqlang!

### 3. O'rnatish
```bash
# Fayllarni bir joyga saqlang
cd mafia-bot

# Kutubxonalarni o'rnating
npm install

# Botni ishga tushiring
BOT_TOKEN=your_token_here node index.js
```

### Windows uchun:
```cmd
set BOT_TOKEN=your_token_here
node index.js
```

---

## 🎮 O'yin qoidalari

### Rollar:
| Rol | Belgi | Vazifasi |
|-----|-------|----------|
| Mafiya | 🔴 | Tunda bitta odamni o'ldiradi |
| Doktor | 💚 | Tunda bitta odamni davolaydi |
| Detektiv | 🔵 | Tunda bitta odamning rolini biladi |
| Xalq | ⚪ | Kunduz ovoz beradi |

### O'yin jarayoni:
1. **O'yin yaratish** — `/newgame` buyrug'i
2. **Qo'shilish** — yaratuvchi link ulashadi, do'stlar kiradi
3. **Sozlash** — mafiya/doktor/detektiv soni belgilanadi
4. **Tungi faza**:
   - Mafiya → qurbon tanlaydi
   - Doktor → birovni davolaydi
   - Detektiv → birovni tekshiradi
5. **Kunduzgi faza** — hammaga e'lon, ovoz berish
6. **G'alaba**:
   - Barcha mafiya chiqsa → Xalq yutadi
   - Mafiya ≥ xalq bo'lsa → Mafiya yutadi

### Minimal o'yinchilar:
- Kamida `mafiya soni + doktor soni + detektiv soni + 1` o'yinchi kerak

---

## 🤖 Bot buyruqlari:
- `/start` — Botni ishga tushirish
- `/newgame` — Yangi o'yin yaratish
- `/status` — O'yin holati
- `/help` — Yordam

---

## 📁 Fayl tuzilmasi:
```
mafia-bot/
├── index.js        — Bot asosiy fayli
├── game.js         — O'yin holat modeli
├── gameManager.js  — O'yin logikasi
├── package.json    — Loyiha ma'lumotlari
└── README.md       — Qo'llanma
```

---

## ⚠️ Muhim eslatmalar:
- Har bir o'yinchi botga avval `/start` yozishi kerak (maxfiy xabarlar uchun)
- Bot faqat private (shaxsiy) xabarlar orqali ishlaydi
- O'yin ma'lumotlari xotirada saqlanadi (bot o'chirilsa o'yinlar o'chadi)
# mafiya_bot
