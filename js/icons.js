/* Duotone line icons. Each icon has a soft filled shape (a) under a line drawing (s).
   IMMY.iconify(root) swaps the emoji inside every card icon circle (.emoji) for its icon,
   so the data files can keep their emoji and anything without an icon simply stays as it was. */
window.IMMY = window.IMMY || {};

(function () {
  const I = {
    book: { a: '<path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3z"/>', s: '<path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3z"/><path d="M21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z"/>' },
    pill: { a: '<path d="M10.2 6.8L6.8 10.2a3.5 3.5 0 0 0 5 5l3.4-3.4z"/>', s: '<rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-45 12 12)"/><path d="M8.5 8.5l7 7"/>' },
    syringe: { a: '<path d="M7.5 16.5l-3 .5.5-3 6-6 2.5 2.5z"/>', s: '<path d="M18 3l3 3M19.5 4.5l-3 3"/><path d="M16.5 7.5l-9 9-3 .5.5-3 9-9z"/><path d="M14 6l4 4M3 21l2-2M10 10l1.5 1.5M12 8l1.5 1.5"/>' },
    compass: { a: '<circle cx="12" cy="12" r="9"/>', s: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>' },
    pin: { a: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/>', s: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>' },
    coins: { a: '<circle cx="16" cy="15" r="4.5"/>', s: '<ellipse cx="10" cy="7" rx="6" ry="2.5"/><path d="M4 7v4c0 1.4 2.7 2.5 6 2.5M4 11v4c0 1.4 2.7 2.5 6 2.5M16 7v2.5"/><circle cx="16" cy="15" r="4.5"/><path d="M16 13v4"/>' },
    receipt: { a: '<path d="M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21z"/>', s: '<path d="M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21z"/><path d="M9 8h6M9 12h6M9 16h3"/>' },
    party: { a: '<path d="M4 20l4-11 7 7z"/>', s: '<path d="M4 20l4-11 7 7z"/><path d="M14 3.5c.5 1.5-.5 2.5 0 4M17 10c1.5-.5 2.5.5 4 0M17 4l.5.5M20.5 7.5l.5.5M11.5 6.5l.5.5"/>' },
    chart: { a: '<path d="M7 15l4-4 3 3 5-6v12H7z"/>', s: '<path d="M4 4v16h16"/><path d="M7 15l4-4 3 3 5-6"/>' },
    envelope: { a: '<rect x="3" y="5" width="18" height="14" rx="2"/>', s: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>' },
    stethoscope: { a: '<circle cx="19" cy="11" r="2"/>', s: '<path d="M6 3H5v5a4 4 0 0 0 8 0V3h-1"/><path d="M9 12v3a5 5 0 0 0 10 0v-2"/><circle cx="19" cy="11" r="2"/>' },
    school: { a: '<path d="M5 9.5L12 5l7 4.5V20H5z"/>', s: '<path d="M3 10.5L12 4l9 6.5"/><path d="M5 9v11h14V9"/><path d="M10 20v-5h4v5"/><circle cx="12" cy="10.5" r="1.5"/>' },
    clinic: { a: '<rect x="4" y="4" width="16" height="16" rx="3"/>', s: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>' },
    globe: { a: '<circle cx="12" cy="12" r="9"/>', s: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9M12 3C9.5 5.5 8.5 8.5 8.5 12s1 6.5 3.5 9"/>' },
    shield: { a: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/>', s: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>' },
    sprout: { a: '<path d="M12 13c0-4-3-6.5-7-6.5 0 4 3 6.5 7 6.5zM12 10.5c0-3 2.5-5.5 6.5-5.5 0 3.2-2.5 5.5-6.5 5.5z"/>', s: '<path d="M12 21v-9"/><path d="M12 13c0-4-3-6.5-7-6.5 0 4 3 6.5 7 6.5zM12 10.5c0-3 2.5-5.5 6.5-5.5 0 3.2-2.5 5.5-6.5 5.5z"/>' },
    star: { a: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/>', s: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/>' },
    sparkle: { a: '<path d="M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8z"/>', s: '<path d="M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8z"/><path d="M19 15v5M16.5 17.5h5"/>' },
    lock: { a: '<rect x="5" y="11" width="14" height="10" rx="2"/>', s: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2"/>' },
    lifering: { a: '<path d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zm0 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/>', s: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6"/>' },
    bulb: { a: '<path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>', s: '<path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/><path d="M9 19h6M10 22h4"/>' },
    apple: { a: '<path d="M12 7.5c-2-1.5-7-1-7 4.5S8.5 21.5 12 20c3.5 1.5 7-2.5 7-8s-5-6-7-4.5z"/>', s: '<path d="M12 7.5c-2-1.5-7-1-7 4.5S8.5 21.5 12 20c3.5 1.5 7-2.5 7-8s-5-6-7-4.5z"/><path d="M12 7.5c0-2 1-3.5 3-4.5"/>' },
    people: { a: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6z"/>', s: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15.5 14.2c.5-.1 1-.2 1.5-.2 2.8 0 4 2.2 4 5"/>' },
    heart: { a: '<path d="M12 20s-8-4.7-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.3 12 20 12 20z"/>', s: '<path d="M12 20s-8-4.7-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.3 12 20 12 20z"/>' },
    cap: { a: '<path d="M4 15a8 7.5 0 0 1 16 0z"/>', s: '<path d="M4 15a8 7.5 0 0 1 16 0"/><path d="M3 15h18.5l-1.5 2.5H3zM12 7.5V6"/>' },
    scissors: { a: '<circle cx="6" cy="7" r="2.5"/><circle cx="6" cy="17" r="2.5"/>', s: '<circle cx="6" cy="7" r="2.5"/><circle cx="6" cy="17" r="2.5"/><path d="M8.2 8.3L20 18M8.2 15.7L20 6"/>' },
    clipboard: { a: '<rect x="5" y="5" width="14" height="16" rx="2"/>', s: '<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 3h6v4H9zM9 11.5h6M9 15.5h4"/>' },
    pencil: { a: '<path d="M4 20l1-4L16 5l3 3L8 19z"/>', s: '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>' },
    megaphone: { a: '<path d="M4 10v4h3l9 5V5L7 10z"/>', s: '<path d="M4 10v4h3l9 5V5L7 10z"/><path d="M19 9.5a3 3 0 0 1 0 5M7 14l1 5h2.5l-1-4.2"/>' },
    phone: { a: '<rect x="7" y="3" width="10" height="18" rx="2"/>', s: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 17.5h2"/>' },
    search: { a: '<circle cx="10.5" cy="10.5" r="6.5"/>', s: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20.5 20.5"/>' },
    puzzle: { a: '<path d="M5 5h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4h-4a2 2 0 1 0-4 0H5v-4a2 2 0 1 0 0-4z"/>', s: '<path d="M5 5h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4h-4a2 2 0 1 0-4 0H5v-4a2 2 0 1 0 0-4z"/>' },
    bottle: { a: '<path d="M9 7h6l1 3v9a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-9z"/>', s: '<path d="M10 3h4v4h-4zM9 7h6l1 3v9a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-9z"/><path d="M8 13h8"/>' },
    smile: { a: '<circle cx="12" cy="12" r="9"/>', s: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4 4 0 0 0 7 0M9 9.5v.5M15 9.5v.5"/>' },
    rainbow: { a: '<path d="M3 18a9 9 0 0 1 18 0h-3.5a5.5 5.5 0 0 0-11 0z"/>', s: '<path d="M3 18a9 9 0 0 1 18 0M6.5 18a5.5 5.5 0 0 1 11 0M10 18a2 2 0 0 1 4 0"/>' },
    rain: { a: '<path d="M7 15a4 4 0 1 1 1-7.9A5 5 0 0 1 17.5 8a3.5 3.5 0 0 1-.5 7z"/>', s: '<path d="M7 15a4 4 0 1 1 1-7.9A5 5 0 0 1 17.5 8a3.5 3.5 0 0 1-.5 7z"/><path d="M9 18l-1 2.5M13 18l-1 2.5M17 18l-1 2.5"/>' },
    trophy: { a: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/>', s: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3.3 4M16 6h3a3 3 0 0 1-3.3 4M12 13v4M8 20.5h8M9.5 17h5v3.5h-5z"/>' },
    palette: { a: '<path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2 0-1.5-1.5-2 0-3h2a5 5 0 0 0 5-5c0-4.4-4-8-9-8z"/>', s: '<path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2 0-1.5-1.5-2 0-3h2a5 5 0 0 0 5-5c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="8" r="1"/>' },
    mug: { a: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/>', s: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M9 3.5v2.5M12.5 3.5v2.5"/>' },
    sofa: { a: '<path d="M3 11h18v6H3z"/>', s: '<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M3 11h18v6H3zM5 17v2M19 17v2"/>' },
    tent: { a: '<path d="M3 20L12 5l9 15z"/>', s: '<path d="M3 20L12 5l9 15M2 20h20M9.5 20l2.5-5 2.5 5"/>' },
    bank: { a: '<path d="M3 9l9-5 9 5z"/>', s: '<path d="M3 9l9-5 9 5zM5.5 9v8M10 9v8M14 9v8M18.5 9v8M3 20h18M4 17h16"/>' },
    scales: { a: '<path d="M2.5 13h5a2.5 2.5 0 0 1-5 0zM16.5 13h5a2.5 2.5 0 0 1-5 0z"/>', s: '<path d="M12 4v16M8 20h8M5 7h14M5 7l-2.5 6h5zM19 7l-2.5 6h5zM2.5 13a2.5 2.5 0 0 0 5 0M16.5 13a2.5 2.5 0 0 0 5 0"/>' },
    backpack: { a: '<path d="M7 9a5 5 0 0 1 10 0v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/>', s: '<path d="M7 9a5 5 0 0 1 10 0v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2zM10 4.3V3h4v1.3M9.5 14h5v3.5h-5z"/>' },
    gradcap: { a: '<path d="M2 9l10-5 10 5-10 5z"/>', s: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v5"/>' },
    waves: { a: '<path d="M3 17c3 0 3-8 6-8s3 8 6 8 3-6 6-6v9H3z"/>', s: '<path d="M3 17c3 0 3-8 6-8s3 8 6 8 3-6 6-6M3 20h18"/>' },
    mic: { a: '<rect x="9" y="3" width="6" height="11" rx="3"/>', s: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6"/>' },
    hourglass: { a: '<path d="M8.5 20c0-3 7-3 7 0z"/>', s: '<path d="M6.5 3h11M6.5 21h11M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/>' },
    ball: { a: '<circle cx="12" cy="12" r="9"/>', s: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5l4 3-1.5 4.5h-5L8 10.5zM12 3v4.5M16 10.5l4.5-1.5M14.5 15l2.5 4M9.5 15L7 19M8 10.5L3.5 9"/>' },
    mirror: { a: '<ellipse cx="12" cy="10" rx="6" ry="7"/>', s: '<ellipse cx="12" cy="10" rx="6" ry="7"/><path d="M12 17v4M8 21h8M9.5 7.5a3 3 0 0 1 2-1.5"/>' },
    germ: { a: '<circle cx="12" cy="12" r="5"/>', s: '<circle cx="12" cy="12" r="5"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.9 2.9M15.5 15.5l2.9 2.9M18.4 5.6l-2.9 2.9M8.5 15.5l-2.9 2.9"/>' },
    no: { a: '<circle cx="12" cy="12" r="9"/>', s: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>' },
    teddy: { a: '<circle cx="12" cy="13" r="7"/>', s: '<circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="6.5" r="2.5"/><circle cx="12" cy="13" r="7"/><path d="M10.5 15.5a2 2 0 0 0 3 0M9.5 11.5v.5M14.5 11.5v.5"/>' }
  };

  // Emoji found in the app's cards, mapped to the icon that replaces it.
  const MAP = {
    '📚': 'book', '🎓': 'gradcap', '💊': 'pill', '💉': 'syringe', '🧭': 'compass', '📍': 'pin',
    '💰': 'coins', '🧾': 'receipt', '🎉': 'party', '📈': 'chart', '✉️': 'envelope', '📮': 'envelope',
    '🩺': 'stethoscope', '🏫': 'school', '🧑‍⚕️': 'clinic', '🏥': 'clinic', '🌎': 'globe', '🌐': 'globe',
    '🛡️': 'shield', '🚫🦠': 'shield', '🚫': 'no', '🦠': 'germ', '🌱': 'sprout', '⭐': 'star', '🌟': 'star',
    '✨': 'sparkle', '🔒': 'lock', '🆘': 'lifering', '🧠': 'bulb', '🍎': 'apple', '🤝': 'people',
    '🧑‍🤝‍🧑': 'people', '👨‍👩‍👧': 'people', '💜': 'heart', '🧢': 'cap', '💇': 'scissors', '📋': 'clipboard',
    '📝': 'clipboard', '✏️': 'pencil', '📣': 'megaphone', '📱': 'phone', '☎️': 'phone', '🔍': 'search',
    '🤔': 'search', '🧩': 'puzzle', '🧴': 'bottle', '🧒': 'smile', '🧸': 'teddy', '🌈': 'rainbow',
    '🌧️': 'rain', '🏆': 'trophy', '🎨': 'palette', '☕': 'mug', '🛋️': 'sofa', '🏕️': 'tent',
    '🏛️': 'bank', '⚖️': 'scales', '🎒': 'backpack', '🎢': 'waves', '🎤': 'mic', '⏳': 'hourglass',
    '⚽': 'ball', '🪞': 'mirror'
  };

  IMMY.icon = function (name, cls) {
    const d = I[name];
    if (!d) return '';
    return `<svg class="ico duo${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true"><g class="a">${d.a}</g>${d.s}</svg>`;
  };

  IMMY.iconify = function (root) {
    (root || document).querySelectorAll('.emoji').forEach((el) => {
      if (el.dataset.ico) return;
      const key = el.textContent.trim();
      const name = MAP[key] || MAP[key.replace(/️/g, '')] || MAP[key + '️'];
      if (!name) return;
      el.dataset.ico = name;
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = IMMY.icon(name);
      // Featured cards also get a large, faint copy of the icon as a spot illustration.
      const card = el.closest('.card.featured');
      if (card && !card.querySelector('.spot')) card.insertAdjacentHTML('beforeend', IMMY.icon(name, 'spot'));
    });
  };
})();
