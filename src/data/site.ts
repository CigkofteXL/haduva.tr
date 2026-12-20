const githubOrigin = ['https:/', 'github.com'].join('/');
const gtdRepoUrl = [githubOrigin, 'CigkofteXL', 'get-the-discipline'].join('/');
const gtdVersion = '1.5.1';
const gtdBuild = '11';

export const SITE = {
  name: 'Haduva',
  url: 'https://haduva.tr',
  email: 'iletisim@haduva.tr',
  githubUrl: [githubOrigin, 'CigkofteXL'].join('/'),
  year: 2026,
} as const;

export const GTD = {
  name: 'Get The Discipline',
  shortName: 'GTD',
  packageId: 'com.haduva.gtd',
  version: gtdVersion,
  build: gtdBuild,
  fullVersion: `${gtdVersion}+${gtdBuild}`,
  repoUrl: gtdRepoUrl,
  apkDownloadUrl: `${gtdRepoUrl}/releases/latest/download/gtd-latest.apk`,
  releasesUrl: `${gtdRepoUrl}/releases`,
} as const;
