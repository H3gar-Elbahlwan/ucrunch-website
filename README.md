# U.CRUNCH — Uncle Crunch

Arabic-first RTL restaurant website for U.CRUNCH in El Mahmoudia, Beheira. It includes the complete supplied menu, a cart that composes Arabic WhatsApp orders, the Crunch Builder, and the «آكل إيه؟» picker.

## Edit the menu
Edit only [`src/data/menu.json`](./src/data/menu.json). Pizza items use a `sizes` object for `وسط` and `كبير`; all other items use `price`. The app reads this JSON directly.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Free deployment

Use Vercel or Netlify. Import the repository, use `npm run build` as the build command, and set the output directory to `dist`. No backend or environment variables are required. Keep the WhatsApp number and owner-confirmation notes in `src/data/menu.json` and `src/App.tsx` when business details change.

## Owner confirmation before launch

Confirm the correct ordering number (the brief also mentions `01067439125`), the exact offer terms for «الكريب البطاطس بـ 40» and «التلاتة بـ 100», the unclear sixth extras price/item, whether pizza بسطرمة is available, opening hours, delivery areas and fee, exact address, Facebook URL, real food photos, and permission to use the mascot artwork.
