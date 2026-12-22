# Barbearia do Rafa

Showcase website for **Barbearia do Rafa**, a barbershop in Penápolis (SP, Brazil). The site presents the portfolio and the services, covers clients of every age (including a baby's first haircut), and sends visitors straight to WhatsApp to book.

**Live site:** https://wall966.github.io/barbearia_do_rafa/

## Features

- **Mobile-first and responsive.** Most visitors use a phone. Tested from 320 px to 1920 px wide.
- **WhatsApp booking.** Every button opens a chat with a pre-filled message. The "first haircut" button sends its own message with fields for the child's name, age and preferred time.
- **Location.** A header icon and buttons open the shop on Google Maps (no route), plus an embedded map.
- **Infinite portfolio carousel.** It scrolls on its own, can be swiped or dragged, loops endlessly, and opens a lightbox on tap.
- **Three languages.** Portuguese (default), English and Spanish, switched in the header. The choice is saved in `localStorage`.
- **Sections for all ages.** First haircut, kids, teens, adults and seniors.
- **Brand identity.** Navy from the logo, royal blue from the capes, yellow from the shop walls.
- **No build step and no dependencies.** Plain HTML, CSS and JavaScript.

## Project structure

```
.
├── index.html      # Page markup
├── css/
│   └── style.css   # Styles, responsive rules
├── js/
│   └── main.js     # Config, translations, WhatsApp links, carousel, menu
└── img/            # Logo and photos
```

## Editing content

All editable content is at the top of `js/main.js`.

| What | Where |
| --- | --- |
| WhatsApp number, address, Maps link | `CONFIG` object |
| All page texts (PT / EN / ES) | `I18N` object; each element in `index.html` points to a key with `data-i18n` |
| WhatsApp messages | `I18N` keys `whats.msg` (default), `whats.first` (first haircut), `whats.prices` (prices) |

In WhatsApp messages, `\n` starts a new line, `*text*` is bold and `_text_` is italic.

To give a WhatsApp button its own message, add `data-msg="your.key"` to the link and create that key in each language of `I18N`.

### Photos

- **Portfolio:** `img/corte-1.jpg` to `img/corte-7.jpg`. To swap a photo, replace the file and keep the name. To add one, add a `<figure class="card">` in the carousel. The script duplicates the cards to make the loop endless.
- **About section:** `img/rafa.jpg`. It is shown in black and white through CSS.
- **Logo:** `img/logo.png`.

## Privacy (LGPD)

The faces of minors are covered by the shop logo **inside the image files** (`corte-5.jpg`, `corte-6.jpg`), not by a CSS overlay. The covered face is never sent to the browser and stays in place at every screen size. Do the same for any new photo of a minor published without guardian consent.

## Running locally

Open `index.html` in a browser. Nothing to install.

## Deploying

The site is served by GitHub Pages from the `main` branch.
