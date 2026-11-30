# Healtheon website

Each page is its own HTML file with its own URL (for example `ai-teammates.html`, served at `/ai-teammates`). The hero video, photos, logo and share image are in the `assets` folder. Fonts load from Google Fonts.

## Where to edit

Don't edit the page files directly: they are generated. Edit the single source file `_build/site.html`, then rebuild:

```
python3 _build/build.py            # for https://aalap-2001.github.io/Healtheon_Website/
python3 _build/build.py --domain   # once healtheon.ai points at the site (also writes CNAME)
```

The build needs Python 3 and Node with Playwright. It writes every page with its own title, description, canonical link, Open Graph and Twitter tags and structured data, pre-renders the sections the page script draws, and regenerates `sitemap.xml`, `robots.txt` and `assets/og-image.png`. Folders starting with `_` are not published by GitHub Pages.

The six task pages (eligibility verification, prior authorization, medical coding, claim scrubbing, payment posting, denial management) are generated from the teammate data in the source.

## Old links

Links from the old single-page site (`#/ai-teammates`, `#/contact/demo`) redirect to the new URLs.

## Custom domain

In **Settings → Pages → Custom domain**, enter `healtheon.ai` and follow GitHub's DNS instructions, then rebuild with `--domain` and upload the new files (including `CNAME`). After that, verify the site in Google Search Console and submit `sitemap.xml`.

## Forms

Until a form service is connected, the demo and case-study forms open the visitor's email app with their details addressed to contact@healtheon.ai. To send directly, put your form service URLs (for example HubSpot or Formspree) in `FORM_ENDPOINT` and `CASE_STUDY_ENDPOINT` in `_build/site.html` and rebuild.
