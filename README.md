# Mihir Srivastava Portfolio

A responsive personal portfolio focused on Python, DevOps, cloud engineering, and data pipelines.

Open `index.html` in a browser to preview it locally.

## How the page works

The whole page is one scroll story in a black and wine theme. You land on a window frame with the word MIHIR and a short about; scrolling then flies into each letter in turn, and that letter’s chapter opens as a panel:

- **M** – what I do
- **I** – experience and certifications
- **H** – my projects (scrolling steps through them; the tabs jump to one)
- **I** – away from the keyboard (a line about each hobby, and two stacks of pictures)
- **R** – contact

The rail on the right edge has a stop for the start and for each letter.

## Editing

- **Projects:** the `R` list at the top of `script.js`.
- **What I do:** the `S` list in section 6 of `script.js`.
- **Hobby pictures:** put them in `assets/AFK/` and list them in the `AFK` list in section 7 of `script.js` (one list per stack, first file on top).
- **Hobby lines:** the `<dl class="hobbies">` list in the away-from-the-keyboard panel of `index.html`.
- **Landing text, experience, certifications, contact:** plain HTML in `index.html`. Certification badges are in `assets/certifications/`.
- **Letter pictures:** the `SCENES` list in section 2 of `script.js`; letter shapes in section 3; scroll timings at the top of section 4.
- **Colors and fonts:** the `:root` line at the top of `style.css`.

Visitors with reduced motion turned on get no camera movement: the landing is one screen and the chapters follow as a plain list.
