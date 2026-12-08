(()=>{const K="tc-language",D={
en:{"Inicio":"Home","Todos los tours":"All tours","Contacto":"Contact","Cotizar":"Get a quote","Cotizar por WhatsApp →":"Get a WhatsApp quote →","Cotizar →":"Get a quote →","Recomendar":"Recommend","Atención personalizada":"Personalized service","Confirmación antes de reservar":"Confirmation before booking","Volver a todos los tours":"Back to all tours","Tu experiencia":"Your experience","¿Qué incluye?":"What's included?","Antes de reservar":"Before you book","Información importante":"Important information","No incluye":"Not included","Requisitos y operación":"Requirements and operation","Política de cambios y cancelación:":"Changes and cancellation policy:","Resolvemos tus dudas":"Frequently asked questions","Preguntas frecuentes":"Frequently asked questions","¿Cuánto dura la experiencia?":"How long does the experience last?","¿Desde dónde sale?":"Where does it depart from?","¿Qué incluye el precio?":"What is included in the price?","¿Cómo confirmo disponibilidad?":"How do I check availability?","¿Listo para vivir esta experiencia?":"Ready to experience it?","Conoce la experiencia":"Discover the experience","Antes de elegir":"Before you choose","¿Esta experiencia es para ti?":"Is this experience right for you?","Te va a encantar si…":"You'll love it if…","Ten en cuenta si…":"Please note","Todos los destinos":"All destinations","Todas las categorías":"All categories","Resultados de búsqueda":"Search results","Explora nuestras categorías":"Explore our categories","Buscar":"Search","No encontramos tours con esos filtros.":"No tours found for these filters.","Descubre un cenote maya, observa tortugas en Akumal y relájate frente al Caribe.":"Discover a Mayan cenote, see turtles in Akumal and relax by the Caribbean Sea.","Vive 3 experiencias en Riviera Maya: cenote maya, snorkel guiado en Akumal y almuerzo en beach club.":"Enjoy 3 experiences in the Riviera Maya: a Mayan cenote, guided snorkeling in Akumal and lunch at a beach club.","Cenote, tortugas y Beach Club en Akumal":"Cenote, Turtles & Beach Club in Akumal"},
fr:{"Inicio":"Accueil","Todos los tours":"Toutes les excursions","Contacto":"Contact","Cotizar":"Devis","Cotizar por WhatsApp →":"Demander un devis WhatsApp →","Cotizar →":"Demander un devis →","Recomendar":"Recommander","Atención personalizada":"Service personnalisé","Confirmación antes de reservar":"Confirmation avant réservation","Volver a todos los tours":"Retour à toutes les excursions","Tu experiencia":"Votre expérience","¿Qué incluye?":"Qu'est-ce qui est inclus ?","Antes de reservar":"Avant de réserver","Información importante":"Informations importantes","No incluye":"Non inclus","Requisitos y operación":"Conditions et fonctionnement","Política de cambios y cancelación:":"Politique de modification et d'annulation :","Resolvemos tus dudas":"Nous répondons à vos questions","Preguntas frecuentes":"Questions fréquentes","¿Cuánto dura la experiencia?":"Combien de temps dure l'expérience ?","¿Desde dónde sale?":"D'où part l'excursion ?","¿Qué incluye el precio?":"Qu'est-ce qui est inclus dans le prix ?","¿Cómo confirmo disponibilidad?":"Comment vérifier les disponibilités ?","¿Listo para vivir esta experiencia?":"Prêt à vivre cette expérience ?","Conoce la experiencia":"Découvrez l'expérience","Antes de elegir":"Avant de choisir","¿Esta experiencia es para ti?":"Cette expérience est-elle faite pour vous ?","Te va a encantar si…":"Vous allez adorer si…","Ten en cuenta si…":"À noter","Todos los destinos":"Toutes les destinations","Todas las categorías":"Toutes les catégories","Resultados de búsqueda":"Résultats de recherche","Explora nuestras categorías":"Explorez nos catégories","Buscar":"Rechercher","No encontramos tours con esos filtros.":"Aucune excursion ne correspond à ces filtres.","Descubre un cenote maya, observa tortugas en Akumal y relájate frente al Caribe.":"Découvrez un cénote maya, observez les tortues à Akumal et détendez-vous au bord des Caraïbes.","Vive 3 experiencias en Riviera Maya: cenote maya, snorkel guiado en Akumal y almuerzo en beach club.":"Vivez 3 expériences sur la Riviera Maya : cénote maya, snorkeling guidé à Akumal et déjeuner dans un beach club.","Cenote, tortugas y Beach Club en Akumal":"Cénote, tortues et Beach Club à Akumal"}};
const EXTRA={"pt":{"Inicio":"Início","Todos los tours":"Todos os passeios","Contacto":"Contato","Cotizar":"Solicitar orçamento","Cotizar por WhatsApp →":"Solicitar orçamento pelo WhatsApp →","Cotizar →":"Solicitar orçamento →","Recomendar":"Recomendar","Atención personalizada":"Atendimento personalizado","Confirmación antes de reservar":"Confirmação antes da reserva","Volver a todos los tours":"Voltar a todos os passeios","Tu experiencia":"Sua experiência","¿Qué incluye?":"O que está incluído?","Antes de reservar":"Antes de reservar","Información importante":"Informações importantes","No incluye":"Não inclui","Requisitos y operación":"Requisitos e funcionamento","Política de cambios y cancelación:":"Política de alterações e cancelamento:","Resolvemos tus dudas":"Tiramos suas dúvidas","Preguntas frecuentes":"Perguntas frequentes","¿Cuánto dura la experiencia?":"Quanto tempo dura a experiência?","¿Desde dónde sale?":"De onde sai?","¿Qué incluye el precio?":"O que está incluído no preço?","¿Cómo confirmo disponibilidad?":"Como confirmo a disponibilidade?","¿Listo para vivir esta experiencia?":"Pronto para viver essa experiência?","Conoce la experiencia":"Conheça a experiência","Antes de elegir":"Antes de escolher","¿Esta experiencia es para ti?":"Essa experiência é para você?","Te va a encantar si…":"Você vai adorar se…","Ten en cuenta si…":"Atenção","Todos los destinos":"Todos os destinos","Todas las categorías":"Todas as categorias","Resultados de búsqueda":"Resultados da busca","Explora nuestras categorías":"Explore nossas categorias","Buscar":"Buscar","No encontramos tours con esos filtros.":"Não encontramos passeios com esses filtros.","Descubre un cenote maya, observa tortugas en Akumal y relájate frente al Caribe.":"Descubra um cenote maia, observe tartarugas em Akumal e relaxe de frente para o Caribe.","Cenote, tortugas y Beach Club en Akumal":"Cenote, tartarugas e Beach Club em Akumal"},"ru":{"Inicio":"Главная","Todos los tours":"Все экскурсии","Contacto":"Контакты","Cotizar":"Узнать цену","Cotizar por WhatsApp →":"Узнать цену в WhatsApp →","Cotizar →":"Узнать цену →","Recomendar":"Рекомендовать","Atención personalizada":"Персональное обслуживание","Confirmación antes de reservar":"Подтверждение перед бронированием","Volver a todos los tours":"Назад ко всем экскурсиям","Tu experiencia":"Ваше впечатление","¿Qué incluye?":"Что включено?","Antes de reservar":"Перед бронированием","Información importante":"Важная информация","No incluye":"Не включено","Requisitos y operación":"Требования и условия","Política de cambios y cancelación:":"Правила изменения и отмены:","Resolvemos tus dudas":"Ответы на ваши вопросы","Preguntas frecuentes":"Часто задаваемые вопросы","¿Cuánto dura la experiencia?":"Сколько длится экскурсия?","¿Desde dónde sale?":"Откуда отправление?","¿Qué incluye el precio?":"Что входит в стоимость?","¿Cómo confirmo disponibilidad?":"Как проверить наличие мест?","¿Listo para vivir esta experiencia?":"Готовы к этому путешествию?","Conoce la experiencia":"Об экскурсии","Antes de elegir":"Перед выбором","¿Esta experiencia es para ti?":"Подойдет ли вам эта экскурсия?","Te va a encantar si…":"Вам понравится, если…","Ten en cuenta si…":"Обратите внимание","Todos los destinos":"Все направления","Todas las categorías":"Все категории","Resultados de búsqueda":"Результаты поиска","Explora nuestras categorías":"Выберите категорию","Buscar":"Поиск","No encontramos tours con esos filtros.":"По этим фильтрам экскурсии не найдены.","Cenote, tortugas y Beach Club en Akumal":"Сенот, черепахи и пляжный клуб в Акумале"},"pl":{"Inicio":"Strona główna","Todos los tours":"Wszystkie wycieczki","Contacto":"Kontakt","Cotizar":"Zapytaj o cenę","Cotizar por WhatsApp →":"Zapytaj o cenę przez WhatsApp →","Cotizar →":"Zapytaj o cenę →","Recomendar":"Poleć","Atención personalizada":"Indywidualna obsługa","Confirmación antes de reservar":"Potwierdzenie przed rezerwacją","Volver a todos los tours":"Wróć do wszystkich wycieczek","Tu experiencia":"Twoje doświadczenie","¿Qué incluye?":"Co obejmuje oferta?","Antes de reservar":"Przed rezerwacją","Información importante":"Ważne informacje","No incluye":"Nie obejmuje","Requisitos y operación":"Wymagania i organizacja","Política de cambios y cancelación:":"Zasady zmian i anulowania:","Resolvemos tus dudas":"Odpowiadamy na pytania","Preguntas frecuentes":"Często zadawane pytania","¿Cuánto dura la experiencia?":"Jak długo trwa wycieczka?","¿Desde dónde sale?":"Skąd jest wyjazd?","¿Qué incluye el precio?":"Co obejmuje cena?","¿Cómo confirmo disponibilidad?":"Jak sprawdzić dostępność?","¿Listo para vivir esta experiencia?":"Gotowi na tę przygodę?","Conoce la experiencia":"Poznaj wycieczkę","Antes de elegir":"Zanim wybierzesz","¿Esta experiencia es para ti?":"Czy ta wycieczka jest dla Ciebie?","Te va a encantar si…":"Spodoba Ci się, jeśli…","Ten en cuenta si…":"Warto wiedzieć","Todos los destinos":"Wszystkie kierunki","Todas las categorías":"Wszystkie kategorie","Resultados de búsqueda":"Wyniki wyszukiwania","Explora nuestras categorías":"Poznaj nasze kategorie","Buscar":"Szukaj","No encontramos tours con esos filtros.":"Nie znaleźliśmy wycieczek dla tych filtrów.","Cenote, tortugas y Beach Club en Akumal":"Cenote, żółwie i Beach Club w Akumal"},"ko":{"Inicio":"홈","Todos los tours":"전체 투어","Contacto":"문의","Cotizar":"견적 문의","Cotizar por WhatsApp →":"WhatsApp으로 견적 문의 →","Cotizar →":"견적 문의 →","Recomendar":"추천하기","Atención personalizada":"맞춤 서비스","Confirmación antes de reservar":"예약 전 확인","Volver a todos los tours":"전체 투어로 돌아가기","Tu experiencia":"여행 경험","¿Qué incluye?":"포함 사항","Antes de reservar":"예약 전 안내","Información importante":"중요 안내","No incluye":"불포함 사항","Requisitos y operación":"이용 조건 및 운영 안내","Política de cambios y cancelación:":"변경 및 취소 정책:","Resolvemos tus dudas":"궁금한 점을 해결해 드립니다","Preguntas frecuentes":"자주 묻는 질문","¿Cuánto dura la experiencia?":"투어 시간은 얼마나 되나요?","¿Desde dónde sale?":"출발 장소는 어디인가요?","¿Qué incluye el precio?":"요금에 무엇이 포함되나요?","¿Cómo confirmo disponibilidad?":"예약 가능 여부는 어떻게 확인하나요?","¿Listo para vivir esta experiencia?":"여행을 시작할 준비가 되셨나요?","Conoce la experiencia":"투어 소개","Antes de elegir":"선택 전 확인","¿Esta experiencia es para ti?":"이 투어가 잘 맞을까요?","Te va a encantar si…":"이런 분께 추천합니다…","Ten en cuenta si…":"참고해 주세요","Todos los destinos":"전체 여행지","Todas las categorías":"전체 카테고리","Resultados de búsqueda":"검색 결과","Explora nuestras categorías":"카테고리 둘러보기","Buscar":"검색","No encontramos tours con esos filtros.":"선택한 조건에 맞는 투어가 없습니다.","Cenote, tortugas y Beach Club en Akumal":"아쿠말 세노테, 바다거북, 비치 클럽"},"de":{"Inicio":"Startseite","Todos los tours":"Alle Ausflüge","Contacto":"Kontakt","Cotizar":"Angebot anfragen","Cotizar por WhatsApp →":"Angebot per WhatsApp anfragen →","Cotizar →":"Angebot anfragen →","Recomendar":"Weiterempfehlen","Atención personalizada":"Persönliche Betreuung","Confirmación antes de reservar":"Bestätigung vor der Buchung","Volver a todos los tours":"Zurück zu allen Ausflügen","Tu experiencia":"Ihr Erlebnis","¿Qué incluye?":"Was ist inklusive?","Antes de reservar":"Vor der Buchung","Información importante":"Wichtige Informationen","No incluye":"Nicht inklusive","Requisitos y operación":"Voraussetzungen und Ablauf","Política de cambios y cancelación:":"Änderungs- und Stornierungsbedingungen:","Resolvemos tus dudas":"Wir beantworten Ihre Fragen","Preguntas frecuentes":"Häufig gestellte Fragen","¿Cuánto dura la experiencia?":"Wie lange dauert das Erlebnis?","¿Desde dónde sale?":"Wo beginnt der Ausflug?","¿Qué incluye el precio?":"Was ist im Preis enthalten?","¿Cómo confirmo disponibilidad?":"Wie prüfe ich die Verfügbarkeit?","¿Listo para vivir esta experiencia?":"Bereit für dieses Erlebnis?","Conoce la experiencia":"Das Erlebnis entdecken","Antes de elegir":"Vor der Auswahl","¿Esta experiencia es para ti?":"Ist dieses Erlebnis das Richtige für Sie?","Te va a encantar si…":"Es wird Ihnen gefallen, wenn…","Ten en cuenta si…":"Bitte beachten","Todos los destinos":"Alle Reiseziele","Todas las categorías":"Alle Kategorien","Resultados de búsqueda":"Suchergebnisse","Explora nuestras categorías":"Entdecken Sie unsere Kategorien","Buscar":"Suchen","No encontramos tours con esos filtros.":"Keine Ausflüge für diese Filter gefunden.","Cenote, tortugas y Beach Club en Akumal":"Cenote, Schildkröten und Beach Club in Akumal"}};
const CATALOG={
en:{
"Vive el Caribe Mexicano":"Experience the Mexican Caribbean",
"Descubre tours, excursiones y experiencias para disfrutar Cancún y la Riviera Maya. Encuentra tu próxima aventura y solicita tu cotización con atención personalizada.":"Discover tours, excursions and experiences in Cancún and the Riviera Maya. Find your next adventure and request a quote with personalized service.",
"Viajes internacionales":"International travel",
"Selecciona uno o varios destinos y categorías, y pulsa Buscar para ver las coincidencias.":"Select one or more destinations and categories, then tap Search to see matching experiences.",
"Selecciona una categoría para descubrir todos sus tours.":"Choose a category to explore its tours.",
"Encuentra tu próxima experiencia y solicita información por WhatsApp.":"Find your next experience and request information on WhatsApp.",
"Los precios, horarios y disponibilidad están sujetos a confirmación al momento de reservar. Las fotografías y descripciones definitivas se mostrarán conforme se incorporen los tours validados por nuestros proveedores.":"Prices, schedules and availability are subject to confirmation when booking. Final photos and descriptions will be added as tours are validated by our suppliers.",
"Catamarán / Tour":"Catamaran / Tour","Combinación con delfines":"Dolphin combo","Crucero con cena":"Dinner cruise","Día en Isla Mujeres":"Isla Mujeres day trip","Encuentro con animales":"Animal encounters","Nado con delfines":"Swim with dolphins","Parque acuático":"Water park"
},
fr:{
"Vive el Caribe Mexicano":"Vivez les Caraïbes mexicaines",
"Descubre tours, excursiones y experiencias para disfrutar Cancún y la Riviera Maya. Encuentra tu próxima aventura y solicita tu cotización con atención personalizada.":"Découvrez des excursions et des expériences à Cancún et sur la Riviera Maya. Trouvez votre prochaine aventure et demandez un devis avec un service personnalisé.",
"Viajes internacionales":"Voyages internationaux",
"Selecciona uno o varios destinos y categorías, y pulsa Buscar para ver las coincidencias.":"Sélectionnez une ou plusieurs destinations et catégories, puis appuyez sur Rechercher.",
"Selecciona una categoría para descubrir todos sus tours.":"Choisissez une catégorie pour découvrir toutes ses excursions.",
"Encuentra tu próxima experiencia y solicita información por WhatsApp.":"Trouvez votre prochaine expérience et demandez des informations sur WhatsApp.",
"Los precios, horarios y disponibilidad están sujetos a confirmación al momento de reservar. Las fotografías y descripciones definitivas se mostrarán conforme se incorporen los tours validados por nuestros proveedores.":"Les prix, horaires et disponibilités doivent être confirmés au moment de la réservation. Les photos et descriptions définitives seront ajoutées après validation par nos prestataires.",
"Catamarán / Tour":"Catamaran / Excursion","Combinación con delfines":"Forfait avec dauphins","Crucero con cena":"Croisière avec dîner","Día en Isla Mujeres":"Journée à Isla Mujeres","Encuentro con animales":"Rencontre avec les animaux","Nado con delfines":"Nager avec les dauphins","Parque acuático":"Parc aquatique"
},
pt:{
"Vive el Caribe Mexicano":"Viva o Caribe Mexicano",
"Descubre tours, excursiones y experiencias para disfrutar Cancún y la Riviera Maya. Encuentra tu próxima aventura y solicita tu cotización con atención personalizada.":"Descubra passeios e experiências para aproveitar Cancún e a Riviera Maya. Encontre sua próxima aventura e solicite um orçamento com atendimento personalizado.",
"Viajes internacionales":"Viagens internacionais",
"Selecciona uno o varios destinos y categorías, y pulsa Buscar para ver las coincidencias.":"Selecione um ou mais destinos e categorias e toque em Buscar para ver os resultados.",
"Selecciona una categoría para descubrir todos sus tours.":"Escolha uma categoria para conhecer todos os passeios.",
"Encuentra tu próxima experiencia y solicita información por WhatsApp.":"Encontre sua próxima experiência e peça informações pelo WhatsApp.",
"Los precios, horarios y disponibilidad están sujetos a confirmación al momento de reservar. Las fotografías y descripciones definitivas se mostrarán conforme se incorporen los tours validados por nuestros proveedores.":"Preços, horários e disponibilidade sujeitos à confirmação no momento da reserva. Fotos e descrições finais serão adicionadas conforme os passeios forem validados pelos fornecedores.",
"Catamarán / Tour":"Catamarã / Passeio","Combinación con delfines":"Combo com golfinhos","Crucero con cena":"Cruzeiro com jantar","Día en Isla Mujeres":"Dia em Isla Mujeres","Encuentro con animales":"Encontro com animais","Nado con delfines":"Nado com golfinhos","Parque acuático":"Parque aquático"
},
ru:{
"Vive el Caribe Mexicano":"Откройте для себя Мексиканские Карибы",
"Descubre tours, excursiones y experiencias para disfrutar Cancún y la Riviera Maya. Encuentra tu próxima aventura y solicita tu cotización con atención personalizada.":"Откройте экскурсии и впечатления в Канкуне и на Ривьере-Майя. Найдите своё следующее приключение и запросите индивидуальное предложение.",
"Viajes internacionales":"Международные поездки",
"Selecciona uno o varios destinos y categorías, y pulsa Buscar para ver las coincidencias.":"Выберите одно или несколько направлений и категорий, затем нажмите «Поиск».",
"Selecciona una categoría para descubrir todos sus tours.":"Выберите категорию, чтобы увидеть все экскурсии.",
"Encuentra tu próxima experiencia y solicita información por WhatsApp.":"Найдите своё следующее приключение и запросите информацию в WhatsApp.",
"Los precios, horarios y disponibilidad están sujetos a confirmación al momento de reservar. Las fotografías y descripciones definitivas se mostrarán conforme se incorporen los tours validados por nuestros proveedores.":"Цены, расписание и наличие подтверждаются при бронировании. Фотографии и описания будут добавляться после проверки туров поставщиками.",
"Catamarán / Tour":"Катамаран / экскурсия","Combinación con delfines":"Программа с дельфинами","Crucero con cena":"Круиз с ужином","Día en Isla Mujeres":"День на Исла-Мухерес","Encuentro con animales":"Встреча с животными","Nado con delfines":"Плавание с дельфинами","Parque acuático":"Аквапарк"
},
pl:{
"Vive el Caribe Mexicano":"Odkryj meksykańskie Karaiby",
"Descubre tours, excursiones y experiencias para disfrutar Cancún y la Riviera Maya. Encuentra tu próxima aventura y solicita tu cotización con atención personalizada.":"Poznaj wycieczki i atrakcje w Cancún oraz na Riwierze Majów. Znajdź kolejną przygodę i poproś o indywidualną wycenę.",
"Viajes internacionales":"Podróże międzynarodowe",
"Selecciona uno o varios destinos y categorías, y pulsa Buscar para ver las coincidencias.":"Wybierz jeden lub kilka kierunków i kategorii, a następnie kliknij Szukaj.",
"Selecciona una categoría para descubrir todos sus tours.":"Wybierz kategorię, aby zobaczyć wszystkie wycieczki.",
"Encuentra tu próxima experiencia y solicita información por WhatsApp.":"Znajdź kolejną atrakcję i poproś o informacje przez WhatsApp.",
"Los precios, horarios y disponibilidad están sujetos a confirmación al momento de reservar. Las fotografías y descripciones definitivas se mostrarán conforme se incorporen los tours validados por nuestros proveedores.":"Ceny, godziny i dostępność wymagają potwierdzenia podczas rezerwacji. Zdjęcia i opisy będą dodawane po zatwierdzeniu wycieczek przez dostawców.",
"Catamarán / Tour":"Katamaran / wycieczka","Combinación con delfines":"Pakiet z delfinami","Crucero con cena":"Rejs z kolacją","Día en Isla Mujeres":"Dzień na Isla Mujeres","Encuentro con animales":"Spotkanie ze zwierzętami","Nado con delfines":"Pływanie z delfinami","Parque acuático":"Park wodny"
},
ko:{
"Vive el Caribe Mexicano":"멕시코 카리브해를 경험하세요",
"Descubre tours, excursiones y experiencias para disfrutar Cancún y la Riviera Maya. Encuentra tu próxima aventura y solicita tu cotización con atención personalizada.":"칸쿤과 리비에라 마야에서 즐길 투어와 체험을 찾아보세요. 다음 모험을 선택하고 맞춤 견적을 요청하세요.",
"Viajes internacionales":"해외 여행",
"Selecciona uno o varios destinos y categorías, y pulsa Buscar para ver las coincidencias.":"여행지와 카테고리를 하나 이상 선택한 다음 검색을 누르세요.",
"Selecciona una categoría para descubrir todos sus tours.":"카테고리를 선택해 투어를 확인하세요.",
"Encuentra tu próxima experiencia y solicita información por WhatsApp.":"다음 체험을 찾고 WhatsApp으로 문의하세요.",
"Los precios, horarios y disponibilidad están sujetos a confirmación al momento de reservar. Las fotografías y descripciones definitivas se mostrarán conforme se incorporen los tours validados por nuestros proveedores.":"가격, 일정 및 예약 가능 여부는 예약 시 확인됩니다. 공급업체 검수가 완료된 투어부터 사진과 설명이 업데이트됩니다.",
"Catamarán / Tour":"카타마란 / 투어","Combinación con delfines":"돌고래 패키지","Crucero con cena":"디너 크루즈","Día en Isla Mujeres":"이슬라 무헤레스 당일 여행","Encuentro con animales":"동물 교감","Nado con delfines":"돌고래 수영","Parque acuático":"워터파크"
},
de:{
"Vive el Caribe Mexicano":"Erleben Sie die mexikanische Karibik",
"Descubre tours, excursiones y experiencias para disfrutar Cancún y la Riviera Maya. Encuentra tu próxima aventura y solicita tu cotización con atención personalizada.":"Entdecken Sie Touren und Erlebnisse in Cancún und an der Riviera Maya. Finden Sie Ihr nächstes Abenteuer und fordern Sie ein persönliches Angebot an.",
"Viajes internacionales":"Internationale Reisen",
"Selecciona uno o varios destinos y categorías, y pulsa Buscar para ver las coincidencias.":"Wählen Sie ein oder mehrere Reiseziele und Kategorien aus und klicken Sie auf Suchen.",
"Selecciona una categoría para descubrir todos sus tours.":"Wählen Sie eine Kategorie, um alle Ausflüge zu entdecken.",
"Encuentra tu próxima experiencia y solicita información por WhatsApp.":"Finden Sie Ihr nächstes Erlebnis und fragen Sie per WhatsApp nach.",
"Los precios, horarios y disponibilidad están sujetos a confirmación al momento de reservar. Las fotografías y descripciones definitivas se mostrarán conforme se incorporen los tours validados por nuestros proveedores.":"Preise, Zeiten und Verfügbarkeit werden bei der Buchung bestätigt. Endgültige Fotos und Beschreibungen werden ergänzt, sobald unsere Anbieter die Touren freigegeben haben.",
"Catamarán / Tour":"Katamaran / Tour","Combinación con delfines":"Delfin-Kombination","Crucero con cena":"Dinner-Kreuzfahrt","Día en Isla Mujeres":"Tagesausflug nach Isla Mujeres","Encuentro con animales":"Tierbegegnung","Nado con delfines":"Schwimmen mit Delfinen","Parque acuático":"Wasserpark"
}
};
const TOUR_PAGE={
pt:{
"NATURALEZA · AKUMAL · RIVIERA MAYA":"NATUREZA · AKUMAL · RIVIERA MAYA",
"Descubre un cenote maya, busca tortugas en Akumal y relájate frente al Caribe.":"Descubra um cenote maia, observe tartarugas em Akumal e relaxe diante do Caribe.",
"En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.":"Em um único passeio, aproveite um cenote de águas cristalinas, snorkel guiado em Akumal e um almoço à beira-mar. Transporte, guia e equipamento incluídos para você só se preocupar em aproveitar.",
"◷ 4½ horas aprox. + traslados":"◷ Aproximadamente 4h30 + traslados",
"📍 Salidas desde Cancún y Riviera Maya":"📍 Saídas de Cancún e da Riviera Maya",
"👨‍👩‍👧 Desde 6 años":"👨‍👩‍👧 A partir de 6 anos",
"total por adulto · aprox. $3,530 MXN":"total por adulto · aprox. $3.530 MXN",
"US$159 total por niño · aprox. $3,140 MXN":"US$159 no total por criança · aprox. $3.140 MXN",
"Adulto: US$179 total (US$169 + cuota US$10). Niño de 6 a 11 años: US$159 total (US$149 + cuota US$10). La cuota de US$10 por persona se entrega directamente al operador. Los importes en MXN son aproximados y pueden variar.":"Adulto: US$179 no total (US$169 + taxa de US$10). Criança de 6 a 11 anos: US$159 no total (US$149 + taxa de US$10). A taxa de US$10 por pessoa é paga diretamente ao operador. Os valores em MXN são aproximados e podem variar.",
"Transporte redondo incluido":"Transporte de ida e volta incluído",
"Guía bilingüe":"Guia bilíngue",
"Equipo de snorkel":"Equipamento de snorkel",
"Almuerzo incluido":"Almoço incluído",
"Disponible desde Cancún y Riviera Maya. El punto y horario de recogida se confirman según tu hotel.":"Disponível a partir de Cancún e da Riviera Maya. O local e o horário de busca são confirmados de acordo com seu hotel.",
"Una experiencia en tres momentos":"Uma experiência em três momentos",
"Del mundo subterráneo al azul del Caribe":"Do mundo subterrâneo ao azul do Caribe",
"Una experiencia de medio día que reúne tres favoritos de la Riviera Maya. Viaja con transporte incluido, disfruta las actividades con guía y termina con almuerzo en un beach club. La duración de las actividades es de aproximadamente 4½ horas, más traslados.":"Uma experiência de meio dia que reúne três atrações favoritas da Riviera Maya. Viaje com transporte incluído, aproveite as atividades com guia e termine com um almoço em um beach club. As atividades duram aproximadamente 4h30, além dos traslados.",
"Tu aventura desde US$179 por adulto · aprox. $3,530 MXN":"Sua aventura a partir de US$179 por adulto · aprox. $3.530 MXN",
"Niños de 6 a 11 años: US$159 total · aprox. $3,140 MXN. Adulto: US$179 total (US$169 + cuota US$10). Niño: US$159 total (US$149 + cuota US$10). La cuota se entrega directamente al operador.":"Crianças de 6 a 11 anos: US$159 no total · aprox. $3.140 MXN. Adulto: US$179 no total (US$169 + taxa de US$10). Criança: US$159 no total (US$149 + taxa de US$10). A taxa é paga diretamente ao operador.",
"Así se vive":"Como é a experiência",
"Tres paradas, tres formas de disfrutar la Riviera Maya":"Três paradas, três maneiras de aproveitar a Riviera Maya",
"01 · CENOTE MAYA":"01 · CENOTE MAIA",
"Sumérgete en aguas cristalinas":"Mergulhe em águas cristalinas",
"Disfruta un refrescante baño en un cenote y contempla las formaciones naturales que hacen únicos estos espacios de la península.":"Aproveite um banho refrescante em um cenote e admire as formações naturais que tornam esses lugares da península únicos.",
"02 · AKUMAL":"02 · AKUMAL",
"Observa tortugas en su hábitat":"Observe tartarugas em seu habitat",
"Practica snorkel en la bahía de Akumal para observar tortugas y peces con guía y siguiendo las indicaciones de conservación.":"Pratique snorkel na baía de Akumal para observar tartarugas e peixes com um guia, seguindo as orientações de conservação.",
"03 · BEACH CLUB":"03 · BEACH CLUB",
"Termina el día frente al mar":"Termine o dia de frente para o mar",
"Disfruta un almuerzo en el beach club y regálate un momento para descansar, mirar el Caribe y recargar energía.":"Aproveite um almoço no beach club e reserve um momento para descansar, contemplar o Caribe e renovar as energias.",
"Tu experiencia incluye":"O que sua experiência inclui",
"Todo lo esencial para disfrutar el recorrido":"Tudo o que você precisa para aproveitar o passeio",
"Incluido en la experiencia":"Incluído na experiência",
"Transporte redondo desde hoteles o puntos seleccionados, sujeto a confirmación.":"Transporte de ida e volta de hotéis ou pontos selecionados, sujeito a confirmação.",
"Guía turístico bilingüe.":"Guia turístico bilíngue.",
"Acceso al cenote y a las actividades indicadas.":"Acesso ao cenote e às atividades mencionadas.",
"Snorkel, visor y chaleco salvavidas.":"Equipamento de snorkel, máscara e colete salva-vidas.",
"Snack y agua durante el recorrido.":"Lanche e água durante o passeio.",
"Almuerzo en el beach club.":"Almoço no beach club.",
"Precio total y zona de operación":"Preço total e área de operação",
"Adulto:":"Adulto:",
"Niño de 6 a 11 años:":"Criança de 6 a 11 anos:",
"La cuota de US$10 por persona se paga directamente al proveedor.":"A taxa de US$10 por pessoa é paga diretamente ao fornecedor.",
"Zona de salida:":"Área de saída:",
"El punto y horario de recogida se confirman según tu hotel.":"O local e o horário de busca são confirmados de acordo com seu hotel.",
"Incluido / No incluido":"Incluído / Não incluído",
"Incluye:":"Inclui:",
"No incluye:":"Não inclui:",
"Bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"Bebidas adicionais (inclusive alcoólicas), fotos, gorjetas ou compras pessoais.",
"Duración de actividades: aproximadamente 4½ horas, más traslados. Edad mínima: 6 años. Altura mínima: 120 cm.":"Duração das atividades: aproximadamente 4h30, além dos traslados. Idade mínima: 6 anos. Altura mínima: 120 cm.",
"Importante:":"Importante:",
"los importes en MXN son aproximados y pueden variar con el tipo de cambio y el método de pago. La tarifa se reconfirma antes de reservar. La cuota de US$10 está contemplada en el total, pero se entrega directamente al proveedor. Los avistamientos de fauna silvestre no pueden garantizarse; las tortugas deben observarse sin tocarlas ni perseguirlas.":"Os valores em MXN são aproximados e podem variar conforme a taxa de câmbio e a forma de pagamento. O preço é reconfirmado antes da reserva. A taxa de US$10 está incluída no total, mas é paga diretamente ao fornecedor. Não é possível garantir avistamentos de animais silvestres; observe as tartarugas sem tocá-las ou persegui-las.",
"Política de cambios y cancelación:":"Política de alterações e cancelamento:",
"las condiciones de modificación, cancelación y reembolso dependen del operador. Antes de realizar cualquier pago, solicita y confirma por escrito la política aplicable a tu fecha de reserva.":"As condições de alteração, cancelamento e reembolso dependem do operador. Antes de efetuar qualquer pagamento, solicite e confirme por escrito a política aplicável à data da sua reserva.",
"¿Es para ti?":"É para você?",
"Una aventura para disfrutar el agua y la naturaleza":"Uma aventura para aproveitar a água e a natureza",
"Te va a encantar si…":"Você vai adorar se…",
"Te gusta nadar, descubrir paisajes naturales, practicar snorkel y combinar aventura con un rato de descanso en la playa. Es una opción para familias con niñas y niños que cumplan los requisitos de edad y altura.":"Você gosta de nadar, descobrir paisagens naturais, praticar snorkel e combinar aventura com momentos de descanso na praia. É uma opção para famílias com crianças que atendam aos requisitos de idade e altura.",
"Ten en cuenta si…":"Atenção se…",
"Hay caminatas, escaleras y actividades acuáticas. No es la mejor opción para personas con movilidad reducida o que no se sientan cómodas en el agua. Consulta las condiciones de salud y seguridad con el operador antes de reservar.":"Há caminhadas, escadas e atividades aquáticas. Não é a melhor opção para pessoas com mobilidade reduzida ou que não se sintam à vontade na água. Consulte as condições de saúde e segurança com o operador antes de reservar.",
"Lo que necesitas saber":"O que você precisa saber",
"¿Cuánto dura el tour?":"Quanto tempo dura o passeio?",
"Las actividades duran aproximadamente 4½ horas. El tiempo total aumenta con el traslado desde y hacia tu hotel.":"As atividades duram aproximadamente 4h30. O tempo total aumenta devido ao transporte de ida e volta do hotel.",
"¿Desde dónde sale y a qué hora?":"De onde sai e em que horário?",
"El operador ofrece salidas desde Cancún y Riviera Maya. La hora y el punto exactos de recogida, así como el regreso estimado, se confirman según la ubicación de tu hotel y la fecha. No publicamos un horario fijo porque el operador no especifica uno para todos los hoteles.":"O operador oferece saídas de Cancún e da Riviera Maya. O horário e o local exatos de busca, assim como o horário estimado de retorno, são confirmados de acordo com a localização do hotel e a data. Não publicamos um horário fixo porque o operador não define um único horário para todos os hotéis.",
"¿Tengo que saber nadar?":"Preciso saber nadar?",
"Es una experiencia acuática y se recomienda sentirse cómodo en el agua. El chaleco salvavidas es obligatorio durante las actividades de snorkel, de acuerdo con las indicaciones del operador.":"É uma experiência aquática e recomenda-se sentir-se confortável na água. O uso do colete salva-vidas é obrigatório durante as atividades de snorkel, conforme as orientações do operador.",
"¿Se puede garantizar que veremos tortugas?":"É garantido que veremos tartarugas?",
"No. Son animales silvestres y los avistamientos no se pueden garantizar. La actividad debe realizarse respetando las indicaciones del guía y sin tocar, alimentar ni perseguir a las tortugas.":"Não. São animais silvestres e os avistamentos não podem ser garantidos. A atividade deve respeitar as orientações do guia, sem tocar, alimentar ou perseguir as tartarugas.",
"¿Cuál es el precio total?":"Qual é o preço total?",
"El precio es US$179 total por adulto (US$169 + cuota US$10) y US$159 total por niño de 6 a 11 años (US$149 + cuota US$10). La cuota de US$10 se entrega directamente al proveedor. En pesos equivale aproximadamente a $3,530 y $3,140 MXN, respectivamente, al tipo de cambio de referencia del 7 de diciembre de 2026. Confirma el importe vigente antes de reservar.":"O preço total é US$179 por adulto (US$169 + taxa de US$10) e US$159 por criança de 6 a 11 anos (US$149 + taxa de US$10). A taxa de US$10 é paga diretamente ao fornecedor. Em pesos mexicanos, equivale aproximadamente a $3.530 e $3.140 MXN, respectivamente, pela taxa de câmbio de referência de 7 de dezembro de 2026. Confirme o valor vigente antes de reservar.",
"¿Qué debo llevar?":"O que devo levar?",
"Traje de baño, toalla, cambio de ropa, sombrero o gorra, lentes de sol, ropa de protección solar, zapatos para agua y dinero extra para gastos personales.":"Roupa de banho, toalha, troca de roupa, chapéu ou boné, óculos de sol, roupas com proteção solar, sapatos aquáticos e dinheiro extra para despesas pessoais.",
"¿Cuál es la política de cambios o cancelación?":"Qual é a política de alterações ou cancelamento?",
"Las condiciones de modificación, cancelación y reembolso dependen del operador. Solicita y confirma por escrito la política específica antes de realizar cualquier pago.":"As condições de alteração, cancelamento e reembolso dependem do operador. Solicite e confirme por escrito a política específica antes de efetuar qualquer pagamento.",
"TU PRÓXIMA EXPERIENCIA COMIENZA AQUÍ":"SUA PRÓXIMA EXPERIÊNCIA COMEÇA AQUI",
"¿Listo para vivir cenote, tortugas y playa?":"Pronto para conhecer cenote, tartarugas e praia?",
"US$179 total por adulto · US$159 total por niño de 6 a 11 años. Envíanos tu fecha, hotel y número de viajeros: te confirmamos disponibilidad y recogida.":"US$179 no total por adulto · US$159 no total por criança de 6 a 11 anos. Envie sua data, hotel e número de viajantes: confirmaremos a disponibilidade e o local de busca.",
"Cotizar · US$179":"Solicitar orçamento · US$179",
ru: Object.fromEntries([["NATURALEZA · AKUMAL · RIVIERA MAYA","ПРИРОДА · АКУМАЛЬ · РИВЬЕРА-МАЙЯ"],["Descubre un cenote maya, busca tortugas en Akumal y relájate frente al Caribe.","Откройте для себя сенот майя, понаблюдайте за черепахами в Акумале и отдохните у Карибского моря."],["En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.","За одну поездку посетите сенот с кристально чистой водой, займитесь снорклингом с гидом в Акумале и пообедайте у моря. Трансфер, гид и снаряжение включены — вам остаётся только наслаждаться отдыхом."],["◷ 4½ horas aprox. + traslados","◷ Около 4,5 часов + трансфер"],["📍 Salidas desde Cancún y Riviera Maya","📍 Выезд из Канкуна и Ривьеры-Майя"],["👨‍👩‍👧 Desde 6 años","👨‍👩‍👧 От 6 лет"],["total por adulto · aprox. $3,530 MXN","итого за взрослого · около $3 530 MXN"],["US$159 total por niño · aprox. $3,140 MXN","US$159 за ребёнка · около $3 140 MXN"],["Transporte redondo incluido","Трансфер туда и обратно включён"],["Guía bilingüe","Двуязычный гид"],["Equipo de snorkel","Снаряжение для снорклинга"],["Almuerzo incluido","Обед включён"],["Una experiencia en tres momentos","Три впечатления в одном путешествии"],["Del mundo subterráneo al azul del Caribe","От подземного мира к лазури Карибского моря"],["Así se vive","Как проходит экскурсия"],["Tres paradas, tres formas de disfrutar la Riviera Maya","Три остановки — три способа открыть для себя Ривьеру-Майя"],["01 · CENOTE MAYA","01 · СЕНОТ МАЙЯ"],["Sumérgete en aguas cristalinas","Погрузитесь в кристально чистую воду"],["Disfruta un refrescante baño en un cenote y contempla las formaciones naturales que hacen únicos estos espacios de la península.","Освежитесь в сеноте и полюбуйтесь природными образованиями, которые делают эти места полуострова уникальными."],["02 · AKUMAL","02 · АКУМАЛЬ"],["Observa tortugas en su hábitat","Наблюдайте за черепахами в их естественной среде"],["Practica snorkel en la bahía de Akumal para observar tortugas y peces con guía y siguiendo las indicaciones de conservación.","Займитесь снорклингом в бухте Акумаль, чтобы увидеть черепах и рыб вместе с гидом, соблюдая правила охраны природы."],["03 · BEACH CLUB","03 · ПЛЯЖНЫЙ КЛУБ"],["Termina el día frente al mar","Завершите день у моря"],["Disfruta un almuerzo en el beach club y regálate un momento para descansar, mirar el Caribe y recargar energía.","Пообедайте в пляжном клубе, отдохните, полюбуйтесь Карибским морем и восстановите силы."],["Tu experiencia incluye","Что включено в экскурсию"],["Todo lo esencial para disfrutar el recorrido","Всё необходимое для комфортной поездки"],["Incluido en la experiencia","Включено в экскурсию"],["Precio total y zona de operación","Полная стоимость и район обслуживания"],["Adulto:","Взрослый:"],["Niño de 6 a 11 años:","Ребёнок от 6 до 11 лет:"],["Zona de salida:","Район отправления:"],["Incluido / No incluido","Включено / Не включено"],["Incluye:","Включено:"],["No incluye:","Не включено:"],["Importante:","Важно:"],["¿Es para ti?","Подойдёт ли это вам?"],["Una aventura para disfrutar el agua y la naturaleza","Приключение для любителей воды и природы"],["Te va a encantar si…","Вам понравится, если…"],["Ten en cuenta si…","Обратите внимание:"],["Lo que necesitas saber","Что важно знать"],["¿Cuánto dura el tour?","Сколько длится экскурсия?"],["¿Desde dónde sale y a qué hora?","Откуда и во сколько отправление?"],["¿Tengo que saber nadar?","Нужно ли уметь плавать?"],["¿Se puede garantizar que veremos tortugas?","Можно ли гарантировать встречу с черепахами?"],["¿Cuál es el precio total?","Какова полная стоимость?"],["¿Qué debo llevar?","Что взять с собой?"],["¿Cuál es la política de cambios o cancelación?","Каковы условия изменения или отмены бронирования?"],["TU PRÓXIMA EXPERIENCIA COMIENZA AQUÍ","ВАШЕ СЛЕДУЮЩЕЕ ПРИКЛЮЧЕНИЕ НАЧИНАЕТСЯ ЗДЕСЬ"],["¿Listo para vivir cenote, tortugas y playa?","Готовы открыть для себя сенот, черепах и пляж?"],["Cotizar · US$179","Узнать цену · US$179"]]),
ko: Object.fromEntries([["NATURALEZA · AKUMAL · RIVIERA MAYA","자연 · 아쿠말 · 리비에라 마야"],["Descubre un cenote maya, busca tortugas en Akumal y relájate frente al Caribe.","마야 세노테를 탐험하고 아쿠말에서 바다거북을 만나며 카리브해를 바라보며 휴식하세요."],["En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.","하루 일정으로 맑은 물의 세노테, 아쿠말 가이드 스노클링, 바닷가 점심을 모두 즐겨보세요. 교통편, 가이드, 장비가 포함되어 있어 편안하게 즐기기만 하면 됩니다."],["◷ 4½ horas aprox. + traslados","◷ 약 4시간 30분 + 이동 시간"],["📍 Salidas desde Cancún y Riviera Maya","📍 칸쿤 및 리비에라 마야 출발"],["👨‍👩‍👧 Desde 6 años","👨‍👩‍👧 만 6세 이상"],["total por adulto · aprox. $3,530 MXN","성인 1인 총액 · 약 $3,530 MXN"],["US$159 total por niño · aprox. $3,140 MXN","어린이 총액 US$159 · 약 $3,140 MXN"],["Transporte redondo incluido","왕복 교통편 포함"],["Guía bilingüe","이중 언어 가이드"],["Equipo de snorkel","스노클링 장비"],["Almuerzo incluido","점심 식사 포함"],["Una experiencia en tres momentos","세 가지 즐거움을 한 번에"],["Del mundo subterráneo al azul del Caribe","지하의 신비에서 카리브해의 푸른 바다까지"],["Así se vive","체험 안내"],["Tres paradas, tres formas de disfrutar la Riviera Maya","세 곳에서 만나는 리비에라 마야의 세 가지 매력"],["01 · CENOTE MAYA","01 · 마야 세노테"],["Sumérgete en aguas cristalinas","맑고 투명한 물속으로 들어가 보세요"],["Disfruta un refrescante baño en un cenote y contempla las formaciones naturales que hacen únicos estos espacios de la península.","세노테에서 시원하게 수영하고 유카탄반도의 특별한 자연 지형을 감상하세요."],["02 · AKUMAL","02 · 아쿠말"],["Observa tortugas en su hábitat","자연 서식지에서 바다거북 관찰하기"],["Practica snorkel en la bahía de Akumal para observar tortugas y peces con guía y siguiendo las indicaciones de conservación.","가이드와 함께 아쿠말 만에서 스노클링을 즐기며 자연 보호 지침을 지켜 바다거북과 물고기를 관찰하세요."],["03 · BEACH CLUB","03 · 비치 클럽"],["Termina el día frente al mar","바다를 바라보며 하루 마무리하기"],["Disfruta un almuerzo en el beach club y regálate un momento para descansar, mirar el Caribe y recargar energía.","비치 클럽에서 점심을 즐기고 카리브해를 바라보며 휴식과 재충전의 시간을 가져보세요."],["Tu experiencia incluye","포함 사항"],["Todo lo esencial para disfrutar el recorrido","여행을 즐기는 데 필요한 모든 것"],["Incluido en la experiencia","체험에 포함된 항목"],["Precio total y zona de operación","총 요금 및 운영 지역"],["Adulto:","성인:"],["Niño de 6 a 11 años:","만 6~11세 어린이:"],["Zona de salida:","출발 지역:"],["Incluido / No incluido","포함 / 불포함"],["Incluye:","포함:"],["No incluye:","불포함:"],["Importante:","중요 안내:"],["¿Es para ti?","이런 분께 추천합니다"],["Una aventura para disfrutar el agua y la naturaleza","물과 자연을 즐기는 모험"],["Te va a encantar si…","다음과 같은 분께 추천해요…"],["Ten en cuenta si…","다음 사항을 확인하세요…"],["Lo que necesitas saber","꼭 알아두세요"],["¿Cuánto dura el tour?","투어는 얼마나 걸리나요?"],["¿Desde dónde sale y a qué hora?","어디에서 몇 시에 출발하나요?"],["¿Tengo que saber nadar?","수영을 할 줄 알아야 하나요?"],["¿Se puede garantizar que veremos tortugas?","바다거북을 반드시 볼 수 있나요?"],["¿Cuál es el precio total?","총 요금은 얼마인가요?"],["¿Qué debo llevar?","무엇을 준비해야 하나요?"],["¿Cuál es la política de cambios o cancelación?","변경 및 취소 정책은 어떻게 되나요?"],["TU PRÓXIMA EXPERIENCIA COMIENZA AQUÍ","다음 여행의 시작"],["¿Listo para vivir cenote, tortugas y playa?","세노테와 바다거북, 해변을 만날 준비가 되셨나요?"],["Cotizar · US$179","견적 문의 · US$179"]]),
pl: Object.fromEntries([["NATURALEZA · AKUMAL · RIVIERA MAYA","NATURA · AKUMAL · RIWIERA MAJÓW"],["Descubre un cenote maya, busca tortugas en Akumal y relájate frente al Caribe.","Odkryj majański cenote, obserwuj żółwie w Akumal i odpocznij nad Morzem Karaibskim."],["En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.","Podczas jednej wycieczki odkryjesz krystaliczny cenote, weźmiesz udział w snorkelingu z przewodnikiem w Akumal i zjesz lunch nad morzem. Transport, przewodnik i sprzęt są w cenie — Ty po prostu ciesz się chwilą."],["◷ 4½ horas aprox. + traslados","◷ Około 4,5 godziny + transfer"],["📍 Salidas desde Cancún y Riviera Maya","📍 Wyjazdy z Cancún i Riwiery Majów"],["👨‍👩‍👧 Desde 6 años","👨‍👩‍👧 Od 6 lat"],["total por adulto · aprox. $3,530 MXN","łącznie za osobę dorosłą · ok. 3 530 MXN"],["US$159 total por niño · aprox. $3,140 MXN","łącznie za dziecko US$159 · ok. 3 140 MXN"],["Transporte redondo incluido","Transport w obie strony w cenie"],["Guía bilingüe","Przewodnik dwujęzyczny"],["Equipo de snorkel","Sprzęt do snorkelingu"],["Almuerzo incluido","Lunch w cenie"],["Una experiencia en tres momentos","Trzy atrakcje podczas jednej wycieczki"],["Del mundo subterráneo al azul del Caribe","Od podziemnego świata po błękit Karaibów"],["Así se vive","Jak wygląda wycieczka"],["Tres paradas, tres formas de disfrutar la Riviera Maya","Trzy przystanki i trzy sposoby na odkrywanie Riwiery Majów"],["01 · CENOTE MAYA","01 · MAJAŃSKI CENOTE"],["Sumérgete en aguas cristalinas","Zanurz się w krystalicznie czystej wodzie"],["Disfruta un refrescante baño en un cenote y contempla las formaciones naturales que hacen únicos estos espacios de la península.","Ochłodź się w cenote i podziwiaj naturalne formacje, które czynią te miejsca na półwyspie wyjątkowymi."],["02 · AKUMAL","02 · AKUMAL"],["Observa tortugas en su hábitat","Obserwuj żółwie w ich naturalnym środowisku"],["Practica snorkel en la bahía de Akumal para observar tortugas y peces con guía y siguiendo las indicaciones de conservación.","Snorkeling w zatoce Akumal pozwoli Ci obserwować żółwie i ryby z przewodnikiem, zgodnie z zasadami ochrony przyrody."],["03 · BEACH CLUB","03 · KLUB PLAŻOWY"],["Termina el día frente al mar","Zakończ dzień nad morzem"],["Disfruta un almuerzo en el beach club y regálate un momento para descansar, mirar el Caribe y recargar energía.","Zjedz lunch w klubie plażowym, odpocznij, podziwiaj Karaiby i nabierz nowych sił."],["Tu experiencia incluye","Co obejmuje wycieczka"],["Todo lo esencial para disfrutar el recorrido","Wszystko, czego potrzebujesz, aby cieszyć się wycieczką"],["Incluido en la experiencia","W cenie wycieczki"],["Precio total y zona de operación","Cena całkowita i obszar obsługi"],["Adulto:","Osoba dorosła:"],["Niño de 6 a 11 años:","Dziecko w wieku 6–11 lat:"],["Zona de salida:","Miejsce wyjazdu:"],["Incluido / No incluido","W cenie / Poza ceną"],["Incluye:","W cenie:"],["No incluye:","Poza ceną:"],["Importante:","Ważne:"],["¿Es para ti?","Czy to wycieczka dla Ciebie?"],["Una aventura para disfrutar el agua y la naturaleza","Przygoda dla miłośników wody i natury"],["Te va a encantar si…","Pokochasz tę wycieczkę, jeśli…"],["Ten en cuenta si…","Warto wiedzieć:"],["Lo que necesitas saber","Wszystko, co warto wiedzieć"],["¿Cuánto dura el tour?","Jak długo trwa wycieczka?"],["¿Desde dónde sale y a qué hora?","Skąd i o której godzinie jest wyjazd?"],["¿Tengo que saber nadar?","Czy muszę umieć pływać?"],["¿Se puede garantizar que veremos tortugas?","Czy można zagwarantować, że zobaczymy żółwie?"],["¿Cuál es el precio total?","Jaka jest cena całkowita?"],["¿Qué debo llevar?","Co należy zabrać?"],["¿Cuál es la política de cambios o cancelación?","Jakie są zasady zmian i anulowania rezerwacji?"],["TU PRÓXIMA EXPERIENCIA COMIENZA AQUÍ","TWOJA NASTĘPNA PRZYGODA ZACZYNA SIĘ TUTAJ"],["¿Listo para vivir cenote, tortugas y playa?","Gotowy na cenote, żółwie i plażę?"],["Cotizar · US$179","Zapytaj o cenę · US$179"]])
},
en: Object.fromEntries([["NATURALEZA · AKUMAL · RIVIERA MAYA","NATURE · AKUMAL · RIVIERA MAYA"],["Descubre un cenote maya, busca tortugas en Akumal y relájate frente al Caribe.","Discover a Mayan cenote, spot turtles in Akumal and relax by the Caribbean Sea."],["En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.","Enjoy a crystal-clear cenote, guided snorkeling in Akumal and lunch by the sea in one outing. Transportation, a guide and equipment are included, so all you have to do is enjoy."],["◷ 4½ horas aprox. + traslados","◷ Approx. 4.5 hours + transfers"],["📍 Salidas desde Cancún y Riviera Maya","📍 Departures from Cancún and the Riviera Maya"],["👨‍👩‍👧 Desde 6 años","👨‍👩‍👧 Ages 6 and up"]]),
fr: Object.fromEntries([["NATURALEZA · AKUMAL · RIVIERA MAYA","NATURE · AKUMAL · RIVIERA MAYA"],["Descubre un cenote maya, busca tortugas en Akumal y relájate frente al Caribe.","Découvrez un cénote maya, observez les tortues à Akumal et détendez-vous face à la mer des Caraïbes."],["En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.","En une seule excursion, découvrez un cénote aux eaux cristallines, faites du snorkeling accompagné à Akumal et profitez d’un déjeuner en bord de mer. Transport, guide et équipement inclus : vous n’avez plus qu’à profiter."],["◷ 4½ horas aprox. + traslados","◷ Environ 4 h 30 + transferts"],["📍 Salidas desde Cancún y Riviera Maya","📍 Départs de Cancún et de la Riviera Maya"],["👨‍👩‍👧 Desde 6 años","👨‍👩‍👧 À partir de 6 ans"]])
};

// Complete hero translations for every supported language.
const HERO_TRANSLATIONS={"en":{"NATURALEZA · AKUMAL · RIVIERA MAYA":"NATURE · AKUMAL · RIVIERA MAYA","Descubre un cenote maya, busca tortugas en Akumal y relájate frente al Caribe.":"Discover a Mayan cenote, look for turtles in Akumal and relax by the Caribbean Sea.","En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.":"Enjoy a crystal-clear cenote, guided snorkeling in Akumal and lunch by the sea in one outing. Transport, guide and equipment are included, so all you have to do is enjoy.","◷ 4½ horas aprox. + traslados":"◷ Approx. 4½ hours + transfers","📍 Salidas desde Cancún y Riviera Maya":"📍 Departures from Cancún and the Riviera Maya","👨‍👩‍👧 Desde 6 años":"👨‍👩‍👧 Ages 6 and up"},"fr":{"NATURALEZA · AKUMAL · RIVIERA MAYA":"NATURE · AKUMAL · RIVIERA MAYA","Descubre un cenote maya, busca tortugas en Akumal y relájate frente al Caribe.":"Découvrez un cénote maya, observez les tortues à Akumal et détendez-vous face aux Caraïbes.","En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.":"Lors d’une seule excursion, profitez d’un cénote aux eaux cristallines, d’une sortie snorkeling guidée à Akumal et d’un déjeuner en bord de mer. Transport, guide et équipement inclus : vous n’avez plus qu’à profiter.","◷ 4½ horas aprox. + traslados":"◷ Environ 4 h 30 + transferts","📍 Salidas desde Cancún y Riviera Maya":"📍 Départs de Cancún et de la Riviera Maya","👨‍👩‍👧 Desde 6 años":"👨‍👩‍👧 À partir de 6 ans"},"pt":{"NATURALEZA · AKUMAL · RIVIERA MAYA":"NATUREZA · AKUMAL · RIVIERA MAYA","Descubre un cenote maya, busca tortugas en Akumal y relájate frente al Caribe.":"Descubra um cenote maia, observe tartarugas em Akumal e relaxe diante do Caribe.","En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.":"Em um único passeio, aproveite um cenote de águas cristalinas, snorkel guiado em Akumal e um almoço à beira-mar. Transporte, guia e equipamento incluídos para você só se preocupar em aproveitar.","◷ 4½ horas aprox. + traslados":"◷ Aproximadamente 4h30 + traslados","📍 Salidas desde Cancún y Riviera Maya":"📍 Saídas de Cancún e da Riviera Maya","👨‍👩‍👧 Desde 6 años":"👨‍👩‍👧 A partir de 6 anos"},"ru":{"NATURALEZA · AKUMAL · RIVIERA MAYA":"ПРИРОДА · АКУМАЛЬ · РИВЬЕРА-МАЙЯ","Descubre un cenote maya, busca tortugas en Akumal y relájate frente al Caribe.":"Откройте для себя сенот майя, понаблюдайте за черепахами в Акумале и отдохните у Карибского моря.","En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.":"За одну поездку вы посетите сенот с кристально чистой водой, отправитесь на сноркелинг с гидом в Акумале и пообедаете у моря. Трансфер, гид и оборудование включены — вам останется только наслаждаться отдыхом.","◷ 4½ horas aprox. + traslados":"◷ Около 4,5 часа + трансфер","📍 Salidas desde Cancún y Riviera Maya":"📍 Выезд из Канкуна и Ривьеры-Майя","👨‍👩‍👧 Desde 6 años":"👨‍👩‍👧 От 6 лет"},"pl":{"NATURALEZA · AKUMAL · RIVIERA MAYA":"NATURA · AKUMAL · RIVIERA MAYA","Descubre un cenote maya, busca tortugas en Akumal y relájate frente al Caribe.":"Odkryj majański cenote, zobacz żółwie w Akumal i odpocznij nad Morzem Karaibskim.","En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.":"Podczas jednej wycieczki odkryjesz cenote z krystalicznie czystą wodą, weźmiesz udział w snorkelingu z przewodnikiem w Akumal i zjesz lunch nad morzem. Transport, przewodnik i sprzęt są w cenie — Ty po prostu ciesz się chwilą.","◷ 4½ horas aprox. + traslados":"◷ Około 4,5 godz. + transfer","📍 Salidas desde Cancún y Riviera Maya":"📍 Wyjazdy z Cancún i Riviera Maya","👨‍👩‍👧 Desde 6 años":"👨‍👩‍👧 Od 6 lat"},"ko":{"NATURALEZA · AKUMAL · RIVIERA MAYA":"자연 · 아쿠말 · 리비에라 마야","Descubre un cenote maya, busca tortugas en Akumal y relájate frente al Caribe.":"마야 세노테를 탐험하고 아쿠말에서 바다거북을 만나며 카리브해를 바라보며 휴식하세요.","En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.":"하루 일정으로 맑고 투명한 세노테를 방문하고, 아쿠말에서 가이드와 함께 스노클링을 즐긴 뒤 바닷가에서 점심을 맛보세요. 교통편, 가이드와 장비가 포함되어 있어 편안하게 즐기기만 하면 됩니다.","◷ 4½ horas aprox. + traslados":"◷ 약 4시간 30분 + 이동 시간","📍 Salidas desde Cancún y Riviera Maya":"📍 칸쿤 및 리비에라 마야 출발","👨‍👩‍👧 Desde 6 años":"👨‍👩‍👧 만 6세 이상"},"de":{"NATURALEZA · AKUMAL · RIVIERA MAYA":"NATUR · AKUMAL · RIVIERA MAYA","Descubre un cenote maya, busca tortugas en Akumal y relájate frente al Caribe.":"Entdecken Sie eine Maya-Cenote, beobachten Sie Schildkröten in Akumal und entspannen Sie am Karibischen Meer.","En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.":"Erleben Sie bei einem Ausflug eine Cenote mit kristallklarem Wasser, geführtes Schnorcheln in Akumal und ein Mittagessen am Meer. Transport, Guide und Ausrüstung sind inklusive – Sie müssen nur noch genießen.","◷ 4½ horas aprox. + traslados":"◷ Ca. 4,5 Stunden + Transfers","📍 Salidas desde Cancún y Riviera Maya":"📍 Abfahrt ab Cancún und Riviera Maya","👨‍👩‍👧 Desde 6 años":"👨‍👩‍👧 Ab 6 Jahren"}};
Object.assign(HERO_TRANSLATIONS.en,{
  "Una experiencia para recordar":"An experience to remember",
  "Sumérgete en un asombroso cenote maya":"Immerse yourself in an amazing Mayan cenote",
  "Sumérgete en unas asombrosas cenote maya":"Immerse yourself in an amazing Mayan cenote",
  "Imagina tu próximo día en el Caribe":"Imagine your next day in the Caribbean",
  "4 horas y media":"4.5 hours",
  "4 horas y media de actividades":"4.5 hours of activities",
  "4½ horas":"4.5 hours",
  "4½ horas de actividades":"4.5 hours of activities",
  "Duración de actividades: aproximadamente 4½ horas, más traslados.":"Activity duration: approximately 4.5 hours, plus transfers.",
  "Edad mínima: 6 años":"Minimum age: 6 years",
  "Altura mínima: 120 cm":"Minimum height: 120 cm",
  "US$179 total":"US$179 total",
  "Adulto: US$179":"Adult: US$179",
  "Adulto: US$179 total":"Adult: US$179 total",
  "Niño de 6 a 11 años: US$159 total":"Child (ages 6–11): US$159 total",
  "US$159 total por niño":"US$159 total per child",
  "Precio total por adulto":"Total price per adult",
  "precio total por adulto":"total price per adult",
  "horas de actividades":"hours of activities",
  "Salidas desde Cancún y Riviera Maya":"Departures from Cancún and the Riviera Maya",
  "Desde 6 años":"Ages 6 and up"
});
for(const [language,translations] of Object.entries(HERO_TRANSLATIONS)){TOUR_PAGE[language]=Object.assign(TOUR_PAGE[language]||{},translations);}

// Completa los textos principales de la landing en inglés y francés.
const AKUMAL_EN={
"Del mundo subterráneo al azul del Caribe":"From the underground world to the blue Caribbean",
"Una experiencia en tres momentos":"Three experiences in one outing",
"Así se vive":"The experience",
"Tres paradas, tres formas de disfrutar la Riviera Maya":"Three stops, three ways to enjoy the Riviera Maya",
"01 · CENOTE MAYA":"01 · MAYAN CENOTE",
"Sumérgete en aguas cristalinas":"Dive into crystal-clear waters",
"Disfruta un refrescante baño en un cenote y contempla las formaciones naturales que hacen únicos estos espacios de la península.":"Enjoy a refreshing swim in a cenote and admire the natural formations that make these places unique.",
"02 · AKUMAL":"02 · AKUMAL",
"Observa tortugas en su hábitat":"See turtles in their natural habitat",
"Practica snorkel en la bahía de Akumal para observar tortugas y peces con guía y siguiendo las indicaciones de conservación.":"Go snorkeling in Akumal Bay to observe turtles and fish with a guide, following conservation guidelines.",
"03 · BEACH CLUB":"03 · BEACH CLUB",
"Termina el día frente al mar":"End the day by the sea",
"Disfruta un almuerzo en el beach club y regálate un momento para descansar, mirar el Caribe y recargar energía.":"Enjoy lunch at the beach club and take time to relax, admire the Caribbean and recharge.",
"Tu experiencia incluye":"Your experience includes",
"Todo lo esencial para disfrutar el recorrido":"Everything you need to enjoy the experience",
"Incluido en la experiencia":"Included in the experience",
"Precio total y zona de operación":"Total price and service area",
"Zona de salida:":"Departure area:",
"Incluido / No incluido":"Included / Not included",
"Incluye:":"Included:",
"No incluye:":"Not included:",
"Importante:":"Important:",
"¿Es para ti?":"Is this experience right for you?",
"Una aventura para disfrutar el agua y la naturaleza":"An adventure for lovers of water and nature",
"Te va a encantar si…":"You'll love it if…",
"Ten en cuenta si…":"Please note",
"Lo que necesitas saber":"What you need to know",
"¿Cuánto dura el tour?":"How long is the tour?",
"¿Desde dónde sale y a qué hora?":"Where does it depart from and at what time?",
"¿Tengo que saber nadar?":"Do I need to know how to swim?",
"¿Se puede garantizar que veremos tortugas?":"Are turtle sightings guaranteed?",
"¿Cuál es el precio total?":"What is the total price?",
"¿Qué debo llevar?":"What should I bring?",
"¿Cuál es la política de cambios o cancelación?":"What is the change or cancellation policy?",
"TU PRÓXIMA EXPERIENCIA COMIENZA AQUÍ":"YOUR NEXT EXPERIENCE STARTS HERE",
"¿Listo para vivir cenote, tortugas y playa?":"Ready for a cenote, turtles and beach day?",
"Imagina tu próximo día en el Caribe":"Imagine your next day in the Caribbean",
"Cotizar · US$179":"Get a quote · US$179"
};
const AKUMAL_FR={
"Del mundo subterráneo al azul del Caribe":"Du monde souterrain aux eaux bleues des Caraïbes",
"Una experiencia en tres momentos":"Trois expériences en une seule sortie",
"Así se vive":"Votre expérience",
"Tres paradas, tres formas de disfrutar la Riviera Maya":"Trois étapes pour découvrir la Riviera Maya",
"01 · CENOTE MAYA":"01 · CÉNOTE MAYA",
"Sumérgete en aguas cristalinas":"Plongez dans des eaux cristallines",
"Disfruta un refrescante baño en un cenote y contempla las formaciones naturales que hacen únicos estos espacios de la península.":"Profitez d'une baignade rafraîchissante dans un cénote et admirez les formations naturelles qui rendent ces lieux uniques.",
"02 · AKUMAL":"02 · AKUMAL",
"Observa tortugas en su hábitat":"Observez les tortues dans leur habitat naturel",
"Practica snorkel en la bahía de Akumal para observar tortugas y peces con guía y siguiendo las indicaciones de conservación.":"Faites du snorkeling dans la baie d'Akumal pour observer les tortues et les poissons avec un guide, dans le respect des consignes de conservation.",
"03 · BEACH CLUB":"03 · BEACH CLUB",
"Termina el día frente al mar":"Terminez la journée face à la mer",
"Disfruta un almuerzo en el beach club y regálate un momento para descansar, mirar el Caribe y recargar energía.":"Déjeunez au beach club et accordez-vous un moment de détente face aux Caraïbes.",
"Tu experiencia incluye":"Votre expérience comprend",
"Todo lo esencial para disfrutar el recorrido":"Tout le nécessaire pour profiter de l'excursion",
"Incluido en la experiencia":"Inclus dans l'expérience",
"Precio total y zona de operación":"Prix total et zone de service",
"Zona de salida:":"Zone de départ :",
"Incluido / No incluido":"Inclus / Non inclus",
"Incluye:":"Inclus :",
"No incluye:":"Non inclus :",
"Importante:":"Important :",
"¿Es para ti?":"Cette expérience est-elle faite pour vous ?",
"Una aventura para disfrutar el agua y la naturaleza":"Une aventure pour profiter de l'eau et de la nature",
"Te va a encantar si…":"Vous allez adorer si…",
"Ten en cuenta si…":"À prendre en compte",
"Lo que necesitas saber":"Ce qu'il faut savoir",
"¿Cuánto dura el tour?":"Combien de temps dure l'excursion ?",
"¿Desde dónde sale y a qué hora?":"D'où part l'excursion et à quelle heure ?",
"¿Tengo que saber nadar?":"Faut-il savoir nager ?",
"¿Se puede garantizar que veremos tortugas?":"La présence des tortues est-elle garantie ?",
"¿Cuál es el precio total?":"Quel est le prix total ?",
"¿Qué debo llevar?":"Que dois-je apporter ?",
"¿Cuál es la política de cambios o cancelación?":"Quelle est la politique de modification ou d'annulation ?",
"TU PRÓXIMA EXPERIENCIA COMIENZA AQUÍ":"VOTRE PROCHAINE EXPÉRIENCE COMMENCE ICI",
"¿Listo para vivir cenote, tortugas y playa?":"Prêt à découvrir le cénote, les tortues et la plage ?",
"Imagina tu próximo día en el Caribe":"Imaginez votre prochaine journée dans les Caraïbes",
"Cotizar · US$179":"Demander un devis · US$179"
};
Object.assign(TOUR_PAGE.en,AKUMAL_EN); Object.assign(TOUR_PAGE.fr,AKUMAL_FR);


/* Texto principal unificado y traducciones de la portada del tour. */
const AKUMAL_HEADLINE={
es:"Descubre un cenote maya, observa tortugas marinas en su hábitat natural en Akumal y relájate frente al Caribe.",
en:"Discover a Mayan cenote, observe sea turtles in their natural habitat in Akumal and relax by the Caribbean Sea.",
fr:"Découvrez un cénote maya, observez les tortues marines dans leur habitat naturel à Akumal et détendez-vous face aux Caraïbes.",
pt:"Descubra um cenote maia, observe tartarugas marinhas em seu habitat natural em Akumal e relaxe diante do Caribe.",
ru:"Откройте для себя сенот майя, понаблюдайте за морскими черепахами в их естественной среде в Акумале и отдохните у Карибского моря.",
pl:"Odkryj majański cenote, obserwuj żółwie morskie w ich naturalnym środowisku w Akumal i odpocznij nad Morzem Karaibskim.",
ko:"마야 세노테를 발견하고 아쿠말의 자연 서식지에서 바다거북을 관찰한 뒤 카리브해에서 휴식을 즐겨보세요.",
de:"Entdecken Sie eine Maya-Cenote, beobachten Sie Meeresschildkröten in ihrem natürlichen Lebensraum in Akumal und entspannen Sie am Karibischen Meer."
};
const REMEMBER_TRANSLATIONS={
en:"An experience to remember",fr:"Une expérience inoubliable",pt:"Uma experiência para recordar",
ru:"Впечатление, которое запомнится",pl:"Niezapomniane przeżycie",ko:"오래 기억에 남을 경험",de:"Ein unvergessliches Erlebnis"
};
const CENOTE_TRANSLATIONS={
en:"Immerse yourself in an amazing Mayan cenote",fr:"Plongez dans un magnifique cénote maya",
pt:"Mergulhe em um cenote maia impressionante",ru:"Погрузитесь в удивительный сенот майя",
pl:"Zanurz się w niezwykłym majańskim cenote",ko:"아름다운 마야 세노테에 몸을 담가 보세요",
de:"Tauchen Sie in eine beeindruckende Maya-Cenote ein"
};
for(const [language,headline] of Object.entries(AKUMAL_HEADLINE)){
 if(language!=="es"){TOUR_PAGE[language]=TOUR_PAGE[language]||{};TOUR_PAGE[language][AKUMAL_HEADLINE.es]=headline;}
}
Object.assign(TOUR_PAGE.fr,{
"◷ 4½ horas aprox. + traslados":"◷ Environ 4 h 30 + transferts",
"📍 Salidas desde Cancún y Riviera Maya":"📍 Départs de Cancún et de la Riviera Maya",
"👨‍👩‍👧 Desde 6 años":"👨‍👩‍👧 À partir de 6 ans",
"total por adulto · aprox. $3,530 MXN":"total par adulte · env. 3 530 MXN",
"US$159 total por niño · aprox. $3,140 MXN":"US$159 au total par enfant · env. 3 140 MXN",
"Adulto: US$179 total (US$169 + cuota US$10). Niño de 6 a 11 años: US$159 total (US$149 + cuota US$10). La cuota de US$10 por persona se entrega directamente al operador. Los importes en MXN son aproximados y pueden variar.":"Adulte : 179 US$ au total (169 US$ + frais de 10 US$). Enfant de 6 à 11 ans : 159 US$ au total (149 US$ + frais de 10 US$). Les frais de 10 US$ par personne sont remis directement au prestataire. Les montants en MXN sont approximatifs et peuvent varier.",
"Transporte redondo incluido":"Transport aller-retour inclus",
"Guía bilingüe":"Guide bilingue",
"Equipo de snorkel":"Équipement de snorkeling",
"Almuerzo incluido":"Déjeuner inclus",
"Disponible desde Cancún y Riviera Maya. El punto y horario de recogida se confirman según tu hotel.":"Départs possibles de Cancún et de la Riviera Maya. Le lieu et l'heure de prise en charge sont confirmés selon votre hôtel.",
"Una experiencia para recordar":"Une expérience inoubliable",
"Sumérgete en un asombroso cenote maya":"Plongez dans un magnifique cénote maya",
"Adulto:":"Adulte :",
"Niño de 6 a 11 años:":"Enfant de 6 à 11 ans :",
"total por adulto":"total par adulte",
"US$159 total por niño":"US$159 au total par enfant"
});
for(const [language,translation] of Object.entries(REMEMBER_TRANSLATIONS)){TOUR_PAGE[language]=Object.assign(TOUR_PAGE[language]||{},{"Una experiencia para recordar":translation});}
for(const [language,translation] of Object.entries(CENOTE_TRANSLATIONS)){TOUR_PAGE[language]=Object.assign(TOUR_PAGE[language]||{},{"Sumérgete en un asombroso cenote maya":translation});}

const get=()=>{const match=document.cookie.match(/(?:^|;\s*)tc-language=([^;]+)/);if(match)return decodeURIComponent(match[1]);try{return localStorage.getItem(K)||"es";}catch(e){return "es";}};
 const setLanguage=value=>{try{localStorage.setItem(K,value);}catch(e){}document.cookie="tc-language="+encodeURIComponent(value)+"; Path=/; Domain=.traveler-club.com; Max-Age=31536000; SameSite=Lax; Secure";};
function apply(root=document.body){
 const l=get(),m=Object.assign({},D[l]||{},EXTRA[l]||{},CATALOG[l]||{},TOUR_PAGE[l]||{});
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){
  if(!n.__tcOriginal)n.__tcOriginal=n.nodeValue;
  const raw=n.__tcOriginal, key=raw.trim();
  const translated=l==="es"?raw:(m[key]!==undefined?m[key]:raw);
  if(l==="es")n.nodeValue=raw;
  else if(m[key]!==undefined)n.nodeValue=raw.replace(key,m[key]);
 }
 document.documentElement.lang=l;
 const selector=document.getElementById("tcLanguageSelect");
 if(selector&&selector.value!==l)selector.value=l;
}
function init(){
 const h=document.querySelector("header");if(!h)return;
 let s=document.getElementById("tcLanguageSelect");
 if(!s){
  const lab=document.createElement("label");lab.className="tc-language-control";
  lab.innerHTML='<span>Idioma</span><select id="tcLanguageSelect" aria-label="Seleccionar idioma"><option value="es">ES · Español</option><option value="pt">BR · Português</option><option value="en">EN · English</option><option value="fr">FR · Français</option><option value="ru">RU · Русский</option><option value="pl">PL · Polski</option><option value="ko">KR · 한국어</option><option value="de">DE · Deutsch</option></select>';
  h.appendChild(lab);s=lab.querySelector("select");
 }else{
  const lab=s.closest("label");
  if(lab&&lab.parentElement!==h)h.appendChild(lab);
 }
 if(!s.dataset.tcBound){s.addEventListener("change",()=>{setLanguage(s.value);apply();});s.dataset.tcBound="1";}
 s.value=get();setLanguage(s.value);apply();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
new MutationObserver(()=>apply()).observe(document.documentElement,{childList:true,subtree:true});
window.addEventListener("pageshow",init);
window.addEventListener("storage",event=>{if(event.key===K){const s=document.getElementById("tcLanguageSelect");if(s)s.value=get();apply();}});
})();