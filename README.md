# Mihir Srivastava Portfolio

A responsive personal portfolio focused on Python, DevOps, cloud engineering, and data pipelines.

Open `index.html` in a browser to preview it locally.

## How the page works

You land on a window frame with the word MIHIR and a short description. Each letter is a window onto one piece of work. Scrolling flies into the M; once it fills the screen the landing fades away and you are inside, where the portfolio is laid out: work cards, about, experience, contact, what I do and the playground. Scrolling back up (or clicking MIHIR in the top bar) steps back out.

- **Add or edit a piece of work:** the `R` list at the top of `script.js`. Each one gets a card and a case study page.
- **Change a picture:** the `SCENES` list just below it (one per piece of work, same order). A scene can also be an image from `assets/`.
- **Change the letters:** the corner-point lists in section 0c of `script.js`.
- **Landing text, about, experience, certifications, contact:** plain HTML in `index.html`.
- **Colors:** the `:root` line at the top of `style.css`.

Visitors with reduced motion turned on skip the fly-through: the landing is simply the first screen.

The `assets/` folder (icons, resume PDF) is still needed.
