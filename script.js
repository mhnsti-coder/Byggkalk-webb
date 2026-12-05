const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.desktop-nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Stäng meny' : 'Öppna meny');
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Öppna meny');
  }));
}
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
const manualDialog = document.querySelector('#manual-dialog');
const manualTitle = document.querySelector('#manual-title');
const manualContent = document.querySelector('#manual-content');
const manualSections = [
  ["material","Materialåtgång","Här får du hjälp att räkna fram hur mycket byggmaterial som behövs till jobbet. Välj materialgrupp och dimension eller material, fyll i ytan och komplettera med längder där det behövs. Du får ett tydligt resultat och kan se ett separat inköpsförslag där spill räknas med."],
  ["fonster","Fönster & dörrar","Dokumentera byggnaden direkt på plats. Lägg in foton på fasaderna och tryck på bilden där respektive fönster eller dörr sitter. Markera öppningarna, välj om det är ett fönster eller en dörr och fyll i modulmåtten. Du får en visuell överblick med numrerade markeringar och en sammanställning som kan användas som underlag för fortsatt arbete och beställning."],
  ["reglar","Reglar, stomme & panel","Räkna på väggar och gavlar – en yta i taget eller flera i samma beräkning. Fyll i längd och höjd, välj dimension eller centrumavstånd och ange om det gäller en gavel. Du kan även ta med syll, hammarband, bärlina och kompletterande virke. Resultatet hjälper dig att få grepp om virkesåtgången innan du beställer."],
  ["tak","Takberäkning","Få hjälp att uppskatta materialet till taket. Välj takpannetyp och om du vill utgå från takets mått eller en redan beräknad takyta. Fyll i uppgifterna och välj längder för läkt och råspont för att få ett tydligare materialunderlag."],
  ["staket","Staket","Räkna ut hur många stående brädor som behövs till staketet. Ange längd och höjd, brädornas bredd, mellanrummet och önskad inköpslängd. ByggKalk räknar fram mängden, visar spill separat och ger ett inköpsförslag som gör det enklare att planera materialet."],
  ["fasad","Fasad & panel","Beräkna panelbrädor och lockläkt för husets fasad. Ange väggens mått, panelens och lockläktens dimensioner samt mellanrummet. Du får fram materialåtgången för både panel och lockläkt, med spill och inköpsförslag redovisade separat."],
  ["trall","Trall","Planera materialet till altanen innan du sätter igång. Ange altanens längd och bredd och välj tralldimension. ByggKalk räknar på brädor, bjälkar och skruvunderlag. Du kan även ange en separat yta för skruvberäkningen och jämföra de föreslagna brädlängderna."],
  ["smyg","Smyg & foder","Få en samlad beräkning av smyg och foder för flera fönster och dörrar. Lägg till en rad för varje typ, fyll i bredd, höjd, antal och foderbredd. Du kan samla flera olika öppningar i samma beräkning och få ett överskådligt underlag för materialåtgången."],
  ["projekt","Projektarkiv","Samla informationen kring dina byggprojekt på ett ställe. Skapa ett projekt med kund, adress och anteckningar, lägg till fasadbilder och dokumentera fönster och dörrar direkt på bilderna. Projektets uppgifter och markeringar kan sedan sammanställas till ett PDF-underlag."],
  ["sparade","Sparade beräkningar","Spara beräkningar så att du enkelt hittar tillbaka till dem när du behöver. Ge underlaget ett eget namn och samla företagets kalkyler på ett ställe. När du vill ta med resultatet vidare kan du skapa en PDF att spara eller skriva ut."]
];
if (manualDialog && manualTitle && manualContent) {
  const sectionMap = new Map(manualSections.map(([id,title,body]) => [id,{title,body}]));
  document.querySelectorAll('[data-manual]').forEach(card => {
    card.addEventListener('click', () => {
      const section = sectionMap.get(card.dataset.manual);
      if (!section) return;
      manualTitle.textContent = section.title;
      manualContent.textContent = section.body;
      manualDialog.showModal();
    });
  });
  manualDialog.querySelectorAll('.manual-close').forEach(button => button.addEventListener('click', () => manualDialog.close()));
  manualDialog.addEventListener('click', event => {
    if (event.target === manualDialog) manualDialog.close();
  });
}

const contactDialog = document.querySelector('#contact-dialog');
const openContact = document.querySelector('#open-contact');
const closeContact = document.querySelector('#close-contact');
const contactForm = document.querySelector('#contact-form');
const contactStatus = document.querySelector('#contact-status');
const contactSubmit = document.querySelector('#contact-submit');
if (contactDialog && openContact && closeContact && contactForm) {
  openContact.addEventListener('click', () => {
    contactStatus.textContent = '';
    contactStatus.className = 'contact-status';
    contactDialog.showModal();
  });
  closeContact.addEventListener('click', () => contactDialog.close());
  contactDialog.addEventListener('click', event => {
    if (event.target === contactDialog) contactDialog.close();
  });
  contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    contactSubmit.disabled = true;
    contactStatus.textContent = 'Skickar meddelandet…';
    contactStatus.className = 'contact-status';
    const data = Object.fromEntries(new FormData(contactForm).entries());
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(data)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Meddelandet kunde inte skickas just nu.');
      contactStatus.textContent = 'Tack! Ditt meddelande är skickat.';
      contactStatus.className = 'contact-status success';
      contactForm.reset();
    } catch (error) {
      contactStatus.textContent = error.message || 'Något gick fel. Försök igen eller mejla micke@byggkalk.se.';
      contactStatus.className = 'contact-status';
    } finally {
      contactSubmit.disabled = false;
    }
  });
}
