# William Habraken

A static website for William (Boy) Habraken: biography, the SONS collections, books, films, press, lectures and awards. It is plain HTML and CSS. There is no build step and no framework. Open any `.html` file, or serve the folder with a static file server.

The public address this folder is prepared for is `https://www.williamhabraken.com` (see `CNAME`).

## Add a book

Edit `books.html`. Each book is one `<article class="book">` block, marked with a `<!-- BOOK -->` comment.

1. Copy a whole article, from `<!-- BOOK -->` through `</article>`.
2. Paste it in year order.
3. Change the `id` (used in links such as `books.html#your-id`).
4. Put a cover in `images/books/` and point `src`, `width`, `height` and `alt` at it. Covers on this site came from the Bureau ISBN record (`og:image` on the metadata.isbn.nl page). If you cannot find a real cover, leave the image out rather than drawing one.
5. Fill in the year, title, language, format, page count (only if you have it), ISBN, the Bureau ISBN link, and a shop link.
6. Write one short paragraph from a published source: the ISBN record, the book itself, or a page you can cite. Do not invent a date, a page count, a quotation or an ISBN. If an edition’s ISBN is unknown, say so and do not guess, as with the English edition of *’Anaa Sázi*.

Dutch titles stay in Dutch, with `lang="nl"` on the title.

A new book that has just been published can take `<span class="badge">New</span>` next to the date, as *Baalbek* does. Remove it later.

## Add a video

Edit `videos.html`. Each film is one `<article class="video">` block, marked `<!-- VIDEO id=... -->`, inside the group it belongs to (`Collections and the museum`, `Collecting trips`, `Television interviews`, `Lectures and research`, `De Gouden Koe, 2013`). Add a new `<h2>` if it fits none of those.

1. Copy one article.
2. Replace the YouTube id in the link and in the image address:

   `https://www.youtube.com/watch?v=YOUR_ID`

   `https://i.ytimg.com/vi/YOUR_ID/hqdefault.jpg`

3. Set the heading to the title from YouTube’s oEmbed endpoint:

   `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=YOUR_ID&format=json`

   If that address does not return a title, leave the film out. The still is loaded by the browser (`loading="lazy"`); the page does not embed the player.

## Add an article

Edit `press.html`. Each piece is one `<article class="entry">`.

1. Copy one article.
2. Set the publication, a `<time datetime="YYYY-MM-DD">` if you have a real date, the headline, one sentence grounded in the piece, and the URL.
3. If the original page has gone and only an archive copy exists, link the archive and say so, as the FashionUnited entry does.

Lectures and awards use the same `<article class="entry">` pattern in `lectures.html` and `awards.html`.

## Check the facts

Prefer the person’s own site, the Bureau ISBN record, Guinness World Records, the museum, and the Wikipedia articles already linked. If two sources disagree, say what each one says, or use the more specific primary record (the Guinness count of 2,322 pairs is the 2006 record, not the size of the collection today).

## Deploy

Do not run a build. Publish the folder as it is. `CNAME` contains `www.williamhabraken.com`, which GitHub Pages and Cloudflare Pages read for the custom domain. Point DNS for `www` at the host only when you are ready; this repository does not do that.

**GitHub Pages.** Push the branch you want to publish. In the repository settings, set Pages to deploy from the branch root (the folder that contains `index.html`). Add `www.williamhabraken.com` as the custom domain. The `CNAME` file is already in the root.

**Cloudflare Pages.** Create a project from the repository. Framework preset: None. Build command: empty. Output directory: `/` (the repository root). Set the custom domain to `www.williamhabraken.com`.

**Vercel.** Import the repository. Framework preset: Other. Build command: empty. Output directory: `.` (the repository root). Add `www.williamhabraken.com` as a domain. Keep `CNAME` in the project; Vercel does not need it to serve the files, and GitHub Pages does.

`404.html` is the not-found page on all three hosts. `sitemap.xml` and `robots.txt` are in the root.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Biography and the way into the other pages |
| `collections.html` | Ethnographic and designer collections, and how to visit |
| `books.html` | Books |
| `videos.html` | Films, grouped |
| `press.html` | Press and articles |
| `lectures.html` | Lectures and exhibitions |
| `awards.html` | Guinness World Records and De Gouden Koe |
| `contact.html` | Contact form (Web3Forms) and the museum |
| `404.html` | Not found (with a short Dutch note) |
| `nl/*.html` | Dutch version of every page above (same file names). Shares `css/`, `js/` and `images/` through `../` paths |
| `css/style.css` | All of the layout |
| `images/` | Photographs, and book covers |
| `favicon.svg` | Monogram |
| `CNAME` | `www.williamhabraken.com` |
| `sitemap.xml`, `robots.txt` | For search engines |

## Dutch version

Every page has a Dutch twin in `nl/` with the same file name (`nl/index.html` is served at `/nl/`). When you add or change a book, film, article, lecture or award in an English page, make the same change in the matching `nl/` page. The EN | NL switch in each header links to the counterpart page, and each page carries `hreflang` links and a `sitemap.xml` entry for both languages.

Every link to another site, and every PDF, opens in a new tab: `target="_blank" rel="noopener noreferrer"`. Links between pages of this site stay in the same tab.
