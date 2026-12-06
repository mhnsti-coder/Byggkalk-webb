const menuButton=document.querySelector('.menu-toggle');const navigation=document.querySelector('.desktop-nav');
if(menuButton&&navigation){menuButton.addEventListener('click',()=>{const open=navigation.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Stäng meny':'Öppna meny')});navigation.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{navigation.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}))}
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
const manualDialog=document.querySelector('#manual-dialog'),manualTitle=document.querySelector('#manual-title'),manualContent=document.querySelector('#manual-content');
const manualSections=[
["material","Materialåtgång","Räkna fram hur mycket byggmaterial som behövs till jobbet. Välj materialgrupp och dimension eller material, fyll i ytan och komplettera med längder där det behövs. Du får ett tydligt resultat och kan se ett separat inköpsförslag där spill räknas med."],
["fonster","Fönster & dörrar","Dokumentera byggnaden direkt på plats. Lägg in foton på fasaderna och tryck på bilden där respektive fönster eller dörr sitter. Markera öppningarna, välj typ och fyll i modulmåtten. Du får en visuell överblick med numrerade markeringar och en sammanställning som kan användas som underlag för fortsatt arbete och beställning."],
["reglar","Reglar, stomme & panel","Räkna på väggar och gavlar – en yta i taget eller flera i samma beräkning. Fyll i längd och höjd, välj dimension eller centrumavstånd och ange om det gäller en gavel. Du kan även ta med syll, hammarband, bärlina och kompletterande virke."],
["tak","Takberäkning","Uppskatta materialet till taket. Välj takpannetyp och om du vill utgå från takets mått eller en redan beräknad takyta. Fyll i uppgifterna och välj längder för läkt och råspont för att få ett tydligare materialunderlag."],
["staket","Staket","Räkna ut hur många stående brädor som behövs. Ange längd och höjd, brädornas bredd, mellanrummet och önskad inköpslängd. ByggKalk räknar fram mängden, visar spill separat och ger ett inköpsförslag."],
["fasad","Fasad & panel","Beräkna panelbrädor och lockläkt för husets fasad. Ange väggens mått, panelens och lockläktens dimensioner samt mellanrummet. Du får fram materialåtgången för både panel och lockläkt, med spill och inköpsförslag separat."],
["trall","Trall","Planera materialet till altanen. Ange altanens längd och bredd och välj tralldimension. ByggKalk räknar på brädor, bjälkar och skruvunderlag. Du kan även ange en separat yta för skruvberäkningen och jämföra föreslagna brädlängder."],
["smyg","Smyg & foder","Få en samlad beräkning av smyg och foder för flera fönster och dörrar. Lägg till en rad för varje typ, fyll i bredd, höjd, antal och foderbredd. Samla flera olika öppningar i samma beräkning."],
["projekt","Projektarkiv","Samla informationen kring dina byggprojekt. Skapa ett projekt med kund, adress och anteckningar, lägg till fasadbilder och dokumentera fönster och dörrar direkt på bilderna. Projektets uppgifter och markeringar kan sammanställas till PDF."],
["sparade","Sparade beräkningar","Spara beräkningar så att du enkelt hittar tillbaka till dem. Ge underlaget ett eget namn och samla kalkylerna på ett ställe. Skapa en PDF att spara eller skriva ut."]
];
if(manualDialog&&manualTitle&&manualContent){const map=new Map(manualSections.map(([id,title,body])=>[id,{title,body}]));document.querySelectorAll('[data-manual]').forEach(card=>card.addEventListener('click',()=>{const s=map.get(card.dataset.manual);if(!s)return;manualTitle.textContent=s.title;manualContent.textContent=s.body;manualDialog.showModal()}));manualDialog.querySelectorAll('.manual-close').forEach(b=>b.addEventListener('click',()=>manualDialog.close()));manualDialog.addEventListener('click',e=>{if(e.target===manualDialog)manualDialog.close()})}
const contactForm=document.querySelector('#contact-form');
if(contactForm){
  const contactStatus=document.querySelector('#contact-status');
  const contactSubmit=document.querySelector('#contact-submit');
  contactForm.addEventListener('submit',async e=>{
    e.preventDefault();
    if(!contactForm.reportValidity())return;
    if(contactSubmit)contactSubmit.disabled=true;
    if(contactStatus){contactStatus.textContent='Skickar meddelandet…';contactStatus.className='contact-status'}
    const data=Object.fromEntries(new FormData(contactForm).entries());
    try{
      const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
      const result=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(result.error||'Meddelandet kunde inte skickas just nu.');
      contactForm.reset();
      if(contactStatus){contactStatus.textContent='Tack! Ditt meddelande är skickat.';contactStatus.className='contact-status success'}
    }catch(error){
      if(contactStatus){contactStatus.textContent=error.message||'Något gick fel. Försök igen eller mejla micke@byggkalk.se.';contactStatus.className='contact-status error'}
    }finally{
      if(contactSubmit)contactSubmit.disabled=false;
    }
  });
}
