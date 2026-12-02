# BEKIUZ AI Manager

BEKIUZ AI Manager — BEKIUZ ekotizimidagi barcha loyihalarni telefon orqali boshqarish uchun markaziy AI Control Center.

Bu mahsulot **BEKIUZ COMPANY** saytidan alohida. BEKIUZ COMPANY mijozlar uchun platforma bo‘lib qoladi; AI Manager esa ichki loyiha boshqaruvchisi bo‘ladi.

## Hozirgi Foundation bosqichi

- Mobilga mos PWA boshqaruv paneli.
- Owner uchun server-side parol tekshiruvi va imzolangan sessiya cookie.
- Cloudflare Worker API.
- D1 ma’lumotlar bazasi: loyihalar, vazifalar, tasdiqlar, integratsiyalar va audit tarixi.
- Boshlang‘ich loyiha reyestri.
- Workers AI orqali buyruqlarni tahlil qilish va o‘zbek tilida ish rejasini tuzish.\n- Specialist AI rollariga reja qadamlarini taqsimlash.\n- Har bir qadamni D1 bazasida saqlash va boshqaruv panelida ko‘rsatish.

**Muhim:** bu foundation hali GitHub repository'larini o‘zgartirmaydi, deploy qilmaydi yoki AI ishchilarni real ishga tushirmaydi. Hozir Workers AI orqali command planning va role-based delegation ishlaydi. Bu bosqichda agentlar ish rejasi tuzadi, ammo repository kodini o‘zgartirish, deploy yoki tashqi xabar yuborish hali bajarilmaydi. Bular uchun keyingi GitHub/Cloudflare/Telegram integratsiyalari zarur.

## Arxitektura

- Cloudflare Workers — API.
- Cloudflare Workers AI — keyingi bosqichdagi Manager reasoning.
- Cloudflare D1 — persistent ma’lumotlar.
- GitHub — loyiha kodlari va review qilinadigan o‘zgarishlar.
- Telegram — egaga xabarnomalar.
- PWA — telefon va desktop boshqaruv interfeysi.

## Cloudflare sozlamalari

Worker nomi: `bekiuz-ai-manager`

D1 database: `bekiuz-ai-manager`

D1 ID: `85f19200-09a6-4f6b-8417-c4ad1fd8972f`

### 1. Secretlarni sozlash

Parollarni hech qachon GitHub fayliga yoki chatga joylamang. Cloudflare Worker secrets sifatida qo‘shing:

- `ADMIN_PASSWORD` — faqat egaga ma’lum kuchli admin parol.
- `SESSION_SECRET` — tasodifiy, kamida 32 baytli maxfiy qiymat.

PowerShell / terminalda:

```powershell
npx wrangler secret put ADMIN_PASSWORD
npx wrangler secret put SESSION_SECRET
```

Har bir buyruqdan keyin terminal maxfiy qiymatni so‘raydi. Qiymatlarni chatga yubormang.

### 2. D1 migratsiya

```powershell
npm install
npm run db:migrate:remote
```

### 3. Development va deploy

```powershell
npm run dev
```

Deploy:

```powershell
npm run deploy
```

### 4. Tekshirish

`/api/health` quyidagi holatlarni ko‘rsatadi:
- `authConfigured`
- `databaseConfigured`
- `aiConfigured`

Health endpoint secret qiymatlarini hech qachon qaytarmaydi.

## GitHub Actions orqali deploy

Repo Settings → Secrets and variables → Actions bo‘limida `CLOUDFLARE_API_TOKEN` nomli secret yarating. Token faqat ushbu accountdagi Workers Scripts edit ruxsati bilan cheklangan bo‘lsin. Tokenni GitHub kodi yoki chatga yozmang.

Keyin GitHub → Actions → **Deploy BEKIUZ AI Manager** workflow'ini qo‘lda ishga tushiring. Deploy workflow faqat manual ishga tushiriladi; har bir commit avtomatik production'ga chiqmaydi.

