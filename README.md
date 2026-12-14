# Fabien Gautreault: home page

The front door to my sites: a search bar and one button per site. It sits at the root of my GitHub Pages, so that people and search engines can find the sites published from my other repositories.

Site: https://fgautreault.github.io/

## Sites

- [Interactive CV](https://fgautreault.github.io/interactive-resume-template/) ([code](https://github.com/FGAUTREAULT/interactive-resume-template))
- [Interactive Bookshelf](https://fgautreault.github.io/interactive-book-shelve/), my continuous-learning progress ([code](https://github.com/FGAUTREAULT/interactive-book-shelve))

## Reading lists

The articles I keep, sorted by subject, on [my Medium profile](https://medium.com/@fabien.gautreault):

<!-- TODO: for each list, replace the name, the link and the description. -->

1. [Reading list 1](https://medium.com/@fabien.gautreault/lists): description
2. [Reading list 2](https://medium.com/@fabien.gautreault/lists): description
3. [Reading list 3](https://medium.com/@fabien.gautreault/lists): description
4. [Reading list 4](https://medium.com/@fabien.gautreault/lists): description
5. [Reading list 5](https://medium.com/@fabien.gautreault/lists): description
6. [Reading list 6](https://medium.com/@fabien.gautreault/lists): description

## How the search works

- Typing filters the buttons.
- Enter opens the first match.
- With no match, or nothing typed, Enter opens a Google search instead.

The greyed-out icons in the bar do nothing yet.

## Add a site

1. Add its title, address and icon to `src/data/sites.ts`: that creates the button.
2. Add its link to the `<noscript>` list in `index.html`, for crawlers that don't run JavaScript.
3. If it's on `fgautreault.github.io`, add its address to `public/sitemap.xml`.

## Run locally

```
npm install
npm run dev
```

Every push to `master` deploys the site with GitHub Pages (`.github/workflows/deploy.yml`). In the repository settings, **Pages → Source** must be set to **GitHub Actions**.
