# Jeremiah Uzoma portfolio

Next.js (App Router), TypeScript, Tailwind CSS, Motion and Lucide icons.

## Run it
Needs Node.js 20.9 or newer.

    npm install
    cp .env.example .env.local   # then fill in your email address
    npm run dev                  # http://localhost:3000

Checks: `npm run lint`, `npm run typecheck`, `npm run build`, then `npm start`.

## Your email address (do this first)
It is not written into the code. Set `NEXT_PUBLIC_CONTACT_EMAIL` in `.env.local`, and in Vercel. Without it the site shows phone and LinkedIn only.

## Change your content

| To change | Edit |
|---|---|
| Name, phone, LinkedIn, availability | `src/data/profile.ts` (`availability.show: false` hides the badge) |
| SEO title and description | `seo` in `src/data/profile.ts` |
| Projects, case studies, links | `src/data/projects.ts` |
| About, skills, experience, education, services | `src/data/content.ts` |
| Colours and fonts | `@theme` in `src/app/globals.css` |

**Screenshots:** put the file in the matching folder in `public/images/`, then set its path, width and height in `projects.ts`. Check for names, emails or phone numbers before adding it.

**Photo:** replace `public/images/profile/jeremiah-uzoma.jpg` with a sharper square photo (600 x 600 or larger).

The homepage layout in `src/components/Work.tsx` expects the seven projects in their current order. If you add or reorder projects, update that file too.

## Contact form
- With `RESEND_API_KEY` and `CONTACT_TO` set, the form sends from the site.
- Without them, the button reads "Open email draft" and opens the visitor's email app. Nothing is claimed as sent.

Resend's default sender only delivers to the address on your Resend account, so sign up with that address, or verify a domain and set `CONTACT_FROM`. Redeploy after changing variables. Spam protection is a hidden field, a minimum fill time and a per-server rate limit.

## Deploy to Vercel
1. Push this folder to a new GitHub repository.
2. At vercel.com choose **Add New > Project** and import it. The defaults are correct.
3. Under **Settings > Environment Variables** add `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_SITE_URL` (your live address) and the Resend values if used.
4. Redeploy. Then submit `/sitemap.xml` in Google Search Console.

## Before going public
- Get permission to show client screenshots and figures.
- Open every platform link and confirm it loads.
