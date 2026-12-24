# Vishwa Pramuditha | Portfolio

Next.js App Router, JavaScript and JSX, Tailwind CSS, GSAP, MongoDB and Supabase Storage. Node 22.18 or newer is recommended. The local preview uses draft records and local artwork. No credentials ship in this source archive.

## Windows PowerShell

The configured computer already has dependencies and a seeded MongoDB database. After restarting Windows, open PowerShell in the project directory and run the following if the database is stopped.

```powershell
Set-Location 'D:\Devlopment\Vishwa Portfolio'
npm.cmd run db
```

Keep that terminal open. In a second terminal run the following.

```powershell
Set-Location 'D:\Devlopment\Vishwa Portfolio'
npm.cmd run seed
npm.cmd run dev
```

Open http://127.0.0.1:3000/ and use /?replay or /?seek=2.7 in development to review the intro. The regular intro runs once per browser session. The game uses arrow keys or drag and Space to pause.

For a fresh copy run `npm.cmd ci`, copy .env.example to .env.local and set MONGODB_URI to mongodb://127.0.0.1:27139 before starting the database. The database command downloads MongoDB on first use unless LOCAL_MONGOD points to an existing executable. Local data persists under LOCAL_DB_PATH or .data. It is loopback-only without authentication and intended for development. DEMO_MODE=true uses fixtures and disables writes.

## Content

Edit lib/content.js before first seeding. Running seed again adds missing records and keeps existing edits. After seeding, edit the main record in profiles and individual records in projects using MongoDB Compass. The profile supports email, phone, whatsapp (international digits), available and a socials object with HTTPS links. Keep the animated short name six letters long. Review the four examples, artwork, case studies, links and stack before setting published to true. Set PREVIEW_DRAFTS=false and DEMO_MODE=false for production. Development always previews drafts.

The seed command indexes the profile key and project slug uniquely, sorts published work by order, indexes messages by creation date and expires rate limits. The contact form stores messages in the private messages collection. There is no public inbox, login or email relay. JWT credentials are unnecessary. Rate limits are five submissions per ten minutes per Vercel client address, shared locally.

## Images

The local fallback paths are in lib/assets.json. Place a replacement in public and change its path in the manifest. For the hero use a tightly cropped transparent waist-up PNG or WebP around 1200 × 1600 with the head fully visible and dark clothing. The bundled silhouette follows the supplied motion guide. The four device graphics are illustrative concepts.

For hosted images use the public images bucket in Supabase. Permit public delivery of known image URLs and remove any policies granting anonymous or ordinary authenticated users insert, update or delete privileges on this bucket. Only upload artwork approved for public viewing. Set SUPABASE_URL and supply SUPABASE_SECRET_KEY privately to the local upload process. Never expose the secret in client code. The anonymous key cannot authorize owner uploads. The uploader can initialize the main profile and built-in project records. Other projects must already exist. The local upload command can also read SUPABASE_SECRET_KEY_FILE from .env.local. Keep this file outside version control.

```powershell
npm.cmd run upload -- portrait main "C:\Images\portrait.png" "Vishwa Pramuditha"
npm.cmd run upload -- cover metal-garage "C:\Images\store.webp" "Metal Garage catalog"
npm.cmd run upload -- gallery metal-garage "C:\Images\orders.png" "Order management view"
```

The command checks JPEG, PNG or WebP contents, dimensions of 200–6000 pixels per side, 24 megapixels maximum and a 5 MB limit. It converts to WebP and records the unique path, dimensions and alt text in MongoDB. Transparent pixels are required for portraits. Rebuild after changing the Supabase host.

## Checks and release

Run `npm.cmd run lint`, `npm.cmd run check`, `npm.cmd test` and `npm.cmd run build`. Tests use a temporary database on localhost port 27139 and remove it afterward. Use `npm.cmd start` for a local production build after stopping the development server.

For Vercel, import this folder as a Next.js project, set MONGODB_URI (or MONGO_URI), MONGODB_DB, SUPABASE_URL, SUPABASE_BUCKET and SITE_URL. Use a dedicated database account and allow the deployment network in Atlas. Keep both preview flags false. Run seed against the intended database privately. Check published pages and submit a test inquiry before sharing. Keep the upload secret on the owner’s computer.