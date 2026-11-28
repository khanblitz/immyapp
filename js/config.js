/* AloCrew settings – edit these before launch. */
window.IMMY = window.IMMY || {};

IMMY.config = {
  orgName: 'AloCrew',
  tagline: 'Soaring past kids and teen alopecia',
  // Public web address once the app is deployed (used for QR codes on flyers).
  // Leave empty to use the current address.
  appUrl: 'https://www.alocrew.org/',
  // Where doctors and schools send partnership requests. Leave empty to hide email buttons.
  contactEmail: '',
  // The community (chats, forums, meetups) stays closed and shows a "coming soon" page
  // until it has a real server, real moderators and verified parental consent (COPPA).
  // Set to true only on a local copy to try the demo.
  communityOpen: false,
  // DEMO ONLY: PIN to open moderator mode (Community → profile) and Emaad's story editor.
  // Client-side PINs are NOT secure. In production, use real moderator and editor accounts on the server.
  modPin: '2468',
  storyEditPin: '4044',
  // Last date the resource links were checked.
  resourcesCheckedOn: 'November 2026'
};

IMMY.appUrl = function () {
  return IMMY.config.appUrl || (location.origin + location.pathname.replace(/index\.html$/, ''));
};
