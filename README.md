# Portfolio site

A one-page portfolio that builds itself from a list of projects. No build step, no framework: open `index.html` in a browser to preview it, and push to GitHub Pages to publish it.

## Files

| File | What it is | Edit it? |
|---|---|---|
| `data.js` | The list of projects | Yes, this is where almost all changes happen |
| `index.html` | Intro, About, Contact and nav links | Yes, for your bio or links |
| `styles.css` | Look and feel (the colors are at the top: Chicago flag blue and red) | Only to restyle |
| `app.js` | Turns `data.js` into the page | No |
| `scene.js` | Draws the clickable skyline from `data.js` | No |
| `assets/` | Resume PDF, plus screenshots and videos per project | Add files here |


## Add, remove or change a project

1. Open `data.js`.
2. **Add:** copy the commented `TEMPLATE` block at the top, paste it into the `PROJECTS` list, and fill it in. The order in the list is the order on the page.
3. **Remove:** delete the block. Projects you've taken off for now are saved in `extras/hidden-projects.js` (not uploaded, so the text stays private). Copy a block back to restore it.
4. **Feature:** `featured: true` lists it first among the project cards.
5. **List instead of card:** give it a `group` (for example `"Medline"`) and it shows as a row in a list under that heading, above the project cards. Set the heading and note for each group in `GROUPS` at the top of the project list.
6. Save and refresh `index.html`.

Each entry follows the same structure: summary, problem, what you built, outcome, how AI was used, and tools. That keeps every project consistent.

## The skyline

The Chicago skyline at the top is the menu, and it draws itself from `data.js`:
- **Skyscrapers** are your projects (the first five without a `group`). Clicking one opens its details.
- **The warehouse** holds projects that have a `group`, such as Medline, one per loading dock.
- **The train cars** are the links in `LINKS` at the top of `data.js` (LinkedIn, Resume, GitHub, Email).
- `short` gives a project a shorter name for its sign. Without it, the full title is used.

It's an original painting-style drawing made in code (`scene.js`), styled after 1890s hand-colored lithographs like Currier & Ives' bird's-eye view of Chicago, so there are no image rights to worry about. On phones it becomes a panorama you can swipe sideways.

## Demos

Put a project's images and videos in `assets/projects/<id>/` and list them in its `demo` field.

| `demo.type` | Use when | What to put in it |
|---|---|---|
| `live` | It runs in a browser | `url` to the live page |
| `video` | It runs on your machine or behind a login | `url` to an `.mp4` in `assets/` (plays on the page) or to YouTube/Loom |
| `screenshots` | A picture tells the story | `images: [...]`, shown in a swipeable row |
| `sample` | The output is the point (a report, email or chart) | `url` to a sample file, plus optional `images` |
| `code` | The code is the demo | `url` to the GitHub repo |
| `none` | It's confidential | `caption` explaining, e.g. "walkthrough on request" |

The first image in `images` also becomes the card's thumbnail. Without one, the card shows the project's initials.

## Publish on GitHub Pages

1. On GitHub, create a new public repository. To make it your main site, name it exactly `hunchovious.github.io`. Any other name, like `portfolio`, gets published at `hunchovious.github.io/portfolio`.
2. Upload everything in this folder (Add file → Upload files), keeping the folder structure.
3. Go to Settings → Pages → Build and deployment, set Source to "Deploy from a branch", choose `main` and `/ (root)`, then Save.
4. Wait a minute or two, then open the address it shows.

To update later, edit `data.js` on GitHub (the pencil icon) or upload new files. The site refreshes within a couple of minutes.

## Your GitHub profile page (optional)

`extras/github-profile/README.md` is a short version for the top of your GitHub profile (github.com/Hunchovious). To use it, create a public repo named exactly `Hunchovious` (same as your username) and upload that README.md to it. GitHub shows it at the top of your profile, with links to this site.

The links assume the site lives at `hunchovious.github.io`. If you name the site repo something else, like `portfolio`, change them to `hunchovious.github.io/portfolio`.

## Before you make it public

- **Phone number:** the resume PDF in `assets/` includes it. Swap in a version without it if you don't want it public.
- **API keys and passwords:** don't link a repo that has a key in the code. Move keys to environment variables and rotate any key that was ever committed or shared.
- **Medline:** describe that work in general terms only. No internal screenshots, data, names or system details.
- **Screenshots:** blur account numbers, balances and P&L.
