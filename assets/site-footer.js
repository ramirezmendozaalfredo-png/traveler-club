(() => {
  "use strict";
  const host=document.getElementById("tc-site-footer");
  if(!host||host.dataset.rendered==="1")return;

  const style=document.createElement("style");
  style.textContent=String.raw`
    .tc-footer{display:block!important;visibility:visible!important;opacity:1!important;width:100%;padding:0!important;margin:0!important;--navy:#173b5e;--orange:#ef7135;--ink:#25384b;--muted:#647789;background:#ededed;color:var(--ink);font-family:inherit}
    .tc-footer *{box-sizing:border-box}.tc-footer a{color:inherit;text-decoration:none}.tc-footer a:hover{color:var(--orange);text-decoration:underline}
    .tc-footer-inner{display:block;width:100%;max-width:1510px;margin:0 auto;padding:58px clamp(22px,5vw,76px) 0}
    .tc-footer-top{display:grid;grid-template-columns:minmax(230px,1.4fr) repeat(4,minmax(125px,1fr));gap:clamp(22px,3vw,52px);align-items:start}
    .tc-footer-brand img{display:block;width:min(100%,260px);height:auto;max-height:72px;object-fit:contain;object-position:left center}
    .tc-footer-tagline{font-size:15px;font-weight:850;color:var(--navy);margin:16px 0 8px}
    .tc-footer-description{font-size:13px;line-height:1.7;color:var(--muted);max-width:300px;margin:0 0 18px}
    .tc-footer-social{display:flex;gap:10px;flex-wrap:wrap}.tc-footer-social a{width:42px;height:42px;border-radius:50%;background:#fff;display:inline-flex;align-items:center;justify-content:center;color:var(--navy);font-weight:900;transition:transform .18s ease,box-shadow .18s ease}
    .tc-footer-social a:hover{transform:translateY(-2px);box-shadow:0 5px 15px #173b5e18;text-decoration:none}.tc-footer-social svg{width:18px;height:18px;display:block;fill:currentColor}
    .tc-footer-col h3,.tc-footer-destinations h3{margin:0 0 18px;color:var(--navy);font-size:13px;font-weight:900;letter-spacing:3px;text-transform:uppercase}
    .tc-footer-col ul,.tc-footer-destinations ul{padding:0;margin:0;list-style:none;display:grid;gap:14px}
    .tc-footer-col li,.tc-footer-destinations li{font-size:14px;line-height:1.4}
    .tc-footer-destinations{margin:34px 0 0;padding:27px 0 48px;border-top:1px solid #d2d2d2}
    .tc-footer-destinations ul{grid-template-columns:repeat(3,minmax(0,1fr));gap:17px 32px}
    .tc-footer-bottom{border-top:4px solid var(--navy);padding:18px 0 24px;display:grid;grid-template-columns:1fr 1.25fr 1.2fr;gap:18px;align-items:center}
    .tc-footer-bottom p{margin:0;color:var(--muted);font-size:12px;line-height:1.6}
    .tc-footer-legal{display:flex;gap:14px;flex-wrap:wrap;align-items:center;justify-content:center}.tc-footer-legal a,.tc-footer-legal span{font-size:12px}
    .tc-footer-contact{display:flex;gap:8px 16px;flex-wrap:wrap;justify-content:flex-end}.tc-footer-contact a{font-size:12px;font-weight:750}
    .tc-footer-review{display:inline-flex;align-items:center;gap:6px;color:var(--navy)!important;font-weight:850}
    @media(max-width:1120px){.tc-footer-top{grid-template-columns:repeat(4,minmax(0,1fr))}.tc-footer-brand{grid-column:1/-1;display:grid;grid-template-columns:minmax(180px,240px) 1fr;column-gap:28px;align-items:center}.tc-footer-brand img{grid-row:span 2}.tc-footer-tagline{margin:0 0 5px}.tc-footer-description{max-width:650px;margin:0 0 12px}.tc-footer-social{grid-column:1/-1;margin-top:10px}}
    @media(max-width:700px){.tc-footer-inner{padding:38px 22px 0}.tc-footer-top{grid-template-columns:repeat(2,minmax(0,1fr));gap:30px 22px}.tc-footer-brand{grid-column:1/-1;display:block}.tc-footer-brand img{width:min(78%,250px);margin-bottom:14px}.tc-footer-tagline{margin:0 0 7px}.tc-footer-description{margin-bottom:15px}.tc-footer-col h3,.tc-footer-destinations h3{font-size:12px;letter-spacing:2px;margin-bottom:13px}.tc-footer-col ul{gap:12px}.tc-footer-col li,.tc-footer-destinations li{font-size:13px}.tc-footer-destinations{margin-top:30px;padding:24px 0 32px}.tc-footer-destinations ul{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 18px}.tc-footer-bottom{grid-template-columns:1fr;gap:12px;padding:18px 0 24px}.tc-footer-legal{justify-content:flex-start}.tc-footer-contact{justify-content:flex-start}}
    @media(prefers-reduced-motion:reduce){.tc-footer-social a{transition:none}}
  `;
  document.head.appendChild(style);

  host.innerHTML=String.raw`<footer class="tc-footer" aria-label="Pie de página de Traveler Club Solutions">
    <div class="tc-footer-inner">
      <div class="tc-footer-top">
        <section class="tc-footer-brand" aria-label="Traveler Club Solutions">
          <a href="/" aria-label="Traveler Club Solutions, inicio"><img src="/traveler-club-solutions.png" alt="Traveler Club Solutions"></a>
          <p class="tc-footer-tagline" data-i18n="tagline">Tu viaje. Nosotros nos encargamos.</p>
          <p class="tc-footer-description" data-i18n="brandDescription">Asesoría personalizada para organizar vacaciones, hoteles, paquetes, tours, traslados y viajes en México y el mundo.</p>
          <nav class="tc-footer-social" aria-label="Redes sociales">
            <a href="https://www.facebook.com/travelerclubsolutions" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4z"/></svg></a>
            <a href="https://www.instagram.com/travelerclubsolutions/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2.2A2.8 2.8 0 0 0 4.2 7v10A2.8 2.8 0 0 0 7 19.8h10a2.8 2.8 0 0 0 2.8-2.8V7A2.8 2.8 0 0 0 17 4.2H7zm5 2.1a5.7 5.7 0 1 1 0 11.4 5.7 5.7 0 0 1 0-11.4zm0 2.2a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.9-3.1a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6z"/></svg></a>
            <a href="https://www.tiktok.com/@travelerclubsolutions" target="_blank" rel="noopener noreferrer" aria-label="TikTok" title="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.6 7.3a6.8 6.8 0 0 1-4.2-1.5v8.1a6.2 6.2 0 1 1-5.4-6.1v3.3a2.9 2.9 0 1 0 2.1 2.8V2.5h3.3c.2 2 1.5 3.7 3.4 4.3.3.1.6.2.9.2v.3z"/></svg></a>
            <a href="https://www.youtube.com/@travelerclubsolutions" target="_blank" rel="noopener noreferrer" aria-label="YouTube" title="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.5v-7l6.2 3.5-6.2 3.5z"/></svg></a>
          </nav>
        </section>
        <section class="tc-footer-col"><h3 data-i18n="companyTitle">Compañía</h3><ul>
          <li><a href="/sobre-traveler-club-solutions/" data-i18n="about">Quiénes somos</a></li>
          <li><a href="/filosofia/" data-i18n="philosophy">Visión, misión y valores</a></li>
          <li><a href="/afiliados/" data-i18n="affiliates">Programa de afiliados</a></li>
          <li><a href="/traveler-club-rnt.webp" target="_blank" rel="noopener" data-i18n="rnt">Registro Nacional de Turismo</a></li>
        </ul></section>
        <section class="tc-footer-col"><h3 data-i18n="exploreTitle">Explorar</h3><ul>
          <li><a href="/tours/" data-i18n="tours">Tours y experiencias</a></li>
          <li><a href="/riviera-maya/" data-i18n="riviera">Cancún y Riviera Maya</a></li>
          <li><a href="/viajes-internacionales/" data-i18n="world">Viajes internacionales</a></li>
          <li><a href="/cotizar/" data-i18n="quote">Cotiza tu viaje</a></li>
        </ul></section>
        <section class="tc-footer-col"><h3 data-i18n="policiesTitle">Políticas</h3><ul>
          <li><a href="/sobre-traveler-club-solutions/#condiciones" data-i18n="supplierTerms">Condiciones de proveedores</a></li>
          <li><a href="/sobre-traveler-club-solutions/#condiciones" data-i18n="pricesAvailability">Precios y disponibilidad</a></li>
          <li><a href="mailto:contacto@traveler-club.com?subject=Consulta%20sobre%20datos%20personales" data-i18n="dataConsent">Consulta sobre datos personales</a></li>
        </ul></section>
        <section class="tc-footer-col"><h3 data-i18n="helpTitle">Ayuda</h3><ul>
          <li><a href="/#preguntas" data-i18n="faq">Preguntas frecuentes</a></li>
          <li><a href="https://g.page/r/CS3wM5oTW49uEBM/review" target="_blank" rel="noopener noreferrer" data-i18n="googleReview">Opiniones en Google</a></li>
          <li><a href="https://wa.me/529987216507" target="_blank" rel="noopener noreferrer">WhatsApp · +52 998 721 6507</a></li>
          <li><a href="mailto:contacto@traveler-club.com">contacto@traveler-club.com</a></li>
          <li><a href="tel:+529986889128" data-i18n="office">Oficina · +52 998 688 9128</a></li>
        </ul></section>
      </div>
      <section class="tc-footer-destinations"><h3 data-i18n="destinationsTitle">Destinos destacados</h3><ul>
        <li><a href="/riviera-maya/" data-i18n="destCancun">Cancún y Riviera Maya</a></li>
        <li><a href="/cotizar/?destino=Isla%20Mujeres" data-i18n="destIsla">Isla Mujeres</a></li>
        <li><a href="/cotizar/?destino=Holbox" data-i18n="destHolbox">Holbox</a></li>
        <li><a href="/cotizar/?destino=Playa%20del%20Carmen" data-i18n="destPlaya">Playa del Carmen</a></li>
        <li><a href="/cotizar/?destino=Tulum" data-i18n="destTulum">Tulum</a></li>
        <li><a href="/cotizar/?destino=Cozumel" data-i18n="destCozumel">Cozumel</a></li>
        <li><a href="/viajes-internacionales/" data-i18n="destDisney">Disney y parques temáticos</a></li>
        <li><a href="/viajes-internacionales/" data-i18n="destCruises">Cruceros por el Caribe</a></li>
        <li><a href="/viajes-internacionales/" data-i18n="destWorld">Europa, Asia y otros destinos</a></li>
      </ul></section>
      <div class="tc-footer-bottom">
        <p>© <span data-tc-year></span> Traveler Club Solutions.<br><span data-i18n="rights">Todos los derechos reservados.</span></p>
        <div class="tc-footer-legal"><a href="/traveler-club-rnt.webp" target="_blank" rel="noopener">RNT-26-QROO-001681</a><a class="tc-footer-review" href="https://g.page/r/CS3wM5oTW49uEBM/review" target="_blank" rel="noopener noreferrer">★ <span data-i18n="leaveReview">Déjanos tu opinión</span></a></div>
        <div class="tc-footer-contact"><a href="https://wa.me/529987216507" target="_blank" rel="noopener noreferrer">WhatsApp</a><a href="mailto:contacto@traveler-club.com">Email</a><a href="tel:+529986889128" data-i18n="office">Oficina</a></div>
      </div>
    </div>
  </footer>`;
  host.querySelector("[data-tc-year]").textContent=String(new Date().getFullYear());
  host.dataset.rendered="1";

  const translations={
    en:{tagline:"Your trip. We take care of it.",brandDescription:"Personalized travel advice for vacations, hotels, packages, tours, transfers and trips in Mexico and around the world.",companyTitle:"Company",about:"Who we are",philosophy:"Vision, mission and values",affiliates:"Affiliate program",rnt:"National Tourism Registry",exploreTitle:"Explore",tours:"Tours and experiences",riviera:"Cancún and the Riviera Maya",world:"International travel",quote:"Plan your trip",policiesTitle:"Policies",supplierTerms:"Supplier conditions",pricesAvailability:"Prices and availability",dataConsent:"Personal data enquiries",helpTitle:"Help",faq:"Frequently asked questions",googleReview:"Google reviews",office:"Office",destinationsTitle:"Featured destinations",rights:"All rights reserved.",leaveReview:"Leave us a review",destCancun:"Cancún and the Riviera Maya",destIsla:"Isla Mujeres",destHolbox:"Holbox",destPlaya:"Playa del Carmen",destTulum:"Tulum",destCozumel:"Cozumel",destDisney:"Disney and theme parks",destCruises:"Caribbean cruises",destWorld:"Europe, Asia and other destinations"},
    fr:{tagline:"Votre voyage. Nous nous en occupons.",brandDescription:"Conseils personnalisés pour vos vacances, hôtels, forfaits, excursions, transferts et voyages au Mexique et dans le monde.",companyTitle:"Entreprise",about:"Qui sommes-nous",philosophy:"Vision, mission et valeurs",affiliates:"Programme d'affiliation",rnt:"Registre national du tourisme",exploreTitle:"Explorer",tours:"Excursions et expériences",riviera:"Cancún et la Riviera Maya",world:"Voyages internationaux",quote:"Planifiez votre voyage",policiesTitle:"Politiques",supplierTerms:"Conditions des prestataires",pricesAvailability:"Prix et disponibilité",dataConsent:"Questions sur les données personnelles",helpTitle:"Aide",faq:"Questions fréquentes",googleReview:"Avis Google",office:"Bureau",destinationsTitle:"Destinations à découvrir",rights:"Tous droits réservés.",leaveReview:"Laissez votre avis",destCancun:"Cancún et la Riviera Maya",destIsla:"Isla Mujeres",destHolbox:"Holbox",destPlaya:"Playa del Carmen",destTulum:"Tulum",destCozumel:"Cozumel",destDisney:"Disney et parcs à thème",destCruises:"Croisières dans les Caraïbes",destWorld:"Europe, Asie et autres destinations"},
    pt:{tagline:"Sua viagem. Nós cuidamos de tudo.",brandDescription:"Assessoria personalizada para organizar férias, hotéis, pacotes, passeios, traslados e viagens pelo México e pelo mundo.",companyTitle:"Empresa",about:"Quem somos",philosophy:"Visão, missão e valores",affiliates:"Programa de afiliados",rnt:"Registro Nacional de Turismo",exploreTitle:"Explore",tours:"Passeios e experiências",riviera:"Cancún e Riviera Maya",world:"Viagens internacionais",quote:"Solicite seu orçamento",policiesTitle:"Políticas",supplierTerms:"Condições dos fornecedores",pricesAvailability:"Preços e disponibilidade",dataConsent:"Consultas sobre dados pessoais",helpTitle:"Ajuda",faq:"Perguntas frequentes",googleReview:"Avaliações no Google",office:"Escritório",destinationsTitle:"Destinos em destaque",rights:"Todos os direitos reservados.",leaveReview:"Deixe sua avaliação",destCancun:"Cancún e Riviera Maya",destIsla:"Isla Mujeres",destHolbox:"Holbox",destPlaya:"Playa del Carmen",destTulum:"Tulum",destCozumel:"Cozumel",destDisney:"Disney e parques temáticos",destCruises:"Cruzeiros pelo Caribe",destWorld:"Europa, Ásia e outros destinos"},
    ru:{tagline:"Ваше путешествие. Обо всём позаботимся мы.",brandDescription:"Персональная помощь в организации отдыха, отелей, туров, трансферов и путешествий по Мексике и всему миру.",companyTitle:"Компания",about:"О нас",philosophy:"Видение, миссия и ценности",affiliates:"Партнёрская программа",rnt:"Национальный реестр туризма",exploreTitle:"Откройте для себя",tours:"Экскурсии и впечатления",riviera:"Канкун и Ривьера-Майя",world:"Международные путешествия",quote:"Запросить предложение",policiesTitle:"Правила",supplierTerms:"Условия поставщиков",pricesAvailability:"Цены и наличие",dataConsent:"Запросы о персональных данных",helpTitle:"Помощь",faq:"Часто задаваемые вопросы",googleReview:"Отзывы в Google",office:"Офис",destinationsTitle:"Популярные направления",rights:"Все права защищены.",leaveReview:"Оставить отзыв",destCancun:"Канкун и Ривьера-Майя",destIsla:"Исла-Мухерес",destHolbox:"Холбош",destPlaya:"Плая-дель-Кармен",destTulum:"Тулум",destCozumel:"Косумель",destDisney:"Дисней и тематические парки",destCruises:"Круизы по Карибскому морю",destWorld:"Европа, Азия и другие направления"},
    pl:{tagline:"Twoja podróż. My zajmiemy się resztą.",brandDescription:"Indywidualna pomoc w organizacji wakacji, hoteli, pakietów, wycieczek, transferów i podróży po Meksyku oraz całym świecie.",companyTitle:"Firma",about:"O nas",philosophy:"Wizja, misja i wartości",affiliates:"Program partnerski",rnt:"Krajowy Rejestr Turystyki",exploreTitle:"Odkrywaj",tours:"Wycieczki i atrakcje",riviera:"Cancún i Riwiera Majów",world:"Podróże międzynarodowe",quote:"Poproś o wycenę",policiesTitle:"Zasady",supplierTerms:"Warunki dostawców",pricesAvailability:"Ceny i dostępność",dataConsent:"Pytania dotyczące danych osobowych",helpTitle:"Pomoc",faq:"Najczęściej zadawane pytania",googleReview:"Opinie w Google",office:"Biuro",destinationsTitle:"Polecane kierunki",rights:"Wszelkie prawa zastrzeżone.",leaveReview:"Dodaj opinię",destCancun:"Cancún i Riwiera Majów",destIsla:"Isla Mujeres",destHolbox:"Holbox",destPlaya:"Playa del Carmen",destTulum:"Tulum",destCozumel:"Cozumel",destDisney:"Disney i parki rozrywki",destCruises:"Rejsy po Karaibach",destWorld:"Europa, Azja i inne kierunki"},
    ko:{tagline:"여행은 저희에게 맡기세요.",brandDescription:"멕시코와 전 세계의 휴가, 호텔, 패키지, 투어, 교통편 및 여행을 위한 맞춤형 상담을 제공합니다.",companyTitle:"회사 소개",about:"회사 소개",philosophy:"비전, 미션 및 가치",affiliates:"제휴 프로그램",rnt:"국가 관광 등록부",exploreTitle:"여행 둘러보기",tours:"투어 및 체험",riviera:"칸쿤 및 리비에라 마야",world:"해외 여행",quote:"여행 견적 문의",policiesTitle:"정책",supplierTerms:"공급업체 조건",pricesAvailability:"가격 및 이용 가능 여부",dataConsent:"개인정보 문의",helpTitle:"도움말",faq:"자주 묻는 질문",googleReview:"Google 리뷰",office:"사무실",destinationsTitle:"추천 여행지",rights:"모든 권리 보유.",leaveReview:"리뷰 남기기",destCancun:"칸쿤 및 리비에라 마야",destIsla:"이슬라 무헤레스",destHolbox:"홀보쉬",destPlaya:"플라야 델 카르멘",destTulum:"툴룸",destCozumel:"코수멜",destDisney:"디즈니 및 테마파크",destCruises:"카리브해 크루즈",destWorld:"유럽, 아시아 및 기타 여행지"},
    de:{tagline:"Ihre Reise. Wir kümmern uns um den Rest.",brandDescription:"Persönliche Beratung für Urlaube, Hotels, Pakete, Ausflüge, Transfers und Reisen in Mexiko und weltweit.",companyTitle:"Unternehmen",about:"Über uns",philosophy:"Vision, Mission und Werte",affiliates:"Partnerprogramm",rnt:"Nationales Tourismusregister",exploreTitle:"Entdecken",tours:"Ausflüge und Erlebnisse",riviera:"Cancún und Riviera Maya",world:"Internationale Reisen",quote:"Reiseangebot anfragen",policiesTitle:"Richtlinien",supplierTerms:"Bedingungen der Anbieter",pricesAvailability:"Preise und Verfügbarkeit",dataConsent:"Anfragen zu personenbezogenen Daten",helpTitle:"Hilfe",faq:"Häufig gestellte Fragen",googleReview:"Google-Bewertungen",office:"Büro",destinationsTitle:"Beliebte Reiseziele",rights:"Alle Rechte vorbehalten.",leaveReview:"Bewertung abgeben",destCancun:"Cancún und Riviera Maya",destIsla:"Isla Mujeres",destHolbox:"Holbox",destPlaya:"Playa del Carmen",destTulum:"Tulum",destCozumel:"Cozumel",destDisney:"Disney und Freizeitparks",destCruises:"Karibik-Kreuzfahrten",destWorld:"Europa, Asien und weitere Reiseziele"}
  };
  const footerOriginals=new WeakMap();
  function setLanguage(lang){
    const dict=translations[lang]||{};
    host.querySelectorAll("[data-i18n]").forEach(node=>{
      if(!footerOriginals.has(node))footerOriginals.set(node,node.textContent||"");
      const original=footerOriginals.get(node);
      const value=dict[node.getAttribute("data-i18n")];
      node.textContent=lang==="es"?original:(value||original);
    });
  }
  const language=document.getElementById("tcLanguageSelect")||document.getElementById("languageSelect");
  if(language)language.addEventListener("change",()=>setLanguage(language.value));
  window.addEventListener("tc:language-change",event=>setLanguage(event.detail?.language||"es"));
  window.addEventListener("storage",event=>{if(event.key==="tc-language")setLanguage(event.newValue||"es");});
  let initialLanguage="es";
  try{initialLanguage=localStorage.getItem("tc-language")||language?.value||"es";}catch(_){}
  setLanguage(initialLanguage);
})();