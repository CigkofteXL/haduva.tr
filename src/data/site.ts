const gtdRepoUrl = ['https:/', 'github.com', 'CigkofteXL', 'get-the-discipline'].join('/');
const githubProfileUrl = ['https:/', 'github.com', 'CigkofteXL'].join('/');

export const SITE = {
  name: 'Haduva',
  url: 'https://haduva.tr',
  contactEmail: 'iletisim@haduva.tr',
  githubProfileUrl,
  ogImage: '/assets/haduva-logo.svg',
  gtd: {
    name: 'Get The Discipline',
    shortName: 'GTD',
    packageId: 'com.haduva.gtd',
    version: '1.5.1',
    buildVersion: '1.5.1+11',
    versionTag: 'v1.5.1',
    fullVersionTag: 'v1.5.1+11',
    repoUrl: gtdRepoUrl,
    releasesUrl: `${gtdRepoUrl}/releases`,
    apkDownloadUrl: `${gtdRepoUrl}/releases/latest/download/gtd-latest.apk`,
    ogImage: '/assets/gtd-icon.svg',
  },
} as const;
