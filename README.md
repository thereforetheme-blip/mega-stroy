# MEGA STROY — 3D Interior Designer (MVP)

3D TV devor konstruktori: Next.js 15 + React Three Fiber + Drei + Tailwind + Supabase.

## Нима бор

- **Саҳифалар:** Бош саҳифа (жонли 3D фон), 3D Designer, Каталог, Тайёр дизайнлар, About, Contact & Order, Admin.
- **3D конструктор:** ҳақиқий 3D саҳна (айлантириш, зум, ҳар хил бурчак), девор ўлчами (м), TV ўлчами (43–98″), чап / марказ / ўнг секциялар алоҳида, секция кенглиги, ранг тусини ўзгартириш, молдинг рамка, ўлчов асбоби.
- **Материаллар:** 6 та бамбук (BMB-CH-01 — сизнинг шеврон панелингиз асосида), MDF, PVC, 3D панеллар. Текстура маҳсулотнинг ҳақиқий ўлчами бўйича такрорланади — чўзилмайди.
- **Ёритиш:** капсула LED лампа (сизнинг расмингиз асосида), бра, яширин LED лента, линейный светильник, TV backlight. Ёқиш/ўчириш, warm / neutral / cool, ёруғлик, жой, айланиш, ўлчам, нусха олиш, ўчириш; лампани девор устида сичқонча/бармоқ билан судраш мумкин. Ёруғлик деворга тушади.
- **Ҳисоб-китоб:** миқдор маҳсулот ўлчами + 10% кесиш заҳираси бўйича; миқдорни қўлда ўзгартириш, маҳсулотни олиб ташлаш. Ҳаммаси «тахминий нарх» деб белгиланган.
- **Сақлаш ва буюртма:** дизайнни сақлаш (қурилмада + Supabase), расм юклаб олиш, PDF смета, «Send to Mega Stroy» — буюртма Supabase'га ёзилади, Telegram'га хабар (Edge Function).
- **Admin:** логин (Supabase Auth), маҳсулот қўшиш/таҳрирлаш/ўчириш, расм ва текстура юклаш, нарх, ўлчам, қолдиқ, категориялар, тайёр дизайн қўшиш, мижоз лойиҳалари, буюртмалар (статус), хабарлар.
- **Мобил:** алоҳида интерфейс — катта 3D, пастки навигация (Products / Edit / Project), пастдан чиқадиган панеллар.

Supabase уланмаган бўлса, сайт ичидаги демо маҳсулотлар билан ишлайди, буюртма ва admin эса очиқ хабар билан ўчиқ туради (сохта «юборилди» йўқ).

## Компьютерда ишга тушириш

```bash
npm install
cp .env.example .env.local      # Supabase калитларини ёзинг (ихтиёрий)
npm run dev                     # http://localhost:3000
```

Production build: `npm run build` → тайёр статик сайт `out/` папкада.

## Supabase созлаш (бир марта)

1. supabase.com → New project.
2. SQL Editor → `supabase/schema.sql` ни ишга туширинг, кейин `supabase/seed.sql` (демо маҳсулотлар ва 5 та дизайн).
3. Authentication → Users → Add user (admin email + parol). Кейин SQL Editor'да:
   ```sql
   insert into public.admins (user_id) select id from auth.users where email = 'admin@example.com';
   ```
4. Project Settings → API'дан `URL` ва `anon key` ни `.env.local` га ёзинг.

### Telegram хабарнома

1. @BotFather'да бот очинг, токенни олинг; ботни гуруҳга қўшиб, гуруҳ `chat_id` сини олинг.
2. ```bash
   supabase functions deploy notify-telegram --no-verify-jwt
   supabase secrets set TELEGRAM_BOT_TOKEN=... TELEGRAM_CHAT_ID=... WEBHOOK_SECRET=узун-тасодифий-сўз
   ```
3. Database → Webhooks → `orders` жадвалига INSERT → функция URL'и, header `x-webhook-secret: <WEBHOOK_SECRET>`. Худди шундай `messages` учун.

## Интернетга чиқариш

**Vercel (энг осон):** репони GitHub'га юкланг → vercel.com → Import → Environment Variables'га Supabase калитлари → Deploy.

**GitHub Pages:** `NEXT_PUBLIC_BASE_PATH=/repo-номи npm run build`, кейин `out/` ичидагини `gh-pages` веткасига юкланг (ёки GitHub Actions). `out/` ичига бўш `.nojekyll` файл қўйинг.

## Ҳақиқий маҳсулотларга алмаштириш

- Нархлар ҳозир **намуна** — Admin → Products'дан ҳақиқий нарх, код, ўлчамларни киритинг.
- Ҳақиқий фото: Admin → Product photo. Ҳақиқий текстура (бамбук панел сурати, квадрат, чоксиз): Admin → «Real texture photo» — 3D деворда генерация қилинган текстура ўрнига ишлатилади. «Pattern repeat W/H mm» — расмдаги бир такрорнинг ҳақиқий ўлчами.
- Дўкон телефони/манзили: `lib/site.ts`.

## Тузилма

```
app/                 саҳифалар
components/designer  3D саҳна (Scene.tsx), панеллар, бошлаш экрани, буюртма ойнаси
components/admin     admin панел
lib/                 турлар, демо маълумот, текстура генератори, store (zustand), ҳисоб, буюртма/PDF
supabase/            schema.sql, seed.sql, functions/notify-telegram
```
