# Society of Clyde Neolithic Tombsters website

This is the website at https://clyde-neolithics.org.uk

It is a small, plain website. There is no database, no server to look after and no monthly bill apart from the domain name. The pages are text files in this folder. When a file changes on GitHub, GitHub rebuilds the site and puts it online, usually within two minutes.

## Accounts

Whoever looks after the site needs access to these. Keep this list up to date.

| What | Where | Who has access | Notes |
|---|---|---|---|
| The files (this repository) | GitHub, https://github.com | FILL IN | Owners can add other people under Settings > Collaborators. |
| Editing in a web page | Pages CMS, https://pagescms.org | Anyone with access to the GitHub repository | Sign in with a GitHub account. |
| Contact forms | Web3Forms, https://web3forms.com | FILL IN | Form messages are emailed to this account's address. If that person leaves, change the address or make a new access key and put it in `src/_data/site.json` as `formKey`. |
| The domain name clyde-neolithics.org.uk | FILL IN (the registrar) | FILL IN | Renews every FILL IN. If it lapses, the site goes offline. |

## Changing the website

Most changes are made in Pages CMS:

1. Go to https://pagescms.org and sign in with GitHub.
2. Open this repository.
3. Choose what to edit from the list on the left, make the change, and press Save.

The site updates about two minutes later.

From Pages CMS you can edit:

- news posts, and the text at the top of the News page
- the text on the home, Tombs, About, Request a tour, Get involved, tomb map and thank-you pages
- the About page photos
- the lists of tombs, team members, friends and links
- the grid reference and what3words address for the Haylie Tomb

A few things can only be changed by editing files on GitHub. Open the file on https://github.com, press the pencil icon, make the change, then press "Commit changes".

- Headings and button labels are in the page templates in `src/_includes/`, for example `home.njk` and `tombs.njk`.
- The menu is in `src/_data/nav.json`.
- The footer is at the bottom of `src/_includes/base.njk`.
- Colours and fonts are in `src/css/style.css`.

## Where things are

```
src/                   the pages
src/posts/             news posts, one file each
src/_data/             lists: tombs, team, friends, photos, menu, site settings
src/_includes/         page templates, which you rarely need to touch
src/media/             all pictures and icons, including ones uploaded in Pages CMS
src/css/style.css      the look of the site
.pages.yml             tells Pages CMS what can be edited
.github/workflows/     the instructions GitHub follows to build the site
```

Files ending in `.11tydata.json` hold each page's title, address and settings. For example, `tour.11tydata.json` sets up the extra boxes on the tour form. Some pages have their own layout of the same name in `src/_includes/`. For example, the Tombs page text is in `src/tombs.md` and its layout is `src/_includes/tombs.njk`.

## If something goes wrong

- **A change does not appear.** Wait five minutes, then reload the page. On a phone you may need to close the tab and open it again.
- **The site has not updated at all.** On GitHub, open the repository and click the "Actions" tab. A red cross means the build failed. Click it to see the error. It is usually a mistake in a file that was just edited, such as a missing comma or quotation mark in one of the `.json` files. Undo the last change and the site will go back to how it was.
- **You are stuck.** The site is built with a tool called Eleventy. Any web developer will recognise it, and the fix is usually small. Show them this file.

Nothing you do in Pages CMS can lose the old versions. GitHub keeps every earlier version of every file, under "History" on each file's page.

## For someone technical

- Built with Eleventy 3 (https://www.11ty.dev). The version is pinned in `package.json` and `package-lock.json`, so builds do not change by themselves.
- Preview on your own computer: install Node.js, then run `npm install` and `npm start` in this folder.
- Deployed by `.github/workflows/deploy.yml` to GitHub Pages. Repository Settings > Pages > Source is set to "GitHub Actions", and the custom domain is set on that same Settings page.
- The site uses no JavaScript. A security rule at the top of `src/_includes/base.njk` blocks scripts and embedded content from other sites.
