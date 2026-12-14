# Resources Knowledge Centre content guide

Resource content lives in client/src/pages/resources-content.ts. The page layout and shared article template live in client/src/pages/Resources.tsx.

## Add an article

1. Add a ResourceArticle entry to the articles array.
2. Give it a lowercase, hyphenated slug; its public URL will be /resources/<slug>.
3. Set its primary category, and include the category slug(s) in categorySlugs so the article appears in those category views.
4. Add a short excerpt, an ISO publication date (YYYY-MM-DD), and content blocks with clear headings, paragraphs, optional bullet lists and an optional note.
5. Choose a local image path under /images/resources/ and write alt text describing what is actually pictured. Editorial photos also receive a visible stock-image notice in the article template.
6. Set featured: true to show the article in the featured area. Add existing article slugs to related and choose a relevant internal CTA.
7. Add the article URL to client/public/sitemap.xml.

## Add a category

Add an entry to resourceCategories with a unique slug, title, description, local image and descriptive alt text. For a neutral branded image, leave image and alt empty. Add the category slug to the categorySlugs array on at least one relevant article. Add the category URL to the sitemap.

## Replace a cover photo

Place the replacement in client/public/images/resources/ with a descriptive filename, update the matching image field, and revise the corresponding alt text. Keep editorial sources and license notes in client/public/images/resources/credits.md. Use a neutral branded tile for Blackie's memorial or any page that must not suggest a stock image is an actual League animal or event.

## Dates and publishing

Update date only when an article is published or materially revised. Keep datePublished/dateModified structured data and sitemap lastmod values aligned with the published content.

## Volunteer Academy

Learning path outlines live in academyPaths in resources-content.ts, with public URLs under /resources/academy/<slug>. Add a slug, introduction and topic list; add its URL to the sitemap. These are open learning resources and do not claim completion, provide certificates or require accounts.

## Editorial and factual checks

Use facts supplied and verified by Mr. Black APL. Do not assign stock images to named rescue cases, imply an animal is available for adoption, or use a stock photo to represent Blackie. Refer veterinary or legal questions to qualified professionals and avoid unverified statistics or commitments.

