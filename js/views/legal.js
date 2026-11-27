/* Privacy policy and Contact pages. Routes: #/privacy, #/contact
 * Both are written in English and Spanish here (not through es-ui.js), because legal text
 * should be translated as a whole. Keep the two versions saying the same thing.
 * Have a lawyer review this before the community opens or anything new is collected. */
window.IMMY = window.IMMY || {};
IMMY.routes = IMMY.routes || {};

(function () {
  const UPDATED = { en: 'November 26, 2026', es: '26 de noviembre de 2026' };

  function emailLink() {
    const e = IMMY.config.contactEmail;
    return e ? `<a href="mailto:${IMMY.ui.esc(e)}">${IMMY.ui.esc(e)}</a>` : null;
  }

  // Everything AloCrew keeps on a device starts with "immy." (localStorage), plus the
  // tracker database and the offline copy of the app.
  async function deleteDeviceData() {
    try { Object.keys(localStorage).filter((k) => k.startsWith('immy.')).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* ignore */ }
    try { if (window.indexedDB) indexedDB.deleteDatabase('immy-tracker'); } catch (e) { /* ignore */ }
    try { if (window.caches) for (const k of await caches.keys()) if (k.startsWith('immy-')) await caches.delete(k); } catch (e) { /* ignore */ }
  }

  const POLICY = {
    en: (email) => `
      <h1>Privacy policy</h1>
      <p class="muted">Last updated ${UPDATED.en}</p>

      <div class="callout mint">
        <p><b>The short version</b></p>
        <ul class="clean">
          <li>You don't need an account to use AloCrew, and we don't ask for your name.</li>
          <li>What you type or save in AloCrew stays on your own phone or computer. It isn't sent to us.</li>
          <li>No ads, no tracking, no analytics, and we never sell or share information.</li>
          <li>You can delete everything AloCrew has saved on your device with one button, at the bottom of this page.</li>
        </ul>
      </div>

      <h2>What stays on your device</h2>
      <p>To work, AloCrew saves a few things in your browser's storage on your device. We can't see any of it:</p>
      <ul>
        <li>Your settings, like language, Kid or Teen mode, and the state you picked.</li>
        <li>Hair and mood tracker check-ins, including any photos you add.</li>
        <li>Details you type into letter templates, so you don't have to type them again.</li>
        <li>School pledges you fill in, and drafts in the story editor.</li>
        <li>An offline copy of the app, so it works without internet.</li>
      </ul>
      <p>Anyone who uses the same device and browser may be able to see this information, so use a device you trust for the tracker.</p>

      <h2>What we don't do</h2>
      <ul>
        <li>We don't have user accounts, and we don't collect names, emails, or locations through the app.</li>
        <li>We don't use advertising, analytics, or tracking cookies.</li>
        <li>We don't load anything from other companies when you use the app. Even our fonts come from our own site.</li>
        <li>We don't sell, rent, or share personal information.</li>
      </ul>

      <h2>Our hosting provider</h2>
      <p>AloCrew is hosted by Vercel. Like any website host, Vercel's servers automatically receive basic technical information when a page loads, such as your IP address, browser type, and the page requested. This is used to deliver the site and protect it from attacks, and it is kept for a limited time. We don't use it to identify anyone.</p>

      <h2>When you email us</h2>
      <p>Some buttons, like the school pledge, open your own email app with a message filled in. Nothing is sent unless you press send. If you email us, we receive your email address and whatever you write. We use it only to reply, and we'll delete it if you ask. Please don't send medical details or photos of a child.</p>

      <h2>Children's privacy</h2>
      <p>AloCrew is made for kids and teens with alopecia and their families. We don't knowingly collect personal information from children under 13. The AloCrew community (chats, forums, and meetups) isn't open yet. Before it opens, we will update this policy, tell parents exactly what would be collected, and ask for verifiable parental consent before a child under 13 can join.</p>
      <p>Parents and guardians can contact us at any time with questions about their child's privacy.</p>

      <h2>Links to other websites</h2>
      <p>AloCrew links to other organizations, such as support groups, government programs, and charities. Their own privacy policies apply when you visit them.</p>

      <h2>Changes to this policy</h2>
      <p>If we change this policy, we'll update the date at the top. If a change affects what information we collect, we'll explain it on the site before it takes effect.</p>

      <h2>Contact us</h2>
      <p>${email ? `Questions or requests: ${email}` : 'Our contact email is coming soon.'}</p>`,

    es: (email) => `
      <h1>Política de privacidad</h1>
      <p class="muted">Última actualización: ${UPDATED.es}</p>

      <div class="callout mint">
        <p><b>En resumen</b></p>
        <ul class="clean">
          <li>No necesita una cuenta para usar AloCrew, y no le pedimos su nombre.</li>
          <li>Lo que escribe o guarda en AloCrew se queda en su propio teléfono o computadora. No se nos envía.</li>
          <li>Sin anuncios, sin rastreo, sin analíticas, y nunca vendemos ni compartimos información.</li>
          <li>Puede borrar todo lo que AloCrew guardó en su dispositivo con un solo botón, al final de esta página.</li>
        </ul>
      </div>

      <h2>Lo que se queda en su dispositivo</h2>
      <p>Para funcionar, AloCrew guarda algunas cosas en el almacenamiento del navegador de su dispositivo. Nosotros no podemos ver nada de esto:</p>
      <ul>
        <li>Sus preferencias, como el idioma, el modo niño o adolescente, y el estado que eligió.</li>
        <li>Los registros del diario de cabello y ánimo, incluidas las fotos que agregue.</li>
        <li>Los datos que escribe en las cartas modelo, para no tener que escribirlos otra vez.</li>
        <li>Los compromisos escolares que llene y los borradores del editor de la historia.</li>
        <li>Una copia de la app para usarla sin internet.</li>
      </ul>
      <p>Cualquier persona que use el mismo dispositivo y navegador podría ver esta información, así que use un dispositivo de confianza para el diario.</p>

      <h2>Lo que no hacemos</h2>
      <ul>
        <li>No tenemos cuentas de usuario, y no recopilamos nombres, correos ni ubicaciones a través de la app.</li>
        <li>No usamos publicidad, analíticas ni cookies de rastreo.</li>
        <li>No cargamos nada de otras empresas cuando usa la app. Incluso nuestras fuentes vienen de nuestro propio sitio.</li>
        <li>No vendemos, alquilamos ni compartimos información personal.</li>
      </ul>

      <h2>Nuestro proveedor de alojamiento</h2>
      <p>AloCrew está alojada en Vercel. Como cualquier servicio de alojamiento web, los servidores de Vercel reciben automáticamente información técnica básica cuando se carga una página, como su dirección IP, el tipo de navegador y la página solicitada. Se usa para mostrar el sitio y protegerlo de ataques, y se guarda por un tiempo limitado. No la usamos para identificar a nadie.</p>

      <h2>Cuando nos escribe</h2>
      <p>Algunos botones, como el del compromiso escolar, abren su propia app de correo con un mensaje ya escrito. No se envía nada a menos que usted presione enviar. Si nos escribe, recibimos su dirección de correo y lo que escriba. Solo la usamos para responder, y la borramos si nos lo pide. Por favor, no envíe información médica ni fotos de un niño.</p>

      <h2>Privacidad de los niños</h2>
      <p>AloCrew está hecha para niños y adolescentes con alopecia y sus familias. No recopilamos a sabiendas información personal de niños menores de 13 años. La comunidad de AloCrew (chats, foros y reuniones) todavía no está abierta. Antes de abrirla, actualizaremos esta política, les diremos a los padres exactamente qué se recopilaría y pediremos un consentimiento verificable de los padres antes de que un niño menor de 13 años pueda unirse.</p>
      <p>Los padres y tutores pueden escribirnos en cualquier momento con preguntas sobre la privacidad de su hijo.</p>

      <h2>Enlaces a otros sitios</h2>
      <p>AloCrew tiene enlaces a otras organizaciones, como grupos de apoyo, programas del gobierno y organizaciones benéficas. Cuando los visita, se aplican sus propias políticas de privacidad.</p>

      <h2>Cambios a esta política</h2>
      <p>Si cambiamos esta política, actualizaremos la fecha de arriba. Si un cambio afecta la información que recopilamos, lo explicaremos en el sitio antes de que entre en vigor.</p>

      <h2>Contáctenos</h2>
      <p>${email ? `Preguntas o solicitudes: ${email}` : 'Nuestro correo de contacto estará disponible pronto.'}</p>`
  };

  const DELETE = {
    en: { h: 'Delete your information', p: 'This removes everything AloCrew has saved on this device and browser, including tracker check-ins and photos, letter details, and settings. It can\'t be undone, and it doesn\'t affect other devices.', btn: 'Delete everything on this device', confirm: 'Delete everything AloCrew saved on this device, including tracker photos? This can\'t be undone.', done: 'Everything AloCrew saved on this device was deleted.' },
    es: { h: 'Borrar su información', p: 'Esto elimina todo lo que AloCrew guardó en este dispositivo y navegador, incluidos los registros y fotos del diario, los datos de las cartas y las preferencias. No se puede deshacer y no afecta a otros dispositivos.', btn: 'Borrar todo en este dispositivo', confirm: '¿Borrar todo lo que AloCrew guardó en este dispositivo, incluidas las fotos del diario? No se puede deshacer.', done: 'Se borró todo lo que AloCrew guardó en este dispositivo.' }
  };

  function privacy() {
    const { render, footer, back } = IMMY.ui;
    const lang = IMMY.lang === 'es' ? 'es' : 'en';
    const d = DELETE[lang];
    render(`
      ${back('#/home', 'Home')}
      <article class="notr legal">${POLICY[lang](emailLink())}
        <h2>${d.h}</h2>
        <p>${d.p}</p>
        <button class="btn ghost" id="wipe">${d.btn}</button>
      </article>
      ${footer}
    `, '');
    document.getElementById('wipe').onclick = async () => {
      if (!confirm(d.confirm)) return;
      await deleteDeviceData();
      alert(d.done);
      location.hash = '#/home';
      location.reload();
    };
  }

  const CONTACT = {
    en: (email) => `
      <h1>Contact us</h1>
      <p>We'd love to hear from you. Write to us about:</p>
      <ul>
        <li>Questions about AloCrew</li>
        <li>Wrong or out-of-date information, or a broken link</li>
        <li>Doctors, clinics, and schools that want to partner with us</li>
        <li>Privacy questions or requests</li>
      </ul>
      ${email ? `<p><a class="btn" href="mailto:${IMMY.ui.esc(IMMY.config.contactEmail)}">Email AloCrew</a></p><p class="muted small">${email}</p>` : '<div class="callout"><p>Our contact email is coming soon.</p></div>'}
      <div class="callout warn"><p>Kids and teens: please ask a parent or another grown-up to email us with you. Please don't send medical details or photos.</p></div>
      <div class="callout danger"><p>This isn't for emergencies. In an emergency, call 911. If you're struggling or feel unsafe, call or text 988, any time.</p></div>`,
    es: (email) => `
      <h1>Contáctenos</h1>
      <p>Nos encantaría saber de usted. Escríbanos sobre:</p>
      <ul>
        <li>Preguntas sobre AloCrew</li>
        <li>Información equivocada o desactualizada, o un enlace que no funciona</li>
        <li>Médicos, clínicas y escuelas que quieran colaborar con nosotros</li>
        <li>Preguntas o solicitudes sobre privacidad</li>
      </ul>
      ${email ? `<p><a class="btn" href="mailto:${IMMY.ui.esc(IMMY.config.contactEmail)}">Escribir a AloCrew</a></p><p class="muted small">${email}</p>` : '<div class="callout"><p>Nuestro correo de contacto estará disponible pronto.</p></div>'}
      <div class="callout warn"><p>Niños y adolescentes: pidan a su mamá, papá u otro adulto que nos escriba con ustedes. Por favor, no envíen información médica ni fotos.</p></div>
      <div class="callout danger"><p>Esto no es para emergencias. En una emergencia, llame al 911. Si está pasando por un momento difícil o no se siente seguro, llame o envíe un mensaje de texto al 988 (marque 2 para español), a cualquier hora.</p></div>`
  };

  function contact() {
    const { render, footer, back } = IMMY.ui;
    const lang = IMMY.lang === 'es' ? 'es' : 'en';
    render(`${back('#/home', 'Home')}<article class="notr legal">${CONTACT[lang](emailLink())}</article>${footer}`, '');
  }

  IMMY.routes.privacy = privacy;
  IMMY.routes.contact = contact;
})();
