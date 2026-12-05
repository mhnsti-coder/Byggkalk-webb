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
const manualSections = [["material","Materialåtgång","Välj materialgrupp och dimension/material. Ange ytan i m². Ange längd per bräda eller regel när fältet visas. Spill visas i ett separat inköpsförslag. Grundberäkningen ändras inte av spillpåslaget."],["fonster","Fönster & dörrar","Starta en ny dokumentation. Lägg till fasadbilder. Tryck på bilden där ett fönster eller en dörr sitter. Välj typ, ange modulmått och spara markeringen. Spara dokumentationen eller skapa PDF. Den visuella dokumentationen sparas lokalt på enheten och synkas inte automatiskt till företagets arkiv."],["reglar","Reglar, stomme & panel","Välj virkesgrupp och fyll i längd och höjd för varje vägg eller gavel. Välj centrumavstånd eller dimension. Markera Gavelspets när ytan är en gavel. Lägg till fler väggar vid behov. För reglar kan du även välja syll, hammarband och bärlina samt lägga till kompletterande virke."],["tak","Takberäkning","Välj takpannetyp. Välj om du anger takmått eller redan känner takytan. Fyll i måtten och välj längder för läkt och råspont."],["staket","Staket","Öppna Staket & panel och välj Staket. Ange mått, dimensioner och mellanrum enligt fälten. Resultatet visar mängder och ett separat inköpsförslag."],["fasad","Fasad & panel","Öppna Reglar, stomme & panel för att räkna på väggar och gavlar. Välj virkesgrupp och fyll i längd och höjd. Välj centrumavstånd eller dimension. Markera Gavelspets när ytan är en gavel och lägg till fler väggar vid behov."],["trall","Trall","Välj tralldimension. Ange långsida och kortsida i meter. Du kan ange en separat area för skruvberäkningen. Annars används måtten. De fem brädlängderna visas som alternativ och ska inte summeras."],["smyg","Smyg & foder","Lägg till en rad för varje fönster- eller dörrtyp. Välj typ, ange bredd och höjd i dm, antal och foderbredd. Lägg till fler rader vid behov."],["projekt","Projektarkiv","Öppna Projektarkiv från startsidan eller menyn för att samla projektinformation och tillhörande underlag."],["sparade","Sparade beräkningar","Välj Spara när ett resultat visas. Du kan ange ett eget namn. Öppna Sparade beräkningar för att hitta företagets sparade kalkyler. Välj Skapa PDF för att spara eller skriva ut ett beräkningsunderlag."]];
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
