export interface Site {
  title: string
  url: string
  icon: string
}

/** The buttons under the search bar, in order. Also update index.html (noscript) and public/sitemap.xml. */
export const sites: Site[] = [
  {
    title: 'Interactive CV',
    url: 'https://fgautreault.github.io/interactive-resume-template/',
    icon: 'https://fgautreault.github.io/interactive-resume-template/favicon.png',
  },
  {
    title: 'Interactive Bookshelf',
    url: 'https://fgautreault.github.io/interactive-book-shelve/',
    icon: 'https://fgautreault.github.io/interactive-book-shelve/favicon.svg',
  },
  {
    title: 'Reading Lists',
    url: 'https://medium.com/@fabien.gautreault/lists',
    icon: '/icons/medium.svg',
  },
]
