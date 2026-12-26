type Profile = { href: string; label: string; hidden?: boolean };

// hidden: true keeps the link in the HTML but doesn't show it on the page.
export const castingProfiles: Profile[] = [
  { href: 'https://resumes.actorsaccess.com/itsluismeraz', label: 'Actors Access' },
  {
    href: 'https://app.castingnetworks.com/talent/public-profile/0839efbe-10ab-11ee-902a-57ca8fc1d983',
    label: 'Casting Networks',
  },
  // Out of date. Update the Backstage profile, then delete `hidden: true`.
  { href: 'https://www.backstage.com/u/itsluismeraz/', label: 'Backstage', hidden: true },
];

export const socials: Profile[] = [
  { href: 'https://www.imdb.com/name/nm16037724/', label: 'IMDb' },
  { href: 'https://www.instagram.com/itsluismeraz', label: 'Instagram' },
  { href: 'https://www.tiktok.com/@itsluismeraz', label: 'TikTok' },
];
