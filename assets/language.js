(()=>{const K="tc-language",D={
en:{"Inicio":"Home","Todos los tours":"All tours","Contacto":"Contact","Cotizar":"Get a quote","Cotizar por WhatsApp →":"Get a WhatsApp quote →","Cotizar →":"Get a quote →","Recomendar":"Recommend","Atención personalizada":"Personalized service","Confirmación antes de reservar":"Confirmation before booking","Volver a todos los tours":"Back to all tours","Tu experiencia":"Your experience","¿Qué incluye?":"What's included?","Antes de reservar":"Before you book","Información importante":"Important information","No incluye":"Not included","Requisitos y operación":"Requirements and operation","Política de cambios y cancelación:":"Changes and cancellation policy:","Resolvemos tus dudas":"Frequently asked questions","Preguntas frecuentes":"Frequently asked questions","¿Cuánto dura la experiencia?":"How long does the experience last?","¿Desde dónde sale?":"Where does it depart from?","¿Qué incluye el precio?":"What is included in the price?","¿Cómo confirmo disponibilidad?":"How do I check availability?","¿Listo para vivir esta experiencia?":"Ready to experience it?","Conoce la experiencia":"Discover the experience","Antes de elegir":"Before you choose","¿Esta experiencia es para ti?":"Is this experience right for you?","Te va a encantar si…":"You'll love it if…","Ten en cuenta si…":"Please note","Todos los destinos":"All destinations","Todas las categorías":"All categories","Resultados de búsqueda":"Search results","Explora nuestras categorías":"Explore our categories","Buscar":"Search","No encontramos tours con esos filtros.":"No tours found for these filters.","Descubre un cenote maya, observa tortugas en Akumal y relájate frente al Caribe.":"Discover a Mayan cenote, see turtles in Akumal and relax by the Caribbean Sea.","Vive 3 experiencias en Riviera Maya: cenote maya, snorkel guiado en Akumal y almuerzo en beach club.":"Enjoy 3 experiences in the Riviera Maya: a Mayan cenote, guided snorkeling in Akumal and lunch at a beach club.","Cenote, tortugas y Beach Club en Akumal":"Cenote, Turtles & Beach Club in Akumal"},
fr:{"Inicio":"Accueil","Todos los tours":"Toutes les excursions","Contacto":"Contact","Cotizar":"Devis","Cotizar por WhatsApp →":"Demander un devis WhatsApp →","Cotizar →":"Demander un devis →","Recomendar":"Recommander","Atención personalizada":"Service personnalisé","Confirmación antes de reservar":"Confirmation avant réservation","Volver a todos los tours":"Retour à toutes les excursions","Tu experiencia":"Votre expérience","¿Qué incluye?":"Qu'est-ce qui est inclus ?","Antes de reservar":"Avant de réserver","Información importante":"Informations importantes","No incluye":"Non inclus","Requisitos y operación":"Conditions et fonctionnement","Política de cambios y cancelación:":"Politique de modification et d'annulation :","Resolvemos tus dudas":"Nous répondons à vos questions","Preguntas frecuentes":"Questions fréquentes","¿Cuánto dura la experiencia?":"Combien de temps dure l'expérience ?","¿Desde dónde sale?":"D'où part l'excursion ?","¿Qué incluye el precio?":"Qu'est-ce qui est inclus dans le prix ?","¿Cómo confirmo disponibilidad?":"Comment vérifier les disponibilités ?","¿Listo para vivir esta experiencia?":"Prêt à vivre cette expérience ?","Conoce la experiencia":"Découvrez l'expérience","Antes de elegir":"Avant de choisir","¿Esta experiencia es para ti?":"Cette expérience est-elle faite pour vous ?","Te va a encantar si…":"Vous allez adorer si…","Ten en cuenta si…":"À noter","Todos los destinos":"Toutes les destinations","Todas las categorías":"Toutes les catégories","Resultados de búsqueda":"Résultats de recherche","Explora nuestras categorías":"Explorez nos catégories","Buscar":"Rechercher","No encontramos tours con esos filtros.":"Aucune excursion ne correspond à ces filtres.","Descubre un cenote maya, observa tortugas en Akumal y relájate frente al Caribe.":"Découvrez un cénote maya, observez les tortues à Akumal et détendez-vous au bord des Caraïbes.","Vive 3 experiencias en Riviera Maya: cenote maya, snorkel guiado en Akumal y almuerzo en beach club.":"Vivez 3 expériences sur la Riviera Maya : cénote maya, snorkeling guidé à Akumal et déjeuner dans un beach club.","Cenote, tortugas y Beach Club en Akumal":"Cénote, tortues et Beach Club à Akumal"}};
const EXTRA={"pt":{"Inicio":"Início","Todos los tours":"Todos os passeios","Contacto":"Contato","Cotizar":"Solicitar orçamento","Cotizar por WhatsApp →":"Solicitar orçamento pelo WhatsApp →","Cotizar →":"Solicitar orçamento →","Recomendar":"Recomendar","Atención personalizada":"Atendimento personalizado","Confirmación antes de reservar":"Confirmação antes da reserva","Volver a todos los tours":"Voltar a todos os passeios","Tu experiencia":"Sua experiência","¿Qué incluye?":"O que está incluído?","Antes de reservar":"Antes de reservar","Información importante":"Informações importantes","No incluye":"Não inclui","Requisitos y operación":"Requisitos e funcionamento","Política de cambios y cancelación:":"Política de alterações e cancelamento:","Resolvemos tus dudas":"Tiramos suas dúvidas","Preguntas frecuentes":"Perguntas frequentes","¿Cuánto dura la experiencia?":"Quanto tempo dura a experiência?","¿Desde dónde sale?":"De onde sai?","¿Qué incluye el precio?":"O que está incluído no preço?","¿Cómo confirmo disponibilidad?":"Como confirmo a disponibilidade?","¿Listo para vivir esta experiencia?":"Pronto para viver essa experiência?","Conoce la experiencia":"Conheça a experiência","Antes de elegir":"Antes de escolher","¿Esta experiencia es para ti?":"Essa experiência é para você?","Te va a encantar si…":"Você vai adorar se…","Ten en cuenta si…":"Atenção","Todos los destinos":"Todos os destinos","Todas las categorías":"Todas as categorias","Resultados de búsqueda":"Resultados da busca","Explora nuestras categorías":"Explore nossas categorias","Buscar":"Buscar","No encontramos tours con esos filtros.":"Não encontramos passeios com esses filtros.","Descubre un cenote maya, observa tortugas en Akumal y relájate frente al Caribe.":"Descubra um cenote maia, observe tartarugas em Akumal e relaxe de frente para o Caribe.","Cenote, tortugas y Beach Club en Akumal":"Cenote, tartarugas e Beach Club em Akumal"},"ru":{"Inicio":"Главная","Todos los tours":"Все экскурсии","Contacto":"Контакты","Cotizar":"Узнать цену","Cotizar por WhatsApp →":"Узнать цену в WhatsApp →","Cotizar →":"Узнать цену →","Recomendar":"Рекомендовать","Atención personalizada":"Персональное обслуживание","Confirmación antes de reservar":"Подтверждение перед бронированием","Volver a todos los tours":"Назад ко всем экскурсиям","Tu experiencia":"Ваше впечатление","¿Qué incluye?":"Что включено?","Antes de reservar":"Перед бронированием","Información importante":"Важная информация","No incluye":"Не включено","Requisitos y operación":"Требования и условия","Política de cambios y cancelación:":"Правила изменения и отмены:","Resolvemos tus dudas":"Ответы на ваши вопросы","Preguntas frecuentes":"Часто задаваемые вопросы","¿Cuánto dura la experiencia?":"Сколько длится экскурсия?","¿Desde dónde sale?":"Откуда отправление?","¿Qué incluye el precio?":"Что входит в стоимость?","¿Cómo confirmo disponibilidad?":"Как проверить наличие мест?","¿Listo para vivir esta experiencia?":"Готовы к этому путешествию?","Conoce la experiencia":"Об экскурсии","Antes de elegir":"Перед выбором","¿Esta experiencia es para ti?":"Подойдет ли вам эта экскурсия?","Te va a encantar si…":"Вам понравится, если…","Ten en cuenta si…":"Обратите внимание","Todos los destinos":"Все направления","Todas las categorías":"Все категории","Resultados de búsqueda":"Результаты поиска","Explora nuestras categorías":"Выберите категорию","Buscar":"Поиск","No encontramos tours con esos filtros.":"По этим фильтрам экскурсии не найдены.","Cenote, tortugas y Beach Club en Akumal":"Сенот, черепахи и пляжный клуб в Акумале"},"pl":{"Inicio":"Strona główna","Todos los tours":"Wszystkie wycieczki","Contacto":"Kontakt","Cotizar":"Zapytaj o cenę","Cotizar por WhatsApp →":"Zapytaj o cenę przez WhatsApp →","Cotizar →":"Zapytaj o cenę →","Recomendar":"Poleć","Atención personalizada":"Indywidualna obsługa","Confirmación antes de reservar":"Potwierdzenie przed rezerwacją","Volver a todos los tours":"Wróć do wszystkich wycieczek","Tu experiencia":"Twoje doświadczenie","¿Qué incluye?":"Co obejmuje oferta?","Antes de reservar":"Przed rezerwacją","Información importante":"Ważne informacje","No incluye":"Nie obejmuje","Requisitos y operación":"Wymagania i organizacja","Política de cambios y cancelación:":"Zasady zmian i anulowania:","Resolvemos tus dudas":"Odpowiadamy na pytania","Preguntas frecuentes":"Często zadawane pytania","¿Cuánto dura la experiencia?":"Jak długo trwa wycieczka?","¿Desde dónde sale?":"Skąd jest wyjazd?","¿Qué incluye el precio?":"Co obejmuje cena?","¿Cómo confirmo disponibilidad?":"Jak sprawdzić dostępność?","¿Listo para vivir esta experiencia?":"Gotowi na tę przygodę?","Conoce la experiencia":"Poznaj wycieczkę","Antes de elegir":"Zanim wybierzesz","¿Esta experiencia es para ti?":"Czy ta wycieczka jest dla Ciebie?","Te va a encantar si…":"Spodoba Ci się, jeśli…","Ten en cuenta si…":"Warto wiedzieć","Todos los destinos":"Wszystkie kierunki","Todas las categorías":"Wszystkie kategorie","Resultados de búsqueda":"Wyniki wyszukiwania","Explora nuestras categorías":"Poznaj nasze kategorie","Buscar":"Szukaj","No encontramos tours con esos filtros.":"Nie znaleźliśmy wycieczek dla tych filtrów.","Cenote, tortugas y Beach Club en Akumal":"Cenote, żółwie i Beach Club w Akumal"},"ko":{"Inicio":"홈","Todos los tours":"전체 투어","Contacto":"문의","Cotizar":"견적 문의","Cotizar por WhatsApp →":"WhatsApp으로 견적 문의 →","Cotizar →":"견적 문의 →","Recomendar":"추천하기","Atención personalizada":"맞춤 서비스","Confirmación antes de reservar":"예약 전 확인","Volver a todos los tours":"전체 투어로 돌아가기","Tu experiencia":"여행 경험","¿Qué incluye?":"포함 사항","Antes de reservar":"예약 전 안내","Información importante":"중요 안내","No incluye":"불포함 사항","Requisitos y operación":"이용 조건 및 운영 안내","Política de cambios y cancelación:":"변경 및 취소 정책:","Resolvemos tus dudas":"궁금한 점을 해결해 드립니다","Preguntas frecuentes":"자주 묻는 질문","¿Cuánto dura la experiencia?":"투어 시간은 얼마나 되나요?","¿Desde dónde sale?":"출발 장소는 어디인가요?","¿Qué incluye el precio?":"요금에 무엇이 포함되나요?","¿Cómo confirmo disponibilidad?":"예약 가능 여부는 어떻게 확인하나요?","¿Listo para vivir esta experiencia?":"여행을 시작할 준비가 되셨나요?","Conoce la experiencia":"투어 소개","Antes de elegir":"선택 전 확인","¿Esta experiencia es para ti?":"이 투어가 잘 맞을까요?","Te va a encantar si…":"이런 분께 추천합니다…","Ten en cuenta si…":"참고해 주세요","Todos los destinos":"전체 여행지","Todas las categorías":"전체 카테고리","Resultados de búsqueda":"검색 결과","Explora nuestras categorías":"카테고리 둘러보기","Buscar":"검색","No encontramos tours con esos filtros.":"선택한 조건에 맞는 투어가 없습니다.","Cenote, tortugas y Beach Club en Akumal":"아쿠말 세노테, 바다거북, 비치 클럽"},"de":{"Inicio":"Startseite","Todos los tours":"Alle Ausflüge","Contacto":"Kontakt","Cotizar":"Angebot anfragen","Cotizar por WhatsApp →":"Angebot per WhatsApp anfragen →","Cotizar →":"Angebot anfragen →",
"Cotizar · US$179":"Angebot anfragen · US$179","Recomendar":"Weiterempfehlen","Atención personalizada":"Persönliche Betreuung","Confirmación antes de reservar":"Bestätigung vor der Buchung","Volver a todos los tours":"Zurück zu allen Ausflügen","Tu experiencia":"Ihr Erlebnis","¿Qué incluye?":"Was ist inklusive?","Antes de reservar":"Vor der Buchung","Información importante":"Wichtige Informationen","No incluye":"Nicht inklusive","Requisitos y operación":"Voraussetzungen und Ablauf","Política de cambios y cancelación:":"Änderungs- und Stornierungsbedingungen:","Resolvemos tus dudas":"Wir beantworten Ihre Fragen","Preguntas frecuentes":"Häufig gestellte Fragen","¿Cuánto dura la experiencia?":"Wie lange dauert das Erlebnis?","¿Desde dónde sale?":"Wo beginnt der Ausflug?","¿Qué incluye el precio?":"Was ist im Preis enthalten?","¿Cómo confirmo disponibilidad?":"Wie prüfe ich die Verfügbarkeit?","¿Listo para vivir esta experiencia?":"Bereit für dieses Erlebnis?","Conoce la experiencia":"Das Erlebnis entdecken","Antes de elegir":"Vor der Auswahl","¿Esta experiencia es para ti?":"Ist dieses Erlebnis das Richtige für Sie?","Te va a encantar si…":"Es wird Ihnen gefallen, wenn…","Ten en cuenta si…":"Bitte beachten","Todos los destinos":"Alle Reiseziele","Todas las categorías":"Alle Kategorien","Resultados de búsqueda":"Suchergebnisse","Explora nuestras categorías":"Entdecken Sie unsere Kategorien","Buscar":"Suchen","No encontramos tours con esos filtros.":"Keine Ausflüge für diese Filter gefunden.","Cenote, tortugas y Beach Club en Akumal":"Cenote, Schildkröten und Beach Club in Akumal"}};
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
ko: Object.fromEntries([["NATURALEZA · AKUMAL · RIVIERA MAYA","자연 · 아쿠말 · 리비에라 마야"],["Descubre un cenote maya, busca tortugas en Akumal y relájate frente al Caribe.","마야 세노테를 탐험하고 아쿠말에서 바다거북을 만나며 카리브해를 바라보며 휴식하세요."],["En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.","하루 일정으로 맑은 물의 세노테, 아쿠말 가이드 스노클링, 바닷가 점심을 모두 즐겨보세요. 교통편, 가이드, 장비가 포함되어 있어 편안하게 즐기기만 하면 됩니다."],["◷ 4½ horas aprox. + traslados","◷ 약 4시간 30분 + 이동 시간"],["📍 Salidas desde Cancún y Riviera Maya","📍 칸쿤 및 리비에라 마야 출발"],["👨‍👩‍👧 Desde 6 años","👨‍👩‍👧 만 6세 이상"],["total por adulto · aprox. $3,530 MXN","성인 1인 총액 · 약 $3,530 MXN"],["US$159 total por niño · aprox. $3,140 MXN","어린이 총액 US$159 · 약 $3,140 MXN"],["Transporte redondo incluido","왕복 교통편 포함"],["Guía bilingüe","이중 언어 가이드"],["Equipo de snorkel","스노클링 장비"],["Almuerzo incluido","점심 식사 포함"],["Una experiencia en tres momentos","세 가지 즐거움을 한 번에"],["Del mundo subterráneo al azul del Caribe","지하의 신비에서 카리브해의 푸른 바다까지"],["Así se vive","체험 안내"],["Tres paradas, tres formas de disfrutar la Riviera Maya","세 곳에서 만나는 리비에라 마야의 세 가지 매력"],["01 · CENOTE MAYA","01 · 마야 세노테"],["Sumérgete en aguas cristalinas","맑고 투명한 물속으로 들어가 보세요"],["Disfruta un refrescante baño en un cenote y contempla las formaciones naturales que hacen únicos estos espacios de la península.","세노테에서 시원하게 수영하고 유카탄반도의 특별한 자연 지형을 감상하세요."],["02 · AKUMAL","02 · 아쿠말"],["Observa tortugas en su hábitat","자연 서식지에서 바다거북 관찰하기"],["Practica snorkel en la bahía de Akumal para observar tortugas y peces con guía y siguiendo las indicaciones de conservación.","가이드와 함께 아쿠말 만에서 스노클링을 즐기며 자연 보호 지침을 지켜 바다거북과 물고기를 관찰하세요."],["03 · BEACH CLUB","03 · 비치 클럽"],["Termina el día frente al mar","바다를 바라보며 하루 마무리하기"],["Disfruta un almuerzo en el beach club y regálate un momento para descansar, mirar el Caribe y recargar energía.","비치 클럽에서 점심을 즐기고 카리브해를 바라보며 휴식과 재충전의 시간을 가져보세요."],["Tu experiencia incluye","포함 사항"],["Todo lo esencial para disfrutar el recorrido","여행을 즐기는 데 필요한 모든 것"],["Incluido en la experiencia","체험에 포함된 항목"],["Precio total y zona de operación","총 요금 및 운영 지역"],["Adulto:","성인:"],["Niño de 6 a 11 años:","만 6~11세 어린이:"],["Zona de salida:","출발 지역:"],["Incluido / No incluido","포함 / 불포함"],["Incluye:","포함:"],["No incluye:","불포함:"],["Importante:","중요 안내:"],["¿Es para ti?","이런 분께 추천합니다"],["Una aventura para disfrutar el agua y la naturaleza","물과 자연을 즐기는 모험"],["Te va a encantar si…","다음과 같은 분께 추천해요…"],["Ten en cuenta si…","다음 사항을 확인하세요…"],["Lo que necesitas saber","꼭 알아두세요"],["¿Cuánto dura el tour?","투어는 얼마나 걸리나요?"],["¿Desde dónde sale y a qué hora?","어디에서 몇 시에 출발하나요?"],["¿Tengo que saber nadar?","수영을 할 줄 알아야 하나요?"],["¿Se puede garantizar que veremos tortugas?","바다거북을 반드시 볼 수 있나요?"],["¿Cuál es el precio total?","총 요금은 얼마인가요?"],["¿Qué debo llevar?","무엇을 준비해야 하나요?"],["¿Cuál es la política de cambios o cancelación?","변경 및 취소 정책은 어떻게 되나요?"],["TU PRÓXIMA EXPERIENCIA COMIENZA AQUÍ","다음 여행의 시작"],["¿Listo para vivir cenote, tortugas y playa?","세노테와 바다거북, 해변을 만날 준비가 되셨나요?"],["Cotizar · US$179","견적 문의 · US$179"],["Descubre un cenote maya, observa tortugas marinas en su hábitat natural en Akumal y relájate frente al Caribe.","마야 세노테를 탐험하고 아쿠말의 자연 서식지에서 바다거북을 관찰한 뒤 카리브해 앞에서 편안한 휴식을 즐겨보세요."],["US$179","US$179"],["total por adulto · aprox. $3,530 MXN","성인 1인 총액 · 약 $3,530 MXN"],["US$159 total por niño · aprox. $3,140 MXN","어린이 1인 총액 US$159 · 약 $3,140 MXN"],["Adulto: US$179 total (US$169 + cuota US$10). Niño de 6 a 11 años: US$159 total (US$149 + cuota US$10). La cuota de US$10 por persona se entrega directamente al operador. Los importes en MXN son aproximados y pueden variar.","성인: 총 US$179(US$169 + 수수료 US$10). 만 6~11세 어린이: 총 US$159(US$149 + 수수료 US$10). 1인당 US$10의 수수료는 운영자에게 직접 지불합니다. MXN 금액은 대략적인 금액이며 변동될 수 있습니다."],["Cotizar por WhatsApp →","WhatsApp으로 예약 문의 →"],["Recomendar","추천하기"],["✓ Transporte redondo incluido","✓ 왕복 교통편 포함"],["✓ Guía bilingüe","✓ 이중 언어 가이드"],["✓ Equipo de snorkel","✓ 스노클링 장비"],["✓ Almuerzo incluido","✓ 점심 식사 포함"],["Disponible desde Cancún y Riviera Maya. El punto y horario de recogida se confirman según tu hotel.","칸쿤 및 리비에라 마야에서 출발할 수 있습니다. 픽업 장소와 시간은 숙박 호텔에 따라 확인됩니다."],["← Volver a todos los tours","← 모든 투어로 돌아가기"],["Una experiencia de medio día que reúne tres favoritos de la Riviera Maya. Viaja con transporte incluido, disfruta las actividades con guía y termina con almuerzo en un beach club. La duración de las actividades es de aproximadamente 4½ horas, más traslados.","리비에라 마야에서 인기 있는 세 가지 경험을 한 번에 즐기는 반나절 투어입니다. 교통편이 포함되어 있으며 가이드와 함께 다양한 활동을 즐긴 뒤 비치 클럽에서 점심을 드실 수 있습니다. 활동 시간은 약 4시간 30분이며 이동 시간은 별도입니다."],["Tu aventura desde US$179 por adulto · aprox. $3,530 MXN","성인 1인 US$179부터 시작하는 모험 · 약 $3,530 MXN"],["Niños de 6 a 11 años: US$159 total · aprox. $3,140 MXN. Adulto: US$179 total (US$169 + cuota US$10). Niño: US$159 total (US$149 + cuota US$10). La cuota se entrega directamente al operador.","만 6~11세 어린이: 총 US$159 · 약 $3,140 MXN. 성인: 총 US$179(US$169 + 수수료 US$10). 어린이: 총 US$159(US$149 + 수수료 US$10). 수수료는 운영자에게 직접 지불합니다."],["Cotizar →","예약 문의 →"],["Transporte redondo desde hoteles o puntos seleccionados, sujeto a confirmación.","호텔 또는 지정 장소에서 왕복 교통편 제공(확인 필요)."],["Guía turístico bilingüe.","이중 언어 관광 가이드."],["Acceso al cenote y a las actividades indicadas.","세노테 입장 및 안내된 활동 이용."],["Snorkel, visor y chaleco salvavidas.","스노클링 장비, 마스크 및 구명조끼."],["Snack y agua durante el recorrido.","투어 중 간식과 물 제공."],["Almuerzo en el beach club.","비치 클럽 점심 식사."],["US$179 total (US$169 + cuota US$10), aprox. $3,530 MXN.","총 US$179(US$169 + 수수료 US$10), 약 $3,530 MXN."],["US$159 total (US$149 + cuota US$10), aprox. $3,140 MXN.","총 US$159(US$149 + 수수료 US$10), 약 $3,140 MXN."],["La cuota de US$10 por persona se paga directamente al proveedor.","1인당 US$10의 수수료는 공급업체에 직접 지불합니다."],["Cancún y Riviera Maya.","칸쿤 및 리비에라 마야."],["El punto y horario de recogida se confirman según tu hotel.","픽업 장소와 시간은 숙박 호텔에 따라 확인됩니다."],["transporte redondo, guía, acceso al sitio, snorkel, chaleco, snack, agua y almuerzo en beach club.","왕복 교통편, 가이드, 장소 입장, 스노클링, 구명조끼, 간식, 물 및 비치 클럽 점심 식사."],["bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.","추가 음료(주류 포함), 사진, 팁 및 개인 구매 비용."],["Duración de actividades: aproximadamente 4½ horas, más traslados. Edad mínima: 6 años. Altura mínima: 120 cm.","활동 시간: 약 4시간 30분(이동 시간 별도). 최소 연령: 만 6세. 최소 키: 120cm."],["los importes en MXN son aproximados y pueden variar con el tipo de cambio y el método de pago. La tarifa se reconfirma antes de reservar. La cuota de US$10 está contemplada en el total, pero se entrega directamente al proveedor. Los avistamientos de fauna silvestre no pueden garantizarse; las tortugas deben observarse sin tocarlas ni perseguirlas.","MXN 금액은 대략적인 금액이며 환율과 결제 방법에 따라 달라질 수 있습니다. 요금은 예약 전에 다시 확인합니다. US$10 수수료는 총액에 포함되어 있지만 공급업체에 직접 지불합니다. 야생동물 관찰은 보장되지 않습니다. 바다거북을 만지거나 쫓지 말고 관찰해야 합니다."],["Política de cambios y cancelación:","변경 및 취소 정책:"],["las condiciones de modificación, cancelación y reembolso dependen del operador. Antes de realizar cualquier pago, solicita y confirma por escrito la política aplicable a tu fecha de reserva.","변경, 취소 및 환불 조건은 운영업체에 따라 다릅니다. 결제하기 전에 예약 날짜에 적용되는 정책을 서면으로 요청하고 확인하세요."],["Te gusta nadar, descubrir paisajes naturales, practicar snorkel y combinar aventura con un rato de descanso en la playa. Es una opción para familias con niñas y niños que cumplan los requisitos de edad y altura.","수영과 자연 경관 감상, 스노클링을 좋아하고 모험과 해변에서의 휴식을 함께 즐기고 싶은 분께 추천합니다. 연령 및 키 요건을 충족하는 어린이를 동반한 가족에게도 적합합니다."],["Hay caminatas, escaleras y actividades acuáticas. No es la mejor opción para personas con movilidad reducida o que no se sientan cómodas en el agua. Consulta las condiciones de salud y seguridad con el operador antes de reservar.","도보 이동, 계단 및 수상 활동이 포함됩니다. 이동이 불편하거나 물속 활동이 익숙하지 않은 분에게는 적합하지 않을 수 있습니다. 예약 전에 운영업체에 건강 및 안전 조건을 확인하세요."],["Preguntas frecuentes","자주 묻는 질문"],["Las actividades duran aproximadamente 4½ horas. El tiempo total aumenta con el traslado desde y hacia tu hotel.","활동은 약 4시간 30분 동안 진행됩니다. 호텔 왕복 이동 시간은 전체 소요 시간에 추가됩니다."],["El operador ofrece salidas desde Cancún y Riviera Maya. La hora y el punto exactos de recogida, así como el regreso estimado, se confirman según la ubicación de tu hotel y la fecha. No publicamos un horario fijo porque el operador no especifica uno para todos los hoteles.","운영업체는 칸쿤과 리비에라 마야에서 출발하는 서비스를 제공합니다. 정확한 픽업 시간과 장소 및 예상 복귀 시간은 호텔 위치와 날짜에 따라 확인됩니다. 호텔마다 조건이 달라 고정된 시간은 안내하지 않습니다."],["Es una experiencia acuática y se recomienda sentirse cómodo en el agua. El chaleco salvavidas es obligatorio durante las actividades de snorkel, de acuerdo con las indicaciones del operador.","수상 활동이 포함되므로 물속에서 편안함을 느끼는 것이 좋습니다. 운영업체의 지침에 따라 스노클링 중에는 구명조끼를 반드시 착용해야 합니다."],["No. Son animales silvestres y los avistamientos no se pueden garantizar. La actividad debe realizarse respetando las indicaciones del guía y sin tocar, alimentar ni perseguir a las tortugas.","아니요. 야생동물이므로 관찰을 보장할 수 없습니다. 가이드의 안내를 따르고 바다거북을 만지거나 먹이를 주거나 쫓아가지 않아야 합니다."],["El precio es US$179 total por adulto (US$169 + cuota US$10) y US$159 total por niño de 6 a 11 años (US$149 + cuota US$10). La cuota de US$10 se entrega directamente al proveedor. En pesos equivale aproximadamente a $3,530 y $3,140 MXN, respectivamente, al tipo de cambio de referencia del 7 de diciembre de 2026. Confirma el importe vigente antes de reservar.","성인 요금은 총 US$179(US$169 + 수수료 US$10), 만 6~11세 어린이 요금은 총 US$159(US$149 + 수수료 US$10)입니다. US$10 수수료는 공급업체에 직접 지불합니다. 2026년 12월 7일 기준 환율로 각각 약 $3,530 및 $3,140 MXN에 해당합니다. 예약 전에 현재 요금을 확인하세요."],["Traje de baño, toalla, cambio de ropa, sombrero o gorra, lentes de sol, ropa de protección solar, zapatos para agua y dinero extra para gastos personales.","수영복, 수건, 여벌 옷, 모자, 선글라스, 자외선 차단 의류, 아쿠아슈즈 및 개인 경비를 준비하세요."],["Las condiciones de modificación, cancelación y reembolso dependen del operador. Solicita y confirma por escrito la política específica antes de realizar cualquier pago.","변경, 취소 및 환불 조건은 운영업체에 따라 다릅니다. 결제 전에 구체적인 정책을 서면으로 요청하고 확인하세요."],["US$179 total por adulto · US$159 total por niño de 6 a 11 años. Envíanos tu fecha, hotel y número de viajeros: te confirmamos disponibilidad y recogida.","성인 총 US$179 · 만 6~11세 어린이 총 US$159. 날짜, 호텔 및 여행 인원을 보내주시면 예약 가능 여부와 픽업 정보를 확인해 드립니다."]]),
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


/* Akumal: textos completos de la landing para RU, PL, KO y DE. */
const AKUMAL_FULL={
ru:{
"Una experiencia para recordar":"Впечатление, которое запомнится",
"Sumérgete en un asombroso cenote maya":"Погрузитесь в удивительный сенот майя",
"Sumérgete en aguas cristalinas":"Погрузитесь в кристально чистую воду",
"Disfruta un refrescante baño en un cenote y contempla las formaciones naturales que hacen únicos estos espacios de la península.":"Освежитесь в сеноте и полюбуйтесь природными образованиями, которые делают эти места полуострова уникальными.",
"Observa tortugas en su hábitat":"Наблюдайте за черепахами в их естественной среде",
"Practica snorkel en la bahía de Akumal para observar tortugas y peces con guía y siguiendo las indicaciones de conservación.":"Займитесь сноркелингом в бухте Акумаль, чтобы увидеть черепах и рыб вместе с гидом, соблюдая правила охраны природы.",
"Termina el día frente al mar":"Завершите день у моря",
"Disfruta un almuerzo en el beach club y regálate un momento para descansar, mirar el Caribe y recargar energía.":"Пообедайте в пляжном клубе, отдохните, полюбуйтесь Карибским морем и восстановите силы.",
"Una experiencia en tres momentos":"Три впечатления в одной поездке",
"Del mundo subterráneo al azul del Caribe":"От подземного мира к лазури Карибского моря",
"Una experiencia de medio día que reúne tres favoritos de la Riviera Maya. Viaja con transporte incluido, disfruta las actividades con guía y termina con almuerzo en un beach club. La duración de las actividades es de aproximadamente 4½ horas, más traslados.":"Поездка на полдня объединяет три главных впечатления Ривьеры-Майя. Трансфер включён: наслаждайтесь активностями с гидом и завершите день обедом в пляжном клубе. Продолжительность активностей — около 4,5 часа, не считая трансфера.",
"Tu experiencia incluye":"Что включено в экскурсию",
"Todo lo esencial para disfrutar el recorrido":"Всё необходимое для комфортной поездки",
"Incluido en la experiencia":"Включено в экскурсию",
"Transporte redondo desde hoteles o puntos seleccionados, sujeto a confirmación.":"Трансфер туда и обратно из отелей или выбранных точек, по предварительному подтверждению.",
"Guía turístico bilingüe.":"Двуязычный гид.",
"Acceso al cenote y a las actividades indicadas.":"Посещение сенота и участие в указанных мероприятиях.",
"Snorkel, visor y chaleco salvavidas.":"Снаряжение для сноркелинга, маска и спасательный жилет.",
"Snack y agua durante el recorrido.":"Перекус и вода во время экскурсии.",
"Almuerzo en el beach club.":"Обед в пляжном клубе.",
"Precio total y zona de operación":"Полная стоимость и зона обслуживания",
"Adulto:":"Взрослый:",
"Niño de 6 a 11 años:":"Ребёнок от 6 до 11 лет:",
"La cuota de US$10 por persona se paga directamente al proveedor.":"Сбор 10 долларов США с человека оплачивается непосредственно поставщику услуг.",
"Zona de salida:":"Место отправления:",
"El punto y horario de recogida se confirman según tu hotel.":"Место и время встречи подтверждаются в зависимости от вашего отеля.",
"Incluido / No incluido":"Включено / Не включено",
"Incluye:":"Включено:",
"No incluye:":"Не включено:",
"Bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"Дополнительные напитки, включая алкогольные, фотографии, чаевые и личные покупки.",
"Duración de actividades: aproximadamente 4½ horas, más traslados. Edad mínima: 6 años. Altura mínima: 120 cm.":"Продолжительность активностей — около 4,5 часа плюс трансфер. Минимальный возраст: 6 лет. Минимальный рост: 120 см.",
"Importante:":"Важная информация:",
"los importes en MXN son aproximados y pueden variar con el tipo de cambio y el método de pago. La tarifa se reconfirma antes de reservar. La cuota de US$10 está contemplada en el total, pero se entrega directamente al proveedor. Los avistamientos de fauna silvestre no pueden garantizarse; las tortugas deben observarse sin tocarlas ni perseguirlas.":"Суммы в мексиканских песо являются приблизительными и могут меняться в зависимости от курса валют и способа оплаты. Стоимость подтверждается перед бронированием. Сбор 10 долларов США включён в общую сумму, но оплачивается непосредственно поставщику. Встреча с дикими животными не гарантируется; черепах нельзя трогать или преследовать.",
"Política de cambios y cancelación:":"Условия изменения и отмены:",
"las condiciones de modificación, cancelación y reembolso dependen del operador. Antes de realizar cualquier pago, solicita y confirma por escrito la política aplicable a tu fecha de reserva.":"Условия изменения, отмены и возврата зависят от оператора. До оплаты запросите и получите письменное подтверждение правил, действующих для вашей даты.",
"¿Es para ti?":"Подойдёт ли это вам?",
"Una aventura para disfrutar el agua y la naturaleza":"Приключение для любителей воды и природы",
"Te va a encantar si…":"Вам понравится, если…",
"Te gusta nadar, descubrir paisajes naturales, practicar snorkel y combinar aventura con un rato de descanso en la playa. Es una opción para familias con niñas y niños que cumplan los requisitos de edad y altura.":"Вам нравится плавать, открывать природные уголки, заниматься сноркелингом и сочетать приключения с отдыхом на пляже. Подходит семьям с детьми, соответствующими требованиям по возрасту и росту.",
"Ten en cuenta si…":"Обратите внимание:",
"Hay caminatas, escaleras y actividades acuáticas. No es la mejor opción para personas con movilidad reducida o que no se sientan cómodas en el agua. Consulta las condiciones de salud y seguridad con el operador antes de reservar.":"Маршрут включает прогулки, лестницы и водные активности. Он может не подойти людям с ограниченной подвижностью или тем, кто неуверенно чувствует себя в воде. Перед бронированием уточните у оператора требования по здоровью и безопасности.",
"Lo que necesitas saber":"Что важно знать",
"¿Cuánto dura el tour?":"Сколько длится экскурсия?",
"Las actividades duran aproximadamente 4½ horas. El tiempo total aumenta con el traslado desde y hacia tu hotel.":"Активности длятся около 4,5 часа. Общее время увеличивается за счёт трансфера из отеля и обратно.",
"¿Desde dónde sale y a qué hora?":"Откуда и во сколько отправление?",
"El operador ofrece salidas desde Cancún y Riviera Maya. La hora y el punto exactos de recogida, así como el regreso estimado, se confirman según la ubicación de tu hotel y la fecha. No publicamos un horario fijo porque el operador no especifica uno para todos los hoteles.":"Оператор организует выезды из Канкуна и Ривьеры-Майя. Точное время и место встречи, а также ориентировочное время возвращения подтверждаются с учётом расположения отеля и даты. Единого расписания для всех отелей нет.",
"¿Tengo que saber nadar?":"Нужно ли уметь плавать?",
"Es una experiencia acuática y se recomienda sentirse cómodo en el agua. El chaleco salvavidas es obligatorio durante las actividades de snorkel, de acuerdo con las indicaciones del operador.":"Это водная экскурсия, поэтому важно уверенно чувствовать себя в воде. Во время сноркелинга спасательный жилет обязателен согласно указаниям оператора.",
"¿Se puede garantizar que veremos tortugas?":"Можно ли гарантировать встречу с черепахами?",
"No. Son animales silvestres y los avistamientos no se pueden garantizar. La actividad debe realizarse respetando las indicaciones del guía y sin tocar, alimentar ni perseguir a las tortugas.":"Нет. Это дикие животные, поэтому встречу с ними гарантировать нельзя. Следуйте указаниям гида; черепах нельзя трогать, кормить или преследовать.",
"¿Cuál es el precio total?":"Какова полная стоимость?",
"El precio es US$179 total por adulto (US$169 + cuota US$10) y US$159 total por niño de 6 a 11 años (US$149 + cuota US$10). La cuota de US$10 se entrega directamente al proveedor. En pesos equivale aproximadamente a $3,530 y $3,140 MXN, respectivamente, al tipo de cambio de referencia del 7 de diciembre de 2026. Confirma el importe vigente antes de reservar.":"Полная стоимость составляет 179 долларов США за взрослого (169 долларов + сбор 10 долларов) и 159 долларов за ребёнка 6–11 лет (149 долларов + сбор 10 долларов). Сбор 10 долларов оплачивается непосредственно поставщику. Ориентировочная стоимость в мексиканских песо — 3 530 и 3 140 соответственно. Перед бронированием уточните актуальную цену.",
"¿Qué debo llevar?":"Что взять с собой?",
"Traje de baño, toalla, cambio de ropa, sombrero o gorra, lentes de sol, ropa de protección solar, zapatos para agua y dinero extra para gastos personales.":"Купальник, полотенце, сменную одежду, шляпу или кепку, солнцезащитные очки, одежду с защитой от солнца, обувь для воды и деньги на личные расходы.",
"¿Cuál es la política de cambios o cancelación?":"Каковы условия изменения или отмены бронирования?",
"Las condiciones de modificación, cancelación y reembolso dependen del operador. Solicita y confirma por escrito la política específica antes de realizar cualquier pago.":"Условия изменения, отмены и возврата зависят от оператора. До оплаты запросите письменное подтверждение конкретных условий.",
"TU PRÓXIMA EXPERIENCIA COMIENZA AQUÍ":"ВАШЕ СЛЕДУЮЩЕЕ ПРИКЛЮЧЕНИЕ НАЧИНАЕТСЯ ЗДЕСЬ",
"¿Listo para vivir cenote, tortugas y playa?":"Готовы открыть для себя сенот, черепах и пляж?",
"US$179 total por adulto · US$159 total por niño de 6 a 11 años. Envíanos tu fecha, hotel y número de viajeros: te confirmamos disponibilidad y recogida.":"179 долларов США за взрослого · 159 долларов США за ребёнка 6–11 лет. Отправьте нам дату, название отеля и количество путешественников — мы подтвердим наличие мест и трансфер.",
"Cotizar por WhatsApp →":"Запросить цену в WhatsApp →","Cotizar →":"Запросить цену →","Cotizar · US$179":"Узнать цену · US$179","Recomendar":"Поделиться"
},
pl:{
"Una experiencia para recordar":"Niezapomniane przeżycie",
"Sumérgete en un asombroso cenote maya":"Zanurz się w niezwykłym majańskim cenote",
"Sumérgete en aguas cristalinas":"Zanurz się w krystalicznie czystej wodzie",
"Disfruta un refrescante baño en un cenote y contempla las formaciones naturales que hacen únicos estos espacios de la península.":"Odśwież się podczas kąpieli w cenote i podziwiaj naturalne formacje, które czynią te miejsca na półwyspie wyjątkowymi.",
"Observa tortugas en su hábitat":"Obserwuj żółwie w ich naturalnym środowisku",
"Practica snorkel en la bahía de Akumal para observar tortugas y peces con guía y siguiendo las indicaciones de conservación.":"Snorkeluj w zatoce Akumal z przewodnikiem, aby obserwować żółwie i ryby, przestrzegając zasad ochrony przyrody.",
"Termina el día frente al mar":"Zakończ dzień nad morzem",
"Disfruta un almuerzo en el beach club y regálate un momento para descansar, mirar el Caribe y recargar energía.":"Zjedz lunch w klubie plażowym, odpocznij, podziwiaj Karaiby i nabierz nowych sił.",
"Una experiencia en tres momentos":"Trzy atrakcje podczas jednej wycieczki",
"Del mundo subterráneo al azul del Caribe":"Od podziemnego świata po błękit Karaibów",
"Una experiencia de medio día que reúne tres favoritos de la Riviera Maya. Viaja con transporte incluido, disfruta las actividades con guía y termina con almuerzo en un beach club. La duración de las actividades es de aproximadamente 4½ horas, más traslados.":"Półdniowa wycieczka łączy trzy największe atrakcje Riwiery Majów. Transport jest wliczony w cenę; skorzystaj z atrakcji pod opieką przewodnika i zakończ dzień lunchem w klubie plażowym. Aktywności trwają około 4,5 godziny, nie licząc transferów.",
"Tu experiencia incluye":"Co obejmuje wycieczka",
"Todo lo esencial para disfrutar el recorrido":"Wszystko, czego potrzebujesz, aby cieszyć się wycieczką",
"Incluido en la experiencia":"W cenie wycieczki",
"Transporte redondo desde hoteles o puntos seleccionados, sujeto a confirmación.":"Transport w obie strony z hoteli lub wybranych punktów, po potwierdzeniu.",
"Guía turístico bilingüe.":"Dwujęzyczny przewodnik.",
"Acceso al cenote y a las actividades indicadas.":"Wstęp do cenote i udział w wymienionych atrakcjach.",
"Snorkel, visor y chaleco salvavidas.":"Sprzęt do snorkelingu, maska i kamizelka ratunkowa.",
"Snack y agua durante el recorrido.":"Przekąska i woda podczas wycieczki.",
"Almuerzo en el beach club.":"Lunch w klubie plażowym.",
"Precio total y zona de operación":"Cena całkowita i obszar obsługi",
"Adulto:":"Osoba dorosła:","Niño de 6 a 11 años:":"Dziecko w wieku 6–11 lat:",
"La cuota de US$10 por persona se paga directamente al proveedor.":"Opłata w wysokości 10 USD od osoby jest przekazywana bezpośrednio usługodawcy.",
"Zona de salida:":"Miejsce wyjazdu:",
"El punto y horario de recogida se confirman según tu hotel.":"Miejsce i godzina odbioru są potwierdzane w zależności od hotelu.",
"Incluido / No incluido":"W cenie / Poza ceną","Incluye:":"W cenie:","No incluye:":"Poza ceną:",
"Bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"Dodatkowe napoje, w tym alkoholowe, zdjęcia, napiwki i zakupy osobiste.",
"Duración de actividades: aproximadamente 4½ horas, más traslados. Edad mínima: 6 años. Altura mínima: 120 cm.":"Czas trwania atrakcji: około 4,5 godziny plus transfery. Minimalny wiek: 6 lat. Minimalny wzrost: 120 cm.",
"Importante:":"Ważne informacje:",
"los importes en MXN son aproximados y pueden variar con el tipo de cambio y el método de pago. La tarifa se reconfirma antes de reservar. La cuota de US$10 está contemplada en el total, pero se entrega directamente al proveedor. Los avistamientos de fauna silvestre no pueden garantizarse; las tortugas deben observarse sin tocarlas ni perseguirlas.":"Kwoty w MXN są orientacyjne i mogą się zmieniać w zależności od kursu walut i metody płatności. Cena zostanie potwierdzona przed rezerwacją. Opłata 10 USD jest uwzględniona w sumie, ale przekazuje się ją bezpośrednio usługodawcy. Nie można zagwarantować spotkania z dzikimi zwierzętami; żółwi nie wolno dotykać ani za nimi podążać.",
"Política de cambios y cancelación:":"Zasady zmian i anulowania:",
"las condiciones de modificación, cancelación y reembolso dependen del operador. Antes de realizar cualquier pago, solicita y confirma por escrito la política aplicable a tu fecha de reserva.":"Warunki zmian, anulowania i zwrotów zależą od operatora. Przed dokonaniem płatności poproś o pisemne potwierdzenie zasad obowiązujących w terminie rezerwacji.",
"¿Es para ti?":"Czy to wycieczka dla Ciebie?",
"Una aventura para disfrutar el agua y la naturaleza":"Przygoda dla miłośników wody i natury",
"Te va a encantar si…":"Pokochasz tę wycieczkę, jeśli…",
"Te gusta nadar, descubrir paisajes naturales, practicar snorkel y combinar aventura con un rato de descanso en la playa. Es una opción para familias con niñas y niños que cumplan los requisitos de edad y altura.":"Lubisz pływać, odkrywać przyrodę, nurkować z rurką i łączyć przygodę z odpoczynkiem na plaży. To dobra propozycja dla rodzin z dziećmi spełniającymi wymagania dotyczące wieku i wzrostu.",
"Ten en cuenta si…":"Warto pamiętać:",
"Hay caminatas, escaleras y actividades acuáticas. No es la mejor opción para personas con movilidad reducida o que no se sientan cómodas en el agua. Consulta las condiciones de salud y seguridad con el operador antes de reservar.":"Trasa obejmuje spacery, schody i aktywności wodne. Może nie być odpowiednia dla osób o ograniczonej sprawności ruchowej lub nieczujących się pewnie w wodzie. Przed rezerwacją skonsultuj z operatorem wymagania zdrowotne i zasady bezpieczeństwa.",
"Lo que necesitas saber":"Wszystko, co warto wiedzieć",
"¿Cuánto dura el tour?":"Jak długo trwa wycieczka?",
"Las actividades duran aproximadamente 4½ horas. El tiempo total aumenta con el traslado desde y hacia tu hotel.":"Atrakcje trwają około 4,5 godziny. Całkowity czas wydłuża się o transfer z hotelu i z powrotem.",
"¿Desde dónde sale y a qué hora?":"Skąd i o której godzinie jest wyjazd?",
"El operador ofrece salidas desde Cancún y Riviera Maya. La hora y el punto exactos de recogida, así como el regreso estimado, se confirman según la ubicación de tu hotel y la fecha. No publicamos un horario fijo porque el operador no especifica uno para todos los hoteles.":"Operator organizuje wyjazdy z Cancún i Riwiery Majów. Dokładne miejsce i godzinę odbioru oraz przewidywany powrót potwierdzimy na podstawie lokalizacji hotelu i daty. Nie podajemy jednej stałej godziny dla wszystkich hoteli.",
"¿Tengo que saber nadar?":"Czy muszę umieć pływać?",
"Es una experiencia acuática y se recomienda sentirse cómodo en el agua. El chaleco salvavidas es obligatorio durante las actividades de snorkel, de acuerdo con las indicaciones del operador.":"To atrakcja wodna, dlatego zaleca się swobodne poruszanie się w wodzie. Podczas snorkelingu kamizelka ratunkowa jest obowiązkowa zgodnie z zaleceniami operatora.",
"¿Se puede garantizar que veremos tortugas?":"Czy można zagwarantować, że zobaczymy żółwie?",
"No. Son animales silvestres y los avistamientos no se pueden garantizar. La actividad debe realizarse respetando las indicaciones del guía y sin tocar, alimentar ni perseguir a las tortugas.":"Nie. To dzikie zwierzęta, więc spotkania z nimi nie można zagwarantować. Należy przestrzegać wskazówek przewodnika i nie dotykać, nie karmić ani nie ścigać żółwi.",
"¿Cuál es el precio total?":"Jaka jest cena całkowita?",
"El precio es US$179 total por adulto (US$169 + cuota US$10) y US$159 total por niño de 6 a 11 años (US$149 + cuota US$10). La cuota de US$10 se entrega directamente al proveedor. En pesos equivale aproximadamente a $3,530 y $3,140 MXN, respectivamente, al tipo de cambio de referencia del 7 de diciembre de 2026. Confirma el importe vigente antes de reservar.":"Cena całkowita wynosi 179 USD za osobę dorosłą (169 USD + opłata 10 USD) i 159 USD za dziecko w wieku 6–11 lat (149 USD + opłata 10 USD). Opłatę 10 USD przekazuje się bezpośrednio usługodawcy. Orientacyjnie to 3530 i 3140 MXN. Przed rezerwacją potwierdź aktualną cenę.",
"¿Qué debo llevar?":"Co należy zabrać?",
"Traje de baño, toalla, cambio de ropa, sombrero o gorra, lentes de sol, ropa de protección solar, zapatos para agua y dinero extra para gastos personales.":"Strój kąpielowy, ręcznik, ubranie na zmianę, kapelusz lub czapkę, okulary przeciwsłoneczne, odzież chroniącą przed słońcem, buty do wody i dodatkowe pieniądze na wydatki osobiste.",
"¿Cuál es la política de cambios o cancelación?":"Jakie są zasady zmian i anulowania rezerwacji?",
"Las condiciones de modificación, cancelación y reembolso dependen del operador. Solicita y confirma por escrito la política específica antes de realizar cualquier pago.":"Warunki zmian, anulowania i zwrotów zależą od operatora. Przed płatnością poproś o pisemne potwierdzenie szczegółowych zasad.",
"TU PRÓXIMA EXPERIENCIA COMIENZA AQUÍ":"TWOJA NASTĘPNA PRZYGODA ZACZYNA SIĘ TUTAJ",
"¿Listo para vivir cenote, tortugas y playa?":"Gotowy na cenote, żółwie i plażę?",
"US$179 total por adulto · US$159 total por niño de 6 a 11 años. Envíanos tu fecha, hotel y número de viajeros: te confirmamos disponibilidad y recogida.":"179 USD za osobę dorosłą · 159 USD za dziecko w wieku 6–11 lat. Wyślij nam datę, nazwę hotelu i liczbę podróżnych — potwierdzimy dostępność i odbiór.",
"Cotizar por WhatsApp →":"Zapytaj przez WhatsApp →","Cotizar →":"Zapytaj o cenę →","Cotizar · US$179":"Zapytaj o cenę · US$179","Recomendar":"Poleć"
},
ko:{
"Una experiencia para recordar":"오래 기억에 남을 경험",
"Sumérgete en un asombroso cenote maya":"아름다운 마야 세노테에 몸을 담가 보세요",
"Sumérgete en aguas cristalinas":"맑고 투명한 물속으로 들어가 보세요",
"Disfruta un refrescante baño en un cenote y contempla las formaciones naturales que hacen únicos estos espacios de la península.":"세노테에서 시원하게 수영하고 유카탄반도의 특별한 자연 지형을 감상하세요.",
"Observa tortugas en su hábitat":"자연 서식지에서 바다거북 관찰하기",
"Practica snorkel en la bahía de Akumal para observar tortugas y peces con guía y siguiendo las indicaciones de conservación.":"가이드와 함께 아쿠말 만에서 스노클링을 즐기며 자연 보호 지침을 지켜 바다거북과 물고기를 관찰하세요.",
"Termina el día frente al mar":"바다를 바라보며 하루 마무리하기",
"Disfruta un almuerzo en el beach club y regálate un momento para descansar, mirar el Caribe y recargar energía.":"비치 클럽에서 점심을 즐기고 카리브해를 바라보며 휴식과 재충전의 시간을 가져보세요.",
"Una experiencia en tres momentos":"세 가지 즐거움을 한 번에",
"Del mundo subterráneo al azul del Caribe":"지하의 신비에서 카리브해의 푸른 바다까지",
"Una experiencia de medio día que reúne tres favoritos de la Riviera Maya. Viaja con transporte incluido, disfruta las actividades con guía y termina con almuerzo en un beach club. La duración de las actividades es de aproximadamente 4½ horas, más traslados.":"리비에라 마야의 인기 체험 세 가지를 반나절에 즐기는 일정입니다. 교통편이 포함되어 있으며 가이드와 함께 활동을 즐긴 뒤 비치 클럽에서 점심으로 마무리합니다. 활동 시간은 이동 시간을 제외하고 약 4시간 30분입니다.",
"Tu experiencia incluye":"포함 사항",
"Todo lo esencial para disfrutar el recorrido":"여행을 즐기는 데 필요한 모든 것",
"Incluido en la experiencia":"체험에 포함된 항목",
"Transporte redondo desde hoteles o puntos seleccionados, sujeto a confirmación.":"호텔 또는 지정 장소에서 왕복 교통편 제공(확인 필요).",
"Guía turístico bilingüe.":"이중 언어 가이드.",
"Acceso al cenote y a las actividades indicadas.":"세노테 입장 및 안내된 활동 이용.",
"Snorkel, visor y chaleco salvavidas.":"스노클링 장비, 마스크 및 구명조끼.",
"Snack y agua durante el recorrido.":"일정 중 간식과 물.",
"Almuerzo en el beach club.":"비치 클럽 점심 식사.",
"Precio total y zona de operación":"총 요금 및 운영 지역",
"Adulto:":"성인:","Niño de 6 a 11 años:":"만 6~11세 어린이:",
"La cuota de US$10 por persona se paga directamente al proveedor.":"1인당 미화 10달러의 요금은 제공업체에 직접 지불합니다.",
"Zona de salida:":"출발 지역:",
"El punto y horario de recogida se confirman según tu hotel.":"픽업 장소와 시간은 호텔에 따라 확인됩니다.",
"Incluido / No incluido":"포함 / 불포함","Incluye:":"포함:","No incluye:":"불포함:",
"Bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"추가 음료(주류 포함), 사진, 팁 및 개인 구매는 포함되지 않습니다.",
"Duración de actividades: aproximadamente 4½ horas, más traslados. Edad mínima: 6 años. Altura mínima: 120 cm.":"활동 시간은 이동 시간을 제외하고 약 4시간 30분입니다. 최소 연령: 만 6세. 최소 키: 120cm.",
"Importante:":"중요 안내:",
"los importes en MXN son aproximados y pueden variar con el tipo de cambio y el método de pago. La tarifa se reconfirma antes de reservar. La cuota de US$10 está contemplada en el total, pero se entrega directamente al proveedor. Los avistamientos de fauna silvestre no pueden garantizarse; las tortugas deben observarse sin tocarlas ni perseguirlas.":"멕시코 페소 금액은 대략적인 금액이며 환율과 결제 방법에 따라 달라질 수 있습니다. 예약 전에 요금을 다시 확인합니다. 미화 10달러 요금은 총액에 포함되어 있지만 제공업체에 직접 지불합니다. 야생동물 관찰은 보장되지 않으며 바다거북을 만지거나 쫓아가서는 안 됩니다.",
"Política de cambios y cancelación:":"변경 및 취소 정책:",
"las condiciones de modificación, cancelación y reembolso dependen del operador. Antes de realizar cualquier pago, solicita y confirma por escrito la política aplicable a tu fecha de reserva.":"변경, 취소 및 환불 조건은 운영업체에 따라 다릅니다. 결제 전에 예약 날짜에 적용되는 정책을 서면으로 확인하세요.",
"¿Es para ti?":"이런 분께 추천합니다",
"Una aventura para disfrutar el agua y la naturaleza":"물과 자연을 즐기는 모험",
"Te va a encantar si…":"다음과 같은 분께 추천해요…",
"Te gusta nadar, descubrir paisajes naturales, practicar snorkel y combinar aventura con un rato de descanso en la playa. Es una opción para familias con niñas y niños que cumplan los requisitos de edad y altura.":"수영과 자연 경관 탐험, 스노클링을 좋아하고 모험과 해변 휴식을 함께 즐기고 싶은 분께 추천합니다. 연령과 키 요건을 충족하는 어린이가 있는 가족에게도 적합합니다.",
"Ten en cuenta si…":"다음 사항을 확인하세요…",
"Hay caminatas, escaleras y actividades acuáticas. No es la mejor opción para personas con movilidad reducida o que no se sientan cómodas en el agua. Consulta las condiciones de salud y seguridad con el operador antes de reservar.":"도보 이동, 계단 및 수상 활동이 포함됩니다. 거동이 불편하거나 물에서 편안함을 느끼지 못하는 분에게는 적합하지 않을 수 있습니다. 예약 전에 운영업체에 건강 및 안전 조건을 확인하세요.",
"Lo que necesitas saber":"꼭 알아두세요",
"¿Cuánto dura el tour?":"투어는 얼마나 걸리나요?",
"Las actividades duran aproximadamente 4½ horas. El tiempo total aumenta con el traslado desde y hacia tu hotel.":"활동은 약 4시간 30분 동안 진행됩니다. 호텔 왕복 이동 시간은 별도입니다.",
"¿Desde dónde sale y a qué hora?":"어디에서 몇 시에 출발하나요?",
"El operador ofrece salidas desde Cancún y Riviera Maya. La hora y el punto exactos de recogida, así como el regreso estimado, se confirman según la ubicación de tu hotel y la fecha. No publicamos un horario fijo porque el operador no especifica uno para todos los hoteles.":"운영업체는 칸쿤과 리비에라 마야에서 출발합니다. 정확한 픽업 시간과 장소 및 예상 귀환 시간은 호텔 위치와 날짜에 따라 확인됩니다. 모든 호텔에 공통으로 적용되는 고정 시간은 없습니다.",
"¿Tengo que saber nadar?":"수영을 할 줄 알아야 하나요?",
"Es una experiencia acuática y se recomienda sentirse cómodo en el agua. El chaleco salvavidas es obligatorio durante las actividades de snorkel, de acuerdo con las indicaciones del operador.":"수상 체험이므로 물속에서 편안함을 느끼는 것이 좋습니다. 스노클링 중에는 운영업체 지침에 따라 구명조끼 착용이 필수입니다.",
"¿Se puede garantizar que veremos tortugas?":"바다거북을 반드시 볼 수 있나요?",
"No. Son animales silvestres y los avistamientos no se pueden garantizar. La actividad debe realizarse respetando las indicaciones del guía y sin tocar, alimentar ni perseguir a las tortugas.":"아니요. 야생동물이므로 관찰을 보장할 수 없습니다. 가이드의 안내를 따르고 바다거북을 만지거나 먹이를 주거나 쫓아가지 마세요.",
"¿Cuál es el precio total?":"총 요금은 얼마인가요?",
"El precio es US$179 total por adulto (US$169 + cuota US$10) y US$159 total por niño de 6 a 11 años (US$149 + cuota US$10). La cuota de US$10 se entrega directamente al proveedor. En pesos equivale aproximadamente a $3,530 y $3,140 MXN, respectivamente, al tipo de cambio de referencia del 7 de diciembre de 2026. Confirma el importe vigente antes de reservar.":"성인 총액은 미화 179달러(169달러 + 수수료 10달러), 만 6~11세 어린이 총액은 미화 159달러(149달러 + 수수료 10달러)입니다. 수수료 10달러는 제공업체에 직접 지불합니다. 멕시코 페소 환산액은 약 3,530페소와 3,140페소입니다. 예약 전에 최신 금액을 확인하세요.",
"¿Qué debo llevar?":"무엇을 준비해야 하나요?",
"Traje de baño, toalla, cambio de ropa, sombrero o gorra, lentes de sol, ropa de protección solar, zapatos para agua y dinero extra para gastos personales.":"수영복, 수건, 여벌 옷, 모자, 선글라스, 자외선 차단 의류, 아쿠아슈즈 및 개인 경비를 준비하세요.",
"¿Cuál es la política de cambios o cancelación?":"변경 및 취소 정책은 어떻게 되나요?",
"Las condiciones de modificación, cancelación y reembolso dependen del operador. Solicita y confirma por escrito la política específica antes de realizar cualquier pago.":"변경, 취소 및 환불 조건은 운영업체에 따라 다릅니다. 결제 전에 구체적인 정책을 서면으로 확인하세요.",
"TU PRÓXIMA EXPERIENCIA COMIENZA AQUÍ":"다음 여행의 시작",
"¿Listo para vivir cenote, tortugas y playa?":"세노테와 바다거북, 해변을 만날 준비가 되셨나요?",
"US$179 total por adulto · US$159 total por niño de 6 a 11 años. Envíanos tu fecha, hotel y número de viajeros: te confirmamos disponibilidad y recogida.":"성인 미화 179달러 · 만 6~11세 어린이 미화 159달러. 날짜, 호텔 및 여행 인원을 보내주시면 예약 가능 여부와 픽업을 확인해 드립니다.",
"Cotizar por WhatsApp →":"WhatsApp으로 견적 문의 →","Cotizar →":"견적 문의 →","Cotizar · US$179":"견적 문의 · US$179","Recomendar":"공유"
},
de:{
"Una experiencia para recordar":"Ein unvergessliches Erlebnis",
"Sumérgete en un asombroso cenote maya":"Tauchen Sie in eine beeindruckende Maya-Cenote ein",
"Sumérgete en aguas cristalinas":"Tauchen Sie in kristallklares Wasser ein",
"Disfruta un refrescante baño en un cenote y contempla las formaciones naturales que hacen únicos estos espacios de la península.":"Genießen Sie ein erfrischendes Bad in einer Cenote und bewundern Sie die natürlichen Formationen, die diese Orte der Halbinsel einzigartig machen.",
"Observa tortugas en su hábitat":"Beobachten Sie Schildkröten in ihrem natürlichen Lebensraum",
"Practica snorkel en la bahía de Akumal para observar tortugas y peces con guía y siguiendo las indicaciones de conservación.":"Schnorcheln Sie mit einem Guide in der Bucht von Akumal, um Schildkröten und Fische zu beobachten, und beachten Sie dabei die Naturschutzregeln.",
"Termina el día frente al mar":"Lassen Sie den Tag am Meer ausklingen",
"Disfruta un almuerzo en el beach club y regálate un momento para descansar, mirar el Caribe y recargar energía.":"Genießen Sie ein Mittagessen im Beach Club, entspannen Sie sich mit Blick auf die Karibik und tanken Sie neue Energie.",
"Una experiencia en tres momentos":"Drei Erlebnisse bei einem Ausflug",
"Del mundo subterráneo al azul del Caribe":"Von der unterirdischen Welt bis zum Blau der Karibik",
"Una experiencia de medio día que reúne tres favoritos de la Riviera Maya. Viaja con transporte incluido, disfruta las actividades con guía y termina con almuerzo en un beach club. La duración de las actividades es de aproximadamente 4½ horas, más traslados.":"Ein Halbtagesausflug mit drei Highlights der Riviera Maya. Der Transport ist inklusive. Erleben Sie die Aktivitäten mit Guide und lassen Sie den Ausflug mit einem Mittagessen im Beach Club ausklingen. Die Aktivitäten dauern etwa 4,5 Stunden zuzüglich Transfers.",
"Tu experiencia incluye":"Das ist in Ihrem Erlebnis enthalten",
"Todo lo esencial para disfrutar el recorrido":"Alles, was Sie für einen gelungenen Ausflug brauchen",
"Incluido en la experiencia":"Im Erlebnis enthalten",
"Transporte redondo desde hoteles o puntos seleccionados, sujeto a confirmación.":"Hin- und Rücktransfer von Hotels oder ausgewählten Treffpunkten, vorbehaltlich Bestätigung.",
"Guía turístico bilingüe.":"Zweisprachiger Reiseleiter.",
"Acceso al cenote y a las actividades indicadas.":"Zugang zur Cenote und zu den angegebenen Aktivitäten.",
"Snorkel, visor y chaleco salvavidas.":"Schnorchelausrüstung, Maske und Schwimmweste.",
"Snack y agua durante el recorrido.":"Snack und Wasser während des Ausflugs.",
"Almuerzo en el beach club.":"Mittagessen im Beach Club.",
"Precio total y zona de operación":"Gesamtpreis und Einsatzgebiet",
"Adulto:":"Erwachsene:","Niño de 6 a 11 años:":"Kind von 6 bis 11 Jahren:",
"La cuota de US$10 por persona se paga directamente al proveedor.":"Die Gebühr von 10 US-Dollar pro Person wird direkt an den Anbieter gezahlt.",
"Zona de salida:":"Abfahrtsgebiet:",
"El punto y horario de recogida se confirman según tu hotel.":"Abholort und Abholzeit werden je nach Hotel bestätigt.",
"Incluido / No incluido":"Inklusive / Nicht inklusive","Incluye:":"Inklusive:","No incluye:":"Nicht inklusive:",
"Bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"Zusätzliche Getränke (einschließlich alkoholischer Getränke), Fotos, Trinkgelder und persönliche Einkäufe.",
"Duración de actividades: aproximadamente 4½ horas, más traslados. Edad mínima: 6 años. Altura mínima: 120 cm.":"Dauer der Aktivitäten: etwa 4,5 Stunden zuzüglich Transfers. Mindestalter: 6 Jahre. Mindestgröße: 120 cm.",
"Importante:":"Wichtige Informationen:",
"los importes en MXN son aproximados y pueden variar con el tipo de cambio y el método de pago. La tarifa se reconfirma antes de reservar. La cuota de US$10 está contemplada en el total, pero se entrega directamente al proveedor. Los avistamientos de fauna silvestre no pueden garantizarse; las tortugas deben observarse sin tocarlas ni perseguirlas.":"Die MXN-Beträge sind Richtwerte und können je nach Wechselkurs und Zahlungsmethode variieren. Der Preis wird vor der Buchung erneut bestätigt. Die Gebühr von 10 US-Dollar ist im Gesamtpreis enthalten, wird jedoch direkt an den Anbieter gezahlt. Sichtungen wild lebender Tiere können nicht garantiert werden. Schildkröten dürfen weder berührt noch verfolgt werden.",
"Política de cambios y cancelación:":"Änderungs- und Stornierungsbedingungen:",
"las condiciones de modificación, cancelación y reembolso dependen del operador. Antes de realizar cualquier pago, solicita y confirma por escrito la política aplicable a tu fecha de reserva.":"Die Bedingungen für Änderungen, Stornierungen und Rückerstattungen legt der Anbieter fest. Bitte lassen Sie sich die für Ihr Buchungsdatum geltenden Bedingungen vor einer Zahlung schriftlich bestätigen.",
"¿Es para ti?":"Ist dieses Erlebnis das Richtige für Sie?",
"Una aventura para disfrutar el agua y la naturaleza":"Ein Abenteuer für Natur- und Wasserliebhaber",
"Te va a encantar si…":"Es wird Ihnen gefallen, wenn …",
"Te gusta nadar, descubrir paisajes naturales, practicar snorkel y combinar aventura con un rato de descanso en la playa. Es una opción para familias con niñas y niños que cumplan los requisitos de edad y altura.":"Sie gerne schwimmen, Naturlandschaften entdecken, schnorcheln und Abenteuer mit Erholung am Strand verbinden. Das Erlebnis eignet sich für Familien mit Kindern, die die Alters- und Größenanforderungen erfüllen.",
"Ten en cuenta si…":"Bitte beachten Sie:",
"Hay caminatas, escaleras y actividades acuáticas. No es la mejor opción para personas con movilidad reducida o que no se sientan cómodas en el agua. Consulta las condiciones de salud y seguridad con el operador antes de reservar.":"Der Ausflug umfasst Fußwege, Treppen und Wasseraktivitäten. Für Personen mit eingeschränkter Mobilität oder Unsicherheit im Wasser ist er möglicherweise nicht geeignet. Klären Sie die Gesundheits- und Sicherheitsanforderungen vor der Buchung mit dem Anbieter.",
"Lo que necesitas saber":"Wissenswertes",
"¿Cuánto dura el tour?":"Wie lange dauert die Tour?",
"Las actividades duran aproximadamente 4½ horas. El tiempo total aumenta con el traslado desde y hacia tu hotel.":"Die Aktivitäten dauern etwa 4,5 Stunden. Die Transferzeit von und zu Ihrem Hotel kommt hinzu.",
"¿Desde dónde sale y a qué hora?":"Wo und wann beginnt die Tour?",
"El operador ofrece salidas desde Cancún y Riviera Maya. La hora y el punto exactos de recogida, así como el regreso estimado, se confirman según la ubicación de tu hotel y la fecha. No publicamos un horario fijo porque el operador no especifica uno para todos los hoteles.":"Der Anbieter bietet Abfahrten ab Cancún und der Riviera Maya an. Die genaue Abholzeit und der Treffpunkt sowie die voraussichtliche Rückkehr werden je nach Hotelstandort und Datum bestätigt. Es gibt keine einheitliche Abholzeit für alle Hotels.",
"¿Tengo que saber nadar?":"Muss ich schwimmen können?",
"Es una experiencia acuática y se recomienda sentirse cómodo en el agua. El chaleco salvavidas es obligatorio durante las actividades de snorkel, de acuerdo con las indicaciones del operador.":"Es handelt sich um ein Wassererlebnis; Sie sollten sich im Wasser wohlfühlen. Während der Schnorchelaktivitäten ist eine Schwimmweste gemäß den Anweisungen des Anbieters verpflichtend.",
"¿Se puede garantizar que veremos tortugas?":"Sind Schildkrötensichtungen garantiert?",
"No. Son animales silvestres y los avistamientos no se pueden garantizar. La actividad debe realizarse respetando las indicaciones del guía y sin tocar, alimentar ni perseguir a las tortugas.":"Nein. Es handelt sich um wild lebende Tiere, deren Sichtung nicht garantiert werden kann. Bitte befolgen Sie die Anweisungen des Guides und berühren, füttern oder verfolgen Sie die Schildkröten nicht.",
"¿Cuál es el precio total?":"Wie hoch ist der Gesamtpreis?",
"El precio es US$179 total por adulto (US$169 + cuota US$10) y US$159 total por niño de 6 a 11 años (US$149 + cuota US$10). La cuota de US$10 se entrega directamente al proveedor. En pesos equivale aproximadamente a $3,530 y $3,140 MXN, respectivamente, al tipo de cambio de referencia del 7 de diciembre de 2026. Confirma el importe vigente antes de reservar.":"Der Gesamtpreis beträgt 179 US-Dollar pro Erwachsenem (169 US-Dollar + 10 US-Dollar Gebühr) und 159 US-Dollar pro Kind von 6 bis 11 Jahren (149 US-Dollar + 10 US-Dollar Gebühr). Die Gebühr von 10 US-Dollar wird direkt an den Anbieter gezahlt. Die ungefähren Beträge in MXN betragen 3.530 bzw. 3.140. Bitte bestätigen Sie den aktuellen Preis vor der Buchung.",
"¿Qué debo llevar?":"Was sollte ich mitbringen?",
"Traje de baño, toalla, cambio de ropa, sombrero o gorra, lentes de sol, ropa de protección solar, zapatos para agua y dinero extra para gastos personales.":"Badebekleidung, Handtuch, Wechselkleidung, Hut oder Kappe, Sonnenbrille, Sonnenschutzkleidung, Wasserschuhe und zusätzliches Geld für persönliche Ausgaben.",
"¿Cuál es la política de cambios o cancelación?":"Welche Änderungs- oder Stornierungsbedingungen gelten?",
"Las condiciones de modificación, cancelación y reembolso dependen del operador. Solicita y confirma por escrito la política específica antes de realizar cualquier pago.":"Die Bedingungen für Änderungen, Stornierungen und Rückerstattungen legt der Anbieter fest. Bitte bestätigen Sie die geltenden Bedingungen vor jeder Zahlung schriftlich.",
"TU PRÓXIMA EXPERIENCIA COMIENZA AQUÍ":"IHR NÄCHSTES ERLEBNIS BEGINNT HIER",
"¿Listo para vivir cenote, tortugas y playa?":"Bereit für Cenote, Schildkröten und Strand?",
"US$179 total por adulto · US$159 total por niño de 6 a 11 años. Envíanos tu fecha, hotel y número de viajeros: te confirmamos disponibilidad y recogida.":"179 US-Dollar pro Erwachsenem · 159 US-Dollar pro Kind von 6 bis 11 Jahren. Senden Sie uns Ihr Datum, Hotel und die Anzahl der Reisenden. Wir bestätigen Verfügbarkeit und Abholung.",
"Cotizar por WhatsApp →":"Angebot per WhatsApp anfragen →","Cotizar →":"Angebot anfragen →","Cotizar · US$179":"Angebot anfragen · US$179","Recomendar":"Weiterempfehlen"
}
};
for(const [lang,dict] of Object.entries(AKUMAL_FULL)){TOUR_PAGE[lang]=Object.assign(TOUR_PAGE[lang]||{},dict);}

const AKUMAL_SERVICE_NOTICE={
en:"Services not listed as included must be confirmed before booking.",
fr:"Les services non mentionnés comme inclus doivent être confirmés avant la réservation.",
pt:"Os serviços não mencionados como incluídos devem ser confirmados antes da reserva.",
ru:"Услуги, не указанные как включённые, необходимо уточнить до бронирования.",
pl:"Usługi niewymienione jako wliczone należy potwierdzić przed rezerwacją.",
ko:"포함 항목으로 명시되지 않은 서비스는 예약 전에 확인해야 합니다.",
de:"Leistungen, die nicht ausdrücklich als inklusive aufgeführt sind, müssen vor der Buchung bestätigt werden."
};
for(const [lang,notice] of Object.entries(AKUMAL_SERVICE_NOTICE)){
 TOUR_PAGE[lang]=Object.assign(TOUR_PAGE[lang]||{},{"Los servicios no mencionados como incluidos deben confirmarse antes de reservar.":notice});
}
/* Las descripciones usadas en distintos bloques también se traducen aunque el título cambie de idioma. */
for(const [lang,dict] of Object.entries(AKUMAL_FULL)){
 const extras={
 "Important information":"Important information",
 "Los servicios no mencionados como incluidos deben confirmarse antes de reservar.":dict["Los servicios no mencionados como incluidos deben confirmarse antes de reservar."]||({
 ru:"Услуги, не указанные как включённые, необходимо уточнить до бронирования.",
 pl:"Usługi niewymienione jako wliczone należy potwierdzić przed rezerwacją.",
 ko:"포함 항목으로 명시되지 않은 서비스는 예약 전에 확인해야 합니다.",
 de:"Leistungen, die nicht ausdrücklich als inklusive aufgeführt sind, müssen vor der Buchung bestätigt werden."
 }[lang])
 };
 if(extras["Los servicios no mencionados como incluidos deben confirmarse antes de reservar."])Object.assign(TOUR_PAGE[lang],extras);
}


/* Cobertura completa de inglés y francés para la landing de Akumal. */
TOUR_PAGE.en=Object.assign(TOUR_PAGE.en||{},{
"NATURALEZA · AKUMAL · RIVIERA MAYA":"NATURE · AKUMAL · RIVIERA MAYA",
"Descubre un cenote maya, busca tortugas en Akumal y relájate frente al Caribe.":"Discover a Mayan cenote, look for turtles in Akumal, and relax by the Caribbean Sea.",
"Descubre un cenote maya, observa tortugas marinas en su hábitat natural en Akumal y relájate frente al Caribe.":"Discover a Mayan cenote, observe sea turtles in their natural habitat in Akumal, and relax by the Caribbean Sea.",
"En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.":"Enjoy a crystal-clear cenote, guided snorkeling in Akumal, and lunch by the sea in one trip. Transportation, a guide, and equipment are included so you can simply enjoy the experience.",
"◷ 4½ horas aprox. + traslados":"◷ Approx. 4.5 hours + transfers",
"📍 Salidas desde Cancún y Riviera Maya":"📍 Departures from Cancún and the Riviera Maya",
"👨‍👩‍👧 Desde 6 años":"👨‍👩‍👧 Ages 6 and up",
"total por adulto · aprox. $3,530 MXN":"total per adult · approx. MXN $3,530",
"US$159 total por niño · aprox. $3,140 MXN":"US$159 total per child · approx. MXN $3,140",
"Adulto: US$179 total (US$169 + cuota US$10). Niño de 6 a 11 años: US$159 total (US$149 + cuota US$10). La cuota de US$10 por persona se entrega directamente al operador. Los importes en MXN son aproximados y pueden variar.":"Adult: US$179 total (US$169 + US$10 fee). Child aged 6 to 11: US$159 total (US$149 + US$10 fee). The US$10 per-person fee is paid directly to the operator. MXN amounts are approximate and may vary.",
"Transporte redondo incluido":"Round-trip transportation included",
"Guía bilingüe":"Bilingual guide",
"Equipo de snorkel":"Snorkeling equipment",
"Almuerzo incluido":"Lunch included",
"Disponible desde Cancún y Riviera Maya. El punto y horario de recogida se confirman según tu hotel.":"Available from Cancún and the Riviera Maya. Your pickup location and time are confirmed according to your hotel.",
"Una experiencia en tres momentos":"One experience in three parts",
"Del mundo subterráneo al azul del Caribe":"From the underground world to the blue Caribbean",
"Una experiencia de medio día que reúne tres favoritos de la Riviera Maya. Viaja con transporte incluido, disfruta las actividades con guía y termina con almuerzo en un beach club. La duración de las actividades es de aproximadamente 4½ horas, más traslados.":"A half-day experience featuring three Riviera Maya favorites. Travel with transportation included, enjoy the activities with a guide, and finish with lunch at a beach club. Activities last approximately 4.5 hours, plus transfers.",
"Tu aventura desde US$179 por adulto · aprox. $3,530 MXN":"Your adventure from US$179 per adult · approx. MXN $3,530",
"Niños de 6 a 11 años: US$159 total · aprox. $3,140 MXN. Adulto: US$179 total (US$169 + cuota US$10). Niño: US$159 total (US$149 + cuota US$10). La cuota se entrega directamente al operador.":"Children aged 6 to 11: US$159 total · approx. MXN $3,140. Adult: US$179 total (US$169 + US$10 fee). Child: US$159 total (US$149 + US$10 fee). The fee is paid directly to the operator.",
"Así se vive":"The experience",
"Tres paradas, tres formas de disfrutar la Riviera Maya":"Three stops, three ways to enjoy the Riviera Maya",
"01 · CENOTE MAYA":"01 · MAYAN CENOTE",
"02 · AKUMAL":"02 · AKUMAL",
"03 · BEACH CLUB":"03 · BEACH CLUB",
"Disfruta un refrescante baño en un cenote y contempla las formaciones naturales que hacen únicos estos espacios de la península.":"Enjoy a refreshing swim in a cenote and admire the natural formations that make these places in the peninsula so unique.",
"Practica snorkel en la bahía de Akumal para observar tortugas y peces con guía y siguiendo las indicaciones de conservación.":"Go snorkeling in Akumal Bay to observe turtles and fish with a guide, following all wildlife-conservation instructions.",
"Disfruta un almuerzo en el beach club y regálate un momento para descansar, mirar el Caribe y recargar energía.":"Enjoy lunch at the beach club and take some time to relax, admire the Caribbean, and recharge.",
"Tu experiencia incluye":"Your experience includes",
"Todo lo esencial para disfrutar el recorrido":"Everything you need to enjoy the experience",
"Incluido en la experiencia":"Included in the experience",
"Transporte redondo desde hoteles o puntos seleccionados, sujeto a confirmación.":"Round-trip transportation from selected hotels or pickup points, subject to confirmation.",
"Guía turístico bilingüe.":"Bilingual tour guide.",
"Acceso al cenote y a las actividades indicadas.":"Access to the cenote and the activities listed.",
"Snorkel, visor y chaleco salvavidas.":"Snorkel equipment, mask, and life jacket.",
"Snack y agua durante el recorrido.":"Snack and water during the tour.",
"Almuerzo en el beach club.":"Lunch at the beach club.",
"Precio total y zona de operación":"Total price and operating area",
"Adulto:":"Adult:",
"Niño de 6 a 11 años:":"Child aged 6 to 11:",
"La cuota de US$10 por persona se paga directamente al proveedor.":"The US$10 per-person fee is paid directly to the provider.",
"Zona de salida:":"Departure area:",
"El punto y horario de recogida se confirman según tu hotel.":"Your pickup location and time are confirmed according to your hotel.",
"Incluido / No incluido":"Included / Not included",
"Incluye:":"Includes:",
"No incluye:":"Not included:",
"Duración de actividades: aproximadamente 4½ horas, más traslados. Edad mínima: 6 años. Altura mínima: 120 cm.":"Activity duration: approximately 4.5 hours, plus transfers. Minimum age: 6. Minimum height: 120 cm.",
"Importante:":"Important:",
"los importes en MXN son aproximados y pueden variar con el tipo de cambio y el método de pago. La tarifa se reconfirma antes de reservar. La cuota de US$10 está contemplada en el total, pero se entrega directamente al proveedor. Los avistamientos de fauna silvestre no pueden garantizarse; las tortugas deben observarse sin tocarlas ni perseguirlas.":"MXN amounts are approximate and may vary with the exchange rate and payment method. The rate is reconfirmed before booking. The US$10 fee is included in the total but is paid directly to the provider. Wildlife sightings cannot be guaranteed; turtles must be observed without touching or chasing them.",
"Política de cambios y cancelación:":"Changes and cancellation policy:",
"las condiciones de modificación, cancelación y reembolso dependen del operador. Antes de realizar cualquier pago, solicita y confirma por escrito la política aplicable a tu fecha de reserva.":"Changes, cancellations, and refunds are subject to the operator's terms. Before making any payment, request and confirm in writing the policy that applies to your booking date.",
"¿Es para ti?":"Is it right for you?",
"Una aventura para disfrutar el agua y la naturaleza":"An adventure to enjoy water and nature",
"Te va a encantar si…":"You'll love it if…",
"Te gusta nadar, descubrir paisajes naturales, practicar snorkel y combinar aventura con un rato de descanso en la playa. Es una opción para familias con niñas y niños que cumplan los requisitos de edad y altura.":"You enjoy swimming, discovering natural landscapes, snorkeling, and combining adventure with time to relax on the beach. It is suitable for families with children who meet the age and height requirements.",
"Ten en cuenta si…":"Please note",
"Hay caminatas, escaleras y actividades acuáticas. No es la mejor opción para personas con movilidad reducida o que no se sientan cómodas en el agua. Consulta las condiciones de salud y seguridad con el operador antes de reservar.":"The experience includes walking, stairs, and water activities. It may not be suitable for people with limited mobility or those who are uncomfortable in the water. Check health and safety requirements with the operator before booking.",
"Preguntas frecuentes":"Frequently asked questions",
"Lo que necesitas saber":"What you need to know",
"¿Cuánto dura el tour?":"How long does the tour last?",
"Las actividades duran aproximadamente 4½ horas. El tiempo total aumenta con el traslado desde y hacia tu hotel.":"Activities last approximately 4.5 hours. Total time is longer due to transfers to and from your hotel.",
"¿Desde dónde sale y a qué hora?":"Where does it depart from and at what time?",
"El operador ofrece salidas desde Cancún y Riviera Maya. La hora y el punto exactos de recogida, así como el regreso estimado, se confirman según la ubicación de tu hotel y la fecha. No publicamos un horario fijo porque el operador no especifica uno para todos los hoteles.":"The operator offers departures from Cancún and the Riviera Maya. The exact pickup time and location, as well as the estimated return, are confirmed according to your hotel location and travel date. No fixed schedule is published because the operator does not specify one for all hotels.",
"¿Tengo que saber nadar?":"Do I need to know how to swim?",
"Es una experiencia acuática y se recomienda sentirse cómodo en el agua. El chaleco salvavidas es obligatorio durante las actividades de snorkel, de acuerdo con las indicaciones del operador.":"This is a water-based experience, and you should feel comfortable in the water. A life jacket is mandatory during snorkeling activities, in accordance with the operator's instructions.",
"¿Se puede garantizar que veremos tortugas?":"Are turtle sightings guaranteed?",
"No. Son animales silvestres y los avistamientos no se pueden garantizar. La actividad debe realizarse respetando las indicaciones del guía y sin tocar, alimentar ni perseguir a las tortugas.":"No. Turtles are wild animals, and sightings cannot be guaranteed. Follow the guide's instructions and do not touch, feed, or chase the turtles.",
"¿Cuál es el precio total?":"What is the total price?",
"El precio es US$179 total por adulto (US$169 + cuota US$10) y US$159 total por niño de 6 a 11 años (US$149 + cuota US$10). La cuota de US$10 se entrega directamente al proveedor. En pesos equivale aproximadamente a $3,530 y $3,140 MXN, respectivamente, al tipo de cambio de referencia del 7 de diciembre de 2026. Confirma el importe vigente antes de reservar.":"The total price is US$179 per adult (US$169 + US$10 fee) and US$159 per child aged 6 to 11 (US$149 + US$10 fee). The US$10 fee is paid directly to the provider. These amounts are approximately MXN $3,530 and $3,140, respectively, using the reference exchange rate of December 7, 2026. Confirm the current price before booking.",
"¿Qué debo llevar?":"What should I bring?",
"Traje de baño, toalla, cambio de ropa, sombrero o gorra, lentes de sol, ropa de protección solar, zapatos para agua y dinero extra para gastos personales.":"Swimsuit, towel, a change of clothes, hat or cap, sunglasses, sun-protective clothing, water shoes, and extra money for personal expenses.",
"¿Cuál es la política de cambios o cancelación?":"What is the change or cancellation policy?",
"Las condiciones de modificación, cancelación y reembolso dependen del operador. Solicita y confirma por escrito la política específica antes de realizar cualquier pago.":"Changes, cancellations, and refunds are subject to the operator's terms. Request and confirm the specific policy in writing before making any payment.",
"TU PRÓXIMA EXPERIENCIA COMIENZA AQUÍ":"YOUR NEXT EXPERIENCE STARTS HERE",
"¿Listo para vivir cenote, tortugas y playa?":"Ready for a cenote, turtles, and beach experience?",
"US$179 total por adulto · US$159 total por niño de 6 a 11 años. Envíanos tu fecha, hotel y número de viajeros: te confirmamos disponibilidad y recogida.":"US$179 total per adult · US$159 total per child aged 6 to 11. Send us your date, hotel, and number of travelers; we'll confirm availability and pickup."
});
TOUR_PAGE.fr=Object.assign(TOUR_PAGE.fr||{},{
"NATURALEZA · AKUMAL · RIVIERA MAYA":"NATURE · AKUMAL · RIVIERA MAYA",
"Descubre un cenote maya, busca tortugas en Akumal y relájate frente al Caribe.":"Découvrez un cénote maya, recherchez des tortues à Akumal et détendez-vous au bord des Caraïbes.",
"Descubre un cenote maya, observa tortugas marinas en su hábitat natural en Akumal y relájate frente al Caribe.":"Découvrez un cénote maya, observez les tortues marines dans leur habitat naturel à Akumal et détendez-vous face aux Caraïbes.",
"En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.":"En une seule sortie, profitez d’un cénote aux eaux cristallines, d’une séance de snorkeling guidée à Akumal et d’un déjeuner au bord de la mer. Transport, guide et équipement inclus.",
"◷ 4½ horas aprox. + traslados":"◷ Environ 4 h 30 + transferts",
"📍 Salidas desde Cancún y Riviera Maya":"📍 Départs de Cancún et de la Riviera Maya",
"👨‍👩‍👧 Desde 6 años":"👨‍👩‍👧 À partir de 6 ans",
"total por adulto · aprox. $3,530 MXN":"total par adulte · env. 3 530 MXN",
"US$159 total por niño · aprox. $3,140 MXN":"159 US$ au total par enfant · env. 3 140 MXN",
"Adulto: US$179 total (US$169 + cuota US$10). Niño de 6 a 11 años: US$159 total (US$149 + cuota US$10). La cuota de US$10 por persona se entrega directamente al operador. Los importes en MXN son aproximados y pueden variar.":"Adulte : 179 US$ au total (169 US$ + frais de 10 US$). Enfant de 6 à 11 ans : 159 US$ au total (149 US$ + frais de 10 US$). Les frais de 10 US$ par personne sont payés directement à l’opérateur. Les montants en MXN sont approximatifs et peuvent varier.",
"Transporte redondo incluido":"Transport aller-retour inclus",
"Guía bilingüe":"Guide bilingue",
"Equipo de snorkel":"Équipement de snorkeling",
"Almuerzo incluido":"Déjeuner inclus",
"Disponible desde Cancún y Riviera Maya. El punto y horario de recogida se confirman según tu hotel.":"Départs disponibles depuis Cancún et la Riviera Maya. Le lieu et l’heure de prise en charge sont confirmés selon votre hôtel.",
"Una experiencia en tres momentos":"Une expérience en trois étapes",
"Del mundo subterráneo al azul del Caribe":"Du monde souterrain au bleu des Caraïbes",
"Una experiencia de medio día que reúne tres favoritos de la Riviera Maya. Viaja con transporte incluido, disfruta las actividades con guía y termina con almuerzo en un beach club. La duración de las actividades es de aproximadamente 4½ horas, más traslados.":"Une expérience d’une demi-journée réunissant trois incontournables de la Riviera Maya. Profitez du transport inclus, des activités avec un guide et terminez par un déjeuner dans un beach club. Les activités durent environ 4 h 30, hors transferts.",
"Tu aventura desde US$179 por adulto · aprox. $3,530 MXN":"Votre aventure à partir de 179 US$ par adulte · env. 3 530 MXN",
"Niños de 6 a 11 años: US$159 total · aprox. $3,140 MXN. Adulto: US$179 total (US$169 + cuota US$10). Niño: US$159 total (US$149 + cuota US$10). La cuota se entrega directamente al operador.":"Enfants de 6 à 11 ans : 159 US$ au total · env. 3 140 MXN. Adulte : 179 US$ au total (169 US$ + frais de 10 US$). Enfant : 159 US$ au total (149 US$ + frais de 10 US$). Les frais sont payés directement à l’opérateur.",
"Así se vive":"L’expérience",
"Tres paradas, tres formas de disfrutar la Riviera Maya":"Trois étapes, trois façons de profiter de la Riviera Maya",
"01 · CENOTE MAYA":"01 · CÉNOTE MAYA",
"02 · AKUMAL":"02 · AKUMAL",
"03 · BEACH CLUB":"03 · BEACH CLUB",
"Disfruta un refrescante baño en un cenote y contempla las formaciones naturales que hacen únicos estos espacios de la península.":"Profitez d’une baignade rafraîchissante dans un cénote et admirez les formations naturelles qui rendent ces lieux de la péninsule uniques.",
"Practica snorkel en la bahía de Akumal para observar tortugas y peces con guía y siguiendo las indicaciones de conservación.":"Faites du snorkeling dans la baie d’Akumal pour observer tortues et poissons avec un guide, en respectant les consignes de protection de la faune.",
"Disfruta un almuerzo en el beach club y regálate un momento para descansar, mirar el Caribe y recargar energía.":"Savourez un déjeuner au beach club et prenez un moment pour vous reposer, admirer les Caraïbes et refaire le plein d’énergie.",
"Tu experiencia incluye":"Votre expérience comprend",
"Todo lo esencial para disfrutar el recorrido":"Tout le nécessaire pour profiter de l’excursion",
"Incluido en la experiencia":"Inclus dans l’expérience",
"Transporte redondo desde hoteles o puntos seleccionados, sujeto a confirmación.":"Transport aller-retour depuis certains hôtels ou points de prise en charge, sous réserve de confirmation.",
"Guía turístico bilingüe.":"Guide touristique bilingue.",
"Acceso al cenote y a las actividades indicadas.":"Accès au cénote et aux activités indiquées.",
"Snorkel, visor y chaleco salvavidas.":"Équipement de snorkeling, masque et gilet de sauvetage.",
"Snack y agua durante el recorrido.":"Collation et eau pendant l’excursion.",
"Almuerzo en el beach club.":"Déjeuner au beach club.",
"Precio total y zona de operación":"Prix total et zone desservie",
"Adulto:":"Adulte :",
"Niño de 6 a 11 años:":"Enfant de 6 à 11 ans :",
"La cuota de US$10 por persona se paga directamente al proveedor.":"Les frais de 10 US$ par personne sont payés directement au prestataire.",
"Zona de salida:":"Zone de départ :",
"El punto y horario de recogida se confirman según tu hotel.":"Le lieu et l’heure de prise en charge sont confirmés selon votre hôtel.",
"Incluido / No incluido":"Inclus / Non inclus",
"Incluye:":"Comprend :",
"No incluye:":"Ne comprend pas :",
"Duración de actividades: aproximadamente 4½ horas, más traslados. Edad mínima: 6 años. Altura mínima: 120 cm.":"Durée des activités : environ 4 h 30, hors transferts. Âge minimum : 6 ans. Taille minimum : 120 cm.",
"Importante:":"Important :",
"los importes en MXN son aproximados y pueden variar con el tipo de cambio y el método de pago. La tarifa se reconfirma antes de reservar. La cuota de US$10 está contemplada en el total, pero se entrega directamente al proveedor. Los avistamientos de fauna silvestre no pueden garantizarse; las tortugas deben observarse sin tocarlas ni perseguirlas.":"Les montants en MXN sont approximatifs et peuvent varier selon le taux de change et le mode de paiement. Le tarif est reconfirmé avant la réservation. Les frais de 10 US$ sont inclus dans le total, mais payés directement au prestataire. L’observation de la faune sauvage n’est pas garantie ; les tortues ne doivent être ni touchées ni poursuivies.",
"Política de cambios y cancelación:":"Politique de modification et d’annulation :",
"las condiciones de modificación, cancelación y reembolso dependen del operador. Antes de realizar cualquier pago, solicita y confirma por escrito la política aplicable a tu fecha de reserva.":"Les conditions de modification, d’annulation et de remboursement dépendent de l’opérateur. Avant tout paiement, demandez et confirmez par écrit la politique applicable à votre date de réservation.",
"¿Es para ti?":"Est-ce fait pour vous ?",
"Una aventura para disfrutar el agua y la naturaleza":"Une aventure pour profiter de l’eau et de la nature",
"Te va a encantar si…":"Vous allez adorer si…",
"Te gusta nadar, descubrir paisajes naturales, practicar snorkel y combinar aventura con un rato de descanso en la playa. Es una opción para familias con niñas y niños que cumplan los requisitos de edad y altura.":"Vous aimez nager, découvrir des paysages naturels, faire du snorkeling et combiner aventure et détente à la plage. Cette expérience convient aux familles avec des enfants respectant les conditions d’âge et de taille.",
"Ten en cuenta si…":"À noter",
"Hay caminatas, escaleras y actividades acuáticas. No es la mejor opción para personas con movilidad reducida o que no se sientan cómodas en el agua. Consulta las condiciones de salud y seguridad con el operador antes de reservar.":"L’expérience comprend de la marche, des escaliers et des activités aquatiques. Elle peut ne pas convenir aux personnes à mobilité réduite ou peu à l’aise dans l’eau. Vérifiez les conditions de santé et de sécurité auprès de l’opérateur avant de réserver.",
"Preguntas frecuentes":"Questions fréquentes",
"Lo que necesitas saber":"Ce qu’il faut savoir",
"¿Cuánto dura el tour?":"Combien de temps dure l’excursion ?",
"Las actividades duran aproximadamente 4½ horas. El tiempo total aumenta con el traslado desde y hacia tu hotel.":"Les activités durent environ 4 h 30. La durée totale augmente avec les transferts depuis et vers votre hôtel.",
"¿Desde dónde sale y a qué hora?":"D’où part l’excursion et à quelle heure ?",
"El operador ofrece salidas desde Cancún y Riviera Maya. La hora y el punto exactos de recogida, así como el regreso estimado, se confirman según la ubicación de tu hotel y la fecha. No publicamos un horario fijo porque el operador no especifica uno para todos los hoteles.":"L’opérateur propose des départs depuis Cancún et la Riviera Maya. L’heure et le lieu exacts de prise en charge, ainsi que l’heure de retour estimée, sont confirmés selon l’emplacement de votre hôtel et la date. Aucun horaire fixe n’est publié, car l’opérateur n’en définit pas un pour tous les hôtels.",
"¿Tengo que saber nadar?":"Dois-je savoir nager ?",
"Es una experiencia acuática y se recomienda sentirse cómodo en el agua. El chaleco salvavidas es obligatorio durante las actividades de snorkel, de acuerdo con las indicaciones del operador.":"Il s’agit d’une expérience aquatique ; il est recommandé d’être à l’aise dans l’eau. Le gilet de sauvetage est obligatoire pendant les activités de snorkeling, conformément aux consignes de l’opérateur.",
"¿Se puede garantizar que veremos tortugas?":"Peut-on garantir l’observation des tortues ?",
"No. Son animales silvestres y los avistamientos no se pueden garantizar. La actividad debe realizarse respetando las indicaciones del guía y sin tocar, alimentar ni perseguir a las tortugas.":"Non. Ce sont des animaux sauvages et leur observation ne peut être garantie. Respectez les consignes du guide et ne touchez pas, ne nourrissez pas et ne poursuivez pas les tortues.",
"¿Cuál es el precio total?":"Quel est le prix total ?",
"El precio es US$179 total por adulto (US$169 + cuota US$10) y US$159 total por niño de 6 a 11 años (US$149 + cuota US$10). La cuota de US$10 se entrega directamente al proveedor. En pesos equivale aproximadamente a $3,530 y $3,140 MXN, respectivamente, al tipo de cambio de referencia del 7 de diciembre de 2026. Confirma el importe vigente antes de reservar.":"Le prix total est de 179 US$ par adulte (169 US$ + frais de 10 US$) et de 159 US$ par enfant de 6 à 11 ans (149 US$ + frais de 10 US$). Les frais de 10 US$ sont payés directement au prestataire. Cela correspond à environ 3 530 et 3 140 MXN, respectivement, selon le taux de référence du 7 décembre 2026. Confirmez le prix en vigueur avant de réserver.",
"¿Qué debo llevar?":"Que dois-je apporter ?",
"Traje de baño, toalla, cambio de ropa, sombrero o gorra, lentes de sol, ropa de protección solar, zapatos para agua y dinero extra para gastos personales.":"Maillot de bain, serviette, vêtements de rechange, chapeau ou casquette, lunettes de soleil, vêtements anti-UV, chaussures d’eau et argent supplémentaire pour les dépenses personnelles.",
"¿Cuál es la política de cambios o cancelación?":"Quelle est la politique de modification ou d’annulation ?",
"Las condiciones de modificación, cancelación y reembolso dependen del operador. Solicita y confirma por escrito la política específica antes de realizar cualquier pago.":"Les conditions de modification, d’annulation et de remboursement dépendent de l’opérateur. Demandez et confirmez par écrit la politique applicable avant tout paiement.",
"TU PRÓXIMA EXPERIENCIA COMIENZA AQUÍ":"VOTRE PROCHAINE EXPÉRIENCE COMMENCE ICI",
"¿Listo para vivir cenote, tortugas y playa?":"Prêt à découvrir un cénote, les tortues et la plage ?",
"US$179 total por adulto · US$159 total por niño de 6 a 11 años. Envíanos tu fecha, hotel y número de viajeros: te confirmamos disponibilidad y recogida.":"179 US$ au total par adulte · 159 US$ au total par enfant de 6 à 11 ans. Envoyez-nous votre date, votre hôtel et le nombre de voyageurs : nous confirmerons la disponibilité et la prise en charge."
});

/* Final visible-text coverage for Akumal landing. */
const AKUMAL_VISIBLE_PATCH={
en:{
"🌐 Idioma":"🌐 Language",
"Descubre un cenote maya, observa tortugas marinas en su hábitat natural en Akumal y relájate frente al Caribe.":"Discover a Mayan cenote, observe sea turtles in their natural habitat in Akumal, and relax by the Caribbean Sea.",
"En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.":"Enjoy a crystal-clear cenote, guided snorkeling in Akumal, and lunch by the sea in one trip. Transportation, a guide, and equipment are included so you can simply enjoy the experience.",
"✓ Transporte redondo incluido":"✓ Round-trip transportation included",
"✓ Guía bilingüe":"✓ Bilingual guide",
"✓ Equipo de snorkel":"✓ Snorkeling equipment",
"✓ Almuerzo incluido":"✓ Lunch included",
"← Volver a todos los tours":"← Back to all tours",
"US$179 total (US$169 + cuota US$10), aprox. $3,530 MXN.":"US$179 total (US$169 + US$10 fee), approx. MXN $3,530.",
"US$159 total (US$149 + cuota US$10), aprox. $3,140 MXN.":"US$159 total (US$149 + US$10 fee), approx. MXN $3,140.",
"Cancún y Riviera Maya.":"Cancún and the Riviera Maya.",
"transporte redondo, guía, acceso al sitio, snorkel, chaleco, snack, agua y almuerzo en beach club.":"round-trip transportation, guide, site access, snorkeling, life jacket, snack, water, and lunch at the beach club.",
"bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"additional drinks (including alcoholic beverages), photos, tips, or personal purchases.",
"Sumérgete en aguas cristalinas":"Dive into crystal-clear waters",
"Observa tortugas en su hábitat":"Observe turtles in their natural habitat",
"Termina el día frente al mar":"End the day by the sea"
},
fr:{
"🌐 Idioma":"🌐 Langue",
"Descubre un cenote maya, observa tortugas marinas en su hábitat natural en Akumal y relájate frente al Caribe.":"Découvrez un cénote maya, observez les tortues marines dans leur habitat naturel à Akumal et détendez-vous face aux Caraïbes.",
"En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.":"Profitez en une seule sortie d’un cénote aux eaux cristallines, d’une séance de snorkeling guidée à Akumal et d’un déjeuner au bord de la mer. Transport, guide et équipement inclus.",
"✓ Transporte redondo incluido":"✓ Transport aller-retour inclus",
"✓ Guía bilingüe":"✓ Guide bilingue",
"✓ Equipo de snorkel":"✓ Équipement de snorkeling",
"✓ Almuerzo incluido":"✓ Déjeuner inclus",
"← Volver a todos los tours":"← Retour à toutes les excursions",
"US$179 total (US$169 + cuota US$10), aprox. $3,530 MXN.":"179 US$ au total (169 US$ + frais de 10 US$), environ 3 530 MXN.",
"US$159 total (US$149 + cuota US$10), aprox. $3,140 MXN.":"159 US$ au total (149 US$ + frais de 10 US$), environ 3 140 MXN.",
"Cancún y Riviera Maya.":"Cancún et la Riviera Maya.",
"transporte redondo, guía, acceso al sitio, snorkel, chaleco, snack, agua y almuerzo en beach club.":"transport aller-retour, guide, accès au site, snorkeling, gilet de sauvetage, collation, eau et déjeuner au beach club.",
"bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"boissons supplémentaires (y compris alcoolisées), photos, pourboires ou achats personnels.",
"Sumérgete en aguas cristalinas":"Plongez dans des eaux cristallines",
"Observa tortugas en su hábitat":"Observez les tortues dans leur habitat",
"Termina el día frente al mar":"Terminez la journée face à la mer"
},
pt:{
"🌐 Idioma":"🌐 Idioma",
"Descubre un cenote maya, observa tortugas marinas en su hábitat natural en Akumal y relájate frente al Caribe.":"Conheça um cenote maia, observe tartarugas marinhas em seu habitat natural em Akumal e relaxe de frente para o Caribe.",
"En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.":"Em um único passeio, aproveite um cenote de águas cristalinas, snorkel guiado em Akumal e almoço à beira-mar. Transporte, guia e equipamento incluídos.",
"✓ Transporte redondo incluido":"✓ Transporte de ida e volta incluído",
"✓ Guía bilingüe":"✓ Guia bilíngue",
"✓ Equipo de snorkel":"✓ Equipamento de snorkel",
"✓ Almuerzo incluido":"✓ Almoço incluído",
"← Volver a todos los tours":"← Voltar para todos os passeios",
"US$179 total (US$169 + cuota US$10), aprox. $3,530 MXN.":"US$179 no total (US$169 + taxa de US$10), aprox. MXN $3.530.",
"US$159 total (US$149 + cuota US$10), aprox. $3,140 MXN.":"US$159 no total (US$149 + taxa de US$10), aprox. MXN $3.140.",
"Cancún y Riviera Maya.":"Cancún e Riviera Maya.",
"transporte redondo, guía, acceso al sitio, snorkel, chaleco, snack, agua y almuerzo en beach club.":"transporte de ida e volta, guia, acesso ao local, snorkel, colete salva-vidas, lanche, água e almoço no beach club.",
"bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"bebidas extras (inclusive alcoólicas), fotos, gorjetas ou compras pessoais.",
"Sumérgete en aguas cristalinas":"Mergulhe em águas cristalinas",
"Observa tortugas en su hábitat":"Observe tartarugas em seu habitat",
"Termina el día frente al mar":"Termine o dia de frente para o mar"
},
ru:{
"🌐 Idioma":"🌐 Язык",
"Descubre un cenote maya, observa tortugas marinas en su hábitat natural en Akumal y relájate frente al Caribe.":"Откройте для себя майянский сенот, понаблюдайте за морскими черепахами в их естественной среде в Акумале и отдохните у Карибского моря.",
"En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.":"За одну поездку вы посетите сенот с кристально чистой водой, займётесь сноркелингом с гидом в Акумале и пообедаете у моря. Трансфер, гид и оборудование включены.",
"✓ Transporte redondo incluido":"✓ Трансфер туда и обратно включён",
"✓ Guía bilingüe":"✓ Двуязычный гид",
"✓ Equipo de snorkel":"✓ Оборудование для сноркелинга",
"✓ Almuerzo incluido":"✓ Обед включён",
"← Volver a todos los tours":"← Ко всем экскурсиям",
"US$179 total (US$169 + cuota US$10), aprox. $3,530 MXN.":"Итого 179 US$ (169 US$ + сбор 10 US$), примерно 3 530 MXN.",
"US$159 total (US$149 + cuota US$10), aprox. $3,140 MXN.":"Итого 159 US$ (149 US$ + сбор 10 US$), примерно 3 140 MXN.",
"Cancún y Riviera Maya.":"Канкун и Ривьера-Майя.",
"transporte redondo, guía, acceso al sitio, snorkel, chaleco, snack, agua y almuerzo en beach club.":"трансфер туда и обратно, гид, вход на территорию, сноркелинг, спасательный жилет, перекус, вода и обед в пляжном клубе.",
"bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"дополнительные напитки (в том числе алкогольные), фотографии, чаевые и личные покупки.",
"Sumérgete en aguas cristalinas":"Погрузитесь в кристально чистую воду",
"Observa tortugas en su hábitat":"Понаблюдайте за черепахами в их среде обитания",
"Termina el día frente al mar":"Завершите день у моря"
},
pl:{
"🌐 Idioma":"🌐 Język",
"Descubre un cenote maya, observa tortugas marinas en su hábitat natural en Akumal y relájate frente al Caribe.":"Odkryj majański cenote, obserwuj żółwie morskie w ich naturalnym środowisku w Akumal i odpocznij nad Morzem Karaibskim.",
"En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.":"Podczas jednej wycieczki odwiedzisz cenote o krystalicznie czystej wodzie, weźmiesz udział w snorkelingu z przewodnikiem w Akumal i zjesz lunch nad morzem. Transport, przewodnik i sprzęt są w cenie.",
"✓ Transporte redondo incluido":"✓ Transport w obie strony w cenie",
"✓ Guía bilingüe":"✓ Dwujęzyczny przewodnik",
"✓ Equipo de snorkel":"✓ Sprzęt do snorkelingu",
"✓ Almuerzo incluido":"✓ Lunch w cenie",
"← Volver a todos los tours":"← Wróć do wszystkich wycieczek",
"US$179 total (US$169 + cuota US$10), aprox. $3,530 MXN.":"Łącznie 179 USD (169 USD + opłata 10 USD), około 3530 MXN.",
"US$159 total (US$149 + cuota US$10), aprox. $3,140 MXN.":"Łącznie 159 USD (149 USD + opłata 10 USD), około 3140 MXN.",
"Cancún y Riviera Maya.":"Cancún i Riviera Maya.",
"transporte redondo, guía, acceso al sitio, snorkel, chaleco, snack, agua y almuerzo en beach club.":"transport w obie strony, przewodnik, wstęp na teren atrakcji, snorkeling, kamizelka ratunkowa, przekąska, woda i lunch w beach clubie.",
"bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"dodatkowe napoje (w tym alkoholowe), zdjęcia, napiwki ani zakupy osobiste.",
"Sumérgete en aguas cristalinas":"Zanurz się w krystalicznie czystej wodzie",
"Observa tortugas en su hábitat":"Obserwuj żółwie w ich naturalnym środowisku",
"Termina el día frente al mar":"Zakończ dzień nad morzem"
},
ko:{
"🌐 Idioma":"🌐 언어",
"Descubre un cenote maya, observa tortugas marinas en su hábitat natural en Akumal y relájate frente al Caribe.":"마야 세노테를 탐험하고 아쿠말의 자연 서식지에서 바다거북을 관찰한 뒤 카리브해 앞에서 휴식을 즐겨보세요.",
"En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.":"하루 일정으로 맑은 물의 세노테, 아쿠말 가이드 스노클링, 바닷가 점심을 모두 즐겨보세요. 교통편, 가이드, 장비가 포함되어 있습니다.",
"✓ Transporte redondo incluido":"✓ 왕복 교통편 포함",
"✓ Guía bilingüe":"✓ 이중 언어 가이드",
"✓ Equipo de snorkel":"✓ 스노클링 장비",
"✓ Almuerzo incluido":"✓ 점심 포함",
"← Volver a todos los tours":"← 전체 투어로 돌아가기",
"US$179 total (US$169 + cuota US$10), aprox. $3,530 MXN.":"총 US$179 (US$169 + 수수료 US$10), 약 MXN $3,530.",
"US$159 total (US$149 + cuota US$10), aprox. $3,140 MXN.":"총 US$159 (US$149 + 수수료 US$10), 약 MXN $3,140.",
"Cancún y Riviera Maya.":"칸쿤 및 리비에라 마야.",
"transporte redondo, guía, acceso al sitio, snorkel, chaleco, snack, agua y almuerzo en beach club.":"왕복 교통편, 가이드, 입장, 스노클링, 구명조끼, 간식, 물, 비치 클럽 점심.",
"bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"추가 음료(주류 포함), 사진, 팁 및 개인 구매는 포함되지 않습니다.",
"Sumérgete en aguas cristalinas":"맑고 투명한 물속으로 뛰어들어 보세요",
"Observa tortugas en su hábitat":"자연 서식지의 바다거북을 관찰하세요",
"Termina el día frente al mar":"바다를 바라보며 하루를 마무리하세요"
},
de:{
"🌐 Idioma":"🌐 Sprache",
"Descubre un cenote maya, observa tortugas marinas en su hábitat natural en Akumal y relájate frente al Caribe.":"Entdecken Sie eine Maya-Cenote, beobachten Sie Meeresschildkröten in ihrem natürlichen Lebensraum in Akumal und entspannen Sie am Karibischen Meer.",
"En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.":"Erleben Sie bei einem Ausflug eine Cenote mit kristallklarem Wasser, geführtes Schnorcheln in Akumal und ein Mittagessen am Meer. Transport, Reiseleitung und Ausrüstung sind inklusive.",
"✓ Transporte redondo incluido":"✓ Hin- und Rücktransfer inklusive",
"✓ Guía bilingüe":"✓ Zweisprachiger Guide",
"✓ Equipo de snorkel":"✓ Schnorchelausrüstung",
"✓ Almuerzo incluido":"✓ Mittagessen inklusive",
"← Volver a todos los tours":"← Zurück zu allen Ausflügen",
"US$179 total (US$169 + cuota US$10), aprox. $3,530 MXN.":"Insgesamt 179 US-Dollar (169 US-Dollar + 10 US-Dollar Gebühr), ca. 3.530 MXN.",
"US$159 total (US$149 + cuota US$10), aprox. $3,140 MXN.":"Insgesamt 159 US-Dollar (149 US-Dollar + 10 US-Dollar Gebühr), ca. 3.140 MXN.",
"Cancún y Riviera Maya.":"Cancún und Riviera Maya.",
"transporte redondo, guía, acceso al sitio, snorkel, chaleco, snack, agua y almuerzo en beach club.":"Hin- und Rücktransfer, Guide, Eintritt, Schnorcheln, Schwimmweste, Snack, Wasser und Mittagessen im Beach Club.",
"bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"zusätzliche Getränke (einschließlich alkoholischer Getränke), Fotos, Trinkgelder oder persönliche Einkäufe.",
"Sumérgete en aguas cristalinas":"Tauchen Sie in kristallklares Wasser ein",
"Observa tortugas en su hábitat":"Beobachten Sie Schildkröten in ihrem natürlichen Lebensraum",
"Termina el día frente al mar":"Lassen Sie den Tag am Meer ausklingen"
}
};

/* Cobertura de navegación y líneas completas de precio/inclusiones tal como aparecen en el HTML. */
const AKUMAL_COMPLETE_LINES={
en:{
"Riviera Maya":"Riviera Maya",
"Adulto: US$179 total (US$169 + cuota US$10), aprox. $3,530 MXN.":"Adult: US$179 total (US$169 + US$10 fee), approx. MXN $3,530.",
"Niño de 6 a 11 años: US$159 total (US$149 + cuota US$10), aprox. $3,140 MXN.":"Child aged 6 to 11: US$159 total (US$149 + US$10 fee), approx. MXN $3,140.",
"Zona de salida: Cancún y Riviera Maya.":"Departure area: Cancún and the Riviera Maya.",
"Incluye: transporte redondo, guía, acceso al sitio, snorkel, chaleco, snack, agua y almuerzo en beach club.":"Includes: round-trip transportation, guide, site admission, snorkeling, life jacket, snack, water, and lunch at the beach club.",
"No incluye: bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"Not included: additional drinks (including alcoholic beverages), photos, tips, or personal purchases."
},
fr:{
"Riviera Maya":"Riviera Maya",
"Adulto: US$179 total (US$169 + cuota US$10), aprox. $3,530 MXN.":"Adulte : 179 $ US au total (169 $ US + frais de 10 $ US), environ 3 530 MXN.",
"Niño de 6 a 11 años: US$159 total (US$149 + cuota US$10), aprox. $3,140 MXN.":"Enfant de 6 à 11 ans : 159 $ US au total (149 $ US + frais de 10 $ US), environ 3 140 MXN.",
"Zona de salida: Cancún y Riviera Maya.":"Zone de départ : Cancún et la Riviera Maya.",
"Incluye: transporte redondo, guía, acceso al sitio, snorkel, chaleco, snack, agua y almuerzo en beach club.":"Inclus : transport aller-retour, guide, accès au site, snorkeling, gilet de sauvetage, collation, eau et déjeuner au beach club.",
"No incluye: bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"Non inclus : boissons supplémentaires (y compris alcoolisées), photos, pourboires et achats personnels."
},
pt:{
"Riviera Maya":"Riviera Maya",
"Adulto: US$179 total (US$169 + cuota US$10), aprox. $3,530 MXN.":"Adulto: US$179 no total (US$169 + taxa de US$10), aprox. MXN $3.530.",
"Niño de 6 a 11 años: US$159 total (US$149 + cuota US$10), aprox. $3,140 MXN.":"Criança de 6 a 11 anos: US$159 no total (US$149 + taxa de US$10), aprox. MXN $3.140.",
"Zona de salida: Cancún y Riviera Maya.":"Região de saída: Cancún e Riviera Maya.",
"Incluye: transporte redondo, guía, acceso al sitio, snorkel, chaleco, snack, agua y almuerzo en beach club.":"Inclui: transporte de ida e volta, guia, acesso ao local, snorkel, colete salva-vidas, lanche, água e almoço no beach club.",
"No incluye: bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"Não inclui: bebidas extras (inclusive alcoólicas), fotos, gorjetas ou compras pessoais."
},
ru:{
"Riviera Maya":"Ривьера-Майя",
"Adulto: US$179 total (US$169 + cuota US$10), aprox. $3,530 MXN.":"Взрослый: 179 US$ всего (169 US$ + сбор 10 US$), примерно 3 530 MXN.",
"Niño de 6 a 11 años: US$159 total (US$149 + cuota US$10), aprox. $3,140 MXN.":"Ребёнок от 6 до 11 лет: 159 US$ всего (149 US$ + сбор 10 US$), примерно 3 140 MXN.",
"Zona de salida: Cancún y Riviera Maya.":"Место отправления: Канкун и Ривьера-Майя.",
"Incluye: transporte redondo, guía, acceso al sitio, snorkel, chaleco, snack, agua y almuerzo en beach club.":"Включено: трансфер туда и обратно, гид, вход на территорию, сноркелинг, спасательный жилет, перекус, вода и обед в пляжном клубе.",
"No incluye: bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"Не включено: дополнительные напитки (в том числе алкогольные), фотографии, чаевые и личные покупки."
},
pl:{
"Riviera Maya":"Riwiera Majów",
"Adulto: US$179 total (US$169 + cuota US$10), aprox. $3,530 MXN.":"Dorosły: 179 USD łącznie (169 USD + opłata 10 USD), ok. 3530 MXN.",
"Niño de 6 a 11 años: US$159 total (US$149 + cuota US$10), aprox. $3,140 MXN.":"Dziecko w wieku 6–11 lat: 159 USD łącznie (149 USD + opłata 10 USD), ok. 3140 MXN.",
"Zona de salida: Cancún y Riviera Maya.":"Miejsce wyjazdu: Cancún i Riwiera Majów.",
"Incluye: transporte redondo, guía, acceso al sitio, snorkel, chaleco, snack, agua y almuerzo en beach club.":"W cenie: transport w obie strony, przewodnik, wstęp, snorkeling, kamizelka ratunkowa, przekąska, woda i lunch w beach clubie.",
"No incluye: bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"Cena nie obejmuje: dodatkowych napojów (w tym alkoholowych), zdjęć, napiwków ani zakupów osobistych."
},
ko:{
"Riviera Maya":"리비에라 마야",
"Adulto: US$179 total (US$169 + cuota US$10), aprox. $3,530 MXN.":"성인: 총 US$179 (US$169 + 수수료 US$10), 약 MXN $3,530.",
"Niño de 6 a 11 años: US$159 total (US$149 + cuota US$10), aprox. $3,140 MXN.":"6~11세 어린이: 총 US$159 (US$149 + 수수료 US$10), 약 MXN $3,140.",
"Zona de salida: Cancún y Riviera Maya.":"출발 지역: 칸쿤 및 리비에라 마야.",
"Incluye: transporte redondo, guía, acceso al sitio, snorkel, chaleco, snack, agua y almuerzo en beach club.":"포함 사항: 왕복 교통편, 가이드, 입장료, 스노클링, 구명조끼, 간식, 물, 비치 클럽 점심.",
"No incluye: bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"불포함 사항: 추가 음료(주류 포함), 사진, 팁 및 개인 구매."
},
de:{
"Riviera Maya":"Riviera Maya",
"Adulto: US$179 total (US$169 + cuota US$10), aprox. $3,530 MXN.":"Erwachsene: insgesamt 179 US-Dollar (169 US-Dollar + 10 US-Dollar Gebühr), ca. 3.530 MXN.",
"Niño de 6 a 11 años: US$159 total (US$149 + cuota US$10), aprox. $3,140 MXN.":"Kinder von 6 bis 11 Jahren: insgesamt 159 US-Dollar (149 US-Dollar + 10 US-Dollar Gebühr), ca. 3.140 MXN.",
"Zona de salida: Cancún y Riviera Maya.":"Abfahrtsgebiet: Cancún und Riviera Maya.",
"Incluye: transporte redondo, guía, acceso al sitio, snorkel, chaleco, snack, agua y almuerzo en beach club.":"Inklusive: Hin- und Rücktransfer, Guide, Eintritt, Schnorcheln, Schwimmweste, Snack, Wasser und Mittagessen im Beach Club.",
"No incluye: bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"Nicht inklusive: zusätzliche Getränke (einschließlich alkoholischer Getränke), Fotos, Trinkgelder und persönliche Einkäufe."
}
};
for(const [lang,dict] of Object.entries(AKUMAL_COMPLETE_LINES)){TOUR_PAGE[lang]=Object.assign(TOUR_PAGE[lang]||{},dict);}

for(const [lang,dict] of Object.entries(AKUMAL_VISIBLE_PATCH)){TOUR_PAGE[lang]=Object.assign(TOUR_PAGE[lang]||{},dict);}


/* Cobertura de textos largos de precio y recogida en ruso, polaco y coreano. */
Object.assign(TOUR_PAGE.ru,{
"Adulto: US$179 total (US$169 + cuota US$10). Niño de 6 a 11 años: US$159 total (US$149 + cuota US$10). La cuota de US$10 por persona se entrega directamente al operador. Los importes en MXN son aproximados y pueden variar.":"Взрослый: 179 US$ всего (169 US$ + сбор 10 US$). Ребёнок от 6 до 11 лет: 159 US$ всего (149 US$ + сбор 10 US$). Сбор 10 US$ с человека оплачивается непосредственно оператору. Суммы в MXN приблизительные и могут меняться.",
"Disponible desde Cancún y Riviera Maya. El punto y horario de recogida se confirman según tu hotel.":"Отправление из Канкуна и Ривьеры-Майя. Место и время встречи подтверждаются в зависимости от вашего отеля.",
"Tu aventura desde US$179 por adulto · aprox. $3,530 MXN":"Ваше приключение от 179 US$ за взрослого · примерно 3 530 MXN",
"Niños de 6 a 11 años: US$159 total · aprox. $3,140 MXN. Adulto: US$179 total (US$169 + cuota US$10). Niño: US$159 total (US$149 + cuota US$10). La cuota se entrega directamente al operador.":"Дети от 6 до 11 лет: 159 US$ всего · примерно 3 140 MXN. Взрослый: 179 US$ всего (169 US$ + сбор 10 US$). Ребёнок: 159 US$ всего (149 US$ + сбор 10 US$). Сбор оплачивается непосредственно оператору."
});
Object.assign(TOUR_PAGE.pl,{
"Adulto: US$179 total (US$169 + cuota US$10). Niño de 6 a 11 años: US$159 total (US$149 + cuota US$10). La cuota de US$10 por persona se entrega directamente al operador. Los importes en MXN son aproximados y pueden variar.":"Dorosły: 179 USD łącznie (169 USD + opłata 10 USD). Dziecko w wieku 6–11 lat: 159 USD łącznie (149 USD + opłata 10 USD). Opłata 10 USD za osobę jest przekazywana bezpośrednio operatorowi. Kwoty w MXN są orientacyjne i mogą się różnić.",
"Disponible desde Cancún y Riviera Maya. El punto y horario de recogida se confirman según tu hotel.":"Wyjazdy dostępne z Cancún i Riviera Maya. Miejsce i godzina odbioru są potwierdzane w zależności od hotelu.",
"Tu aventura desde US$179 por adulto · aprox. $3,530 MXN":"Twoja przygoda od 179 USD za osobę dorosłą · ok. 3530 MXN",
"Niños de 6 a 11 años: US$159 total · aprox. $3,140 MXN. Adulto: US$179 total (US$169 + cuota US$10). Niño: US$159 total (US$149 + cuota US$10). La cuota se entrega directamente al operador.":"Dzieci w wieku 6–11 lat: 159 USD łącznie · ok. 3140 MXN. Dorosły: 179 USD łącznie (169 USD + opłata 10 USD). Dziecko: 159 USD łącznie (149 USD + opłata 10 USD). Opłata jest przekazywana bezpośrednio operatorowi."
});
Object.assign(TOUR_PAGE.ko,{
"Adulto: US$179 total (US$169 + cuota US$10). Niño de 6 a 11 años: US$159 total (US$149 + cuota US$10). La cuota de US$10 por persona se entrega directamente al operador. Los importes en MXN son aproximados y pueden variar.":"성인: 총 US$179 (US$169 + 수수료 US$10). 6~11세 어린이: 총 US$159 (US$149 + 수수료 US$10). 1인당 US$10 수수료는 운영자에게 직접 지불합니다. MXN 금액은 대략적인 금액이며 변동될 수 있습니다.",
"Disponible desde Cancún y Riviera Maya. El punto y horario de recogida se confirman según tu hotel.":"칸쿤 및 리비에라 마야에서 출발합니다. 픽업 장소와 시간은 호텔에 따라 확인됩니다.",
"Tu aventura desde US$179 por adulto · aprox. $3,530 MXN":"성인 1인 US$179부터 즐기는 모험 · 약 MXN $3,530",
"Niños de 6 a 11 años: US$159 total · aprox. $3,140 MXN. Adulto: US$179 total (US$169 + cuota US$10). Niño: US$159 total (US$149 + cuota US$10). La cuota se entrega directamente al operador.":"6~11세 어린이: 총 US$159 · 약 MXN $3,140. 성인: 총 US$179 (US$169 + 수수료 US$10). 어린이: 총 US$159 (US$149 + 수수료 US$10). 수수료는 운영자에게 직접 지불합니다."
});

const get=()=>{try{const saved=localStorage.getItem(K);if(["es","en","pt","fr","ru","pl","ko","de"].includes(saved))return saved;}catch(e){}const cookies=document.cookie.split(";").map(x=>x.trim()).filter(x=>x.startsWith("tc-language="));for(const c of cookies){try{const value=decodeURIComponent(c.slice("tc-language=".length));if(["es","en","pt","fr","ru","pl","ko","de"].includes(value))return value;}catch(e){}}return "es";};
 const setLanguage=value=>{try{localStorage.setItem(K,value);}catch(e){}document.cookie="tc-language="+encodeURIComponent(value)+"; Path=/; Domain=.traveler-club.com; Max-Age=31536000; SameSite=Lax; Secure";};

/* Traducción alemana alineada con el contenido real publicado en la landing de Akumal. */
Object.assign(TOUR_PAGE.de,{
"NATURALEZA · AKUMAL · RIVIERA MAYA":"NATUR · AKUMAL · RIVIERA MAYA",
"Descubre un cenote maya, observa tortugas marinas en su hábitat natural en Akumal y relájate frente al Caribe.":"Entdecken Sie eine Maya-Cenote, beobachten Sie Meeresschildkröten in ihrem natürlichen Lebensraum in Akumal und entspannen Sie am Karibischen Meer.",
"En una sola salida disfruta un cenote de aguas cristalinas, snorkel guiado en Akumal y un almuerzo junto al mar. Transporte, guía y equipo incluidos para que tú solo te ocupes de disfrutar.":"Erleben Sie bei einem Ausflug eine Cenote mit kristallklarem Wasser, geführtes Schnorcheln in Akumal und ein Mittagessen am Meer. Transport, Guide und Ausrüstung sind inklusive – Sie müssen nur genießen.",
"◷ 4½ horas aprox. + traslados":"◷ Ca. 4,5 Stunden + Transfers",
"📍 Salidas desde Cancún y Riviera Maya":"📍 Abfahrten ab Cancún und der Riviera Maya",
"👨‍👩‍👧 Desde 6 años":"👨‍👩‍👧 Ab 6 Jahren",
"total por adulto · aprox. $3,530 MXN":"pro Erwachsenem · ca. 3.530 MXN",
"US$159 total por niño · aprox. $3,140 MXN":"159 US-Dollar pro Kind · ca. 3.140 MXN",
"Adulto: US$179 total (US$169 + cuota US$10). Niño de 6 a 11 años: US$159 total (US$149 + cuota US$10). La cuota de US$10 por persona se entrega directamente al operador. Los importes en MXN son aproximados y pueden variar.":"Erwachsene: insgesamt 179 US-Dollar (169 US-Dollar + 10 US-Dollar Gebühr). Kinder von 6 bis 11 Jahren: insgesamt 159 US-Dollar (149 US-Dollar + 10 US-Dollar Gebühr). Die Gebühr von 10 US-Dollar pro Person wird direkt an den Anbieter gezahlt. Die MXN-Beträge sind Richtwerte und können variieren.",
"Cotizar por WhatsApp →":"Angebot per WhatsApp anfragen →",
"✓ Transporte redondo incluido":"✓ Hin- und Rücktransfer inklusive",
"✓ Guía bilingüe":"✓ Zweisprachiger Guide",
"✓ Equipo de snorkel":"✓ Schnorchelausrüstung",
"✓ Almuerzo incluido":"✓ Mittagessen inklusive",
"Disponible desde Cancún y Riviera Maya. El punto y horario de recogida se confirman según tu hotel.":"Abfahrten ab Cancún und der Riviera Maya. Abholort und Abholzeit werden je nach Hotel bestätigt.",
"← Volver a todos los tours":"← Zurück zu allen Touren",
"Una experiencia en tres momentos":"Ein Erlebnis mit drei Höhepunkten",
"Del mundo subterráneo al azul del Caribe":"Von der unterirdischen Welt bis zum Blau der Karibik",
"Una experiencia de medio día que reúne tres favoritos de la Riviera Maya. Viaja con transporte incluido, disfruta las actividades con guía y termina con almuerzo en un beach club. La duración de las actividades es de aproximadamente 4½ horas, más traslados.":"Ein Halbtagesausflug mit drei Highlights der Riviera Maya. Der Transport ist inklusive. Genießen Sie die Aktivitäten mit einem Guide und lassen Sie den Ausflug bei einem Mittagessen im Beach Club ausklingen. Die Aktivitäten dauern etwa 4,5 Stunden zuzüglich Transfers.",
"Tu aventura desde US$179 por adulto · aprox. $3,530 MXN":"Ihr Abenteuer ab 179 US-Dollar pro Erwachsenem · ca. 3.530 MXN",
"Niños de 6 a 11 años: US$159 total · aprox. $3,140 MXN. Adulto: US$179 total (US$169 + cuota US$10). Niño: US$159 total (US$149 + cuota US$10). La cuota se entrega directamente al operador.":"Kinder von 6 bis 11 Jahren: insgesamt 159 US-Dollar · ca. 3.140 MXN. Erwachsene: insgesamt 179 US-Dollar (169 US-Dollar + 10 US-Dollar Gebühr). Kinder: insgesamt 159 US-Dollar (149 US-Dollar + 10 US-Dollar Gebühr). Die Gebühr wird direkt an den Anbieter gezahlt.",
"Así se vive":"So erleben Sie die Tour",
"Tres paradas, tres formas de disfrutar la Riviera Maya":"Drei Stationen, drei Möglichkeiten, die Riviera Maya zu genießen",
"01 · CENOTE MAYA":"01 · MAYA-CENOTE",
"02 · AKUMAL":"02 · AKUMAL",
"03 · BEACH CLUB":"03 · BEACH CLUB",
"Sumérgete en aguas cristalinas":"Tauchen Sie in kristallklares Wasser ein",
"Disfruta un refrescante baño en un cenote y contempla las formaciones naturales que hacen únicos estos espacios de la península.":"Genießen Sie ein erfrischendes Bad in einer Cenote und bewundern Sie die natürlichen Formationen, die diese Orte der Halbinsel einzigartig machen.",
"Observa tortugas en su hábitat":"Beobachten Sie Schildkröten in ihrem natürlichen Lebensraum",
"Practica snorkel en la bahía de Akumal para observar tortugas y peces con guía y siguiendo las indicaciones de conservación.":"Schnorcheln Sie mit einem Guide in der Bucht von Akumal, um Schildkröten und Fische zu beobachten. Beachten Sie dabei die Naturschutzregeln.",
"Termina el día frente al mar":"Lassen Sie den Tag am Meer ausklingen",
"Disfruta un almuerzo en el beach club y regálate un momento para descansar, mirar el Caribe y recargar energía.":"Genießen Sie ein Mittagessen im Beach Club, entspannen Sie mit Blick auf die Karibik und tanken Sie neue Energie.",
"Tu experiencia incluye":"Das ist in Ihrem Erlebnis enthalten",
"Todo lo esencial para disfrutar el recorrido":"Alles, was Sie für einen gelungenen Ausflug brauchen",
"Incluido en la experiencia":"Im Erlebnis enthalten",
"Transporte redondo desde hoteles o puntos seleccionados, sujeto a confirmación.":"Hin- und Rücktransfer von Hotels oder ausgewählten Treffpunkten, vorbehaltlich Bestätigung.",
"Guía turístico bilingüe.":"Zweisprachiger Reiseleiter.",
"Acceso al cenote y a las actividades indicadas.":"Zugang zur Cenote und zu den angegebenen Aktivitäten.",
"Snorkel, visor y chaleco salvavidas.":"Schnorchelausrüstung, Maske und Schwimmweste.",
"Snack y agua durante el recorrido.":"Snack und Wasser während des Ausflugs.",
"Almuerzo en el beach club.":"Mittagessen im Beach Club.",
"Precio total y zona de operación":"Gesamtpreis und Einsatzgebiet",
"Adulto:":"Erwachsene:",
"Niño de 6 a 11 años:":"Kind von 6 bis 11 Jahren:",
"US$179 total (US$169 + cuota US$10), aprox. $3,530 MXN.":"Insgesamt 179 US-Dollar (169 US-Dollar + 10 US-Dollar Gebühr), ca. 3.530 MXN.",
"US$159 total (US$149 + cuota US$10), aprox. $3,140 MXN.":"Insgesamt 159 US-Dollar (149 US-Dollar + 10 US-Dollar Gebühr), ca. 3.140 MXN.",
"La cuota de US$10 por persona se paga directamente al proveedor.":"Die Gebühr von 10 US-Dollar pro Person wird direkt an den Anbieter gezahlt.",
"Zona de salida:":"Abfahrtsgebiet:",
"Cancún y Riviera Maya.":"Cancún und Riviera Maya.",
"El punto y horario de recogida se confirman según tu hotel.":"Abholort und Abholzeit werden je nach Hotel bestätigt.",
"Incluido / No incluido":"Inklusive / Nicht inklusive",
"Incluye:":"Inklusive:",
"transporte redondo, guía, acceso al sitio, snorkel, chaleco, snack, agua y almuerzo en beach club.":"Hin- und Rücktransfer, Guide, Eintritt, Schnorchelausrüstung, Schwimmweste, Snack, Wasser und Mittagessen im Beach Club.",
"No incluye:":"Nicht inklusive:",
"bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"Zusätzliche Getränke (einschließlich alkoholischer Getränke), Fotos, Trinkgelder und persönliche Einkäufe.",
"Duración de actividades: aproximadamente 4½ horas, más traslados. Edad mínima: 6 años. Altura mínima: 120 cm.":"Dauer der Aktivitäten: etwa 4,5 Stunden zuzüglich Transfers. Mindestalter: 6 Jahre. Mindestgröße: 120 cm.",
"Importante:":"Wichtige Informationen:",
"los importes en MXN son aproximados y pueden variar con el tipo de cambio y el método de pago. La tarifa se reconfirma antes de reservar. La cuota de US$10 está contemplada en el total, pero se entrega directamente al proveedor. Los avistamientos de fauna silvestre no pueden garantizarse; las tortugas deben observarse sin tocarlas ni perseguirlas.":"Die MXN-Beträge sind Richtwerte und können je nach Wechselkurs und Zahlungsmethode variieren. Der Preis wird vor der Buchung erneut bestätigt. Die Gebühr von 10 US-Dollar ist im Gesamtpreis enthalten, wird jedoch direkt an den Anbieter gezahlt. Sichtungen wild lebender Tiere können nicht garantiert werden. Schildkröten dürfen weder berührt noch verfolgt werden.",
"Política de cambios y cancelación:":"Änderungs- und Stornierungsbedingungen:",
"las condiciones de modificación, cancelación y reembolso dependen del operador. Antes de realizar cualquier pago, solicita y confirma por escrito la política aplicable a tu fecha de reserva.":"Die Bedingungen für Änderungen, Stornierungen und Rückerstattungen legt der Anbieter fest. Bitte lassen Sie sich die für Ihr Buchungsdatum geltenden Bedingungen vor einer Zahlung schriftlich bestätigen.",
"¿Es para ti?":"Ist dieses Erlebnis das Richtige für Sie?",
"Una aventura para disfrutar el agua y la naturaleza":"Ein Abenteuer für Natur- und Wasserliebhaber",
"Te va a encantar si…":"Es wird Ihnen gefallen, wenn …",
"Te gusta nadar, descubrir paisajes naturales, practicar snorkel y combinar aventura con un rato de descanso en la playa. Es una opción para familias con niñas y niños que cumplan los requisitos de edad y altura.":"Sie gerne schwimmen, Naturlandschaften entdecken, schnorcheln und Abenteuer mit Erholung am Strand verbinden. Das Erlebnis eignet sich für Familien mit Kindern, die die Alters- und Größenanforderungen erfüllen.",
"Ten en cuenta si…":"Bitte beachten Sie:",
"Hay caminatas, escaleras y actividades acuáticas. No es la mejor opción para personas con movilidad reducida o que no se sientan cómodas en el agua. Consulta las condiciones de salud y seguridad con el operador antes de reservar.":"Der Ausflug umfasst Fußwege, Treppen und Wasseraktivitäten. Für Personen mit eingeschränkter Mobilität oder Unsicherheit im Wasser ist er möglicherweise nicht geeignet. Klären Sie die Gesundheits- und Sicherheitsanforderungen vor der Buchung mit dem Anbieter.",
"Preguntas frecuentes":"Häufig gestellte Fragen",
"Lo que necesitas saber":"Wissenswertes",
"¿Cuánto dura el tour?":"Wie lange dauert die Tour?",
"Las actividades duran aproximadamente 4½ horas. El tiempo total aumenta con el traslado desde y hacia tu hotel.":"Die Aktivitäten dauern etwa 4,5 Stunden. Die Transferzeit von und zu Ihrem Hotel kommt hinzu.",
"¿Desde dónde sale y a qué hora?":"Wo und wann beginnt die Tour?",
"El operador ofrece salidas desde Cancún y Riviera Maya. La hora y el punto exactos de recogida, así como el regreso estimado, se confirman según la ubicación de tu hotel y la fecha. No publicamos un horario fijo porque el operador no especifica uno para todos los hoteles.":"Der Anbieter bietet Abfahrten ab Cancún und der Riviera Maya an. Die genaue Abholzeit und der Treffpunkt sowie die voraussichtliche Rückkehr werden je nach Hotelstandort und Datum bestätigt. Es gibt keine einheitliche Abholzeit für alle Hotels.",
"¿Tengo que saber nadar?":"Muss ich schwimmen können?",
"Es una experiencia acuática y se recomienda sentirse cómodo en el agua. El chaleco salvavidas es obligatorio durante las actividades de snorkel, de acuerdo con las indicaciones del operador.":"Es handelt sich um ein Wassererlebnis; Sie sollten sich im Wasser wohlfühlen. Während der Schnorchelaktivitäten ist eine Schwimmweste gemäß den Anweisungen des Anbieters verpflichtend.",
"¿Se puede garantizar que veremos tortugas?":"Sind Schildkrötensichtungen garantiert?",
"No. Son animales silvestres y los avistamientos no se pueden garantizar. La actividad debe realizarse respetando las indicaciones del guía y sin tocar, alimentar ni perseguir a las tortugas.":"Nein. Es handelt sich um wild lebende Tiere, deren Sichtung nicht garantiert werden kann. Bitte befolgen Sie die Anweisungen des Guides und berühren, füttern oder verfolgen Sie die Schildkröten nicht.",
"¿Cuál es el precio total?":"Wie hoch ist der Gesamtpreis?",
"El precio es US$179 total por adulto (US$169 + cuota US$10) y US$159 total por niño de 6 a 11 años (US$149 + cuota US$10). La cuota de US$10 se entrega directamente al proveedor. En pesos equivale aproximadamente a $3,530 y $3,140 MXN, respectivamente, al tipo de cambio de referencia del 7 de diciembre de 2026. Confirma el importe vigente antes de reservar.":"Der Gesamtpreis beträgt 179 US-Dollar pro Erwachsenem (169 US-Dollar + 10 US-Dollar Gebühr) und 159 US-Dollar pro Kind von 6 bis 11 Jahren (149 US-Dollar + 10 US-Dollar Gebühr). Die Gebühr von 10 US-Dollar wird direkt an den Anbieter gezahlt. Die ungefähren Beträge in MXN betragen 3.530 bzw. 3.140. Bitte bestätigen Sie den aktuellen Preis vor der Buchung.",
"¿Qué debo llevar?":"Was sollte ich mitbringen?",
"Traje de baño, toalla, cambio de ropa, sombrero o gorra, lentes de sol, ropa de protección solar, zapatos para agua y dinero extra para gastos personales.":"Badebekleidung, Handtuch, Wechselkleidung, Hut oder Kappe, Sonnenbrille, Sonnenschutzkleidung, Wasserschuhe und zusätzliches Geld für persönliche Ausgaben.",
"¿Cuál es la política de cambios o cancelación?":"Welche Änderungs- oder Stornierungsbedingungen gelten?",
"Las condiciones de modificación, cancelación y reembolso dependen del operador. Solicita y confirma por escrito la política específica antes de realizar cualquier pago.":"Die Bedingungen für Änderungen, Stornierungen und Rückerstattungen legt der Anbieter fest. Bitte bestätigen Sie die geltenden Bedingungen vor jeder Zahlung schriftlich.",
"TU PRÓXIMA EXPERIENCIA COMIENZA AQUÍ":"IHR NÄCHSTES ERLEBNIS BEGINNT HIER",
"¿Listo para vivir cenote, tortugas y playa?":"Bereit für Cenote, Schildkröten und Strand?",
"US$179 total por adulto · US$159 total por niño de 6 a 11 años. Envíanos tu fecha, hotel y número de viajeros: te confirmamos disponibilidad y recogida.":"179 US-Dollar pro Erwachsenem · 159 US-Dollar pro Kind von 6 bis 11 Jahren. Senden Sie uns Ihr Datum, Hotel und die Anzahl der Reisenden. Wir bestätigen Verfügbarkeit und Abholung.",
"Cotizar →":"Angebot anfragen →",
"Recomendar":"Weiterempfehlen"
});


/* Portuguese fixes: exact text fragments split by inline HTML elements in the Akumal landing. */
Object.assign(TOUR_PAGE.pt,{
"← Volver a todos los tours":"← Voltar a todos os passeios",
" US$179 total (US$169 + cuota US$10), aprox. $3,530 MXN.":" US$179 no total (US$169 + taxa de US$10), aprox. $3.530 MXN.",
" US$159 total (US$149 + cuota US$10), aprox. $3,140 MXN.":" US$159 no total (US$149 + taxa de US$10), aprox. $3.140 MXN.",
" transporte redondo, guía, acceso al sitio, snorkel, chaleco, snack, agua y almuerzo en beach club.":" transporte de ida e volta, guia, acesso ao local, snorkel, colete, lanche, água e almoço no beach club.",
" bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":" bebidas adicionais (inclusive alcoólicas), fotos, gorjetas ou compras pessoais.",
"An experience to remember":"Uma experiência para recordar",
"Immerse yourself in an amazing Mayan cenote":"Mergulhe em um impressionante cenote maia",
"Important information":"Informações importantes",
"Included in the experience":"Incluído na experiência",
"Total price and service area":"Preço total e área de operação",
"Departure area:":"Área de saída:",
"Included / Not included":"Incluído / Não incluído",
"Included:":"Inclui:",
"Not included:":"Não inclui:",
"Please note":"Atenção",
"What you need to know":"O que você precisa saber",
"How long is the tour?":"Quanto tempo dura o passeio?",
"Where does it depart from and at what time?":"De onde sai e em que horário?",
"Do I need to know how to swim?":"Preciso saber nadar?",
"Are turtle sightings guaranteed?":"É garantido que veremos tartarugas?",
"What is the total price?":"Qual é o preço total?",
"What should I bring?":"O que devo levar?",
"What is the change or cancellation policy?":"Qual é a política de alterações ou cancelamento?",
"YOUR NEXT EXPERIENCE STARTS HERE":"SUA PRÓXIMA EXPERIÊNCIA COMEÇA AQUI",
"Ready for a cenote, turtles and beach day?":"Pronto para conhecer cenote, tartarugas e praia?",
"Get a quote · US$179":"Solicitar orçamento · US$179"
});


/* Normalized Portuguese keys: apply() trims text-node boundaries before lookup. */
Object.assign(TOUR_PAGE.pt,{
"US$179 total (US$169 + cuota US$10), aprox. $3,530 MXN.":"US$179 no total (US$169 + taxa de US$10), aprox. $3.530 MXN.",
"US$159 total (US$149 + cuota US$10), aprox. $3,140 MXN.":"US$159 no total (US$149 + taxa de US$10), aprox. $3.140 MXN.",
"transporte redondo, guía, acceso al sitio, snorkel, chaleco, snack, agua y almuerzo en beach club.":"transporte de ida e volta, guia, acesso ao local, snorkel, colete, lanche, água e almoço no beach club.",
"bebidas adicionales (incluidas alcohólicas), fotos, propinas ni compras personales.":"bebidas adicionais (inclusive alcoólicas), fotos, gorjetas ou compras pessoais.",
"✓ Transporte redondo incluido":"✓ Transporte de ida e volta incluído",
"✓ Guía bilingüe":"✓ Guia bilíngue",
"✓ Equipo de snorkel":"✓ Equipamento de snorkel",
"✓ Almuerzo incluido":"✓ Almoço incluído",
"Cancún y Riviera Maya.":"Cancún e Riviera Maya."
});


/* Completar etiquetas visibles de Akumal que aparecen como fragmentos independientes. */
Object.assign(TOUR_PAGE.ru,{
"total por adulto · aprox. $3,530 MXN":"за взрослого · около 3 530 MXN",
"US$159 total por niño · aprox. $3,140 MXN":"159 долларов США за ребёнка · около 3 140 MXN",
"Así se vive":"Как проходит экскурсия",
"Tres paradas, tres formas de disfrutar la Riviera Maya":"Три остановки — три способа насладиться Ривьерой-Майя",
"01 · CENOTE MAYA":"01 · МАЙЯНСКИЙ СЕНОТ",
"02 · AKUMAL":"02 · АКУМАЛЬ",
"03 · BEACH CLUB":"03 · ПЛЯЖНЫЙ КЛУБ"
});
Object.assign(TOUR_PAGE.pl,{
"total por adulto · aprox. $3,530 MXN":"za osobę dorosłą · ok. 3 530 MXN",
"US$159 total por niño · aprox. $3,140 MXN":"159 USD za dziecko · ok. 3 140 MXN",
"Así se vive":"Jak wygląda wycieczka",
"Tres paradas, tres formas de disfrutar la Riviera Maya":"Trzy przystanki i trzy sposoby na odkrywanie Riwiery Majów",
"01 · CENOTE MAYA":"01 · MAJAŃSKIE CENOTE",
"02 · AKUMAL":"02 · AKUMAL",
"03 · BEACH CLUB":"03 · KLUB PLAŻOWY"
});
Object.assign(TOUR_PAGE.ko,{
"total por adulto · aprox. $3,530 MXN":"성인 1인 · 약 3,530 MXN",
"US$159 total por niño · aprox. $3,140 MXN":"어린이 1인 US$159 · 약 3,140 MXN",
"Así se vive":"투어 진행 방식",
"Tres paradas, tres formas de disfrutar la Riviera Maya":"리비에라 마야를 즐기는 세 가지 코스",
"01 · CENOTE MAYA":"01 · 마야 세노테",
"02 · AKUMAL":"02 · 아쿠말",
"03 · BEACH CLUB":"03 · 비치 클럽"
});


const AKUMAL_META={
es:{title:"Cenote, tortugas y Beach Club en Akumal | Traveler Club",description:"Vive 3 experiencias en Riviera Maya: cenote maya, snorkel guiado en Akumal y almuerzo en beach club. Desde US$179 por adulto.",ogTitle:"Cenote, tortugas y Beach Club en Akumal | Traveler Club",ogDescription:"Tres experiencias en una salida: cenote maya, snorkel guiado en Akumal y almuerzo frente al Caribe. Desde US$179 por adulto."},
en:{title:"Cenote, Turtles & Beach Club in Akumal | Traveler Club",description:"Enjoy 3 Riviera Maya experiences: a Mayan cenote, guided snorkeling in Akumal and lunch at a beach club. From US$179 per adult.",ogTitle:"Cenote, Turtles & Beach Club in Akumal | Traveler Club",ogDescription:"Three experiences in one trip: a Mayan cenote, guided snorkeling in Akumal and lunch by the Caribbean. From US$179 per adult."},
fr:{title:"Cénote, tortues et Beach Club à Akumal | Traveler Club",description:"Profitez de 3 expériences sur la Riviera Maya : cénote maya, snorkeling guidé à Akumal et déjeuner dans un beach club. Dès 179 $ US par adulte.",ogTitle:"Cénote, tortues et Beach Club à Akumal | Traveler Club",ogDescription:"Trois expériences en une sortie : cénote maya, snorkeling guidé à Akumal et déjeuner face aux Caraïbes. Dès 179 $ US par adulte."},
pt:{title:"Cenote, tartarugas e Beach Club em Akumal | Traveler Club",description:"Viva 3 experiências na Riviera Maya: cenote maia, snorkel guiado em Akumal e almoço em um beach club. A partir de US$179 por adulto.",ogTitle:"Cenote, tartarugas e Beach Club em Akumal | Traveler Club",ogDescription:"Três experiências em um único passeio: cenote maia, snorkel guiado em Akumal e almoço de frente para o Caribe. A partir de US$179 por adulto."},
ru:{title:"Сенот, черепахи и пляжный клуб в Акумале | Traveler Club",description:"Три впечатления на Ривьере-Майя: майянский сенот, сноркелинг с гидом в Акумале и обед в пляжном клубе. От 179 долларов США за взрослого.",ogTitle:"Сенот, черепахи и пляжный клуб в Акумале | Traveler Club",ogDescription:"Три впечатления за одну поездку: майянский сенот, сноркелинг с гидом в Акумале и обед у Карибского моря. От 179 долларов США за взрослого."},
pl:{title:"Cenote, żółwie i Beach Club w Akumal | Traveler Club",description:"Poznaj 3 atrakcje Riwiery Majów: majańskie cenote, snorkeling z przewodnikiem w Akumal i lunch w klubie plażowym. Od 179 USD za osobę dorosłą.",ogTitle:"Cenote, żółwie i Beach Club w Akumal | Traveler Club",ogDescription:"Trzy atrakcje podczas jednej wycieczki: majańskie cenote, snorkeling z przewodnikiem w Akumal i lunch nad Morzem Karaibskim. Od 179 USD za osobę dorosłą."},
ko:{title:"아쿠말 세노테, 바다거북과 비치 클럽 | Traveler Club",description:"리비에라 마야에서 마야 세노테, 아쿠말 가이드 스노클링, 비치 클럽 점심까지 세 가지 경험을 즐겨보세요. 성인 1인 US$179부터.",ogTitle:"아쿠말 세노테, 바다거북과 비치 클럽 | Traveler Club",ogDescription:"한 번의 여행으로 마야 세노테, 아쿠말 가이드 스노클링, 카리브해 앞 비치 클럽 점심을 즐겨보세요. 성인 1인 US$179부터."},
de:{title:"Cenote, Schildkröten und Beach Club in Akumal | Traveler Club",description:"Erleben Sie drei Highlights an der Riviera Maya: eine Maya-Cenote, geführtes Schnorcheln in Akumal und Mittagessen im Beach Club. Ab 179 US-Dollar pro Erwachsenem.",ogTitle:"Cenote, Schildkröten und Beach Club in Akumal | Traveler Club",ogDescription:"Drei Erlebnisse an einem Ausflugstag: Maya-Cenote, geführtes Schnorcheln in Akumal und Mittagessen am Karibischen Meer. Ab 179 US-Dollar pro Erwachsenem."}
};


Object.assign(TOUR_PAGE.en,{"Idioma":"Language"});
Object.assign(TOUR_PAGE.fr,{"Idioma":"Langue"});
Object.assign(TOUR_PAGE.pt,{"Idioma":"Idioma"});
Object.assign(TOUR_PAGE.ru,{"Idioma":"Язык"});
Object.assign(TOUR_PAGE.pl,{"Idioma":"Język"});
Object.assign(TOUR_PAGE.ko,{"Idioma":"언어"});
Object.assign(TOUR_PAGE.de,{"Idioma":"Sprache"});

Object.assign(TOUR_PAGE.en,{"Seleccionar idioma":"Select language"});
Object.assign(TOUR_PAGE.fr,{"Seleccionar idioma":"Choisir la langue"});
Object.assign(TOUR_PAGE.pt,{"Seleccionar idioma":"Selecionar idioma"});
Object.assign(TOUR_PAGE.ru,{"Seleccionar idioma":"Выбрать язык"});
Object.assign(TOUR_PAGE.pl,{"Seleccionar idioma":"Wybierz język"});
Object.assign(TOUR_PAGE.ko,{"Seleccionar idioma":"언어 선택"});
Object.assign(TOUR_PAGE.de,{"Seleccionar idioma":"Sprache auswählen"});


const isAkumalPage=window.location.pathname.indexOf('/tours/cenote-turtles-beach-club')===0;
let observer=null;

const AKUMAL_ALT={
en:{
"Cenote maya de aguas cristalinas en la experiencia de Akumal":"Crystal-clear Mayan cenote in the Akumal experience",
"Interior de un cenote maya con formaciones naturales":"Inside a Mayan cenote with natural rock formations",
"Tortuga marina en las aguas de Akumal":"Sea turtle in the waters of Akumal",
"Playa y zona de descanso del beach club":"Beach and relaxation area at the beach club",
"Cenote de agua dulce y formaciones rocosas":"Freshwater cenote with rock formations",
"Tortuga marina en Akumal":"Sea turtle in Akumal",
"Beach club frente al mar Caribe":"Beach club overlooking the Caribbean Sea"},
fr:{
"Cenote maya de aguas cristalinas en la experiencia de Akumal":"Cénote maya aux eaux cristallines dans l'expérience d'Akumal",
"Interior de un cenote maya con formaciones naturales":"Intérieur d'un cénote maya aux formations naturelles",
"Tortuga marina en las aguas de Akumal":"Tortue marine dans les eaux d'Akumal",
"Playa y zona de descanso del beach club":"Plage et espace détente du beach club",
"Cenote de agua dulce y formaciones rocosas":"Cénote d'eau douce et formations rocheuses",
"Tortuga marina en Akumal":"Tortue marine à Akumal",
"Beach club frente al mar Caribe":"Beach club face à la mer des Caraïbes"},
pt:{
"Cenote maya de aguas cristalinas en la experiencia de Akumal":"Cenote maia de águas cristalinas na experiência de Akumal",
"Interior de un cenote maya con formaciones naturales":"Interior de um cenote maia com formações naturais",
"Tortuga marina en las aguas de Akumal":"Tartaruga marinha nas águas de Akumal",
"Playa y zona de descanso del beach club":"Praia e área de descanso do beach club",
"Cenote de agua dulce y formaciones rocosas":"Cenote de água doce e formações rochosas",
"Tortuga marina en Akumal":"Tartaruga marinha em Akumal",
"Beach club frente al mar Caribe":"Beach club de frente para o mar do Caribe"},
ru:{
"Cenote maya de aguas cristalinas en la experiencia de Akumal":"Кристально чистый майянский сенот в экскурсии по Акумалю",
"Interior de un cenote maya con formaciones naturales":"Внутри майянского сенота с природными скальными образованиями",
"Tortuga marina en las aguas de Akumal":"Морская черепаха в водах Акумаля",
"Playa y zona de descanso del beach club":"Пляж и зона отдыха пляжного клуба",
"Cenote de agua dulce y formaciones rocosas":"Пресноводный сенот и скальные образования",
"Tortuga marina en Akumal":"Морская черепаха в Акумале",
"Beach club frente al mar Caribe":"Пляжный клуб на берегу Карибского моря"},
pl:{
"Cenote maya de aguas cristalinas en la experiencia de Akumal":"Krystalicznie czyste majańskie cenote podczas wycieczki w Akumal",
"Interior de un cenote maya con formaciones naturales":"Wnętrze majańskiego cenote z naturalnymi formacjami skalnymi",
"Tortuga marina en las aguas de Akumal":"Żółw morski w wodach Akumal",
"Playa y zona de descanso del beach club":"Plaża i strefa wypoczynku w klubie plażowym",
"Cenote de agua dulce y formaciones rocosas":"Słodkowodne cenote i formacje skalne",
"Tortuga marina en Akumal":"Żółw morski w Akumal",
"Beach club frente al mar Caribe":"Klub plażowy nad Morzem Karaibskim"},
ko:{
"Cenote maya de aguas cristalinas en la experiencia de Akumal":"아쿠말 투어의 맑고 투명한 마야 세노테",
"Interior de un cenote maya con formaciones naturales":"자연 암석 지형이 있는 마야 세노테 내부",
"Tortuga marina en las aguas de Akumal":"아쿠말 바다의 바다거북",
"Playa y zona de descanso del beach club":"비치 클럽의 해변과 휴식 공간",
"Cenote de agua dulce y formaciones rocosas":"담수 세노테와 암석 지형",
"Tortuga marina en Akumal":"아쿠말의 바다거북",
"Beach club frente al mar Caribe":"카리브해를 마주한 비치 클럽"},
de:{
"Cenote maya de aguas cristalinas en la experiencia de Akumal":"Kristallklare Maya-Cenote beim Akumal-Erlebnis",
"Interior de un cenote maya con formaciones naturales":"Im Inneren einer Maya-Cenote mit natürlichen Felsformationen",
"Tortuga marina en las aguas de Akumal":"Meeresschildkröte in den Gewässern von Akumal",
"Playa y zona de descanso del beach club":"Strand- und Ruhebereich des Beach Clubs",
"Cenote de agua dulce y formaciones rocosas":"Süßwasser-Cenote mit Felsformationen",
"Tortuga marina en Akumal":"Meeresschildkröte in Akumal",
"Beach club frente al mar Caribe":"Beach Club mit Blick auf das Karibische Meer"}
};

/* Hoja de datos compartida con el motor limpio de la landing Akumal. */
if(isAkumalPage){
 window.__TC_AKUMAL_TRANSLATIONS__={D,EXTRA,CATALOG,TOUR_PAGE,AKUMAL_VISIBLE_PATCH,AKUMAL_META,AKUMAL_ALT};
}

const TOUR_STATIC={
en:{"Así se vive":"How it works","Momentos de tu experiencia":"Moments of your experience","Imagina tu próximo día en el Caribe":"Imagine your next day in the Caribbean","Te va a encantar si…":"You'll love it if…","Ten en cuenta si…":"Please note if…","Antes de elegir":"Before you choose","Tu experiencia":"Your experience","Información importante":"Important information","Requisitos y operación":"Requirements and operation","No incluye":"Not included","Política de cambios y cancelación:":"Changes and cancellation policy:","Resolvemos tus dudas":"We answer your questions","Preguntas frecuentes":"Frequently asked questions","¿Hay requisitos de edad o condición física?":"Are there age or fitness requirements?","¿Cuál es la política de cambios o cancelación?":"What is the change or cancellation policy?","Ver video de la experiencia ↗":"Watch the experience video ↗","precio total por adulto":"total price per adult","por persona":"per person","Niño:":"Child:","Compartir":"Share","Los servicios no mencionados como incluidos deben confirmarse antes de reservar.":"Services not listed as included must be confirmed before booking.","Consulta los detalles y condiciones al solicitar tu cotización.":"Ask for details and conditions when requesting your quote.","La duración se confirma al solicitar disponibilidad.":"The duration is confirmed when you check availability.","Confirma tu hotel o punto de encuentro para revisar la zona de operación.":"Confirm your hotel or meeting point so we can check the operating area.","Solicita el detalle de servicios incluidos antes de confirmar tu reserva.":"Request the list of included services before confirming your booking.","Consulta los requisitos específicos de esta actividad antes de reservar.":"Check this activity's specific requirements before booking.","Envíanos por WhatsApp la fecha de viaje, el hotel y el número de adultos y menores. Te confirmaremos tarifa, disponibilidad y condiciones vigentes.":"Send us your travel date, hotel, and number of adults and children on WhatsApp. We'll confirm the current rate, availability, and conditions."},
fr:{"Así se vive":"Déroulement de l'expérience","Momentos de tu experiencia":"Les moments de votre expérience","Imagina tu próximo día en el Caribe":"Imaginez votre prochaine journée dans les Caraïbes","Te va a encantar si…":"Vous allez adorer si…","Ten en cuenta si…":"À noter","Antes de elegir":"Avant de choisir","Tu experiencia":"Votre expérience","Información importante":"Informations importantes","Requisitos y operación":"Conditions et fonctionnement","No incluye":"Non inclus","Política de cambios y cancelación:":"Politique de modification et d'annulation :","Resolvemos tus dudas":"Nous répondons à vos questions","Preguntas frecuentes":"Questions fréquentes","¿Hay requisitos de edad o condición física?":"Y a-t-il des conditions d'âge ou de condition physique ?","¿Cuál es la política de cambios o cancelación?":"Quelle est la politique de modification ou d'annulation ?","Ver video de la experiencia ↗":"Voir la vidéo de l'expérience ↗","precio total por adulto":"prix total par adulte","por persona":"par personne","Niño:":"Enfant :","Compartir":"Partager","Los servicios no mencionados como incluidos deben confirmarse antes de reservar.":"Les services non indiqués comme inclus doivent être confirmés avant la réservation.","Consulta los detalles y condiciones al solicitar tu cotización.":"Demandez les détails et les conditions lors de votre demande de devis.","La duración se confirma al solicitar disponibilidad.":"La durée est confirmée lors de la vérification des disponibilités.","Confirma tu hotel o punto de encuentro para revisar la zona de operación.":"Indiquez votre hôtel ou votre point de rencontre afin de vérifier la zone de prise en charge.","Solicita el detalle de servicios incluidos antes de confirmar tu reserva.":"Demandez la liste des services inclus avant de confirmer votre réservation.","Consulta los requisitos específicos de esta actividad antes de reservar.":"Vérifiez les conditions spécifiques de cette activité avant de réserver.","Envíanos por WhatsApp la fecha de viaje, el hotel y el número de adultos y menores. Te confirmaremos tarifa, disponibilidad y condiciones vigentes.":"Envoyez-nous sur WhatsApp vos dates, votre hôtel et le nombre d'adultes et d'enfants. Nous confirmerons le tarif, les disponibilités et les conditions en vigueur."},
pt:{"Así se vive":"Como é a experiência","Momentos de tu experiencia":"Momentos da sua experiência","Imagina tu próximo día en el Caribe":"Imagine seu próximo dia no Caribe","Te va a encantar si…":"Você vai adorar se…","Ten en cuenta si…":"Atenção","Antes de elegir":"Antes de escolher","Tu experiencia":"Sua experiência","Información importante":"Informações importantes","Requisitos y operación":"Requisitos e funcionamento","No incluye":"Não inclui","Política de cambios y cancelación:":"Política de alterações e cancelamento:","Resolvemos tus dudas":"Respondemos às suas dúvidas","Preguntas frecuentes":"Perguntas frequentes","¿Hay requisitos de edad o condición física?":"Existem requisitos de idade ou condição física?","¿Cuál es la política de cambios o cancelación?":"Qual é a política de alterações ou cancelamento?","Ver video de la experiencia ↗":"Ver vídeo da experiência ↗","precio total por adulto":"preço total por adulto","por persona":"por pessoa","Niño:":"Criança:","Compartir":"Compartilhar","Los servicios no mencionados como incluidos deben confirmarse antes de reservar.":"Os serviços não mencionados como incluídos devem ser confirmados antes da reserva.","Consulta los detalles y condiciones al solicitar tu cotización.":"Consulte os detalhes e as condições ao solicitar seu orçamento.","La duración se confirma al solicitar disponibilidad.":"A duração será confirmada ao consultar a disponibilidade.","Confirma tu hotel o punto de encuentro para revisar la zona de operación.":"Informe seu hotel ou ponto de encontro para verificarmos a área de operação.","Solicita el detalle de servicios incluidos antes de confirmar tu reserva.":"Solicite a lista de serviços incluídos antes de confirmar sua reserva.","Consulta los requisitos específicos de esta actividad antes de reservar.":"Consulte os requisitos específicos desta atividade antes de reservar.","Envíanos por WhatsApp la fecha de viaje, el hotel y el número de adultos y menores. Te confirmaremos tarifa, disponibilidad y condiciones vigentes.":"Envie pelo WhatsApp a data da viagem, o hotel e o número de adultos e crianças. Confirmaremos o preço, a disponibilidade e as condições atuais."},
de:{"Así se vive":"So läuft das Erlebnis ab","Momentos de tu experiencia":"Momente Ihres Erlebnisses","Imagina tu próximo día en el Caribe":"Stellen Sie sich Ihren nächsten Tag in der Karibik vor","Te va a encantar si…":"Es wird Ihnen gefallen, wenn…","Ten en cuenta si…":"Bitte beachten Sie","Antes de elegir":"Vor der Auswahl","Tu experiencia":"Ihr Erlebnis","Información importante":"Wichtige Informationen","Requisitos y operación":"Voraussetzungen und Ablauf","No incluye":"Nicht inklusive","Política de cambios y cancelación:":"Änderungs- und Stornierungsbedingungen:","Resolvemos tus dudas":"Wir beantworten Ihre Fragen","Preguntas frecuentes":"Häufig gestellte Fragen","¿Hay requisitos de edad o condición física?":"Gibt es Alters- oder Fitnessanforderungen?","¿Cuál es la política de cambios o cancelación?":"Wie lauten die Änderungs- und Stornierungsbedingungen?","Ver video de la experiencia ↗":"Erlebnisvideo ansehen ↗","precio total por adulto":"Gesamtpreis pro Erwachsenem","por persona":"pro Person","Niño:":"Kind:","Compartir":"Teilen","Los servicios no mencionados como incluidos deben confirmarse antes de reservar.":"Nicht als inklusive aufgeführte Leistungen müssen vor der Buchung bestätigt werden.","Consulta los detalles y condiciones al solicitar tu cotización.":"Fragen Sie bei Ihrer Angebotsanfrage nach Details und Bedingungen.","La duración se confirma al solicitar disponibilidad.":"Die Dauer wird bei der Verfügbarkeitsanfrage bestätigt.","Confirma tu hotel o punto de encuentro para revisar la zona de operación.":"Bitte bestätigen Sie Ihr Hotel oder Ihren Treffpunkt, damit wir das Einsatzgebiet prüfen können.","Solicita el detalle de servicios incluidos antes de confirmar tu reserva.":"Fordern Sie vor der Buchungsbestätigung eine Liste der enthaltenen Leistungen an.","Consulta los requisitos específicos de esta actividad antes de reservar.":"Prüfen Sie vor der Buchung die besonderen Anforderungen dieser Aktivität.","Envíanos por WhatsApp la fecha de viaje, el hotel y el número de adultos y menores. Te confirmaremos tarifa, disponibilidad y condiciones vigentes.":"Senden Sie uns per WhatsApp Ihr Reisedatum, Hotel sowie die Anzahl der Erwachsenen und Kinder. Wir bestätigen Ihnen den aktuellen Preis, die Verfügbarkeit und die Bedingungen."},
ru:{"Así se vive":"Как проходит экскурсия","Momentos de tu experiencia":"Моменты вашего путешествия","Imagina tu próximo día en el Caribe":"Представьте свой следующий день на Карибах","Te va a encantar si…":"Вам понравится, если…","Ten en cuenta si…":"Обратите внимание","Antes de elegir":"Перед выбором","Tu experiencia":"Ваше путешествие","Información importante":"Важная информация","Requisitos y operación":"Требования и условия","No incluye":"Не включено","Política de cambios y cancelación:":"Правила изменения и отмены:","Resolvemos tus dudas":"Ответы на ваши вопросы","Preguntas frecuentes":"Часто задаваемые вопросы","¿Hay requisitos de edad o condición física?":"Есть ли возрастные ограничения или требования к физической форме?","¿Cuál es la política de cambios o cancelación?":"Каковы правила изменения или отмены?","Ver video de la experiencia ↗":"Смотреть видео экскурсии ↗","precio total por adulto":"полная цена за взрослого","por persona":"за человека","Niño:":"Ребёнок:","Compartir":"Поделиться","Los servicios no mencionados como incluidos deben confirmarse antes de reservar.":"Услуги, не указанные как включённые, необходимо подтвердить до бронирования.","Consulta los detalles y condiciones al solicitar tu cotización.":"Уточните подробности и условия при запросе стоимости.","La duración se confirma al solicitar disponibilidad.":"Продолжительность подтверждается при проверке наличия мест.","Confirma tu hotel o punto de encuentro para revisar la zona de operación.":"Укажите отель или место встречи, чтобы мы проверили район обслуживания.","Solicita el detalle de servicios incluidos antes de confirmar tu reserva.":"Запросите список включённых услуг до подтверждения бронирования.","Consulta los requisitos específicos de esta actividad antes de reservar.":"Перед бронированием уточните особые требования к этому занятию.","Envíanos por WhatsApp la fecha de viaje, el hotel y el número de adultos y menores. Te confirmaremos tarifa, disponibilidad y condiciones vigentes.":"Отправьте нам в WhatsApp дату поездки, название отеля и количество взрослых и детей. Мы подтвердим актуальную цену, наличие мест и условия."},
pl:{"Así se vive":"Przebieg wycieczki","Momentos de tu experiencia":"Najważniejsze chwile Twojej przygody","Imagina tu próximo día en el Caribe":"Wyobraź sobie kolejny dzień na Karaibach","Te va a encantar si…":"Spodoba Ci się, jeśli…","Ten en cuenta si…":"Warto wiedzieć","Antes de elegir":"Zanim wybierzesz","Tu experiencia":"Twoje doświadczenie","Información importante":"Ważne informacje","Requisitos y operación":"Wymagania i organizacja","No incluye":"Nie obejmuje","Política de cambios y cancelación:":"Zasady zmian i anulowania:","Resolvemos tus dudas":"Odpowiadamy na pytania","Preguntas frecuentes":"Często zadawane pytania","¿Hay requisitos de edad o condición física?":"Czy obowiązują wymagania dotyczące wieku lub kondycji?","¿Cuál es la política de cambios o cancelación?":"Jakie są zasady zmian lub anulowania?","Ver video de la experiencia ↗":"Obejrzyj film z wycieczki ↗","precio total por adulto":"łączna cena za osobę dorosłą","por persona":"za osobę","Niño:":"Dziecko:","Compartir":"Udostępnij","Los servicios no mencionados como incluidos deben confirmarse antes de reservar.":"Usługi niewymienione jako wliczone należy potwierdzić przed rezerwacją.","Consulta los detalles y condiciones al solicitar tu cotización.":"Poproś o szczegóły i warunki podczas składania zapytania o wycenę.","La duración se confirma al solicitar disponibilidad.":"Czas trwania zostanie potwierdzony podczas sprawdzania dostępności.","Confirma tu hotel o punto de encuentro para revisar la zona de operación.":"Podaj hotel lub miejsce spotkania, abyśmy mogli sprawdzić obszar działania.","Solicita el detalle de servicios incluidos antes de confirmar tu reserva.":"Przed potwierdzeniem rezerwacji poproś o listę usług wliczonych w cenę.","Consulta los requisitos específicos de esta actividad antes de reservar.":"Przed rezerwacją sprawdź szczegółowe wymagania dotyczące tej aktywności.","Envíanos por WhatsApp la fecha de viaje, el hotel y el número de adultos y menores. Te confirmaremos tarifa, disponibilidad y condiciones vigentes.":"Wyślij nam przez WhatsApp datę podróży, hotel oraz liczbę dorosłych i dzieci. Potwierdzimy aktualną cenę, dostępność i warunki."},
ko:{"Así se vive":"투어 진행 방식","Momentos de tu experiencia":"여행의 특별한 순간","Imagina tu próximo día en el Caribe":"카리브해에서의 다음 하루를 상상해 보세요","Te va a encantar si…":"이런 분께 추천합니다…","Ten en cuenta si…":"참고해 주세요","Antes de elegir":"선택 전 확인","Tu experiencia":"투어 경험","Información importante":"중요 안내","Requisitos y operación":"이용 조건 및 운영 안내","No incluye":"불포함 사항","Política de cambios y cancelación:":"변경 및 취소 정책:","Resolvemos tus dudas":"궁금한 점을 해결해 드립니다","Preguntas frecuentes":"자주 묻는 질문","¿Hay requisitos de edad o condición física?":"연령 또는 체력 관련 조건이 있나요?","¿Cuál es la política de cambios o cancelación?":"변경 및 취소 정책은 어떻게 되나요?","Ver video de la experiencia ↗":"투어 영상 보기 ↗","precio total por adulto":"성인 1인 총액","por persona":"1인당","Niño:":"아동:","Compartir":"공유","Los servicios no mencionados como incluidos deben confirmarse antes de reservar.":"포함 항목에 명시되지 않은 서비스는 예약 전에 확인해야 합니다.","Consulta los detalles y condiciones al solicitar tu cotización.":"견적을 요청할 때 세부 사항과 조건을 확인해 주세요.","La duración se confirma al solicitar disponibilidad.":"소요 시간은 예약 가능 여부 확인 시 안내됩니다.","Confirma tu hotel o punto de encuentro para revisar la zona de operación.":"운영 가능 지역을 확인할 수 있도록 호텔 또는 미팅 장소를 알려주세요.","Solicita el detalle de servicios incluidos antes de confirmar tu reserva.":"예약을 확정하기 전에 포함 서비스의 상세 내역을 요청해 주세요.","Consulta los requisitos específicos de esta actividad antes de reservar.":"예약 전에 이 액티비티의 구체적인 이용 조건을 확인해 주세요.","Envíanos por WhatsApp la fecha de viaje, el hotel y el número de adultos y menores. Te confirmaremos tarifa, disponibilidad y condiciones vigentes.":"여행 날짜, 호텔, 성인 및 아동 인원을 WhatsApp으로 보내주세요. 현재 요금과 예약 가능 여부, 조건을 확인해 드리겠습니다."}
};
function apply(root=document.body){
 if(observer)observer.disconnect();
 const l=get(),m=Object.assign({},D[l]||{},EXTRA[l]||{},CATALOG[l]||{},TOUR_PAGE[l]||{},TOUR_STATIC[l]||{},(isAkumalPage?(AKUMAL_VISIBLE_PATCH[l]||{}):{}));
 /* Primero traducimos frases completas aunque el HTML las haya dividido con <strong>, <em> o <span>. */
 const inlineTags=new Set(["A","ABBR","B","BDI","BDO","CITE","CODE","EM","I","LABEL","MARK","Q","S","SMALL","SPAN","STRONG","SUB","SUP","U","BR"]);
 const candidates=[];
 {
  const all=Array.from(root.querySelectorAll("*")).filter(el=>{
   if(!el.children.length)return false;
   return Array.from(el.querySelectorAll("*")).every(child=>inlineTags.has(child.tagName));
  });
  all.forEach(el=>{if(!all.some(parent=>parent!==el&&parent.contains(el)))candidates.push(el);});
 }
 /* Restaurar el HTML original antes de cada cambio de idioma evita traducciones encadenadas. */
 candidates.forEach(el=>{if(el.__tcOriginalHTML!==undefined)el.innerHTML=el.__tcOriginalHTML;else{el.__tcOriginalHTML=el.innerHTML;el.__tcOriginalText=el.textContent||"";}el.__tcTranslatedWhole=false;});
 if(l!=="es"){
  for(let i=candidates.length-1;i>=0;i--){
   const el=candidates[i],raw=el.__tcOriginalText||"",key=raw.replace(/\u00a0/g," ").replace(/\s+/g," ").trim();
   if(Object.prototype.hasOwnProperty.call(m,key)){el.textContent=m[key];el.__tcTranslatedWhole=true;}
  }
 }
 const keys=Object.keys(m).filter(key=>typeof m[key]==="string"&&m[key]!==key&&key.length>=7).sort((a,b)=>b.length-a.length);
 const translateNode=raw=>{
  const normalized=raw.replace(/\u00a0/g," ").replace(/\s+/g," ").trim();
  if(Object.prototype.hasOwnProperty.call(m,normalized))return raw.replace(raw.trim(),m[normalized]);
  let out=raw;
  for(const key of keys){if(out.includes(key))out=out.split(key).join(m[key]);}
  return out;
 };
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){
  const parent=n.parentElement;
  let wholeTranslated=false;for(let el=parent;el;el=el.parentElement){if(el.__tcTranslatedWhole){wholeTranslated=true;break;}}
  if(!parent||wholeTranslated||/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|OPTION)$/i.test(parent.tagName)||parent.closest("select,[data-no-translate]"))continue;
  if(!n.__tcOriginal)n.__tcOriginal=n.nodeValue;
  const raw=n.__tcOriginal;
  n.nodeValue=l==="es"?raw:translateNode(raw);
 }
 document.documentElement.lang=l;
 if(isAkumalPage){
  const meta=AKUMAL_META[l]||AKUMAL_META.es;
  document.title=meta.title;
  const description=document.querySelector('meta[name="description"]');if(description)description.setAttribute("content",meta.description);
  const ogTitle=document.querySelector('meta[property="og:title"]');if(ogTitle)ogTitle.setAttribute("content",meta.ogTitle);
  const ogDescription=document.querySelector('meta[property="og:description"]');if(ogDescription)ogDescription.setAttribute("content",meta.ogDescription);
  const ogLocale=document.querySelector('meta[property="og:locale"]');if(ogLocale)ogLocale.setAttribute("content",({es:"es_MX",en:"en_US",fr:"fr_FR",pt:"pt_BR",ru:"ru_RU",pl:"pl_PL",ko:"ko_KR",de:"de_DE"})[l]||"es_MX");
  root.querySelectorAll("[data-i18n-alt]").forEach(el=>{const key=el.getAttribute("data-i18n-alt");el.setAttribute("alt",l==="es"?key:((AKUMAL_ALT[l]||{})[key]||key));});
 }

 const selector=document.getElementById("tcLanguageSelect");
 if(selector){
  if(selector.value!==l)selector.value=l;
  const label=selector.closest("label");
  if(label)label.setAttribute("aria-label",m["Idioma"]||"Idioma");
  selector.setAttribute("aria-label",m["Seleccionar idioma"]||m["Idioma"]||"Idioma");
 }
 window.dispatchEvent(new CustomEvent("tc:language-change",{detail:{language:l}}));
 if(observer)observer.observe(document.documentElement,{childList:true,subtree:true});
}
function init(){
 const h=document.querySelector("header");if(!h)return;
 let s=document.getElementById("tcLanguageSelect");
 let lab=s?s.closest("label"):null;
 if(!s){
  lab=document.createElement("label");lab.className="tc-language-control";
  lab.innerHTML='<span>Idioma</span><select id="tcLanguageSelect" aria-label="Seleccionar idioma"><option value="es">ES · Español</option><option value="pt">BR · Português</option><option value="en">EN · English</option><option value="fr">FR · Français</option><option value="ru">RU · Русский</option><option value="pl">PL · Polski</option><option value="ko">KR · 한국어</option><option value="de">DE · Deutsch</option></select>';
  const nav=h.querySelector(".nav");if(nav)nav.insertAdjacentElement("afterend",lab);else h.appendChild(lab);s=lab.querySelector("select");
 }else{
  const nav=h.querySelector(".nav");if(lab&&lab.parentElement!==h){if(nav)nav.insertAdjacentElement("afterend",lab);else h.appendChild(lab);}
 }
 if(!s.dataset.tcBound){s.addEventListener("change",()=>{setLanguage(s.value);apply();});s.dataset.tcBound="1";}
 lab.style.cssText="position:relative!important;top:auto!important;right:auto!important;z-index:20!important;display:inline-flex!important;visibility:visible!important;opacity:1!important;align-items:center!important;justify-content:center!important;width:auto!important;margin:0 0 0 8px!important;padding:6px 9px!important;background:#fff!important;border:1px solid #dce4ec!important;border-radius:24px!important;box-shadow:0 2px 8px #17334d18!important;color:#173b5e!important;flex-shrink:0!important;pointer-events:auto!important";s.style.cssText="display:inline-block!important;visibility:visible!important;opacity:1!important;width:auto!important;min-height:34px!important;border:1px solid #dce4ec!important;border-radius:18px!important;background:#fff!important;color:#1e3a5f!important;padding:6px 10px!important;font-size:12px!important;font-weight:800!important";s.value=get();setLanguage(s.value);apply();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
let applyTimer=null;observer=new MutationObserver(()=>{clearTimeout(applyTimer);applyTimer=setTimeout(()=>{if(document.body)apply();},120)});observer.observe(document.documentElement,{childList:true,subtree:true});
window.addEventListener("pageshow",init);
window.addEventListener("storage",event=>{if(event.key===K){const s=document.getElementById("tcLanguageSelect");if(s)s.value=get();apply();}});
})();