Deploydan oldin Cloudflare Worker secrets (`ADMIN_PASSWORD`, `SESSION_SECRET`) va D1 migration sozlangan bo‘lishi kerak.

## AI Manager planning\n\n`POST /api/commands` Workers AI modeliga buyruq va loyiha reyestrini yuboradi, JSON ish rejasini tekshiradi, vazifani va agent qadamlarini D1 bazasiga yozadi.\n\n- Specialist rollar: manager, developer, monitoring, research, business, support, security.\n- Kod o‘zgartirish, deploy va tashqi xabar amallari tasdiq talab qiladigan qadam sifatida belgilanadi.\n- Rejalar `/api/bootstrap` orqali boshqaruv panelida ko‘rsatiladi.\n- AI plan tuzishi real kod o‘zgartirildi yoki deploy bo‘ldi degani emas.\n\n## Birinchi bosqichda ishlaydigan API

- `GET /api/health`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/bootstrap` — login talab qiladi.
- `POST /api/commands` — buyruqni vazifa navbatiga saqlaydi.
- `POST /api/tasks` — qo‘lda vazifa yaratadi.
- `POST /api/projects` — loyiha qo‘shadi.

## Rejalashtirilgan keyingi bosqichlar

1. GitHub App ulash: repo tanlash, read-only scan, work branch, kod patch, test, PR.
2. Manager Orchestrator: vazifani tahlil qilish va specialist agentlarga taqsimlash.
3. Cloudflare ulash: Workers/Pages holati, deploy boshqaruvi va monitoring.
4. Telegram bot: mobil buyruqlar, tasdiqlar va bildirishnomalar.
5. Developer, Monitoring, Research, Business, Support va Security agentlari.
6. BEKIUZ COMPANY bilan himoyalangan lead/project brief integratsiyasi.

## Xavfsizlik tamoyillari

- Default: read-only.
- Credentials faqat Worker secrets yoki OAuth token storage'da.
- Frontendga API token yoki provider key berilmaydi.
- Kod o‘zgarishlari alohida branch va review orqali.
- Deploy, delete, secret rotation va tashqi xabar yuborish alohida tasdiq talab qiladi.
- Har bir amal audit log'ga yoziladi.

## Telegram Owner Agent

The Telegram webhook lets the owner manage BEKIUZ AI Manager from a private Telegram chat. It accepts only the configured owner chat ID and requires Telegram's webhook secret header.

### Supported commands

- `/start` or `/help` — instructions.
- `/status` — project/task/approval counts.
- `/projects` — registered projects and repository links.
- Send a natural-language task — Workers AI creates a plan, stores it in D1, and assigns specialist steps.

**Safety boundary:** this Telegram integration plans work only. It does not edit repositories, deploy services, change secrets, or send messages to third parties. Those actions need a separate executor and explicit approval.

### Configure

After deploying the Worker, add these Worker secrets (never commit them):

```powershell
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_WEBHOOK_SECRET
npx wrangler secret put TELEGRAM_OWNER_CHAT_ID
```

Use the bot token from `@BotFather`. The webhook secret should be a random 32–256 character value using only letters, numbers, underscores, or hyphens. Set the owner chat ID to the numeric ID of the owner's private Telegram chat.

Set the webhook after the secrets are configured:

```powershell
$token = Read-Host "Telegram bot token"
$secret = Read-Host "Telegram webhook secret"
$body = @{
  url = "https://bekiuz-ai-manager.bekiuz67.workers.dev/telegram/webhook"
  secret_token = $secret
} | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri "https://api.telegram.org/bot$token/setWebhook" -ContentType "application/json" -Body $body
Remove-Variable token, secret, body
```

To identify the private chat ID before enabling the webhook, send the bot a message and call Telegram's `getUpdates` API from your own terminal; read `message.chat.id`, then remove the webhook polling data. Never share the bot token in chat or commit it to GitHub.

Webhook endpoint: `POST /telegram/webhook`.
