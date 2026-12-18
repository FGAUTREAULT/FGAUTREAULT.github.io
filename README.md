# Fabien Gautreault: home page

The front door to my sites: a search bar and one button per site. It sits at the root of my GitHub Pages, so that people and search engines can find the sites published from my other repositories.

Site: https://fgautreault.github.io/

## Sites

- [Interactive CV](https://fgautreault.github.io/interactive-resume-template/) ([code](https://github.com/FGAUTREAULT/interactive-resume-template))
- [Interactive Bookshelf](https://fgautreault.github.io/interactive-book-shelve/), my continuous-learning progress ([code](https://github.com/FGAUTREAULT/interactive-book-shelve))
- [Roadmap](https://roadmap.sh/u/fgautreault), my learning progress on roadmap.sh
- [LinkedIn](https://www.linkedin.com/in/fabiengautreault)

## Reading lists

The articles I keep, sorted by subject, on [my Medium profile](https://medium.com/@fabien.gautreault):

<!-- TODO: for each list, replace the name, the link and the description. -->

1. [Reading list 1](https://medium.com/@fabien.gautreault/list/enterprise-knowledge-architectures-rag-graphrag-memo-add897769486): A list of articles and papers about the different possibilities and when to use what depending on the use case
2. [Reading list 2](https://medium.com/@fabien.gautreault/list/applied-ai-agentic-prototypes-architectures-labs-ecccf12f8e5a): Ideas and resources to try out 
3. [Reading list 3](https://medium.com/@fabien.gautreault/list/modern-scrum-empiricism-aiaugmented-product-delivery-45572d168960): Articles, practices to keep up to date with Scrum method evolution through experience
4. [Reading list 4](https://medium.com/@fabien.gautreault/list/prompt-context-harness-engineering-for-reliable-ai-system-c124ff4a1241): Articles explaining technics to use the technology more efficiently with the fast pace progress
5. [Reading list 5](https://medium.com/@fabien.gautreault/list/ai-governance-compliance-deterministic-guardrails-0c23808b1ca0): Guidelines to follow for consistency or AI compliance, the more the technology evolve the more standards will emerge to ensure consistency in a more deterministic way
6. [Reading list 6](https://medium.com/@fabien.gautreault/list/aifirst-ux-data-visualization-for-users-and-agents-84fc145ac7f8): AI applied to UI and UX to build better experience, for users or AI agents

## How the search works

- Typing selects the matching buttons: a gold ring locks onto each. A typed word matches a button when it starts a word of the button's title or related words (`keywords` in `src/data/sites.ts`, English and French). The buttons matching the most typed words are selected, so a question like "What is Fabien's current role?" works: filler words and the name are ignored (`FILLER` in `src/lib/match.ts`). Capitals and accents don't count, and words of 5 letters or more may have one typo.
- A line under the bar always says what Enter opens, with its logo: the first selected button, in gold. When nothing matches, Google is selected instead, after a longer pause in typing. It searches Google for the query followed by " - Fabien Gautreault". Google has no button of its own.
- Every button stays clickable, selected or not.
- Enter opens the first selected button. With nothing typed, it searches Google for "Fabien Gautreault".

The AI Mode button in the bar searches like Enter. The other greyed-out icons do nothing yet. Button icons are black and white, except the one Enter opens and the one under the mouse.

## Add a site

1. Add its title, address, icon and related words to `src/data/sites.ts`: that creates the button. A topic covered by several sites goes in each of their lists, so the search selects them all.
2. Add its link to the `<noscript>` list in `index.html`, for crawlers that don't run JavaScript.
3. If it's on `fgautreault.github.io`, add its address to `public/sitemap.xml`.

## Run locally

```
npm install
npm run dev
```

Every push to `master` deploys the site with GitHub Pages (`.github/workflows/deploy.yml`). In the repository settings, **Pages → Source** must be set to **GitHub Actions**.
