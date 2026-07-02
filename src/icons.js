/**
 * icons.js — inline SVG iconenset (stroke-based, 24x24 viewBox).
 * Gebruik: icon('lock') of icon('lock', 'class-naam')
 */
const paths = {
  bolt:     '<path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z"/>',
  door:     '<path d="M3 21h18M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17"/><circle cx="15" cy="12" r="1" fill="currentColor" stroke="none"/>',
  lock:     '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.4" fill="currentColor" stroke="none"/>',
  cylinder: '<circle cx="12" cy="8" r="5"/><circle cx="12" cy="8" r="1.6" fill="currentColor" stroke="none"/><path d="M10.6 12.5 9.5 21h5l-1.1-8.5"/>',
  shield:   '<path d="M12 3 5 6v5c0 4.4 3 7.9 7 9 4-1.1 7-4.6 7-9V6l-7-3Z"/><path d="m9 11.5 2 2 4-4"/>',
  hammer:   '<path d="m14 6 4 4M3 21l7.5-7.5M13 5l6 6-2 2-6-6 2-2ZM11 7 7 3 3 7l4 4"/>',
  wrench:   '<path d="M14.5 6.5a3.5 3.5 0 0 0 4.6 4.6l-9.2 9.2a2 2 0 0 1-2.8-2.8l9.2-9.2a3.5 3.5 0 0 0-1.8-1.8Z"/>',
  euro:     '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5a4 4 0 1 0 0 7M7 11h6M7 13.5h5"/>',
  clock:    '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  phone:    '<path d="M6.6 3.5 9 3.9l1.2 3.4-1.7 1.4a12 12 0 0 0 5.4 5.4l1.4-1.7 3.4 1.2.4 2.4a2 2 0 0 1-2.1 2.3A15.5 15.5 0 0 1 4.3 5.6 2 2 0 0 1 6.6 3.5Z"/>',
  whatsapp: '<path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z"/><path d="M8.5 8.2c.2-.5.4-.5.7-.5h.5c.2 0 .4 0 .6.5l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.2-.2.3 0 .6a6 6 0 0 0 2.6 2.3c.3.1.4 0 .6-.1l.7-.7c.2-.2.3-.2.6-.1l1.5.8c.3.1.3.3.3.5s0 .9-.4 1.3c-.4.4-1.2.7-1.8.6a8 8 0 0 1-6.3-6.5c0-.6.1-1.1.5-1.8Z" fill="currentColor" stroke="none"/>',
  check:    '<path d="m4 12 5 5L20 6"/>',
  star:     '<path d="m12 3 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.1l1-5.8L3.5 9.2l5.9-.9L12 3Z" fill="currentColor" stroke="none"/>',
  pin:      '<path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  mail:     '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/>',
  menu:     '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close:    '<path d="m6 6 12 12M18 6 6 18"/>',
  chevron:  '<path d="m6 9 6 6 6-6"/>',
  arrow:    '<path d="M5 12h14M13 6l6 6-6 6"/>',
  user:     '<circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/>',
};

function icon(name, cls = '') {
  const body = paths[name] || '';
  const cn = ('ico ' + cls).trim();
  return `<svg class="${cn}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

module.exports = { icon, iconNames: Object.keys(paths) };
