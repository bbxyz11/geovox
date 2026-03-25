// ============================================================================
// georoz-data.js — Geografia Rozszerzona: full lesson & section data
// ============================================================================

const GR_SECTIONS = [
  {id:'kartografia', name:'Kartografia & GIS', namePL:'Kartografia & GIS', nameEN:'Cartography & GIS', icon:'map', lessons:[1,2]},
  {id:'astronomia', name:'Astronomia & Obliczenia', namePL:'Astronomia & Obliczenia', nameEN:'Astronomy & Calculations', icon:'star', lessons:[3,4,5,6]},
  {id:'litosfera', name:'Litosfera & Geologia', namePL:'Litosfera & Geologia', nameEN:'Lithosphere & Geology', icon:'mountain', lessons:[7,8,9,10,11,12]},
  {id:'atmosfera', name:'Atmosfera & Klimat', namePL:'Atmosfera & Klimat', nameEN:'Atmosphere & Climate', icon:'cloud', lessons:[13,14,15,16,17]},
  {id:'hydrosfera', name:'Hydrosfera', namePL:'Hydrosfera', nameEN:'Hydrosphere', icon:'droplet', lessons:[18,19,20]},
  {id:'gleby', name:'Gleby & Biosfera', namePL:'Gleby & Biosfera', nameEN:'Soils & Biosphere', icon:'plant', lessons:[21,22,23]},
  {id:'regiony', name:'Regiony Polski', namePL:'Regiony Polski', nameEN:'Regions of Poland', icon:'flag', lessons:[24,25,26,27,28]},
  {id:'demografia', name:'Demografia & Urbanizacja', namePL:'Demografia & Urbanizacja', nameEN:'Demographics & Urbanization', icon:'people', lessons:[29,30,31]},
  {id:'gospodarka', name:'Gospodarka & Przemysł', namePL:'Gospodarka & Przemysł', nameEN:'Economy & Industry', icon:'factory', lessons:[32,33,34]},
  {id:'srodowisko', name:'Problemy środowiskowe', namePL:'Problemy środowiskowe', nameEN:'Environmental Issues', icon:'earth', lessons:[35,36]}
];

const GR_LESSONS = [

  // ==========================================================================
  // SECTION: Kartografia & GIS (Lessons 1–2)
  // ==========================================================================

  // --- LESSON 1 — Skala mapy i obliczenia ---
  {
    id: 1,
    section: 'kartografia',
    titlePL: 'Skala mapy i obliczenia',
    titleEN: 'Map Scale and Calculations',
    exercises: [
      {type:'flashcard', termPL:'Skala liczbowa', termEN:'Numerical scale', defPL:'Stosunek odległości na mapie do odległości w terenie wyrażony jako ułamek, np. 1:50 000', defEN:'The ratio of map distance to real-world distance expressed as a fraction, e.g. 1:50,000', distractorsPL:['Skala mianowana','Generalizacja','Izohipsa'], distractorsEN:['Named scale','Generalization','Contour line']},
      {type:'flashcard', termPL:'Skala mianowana', termEN:'Named scale', defPL:'Skala wyrażona słownie, np. 1 cm = 500 m', defEN:'Scale expressed in words, e.g. 1 cm = 500 m', distractorsPL:['Skala liczbowa','Ortofotomapa','Teledetekcja'], distractorsEN:['Numerical scale','Orthophotomap','Remote sensing']},
      {type:'flashcard', termPL:'Generalizacja', termEN:'Generalization', defPL:'Uproszczenie treści mapy w zależności od skali', defEN:'Simplification of map content depending on the scale', distractorsPL:['Kartogram','GIS','NMT'], distractorsEN:['Choropleth map','GIS','DEM']},
      {type:'flashcard', termPL:'Izohipsa', termEN:'Contour line', defPL:'Linia łącząca punkty o tej samej wysokości n.p.m.', defEN:'A line connecting points of the same elevation above sea level', distractorsPL:['Izobata','Izobara','Izoterma'], distractorsEN:['Isobath','Isobar','Isotherm']},
      {type:'flashcard', termPL:'GIS', termEN:'GIS', defPL:'System Informacji Geograficznej — narzędzie analizy danych przestrzennych', defEN:'Geographic Information System — a tool for spatial data analysis', distractorsPL:['NMT','Teledetekcja','Ortofotomapa'], distractorsEN:['DEM','Remote sensing','Orthophotomap']},
      {type:'flashcard', termPL:'Teledetekcja', termEN:'Remote sensing', defPL:'Pozyskiwanie informacji o obiektach bez bezpośredniego kontaktu, np. ze zdjęć satelitarnych', defEN:'Acquiring information about objects without direct contact, e.g. from satellite imagery', distractorsPL:['GIS','Generalizacja','Skala liczbowa'], distractorsEN:['GIS','Generalization','Numerical scale']},
      {type:'flashcard', termPL:'NMT', termEN:'DEM (Digital Elevation Model)', defPL:'Numeryczny Model Terenu — cyfrowa reprezentacja rzeźby powierzchni Ziemi', defEN:'Digital Elevation Model — a digital representation of Earth\'s surface relief', distractorsPL:['GIS','Ortofotomapa','Kartogram'], distractorsEN:['GIS','Orthophotomap','Choropleth map']},
      {type:'flashcard', termPL:'Ortofotomapa', termEN:'Orthophotomap', defPL:'Mapa z połączonych zdjęć lotniczych, skorygowanych geometrycznie', defEN:'A map composed of merged aerial photographs, geometrically corrected', distractorsPL:['NMT','Teledetekcja','Izohipsa'], distractorsEN:['DEM','Remote sensing','Contour line']},
      {type:'calculation', questionPL:'Mapa w skali 1:50 000, odległość na mapie wynosi 9,5 cm. Ile km wynosi odległość w terenie?', questionEN:'Map scale 1:50,000, distance on the map is 9.5 cm. What is the real-world distance in km?', answer:4.75, tolerance:0.1, unit:'km', hintPL:'odległość × mianownik / 100 000', hintEN:'distance × denominator / 100,000'},
      {type:'calculation', questionPL:'Odległość w terenie wynosi 3,8 km, na mapie 7,6 cm. Jaka jest skala mapy (podaj mianownik)?', questionEN:'Real distance is 3.8 km, map distance is 7.6 cm. What is the map scale (give the denominator)?', answer:50000, tolerance:0, unit:'', hintPL:'teren (cm) / mapa (cm)', hintEN:'real distance (cm) / map distance (cm)'},
      {type:'calculation', questionPL:'Mapa w skali 1:25 000 — ile metrów odpowiada 1 cm na mapie?', questionEN:'Map scale 1:25,000 — how many metres does 1 cm on the map represent?', answer:250, tolerance:0, unit:'m', hintPL:'mianownik / 100', hintEN:'denominator / 100'},
      {type:'calculation', questionPL:'Na reliefie 14 cm odpowiada 9,5 cm na mapie 1:50 000. Oblicz przybliżoną skalę reliefu (podaj mianownik zaokrąglony do tysięcy).', questionEN:'On a relief model 14 cm corresponds to 9.5 cm on a 1:50,000 map. Calculate the approximate relief scale (give denominator rounded to thousands).', answer:34000, tolerance:1000, unit:'', hintPL:'proporcja: 14/9.5 * 50000 ≈ mianownik reliefu', hintEN:'proportion: 14/9.5 × 50,000 ≈ relief denominator'}
    ]
  },

  // --- LESSON 2 — Metody prezentacji na mapach ---
  {
    id: 2,
    section: 'kartografia',
    titlePL: 'Metody prezentacji na mapach',
    titleEN: 'Map Presentation Methods',
    exercises: [
      {type:'flashcard', termPL:'Kartogram', termEN:'Choropleth map', defPL:'Natężenie zjawiska za pomocą barw lub deseni w jednostkach administracyjnych', defEN:'Intensity of a phenomenon shown using colours or patterns within administrative units', distractorsPL:['Kartodiagram','Metoda kropkowa','Metoda sygnaturowa'], distractorsEN:['Proportional symbol map','Dot method','Signature method']},
      {type:'flashcard', termPL:'Kartodiagram', termEN:'Proportional symbol map', defPL:'Przedstawienie wielkości zjawiska za pomocą diagramów (kół, słupków) na mapie', defEN:'Representing the magnitude of a phenomenon using diagrams (circles, bars) on a map', distractorsPL:['Kartogram','Izobary','Izohiety'], distractorsEN:['Choropleth map','Isobars','Isohyets']},
      {type:'flashcard', termPL:'Izobary', termEN:'Isobars', defPL:'Izolinie ciśnienia atmosferycznego', defEN:'Isolines of atmospheric pressure', distractorsPL:['Izotermy','Izohiety','Izobaty'], distractorsEN:['Isotherms','Isohyets','Isobaths']},
      {type:'flashcard', termPL:'Izotermy', termEN:'Isotherms', defPL:'Izolinie temperatury powietrza', defEN:'Isolines of air temperature', distractorsPL:['Izobary','Izohiety','Izobaty'], distractorsEN:['Isobars','Isohyets','Isobaths']},
      {type:'flashcard', termPL:'Izohiety', termEN:'Isohyets', defPL:'Izolinie sum opadów', defEN:'Isolines of total precipitation', distractorsPL:['Izobary','Izotermy','Izobaty'], distractorsEN:['Isobars','Isotherms','Isobaths']},
      {type:'flashcard', termPL:'Izobaty', termEN:'Isobaths', defPL:'Izolinie głębokości dna morskiego', defEN:'Isolines of sea-floor depth', distractorsPL:['Izohiety','Izobary','Izotermy'], distractorsEN:['Isohyets','Isobars','Isotherms']},
      {type:'flashcard', termPL:'Metoda kropkowa', termEN:'Dot method', defPL:'Rozmieszczenie zjawiska za pomocą kropek o stałej wartości', defEN:'Distribution of a phenomenon using dots of constant value', distractorsPL:['Metoda sygnaturowa','Kartogram','Kartodiagram'], distractorsEN:['Signature method','Choropleth map','Proportional symbol map']},
      {type:'flashcard', termPL:'Metoda sygnaturowa', termEN:'Signature method', defPL:'Znaki — punktowe, liniowe, powierzchniowe — do oznaczenia obiektów na mapie', defEN:'Symbols — point, line, area — used to mark objects on a map', distractorsPL:['Metoda kropkowa','Kartogram','Kartodiagram'], distractorsEN:['Dot method','Choropleth map','Proportional symbol map']},
      {type:'matching', pairsPL:[{left:'Kartogram',right:'Barwy/desenie w jednostkach adm.'},{left:'Kartodiagram',right:'Diagramy kołowe lub słupkowe'},{left:'Metoda kropkowa',right:'Kropki o stałej wartości'},{left:'Metoda sygnaturowa',right:'Znaki punktowe, liniowe, powierzchniowe'},{left:'Izolinie',right:'Linie łączące punkty o tej samej wartości'}], pairsEN:[{left:'Choropleth map',right:'Colours/patterns in admin. units'},{left:'Proportional symbol map',right:'Pie or bar diagrams'},{left:'Dot method',right:'Dots of constant value'},{left:'Signature method',right:'Point, line, and area symbols'},{left:'Isolines',right:'Lines connecting points of equal value'}]},
      {type:'matching', pairsPL:[{left:'Izobary',right:'Ciśnienie atmosferyczne'},{left:'Izotermy',right:'Temperatura powietrza'},{left:'Izohiety',right:'Sumy opadów'},{left:'Izobaty',right:'Głębokość dna morskiego'},{left:'Izohipsy',right:'Wysokość n.p.m.'}], pairsEN:[{left:'Isobars',right:'Atmospheric pressure'},{left:'Isotherms',right:'Air temperature'},{left:'Isohyets',right:'Total precipitation'},{left:'Isobaths',right:'Sea-floor depth'},{left:'Contour lines',right:'Elevation above sea level'}]}
    ]
  },

  // ==========================================================================
  // SECTION: Astronomia & Obliczenia (Lessons 3–6)
  // ==========================================================================

  // --- LESSON 3 — Ruchy Ziemi ---
  {
    id: 3,
    section: 'astronomia',
    titlePL: 'Ruchy Ziemi',
    titleEN: 'Earth\'s Movements',
    exercises: [
      {type:'flashcard', termPL:'Ruch obrotowy', termEN:'Rotation', defPL:'Obrót Ziemi wokół własnej osi; doba gwiazdowa trwa 23h 56min 4s', defEN:'Earth\'s spin around its axis; a sidereal day lasts 23h 56min 4s', distractorsPL:['Ruch obiegowy','Precesja','Nutacja'], distractorsEN:['Revolution','Precession','Nutation']},
      {type:'flashcard', termPL:'Siła Coriolisa', termEN:'Coriolis force', defPL:'Pozorna siła: odchyla ruchy w prawo na półkuli północnej, w lewo na południowej', defEN:'Apparent force: deflects motion to the right in the Northern Hemisphere, to the left in the Southern', distractorsPL:['Siła odśrodkowa','Grawitacja','Siła Archimedesa'], distractorsEN:['Centrifugal force','Gravity','Archimedes force']},
      {type:'flashcard', termPL:'Ruch obiegowy', termEN:'Revolution', defPL:'Ruch Ziemi wokół Słońca; trwa 365,25 dnia, orbita eliptyczna', defEN:'Earth\'s orbit around the Sun; takes 365.25 days, elliptical orbit', distractorsPL:['Ruch obrotowy','Precesja','Ekliptyka'], distractorsEN:['Rotation','Precession','Ecliptic']},
      {type:'flashcard', termPL:'Przesilenie letnie', termEN:'Summer solstice', defPL:'Słońce nad Zwrotnikiem Raka; najdłuższy dzień na półkuli północnej (21 VI)', defEN:'Sun over the Tropic of Cancer; longest day in the Northern Hemisphere (21 June)', distractorsPL:['Przesilenie zimowe','Równonoc wiosenna','Równonoc jesienna'], distractorsEN:['Winter solstice','Vernal equinox','Autumnal equinox']},
      {type:'flashcard', termPL:'Przesilenie zimowe', termEN:'Winter solstice', defPL:'Słońce nad Zwrotnikiem Koziorożca; najkrótszy dzień na półkuli północnej (21 XII)', defEN:'Sun over the Tropic of Capricorn; shortest day in the Northern Hemisphere (21 Dec)', distractorsPL:['Przesilenie letnie','Równonoc wiosenna','Ekliptyka'], distractorsEN:['Summer solstice','Vernal equinox','Ecliptic']},
      {type:'flashcard', termPL:'Równonoc', termEN:'Equinox', defPL:'Słońce nad równikiem; dzień równa się nocy (21 III i 23 IX)', defEN:'Sun over the equator; day equals night (21 Mar and 23 Sep)', distractorsPL:['Przesilenie letnie','Przesilenie zimowe','Ruch obiegowy'], distractorsEN:['Summer solstice','Winter solstice','Revolution']},
      {type:'flashcard', termPL:'Ekliptyka', termEN:'Ecliptic', defPL:'Płaszczyzna orbity Ziemi; nachylona 23°26\' do płaszczyzny równika', defEN:'The plane of Earth\'s orbit; inclined 23°26\' to the equatorial plane', distractorsPL:['Równik niebieski','Oś Ziemi','Południk zerowy'], distractorsEN:['Celestial equator','Earth\'s axis','Prime meridian']},
      {type:'flashcard', termPL:'Prędkość liniowa ruchu obrotowego', termEN:'Linear speed of rotation', defPL:'Zależy od szerokości geograficznej; na równiku ok. 1670 km/h, maleje ku biegunom (V = V₀ × cos φ)', defEN:'Depends on latitude; ~1670 km/h at the equator, decreasing towards the poles (V = V₀ × cos φ)', distractorsPL:['Prędkość kątowa','Prędkość orbitalna','Siła Coriolisa'], distractorsEN:['Angular velocity','Orbital speed','Coriolis force']},
      {type:'matching', pairsPL:[{left:'Ruch obrotowy',right:'Doba, zmiana dnia i nocy, siła Coriolisa'},{left:'Ruch obiegowy',right:'Pory roku, zmiany kąta padania promieni'},{left:'Przesilenie letnie',right:'21 VI, Słońce nad Zwr. Raka'},{left:'Przesilenie zimowe',right:'21 XII, Słońce nad Zwr. Koziorożca'},{left:'Równonoc',right:'21 III / 23 IX, dzień = noc'}], pairsEN:[{left:'Rotation',right:'Day cycle, day-night change, Coriolis force'},{left:'Revolution',right:'Seasons, changing angle of solar rays'},{left:'Summer solstice',right:'21 Jun, Sun over Tropic of Cancer'},{left:'Winter solstice',right:'21 Dec, Sun over Tropic of Capricorn'},{left:'Equinox',right:'21 Mar / 23 Sep, day = night'}]},
      {type:'calculation', questionPL:'Doba gwiazdowa trwa 23h 56min 4s. Ile sekund trwa doba gwiazdowa?', questionEN:'A sidereal day lasts 23h 56min 4s. How many seconds is that?', answer:86164, tolerance:1, unit:'s', hintPL:'23×3600 + 56×60 + 4', hintEN:'23×3600 + 56×60 + 4'}
    ]
  },

  // --- LESSON 4 — Współrzędne geograficzne ---
  {
    id: 4,
    section: 'astronomia',
    titlePL: 'Współrzędne geograficzne',
    titleEN: 'Geographic Coordinates',
    exercises: [
      {type:'flashcard', termPL:'Szerokość geograficzna (φ)', termEN:'Latitude (φ)', defPL:'Kąt między płaszczyzną równika a kierunkiem do danego punktu; 0°–90° N lub S', defEN:'Angle between the equatorial plane and the direction to a given point; 0°–90° N or S', distractorsPL:['Długość geograficzna','Południk','Zwrotnik'], distractorsEN:['Longitude','Meridian','Tropic']},
      {type:'flashcard', termPL:'Długość geograficzna (λ)', termEN:'Longitude (λ)', defPL:'Kąt między południkiem zerowym a południkiem danego punktu; 0°–180° E lub W', defEN:'Angle between the prime meridian and the meridian of a given point; 0°–180° E or W', distractorsPL:['Szerokość geograficzna','Równik','Koło podbiegunowe'], distractorsEN:['Latitude','Equator','Polar circle']},
      {type:'flashcard', termPL:'Południk zerowy', termEN:'Prime meridian', defPL:'Południk przechodzący przez Greenwich (0°); dzieli Ziemię na półkulę wschodnią i zachodnią', defEN:'The meridian passing through Greenwich (0°); divides Earth into Eastern and Western Hemispheres', distractorsPL:['Równik','Zwrotnik Raka','Międzynarodowa linia zmiany daty'], distractorsEN:['Equator','Tropic of Cancer','International Date Line']},
      {type:'flashcard', termPL:'Wysokość górowania Słońca', termEN:'Solar noon altitude', defPL:'Kąt między horyzontem a Słońcem w momencie górowania; zależy od φ i deklinacji', defEN:'Angle between the horizon and the Sun at its highest point; depends on φ and declination', distractorsPL:['Kąt padania promieni','Azymut','Deklinacja'], distractorsEN:['Angle of incidence','Azimuth','Declination']},
      {type:'calculation', questionPL:'Wysokość górowania h = 62°07\', deklinacja = 23°26\'. Oblicz szerokość geograficzną φ.', questionEN:'Solar noon altitude h = 62°07\', declination = 23°26\'. Calculate latitude φ.', answer:51.32, tolerance:0.15, unit:'°N', hintPL:'φ = 90° + deklinacja − h', hintEN:'φ = 90° + declination − h'},
      {type:'calculation', questionPL:'Górowanie Słońca nastąpiło 20 sekund później niż na południku 22°02\'E. Oblicz długość geograficzną λ.', questionEN:'Solar noon occurred 20 seconds later than at 22°02\'E. Calculate longitude λ.', answer:21.95, tolerance:0.1, unit:'°E', hintPL:'20s odpowiada 5\' łuku; λ = 22°02\' − 0°05\'', hintEN:'20s corresponds to 5\' of arc; λ = 22°02\' − 0°05\''},
      {type:'calculation', questionPL:'Wysokość górowania w dniu równonocy wynosi 42°15\'. Oblicz φ.', questionEN:'Solar noon altitude on the equinox is 42°15\'. Calculate φ.', answer:47.75, tolerance:0.1, unit:'°N', hintPL:'W równonoc dekl. = 0°, więc φ = 90° − h', hintEN:'At equinox declination = 0°, so φ = 90° − h'},
      {type:'calculation', questionPL:'φ = 50°N. Oblicz wysokość górowania Słońca w dniu przesilenia letniego.', questionEN:'φ = 50°N. Calculate solar noon altitude on the summer solstice.', answer:63.43, tolerance:0.15, unit:'°', hintPL:'h = 90° − φ + 23°26\'', hintEN:'h = 90° − φ + 23°26\''},
      {type:'calculation', questionPL:'φ = 52°N. Oblicz wysokość górowania Słońca w dniu przesilenia zimowego.', questionEN:'φ = 52°N. Calculate solar noon altitude on the winter solstice.', answer:14.57, tolerance:0.15, unit:'°', hintPL:'h = 90° − φ − 23°26\'', hintEN:'h = 90° − φ − 23°26\''},
      {type:'calculation', questionPL:'Mapa 1:50 000, odległość na mapie 12 cm, różnica wysokości 180–320 m (= 140 m). Oblicz kąt nachylenia terenu w stopniach.', questionEN:'Map 1:50,000, map distance 12 cm, elevation difference 180–320 m (= 140 m). Calculate the slope angle in degrees.', answer:1.3, tolerance:0.2, unit:'°', hintPL:'tan α = 140 / 6000; α ≈ arctan(0.0233)', hintEN:'tan α = 140 / 6000; α ≈ arctan(0.0233)'}
    ]
  },

  // --- LESSON 5 — Czas słoneczny i strefowy ---
  {
    id: 5,
    section: 'astronomia',
    titlePL: 'Czas słoneczny i strefowy',
    titleEN: 'Solar and Standard Time',
    exercises: [
      {type:'flashcard', termPL:'Czas słoneczny miejscowy', termEN:'Local solar time', defPL:'Czas wyznaczany przez górowanie Słońca na danym południku; różni się co 1° długości o 4 min', defEN:'Time determined by solar noon on a given meridian; differs by 4 min per 1° of longitude', distractorsPL:['Czas strefowy','Czas uniwersalny','Czas urzędowy'], distractorsEN:['Standard time','Universal time','Official time']},
      {type:'flashcard', termPL:'Czas strefowy', termEN:'Standard time', defPL:'Czas obowiązujący w danej strefie czasowej (15° szerokości), oparty na południku środkowym', defEN:'Time valid in a given time zone (15° wide), based on the central meridian', distractorsPL:['Czas słoneczny miejscowy','Czas letni','UTC'], distractorsEN:['Local solar time','Daylight saving time','UTC']},
      {type:'flashcard', termPL:'Międzynarodowa linia zmiany daty', termEN:'International Date Line', defPL:'Umowna linia wzdłuż południka 180°; przy przekroczeniu zmienia się data', defEN:'Conventional line along the 180° meridian; crossing it changes the date', distractorsPL:['Południk zerowy','Równik','Strefa czasowa'], distractorsEN:['Prime meridian','Equator','Time zone']},
      {type:'calculation', questionPL:'Różnica czasu słonecznego między punktami A i B wynosi 8 minut. Ile stopni długości geograficznej dzieli te punkty?', questionEN:'The local solar time difference between points A and B is 8 minutes. How many degrees of longitude apart are they?', answer:2, tolerance:0, unit:'°', hintPL:'1° = 4 min, więc 8 min / 4 = 2°', hintEN:'1° = 4 min, so 8 min / 4 = 2°'},
      {type:'calculation', questionPL:'Ile minut trwa przelot samolotu na odcinku 6° długości geograficznej (zakładając, że różnica czasu = czas przelotu)?', questionEN:'How many minutes does it take to fly across 6° of longitude (assuming time difference = flight time)?', answer:24, tolerance:1, unit:'min', hintPL:'6° × 4 min/° = 24 min', hintEN:'6° × 4 min/° = 24 min'},
      {type:'calculation', questionPL:'Ile stopni długości geograficznej pokonuje punkt na równiku w ciągu 4 godzin (ruch obrotowy)?', questionEN:'How many degrees of longitude does a point on the equator cover in 4 hours (rotation)?', answer:60, tolerance:1, unit:'°', hintPL:'360° / 24h = 15°/h; 15 × 4 = 60°', hintEN:'360° / 24h = 15°/h; 15 × 4 = 60°'},
      {type:'calculation', questionPL:'Prędkość liniowa na równiku wynosi 1670 km/h. Oblicz prędkość liniową na 45°N.', questionEN:'Linear speed at the equator is 1670 km/h. Calculate the linear speed at 45°N.', answer:1181, tolerance:20, unit:'km/h', hintPL:'V = 1670 × cos 45° ≈ 1670 × 0.707', hintEN:'V = 1670 × cos 45° ≈ 1670 × 0.707'},
      {type:'matching', pairsPL:[{left:'1° długości',right:'4 minuty różnicy czasu'},{left:'15° długości',right:'1 godzina różnicy czasu'},{left:'Południk 0°',right:'Greenwich, strefa UTC'},{left:'Południk 180°',right:'Linia zmiany daty'},{left:'Polska',right:'Strefa CET (UTC+1)'}], pairsEN:[{left:'1° of longitude',right:'4 minutes time difference'},{left:'15° of longitude',right:'1 hour time difference'},{left:'Meridian 0°',right:'Greenwich, UTC zone'},{left:'Meridian 180°',right:'International Date Line'},{left:'Poland',right:'CET zone (UTC+1)'}]},
      {type:'flashcard', termPL:'UTC', termEN:'UTC', defPL:'Czas uniwersalny koordynowany — podstawa wyznaczania czasu strefowego na świecie', defEN:'Coordinated Universal Time — the basis for determining standard time worldwide', distractorsPL:['CET','GMT','Czas słoneczny'], distractorsEN:['CET','GMT','Solar time']},
      {type:'flashcard', termPL:'CET (Central European Time)', termEN:'CET (Central European Time)', defPL:'Strefa czasowa UTC+1; obejmuje większość Europy Zachodniej i Środkowej, w tym Polskę', defEN:'Time zone UTC+1; covers most of Western and Central Europe, including Poland', distractorsPL:['EET','UTC','GMT'], distractorsEN:['EET','UTC','GMT']}
    ]
  },

  // --- LESSON 6 — Księżyc — fazy i pływy ---
  {
    id: 6,
    section: 'astronomia',
    titlePL: 'Księżyc — fazy i pływy',
    titleEN: 'The Moon — Phases and Tides',
    exercises: [
      {type:'flashcard', termPL:'Nów', termEN:'New Moon', defPL:'Księżyc między Ziemią a Słońcem — niewidoczny z Ziemi', defEN:'Moon between Earth and the Sun — invisible from Earth', distractorsPL:['Pełnia','I kwadra','III kwadra'], distractorsEN:['Full Moon','First quarter','Third quarter']},
      {type:'flashcard', termPL:'I kwadra', termEN:'First quarter', defPL:'Prawa połowa tarczy Księżyca oświetlona (półkula północna); tydzień po nowiu', defEN:'Right half of the Moon\'s disc illuminated (Northern Hemisphere); one week after New Moon', distractorsPL:['Nów','Pełnia','III kwadra'], distractorsEN:['New Moon','Full Moon','Third quarter']},
      {type:'flashcard', termPL:'Pełnia', termEN:'Full Moon', defPL:'Cała tarcza oświetlona; Ziemia między Słońcem a Księżycem', defEN:'The whole disc illuminated; Earth between the Sun and the Moon', distractorsPL:['Nów','I kwadra','III kwadra'], distractorsEN:['New Moon','First quarter','Third quarter']},
      {type:'flashcard', termPL:'III kwadra', termEN:'Third quarter', defPL:'Lewa połowa tarczy Księżyca oświetlona (półkula północna); tydzień po pełni', defEN:'Left half of the Moon\'s disc illuminated (Northern Hemisphere); one week after Full Moon', distractorsPL:['Nów','Pełnia','I kwadra'], distractorsEN:['New Moon','Full Moon','First quarter']},
      {type:'flashcard', termPL:'Okres synodyczny', termEN:'Synodic period', defPL:'29,5 dnia — czas między dwoma kolejnymi nowiami Księżyca', defEN:'29.5 days — the time between two consecutive New Moons', distractorsPL:['Okres syderyczny','Miesiąc gwiazdowy','Rok zwrotnikowy'], distractorsEN:['Sidereal period','Sidereal month','Tropical year']},
      {type:'flashcard', termPL:'Pływy syzygijne', termEN:'Spring tides', defPL:'Najwyższe pływy — Słońce, Księżyc i Ziemia w jednej linii (nów lub pełnia)', defEN:'Highest tides — Sun, Moon, and Earth aligned (New Moon or Full Moon)', distractorsPL:['Pływy kwadraturowe','Przypływ','Odpływ'], distractorsEN:['Neap tides','High tide','Low tide']},
      {type:'flashcard', termPL:'Pływy kwadraturowe', termEN:'Neap tides', defPL:'Najniższe pływy — Słońce i Księżyc pod kątem prostym do Ziemi (I lub III kwadra)', defEN:'Lowest tides — Sun and Moon at right angles to Earth (first or third quarter)', distractorsPL:['Pływy syzygijne','Przypływ','Odpływ'], distractorsEN:['Spring tides','High tide','Low tide']},
      {type:'matching', pairsPL:[{left:'Nów',right:'Księżyc niewidoczny, pływy syzygijne'},{left:'I kwadra',right:'Prawa połowa oświetlona, pływy kwadraturowe'},{left:'Pełnia',right:'Cała tarcza oświetlona, pływy syzygijne'},{left:'III kwadra',right:'Lewa połowa oświetlona, pływy kwadraturowe'}], pairsEN:[{left:'New Moon',right:'Moon invisible, spring tides'},{left:'First quarter',right:'Right half illuminated, neap tides'},{left:'Full Moon',right:'Whole disc illuminated, spring tides'},{left:'Third quarter',right:'Left half illuminated, neap tides'}]},
      {type:'flashcard', termPL:'Zaćmienie Słońca', termEN:'Solar eclipse', defPL:'Księżyc zasłania Słońce — możliwe tylko podczas nowiu, gdy Księżyc jest w węźle orbity', defEN:'Moon blocks the Sun — possible only during New Moon when the Moon is at an orbital node', distractorsPL:['Zaćmienie Księżyca','Pełnia','Pływy syzygijne'], distractorsEN:['Lunar eclipse','Full Moon','Spring tides']},
      {type:'flashcard', termPL:'Zaćmienie Księżyca', termEN:'Lunar eclipse', defPL:'Ziemia rzuca cień na Księżyc — możliwe tylko podczas pełni', defEN:'Earth casts a shadow on the Moon — possible only during Full Moon', distractorsPL:['Zaćmienie Słońca','Nów','Pływy kwadraturowe'], distractorsEN:['Solar eclipse','New Moon','Neap tides']}
    ]
  },

  // ==========================================================================
  // SECTION: Litosfera & Geologia (Lessons 7–12)
  // ==========================================================================

  // --- LESSON 7 — Budowa wnętrza Ziemi ---
  {
    id: 7,
    section: 'litosfera',
    titlePL: 'Budowa wnętrza Ziemi',
    titleEN: 'Earth\'s Internal Structure',
    exercises: [
      {type:'flashcard', termPL:'Skorupa ziemska', termEN:'Earth\'s crust', defPL:'Najcieńsza warstwa; kontynentalna (30–70 km, granit) lub oceaniczna (5–10 km, bazalt)', defEN:'Thinnest layer; continental (30–70 km, granite) or oceanic (5–10 km, basalt)', distractorsPL:['Płaszcz górny','Jądro zewnętrzne','Astenosfera'], distractorsEN:['Upper mantle','Outer core','Asthenosphere']},
      {type:'flashcard', termPL:'Płaszcz Ziemi', termEN:'Earth\'s mantle', defPL:'Warstwa między skorupą a jądrem (do ~2900 km); konwekcja w płaszczu napędza tektonikę', defEN:'Layer between crust and core (to ~2900 km); mantle convection drives plate tectonics', distractorsPL:['Skorupa ziemska','Jądro wewnętrzne','Litosfera'], distractorsEN:['Earth\'s crust','Inner core','Lithosphere']},
      {type:'flashcard', termPL:'Jądro zewnętrzne', termEN:'Outer core', defPL:'Warstwa ciekła (Fe, Ni); ~2900–5100 km głębokości; generuje pole magnetyczne Ziemi', defEN:'Liquid layer (Fe, Ni); ~2900–5100 km depth; generates Earth\'s magnetic field', distractorsPL:['Jądro wewnętrzne','Płaszcz dolny','Astenosfera'], distractorsEN:['Inner core','Lower mantle','Asthenosphere']},
      {type:'flashcard', termPL:'Jądro wewnętrzne', termEN:'Inner core', defPL:'Stała kula (Fe, Ni); ~5100–6371 km; temperatura do ~5500°C, ogromne ciśnienie', defEN:'Solid sphere (Fe, Ni); ~5100–6371 km; temperature up to ~5500°C, immense pressure', distractorsPL:['Jądro zewnętrzne','Płaszcz górny','Skorupa'], distractorsEN:['Outer core','Upper mantle','Crust']},
      {type:'flashcard', termPL:'Astenosfera', termEN:'Asthenosphere', defPL:'Plastyczna warstwa górnego płaszcza (~100–250 km); płyty litosfery po niej „pływają"', defEN:'Plastic layer of the upper mantle (~100–250 km); lithospheric plates "float" on it', distractorsPL:['Litosfera','Mezosfera','Skorupa oceaniczna'], distractorsEN:['Lithosphere','Mesosphere','Oceanic crust']},
      {type:'flashcard', termPL:'Litosfera', termEN:'Lithosphere', defPL:'Sztywna warstwa: skorupa + górna część płaszcza; podzielona na płyty tektoniczne', defEN:'Rigid layer: crust + upper mantle; divided into tectonic plates', distractorsPL:['Astenosfera','Pedosfera','Hydrosfera'], distractorsEN:['Asthenosphere','Pedosphere','Hydrosphere']},
      {type:'flashcard', termPL:'Nieciągłość Moho', termEN:'Moho discontinuity', defPL:'Granica między skorupą a płaszczem; odkryta przez A. Mohorovičicia', defEN:'Boundary between crust and mantle; discovered by A. Mohorovičić', distractorsPL:['Nieciągłość Gutenberga','Nieciągłość Lehmanna','Astenosfera'], distractorsEN:['Gutenberg discontinuity','Lehmann discontinuity','Asthenosphere']},
      {type:'flashcard', termPL:'Nieciągłość Gutenberga', termEN:'Gutenberg discontinuity', defPL:'Granica między płaszczem a jądrem zewnętrznym (~2900 km)', defEN:'Boundary between mantle and outer core (~2900 km)', distractorsPL:['Nieciągłość Moho','Nieciągłość Lehmanna','Litosfera'], distractorsEN:['Moho discontinuity','Lehmann discontinuity','Lithosphere']},
      {type:'matching', pairsPL:[{left:'Skorupa kontynentalna',right:'30–70 km, granit, lżejsza'},{left:'Skorupa oceaniczna',right:'5–10 km, bazalt, cięższa'},{left:'Płaszcz górny',right:'Astenosfera — konwekcja'},{left:'Jądro zewnętrzne',right:'Ciekłe Fe-Ni, pole magnetyczne'},{left:'Jądro wewnętrzne',right:'Stałe Fe-Ni, ~5500°C'}], pairsEN:[{left:'Continental crust',right:'30–70 km, granite, lighter'},{left:'Oceanic crust',right:'5–10 km, basalt, denser'},{left:'Upper mantle',right:'Asthenosphere — convection'},{left:'Outer core',right:'Liquid Fe-Ni, magnetic field'},{left:'Inner core',right:'Solid Fe-Ni, ~5500°C'}]},
      {type:'flashcard', termPL:'Izostazja', termEN:'Isostasy', defPL:'Równowaga między skorupą a plastyczną astenosferą; skorupa \"unosi się\" jak góra lodowa', defEN:'Equilibrium between crust and plastic asthenosphere; crust "floats" like an iceberg', distractorsPL:['Konwekcja','Subdukcja','Orogeneza'], distractorsEN:['Convection','Subduction','Orogeny']}
    ]
  },

  // --- LESSON 8 — Tektonika płyt litosfery ---
  {
    id: 8,
    section: 'litosfera',
    titlePL: 'Tektonika płyt litosfery',
    titleEN: 'Plate Tectonics',
    exercises: [
      {type:'flashcard', termPL:'Płyta Euroazjatycka', termEN:'Eurasian Plate', defPL:'Duża płyta obejmująca Europę i większość Azji', defEN:'Major plate covering Europe and most of Asia', distractorsPL:['Płyta Afrykańska','Płyta Pacyficzna','Płyta Indoaustralijska'], distractorsEN:['African Plate','Pacific Plate','Indo-Australian Plate']},
      {type:'flashcard', termPL:'Płyta Pacyficzna', termEN:'Pacific Plate', defPL:'Największa płyta oceaniczna; otoczona strefą subdukcji (Ognisty Pierścień Pacyfiku)', defEN:'Largest oceanic plate; surrounded by subduction zones (Pacific Ring of Fire)', distractorsPL:['Płyta Nazca','Płyta Filipińska','Płyta Kokosowa'], distractorsEN:['Nazca Plate','Philippine Plate','Cocos Plate']},
      {type:'flashcard', termPL:'Granica rozbieżna (dywergenjna)', termEN:'Divergent boundary', defPL:'Płyty oddalają się; ryfty, grzbiety śródoceaniczne, wulkanizm bazaltowy', defEN:'Plates move apart; rifts, mid-ocean ridges, basaltic volcanism', distractorsPL:['Granica zbieżna','Granica przesuwcza','Subdukcja'], distractorsEN:['Convergent boundary','Transform boundary','Subduction']},
      {type:'flashcard', termPL:'Granica zbieżna (konwergentna)', termEN:'Convergent boundary', defPL:'Płyty zbliżają się; subdukcja, orogeneza, wulkanizm andezytowy', defEN:'Plates approach; subduction, orogeny, andesitic volcanism', distractorsPL:['Granica rozbieżna','Granica przesuwcza','Ryft'], distractorsEN:['Divergent boundary','Transform boundary','Rift']},
      {type:'flashcard', termPL:'Granica przesuwcza (transformacyjna)', termEN:'Transform boundary', defPL:'Płyty przesuwają się obok siebie; trzęsienia ziemi, np. uskok San Andreas', defEN:'Plates slide past each other; earthquakes, e.g. San Andreas Fault', distractorsPL:['Granica rozbieżna','Granica zbieżna','Subdukcja'], distractorsEN:['Divergent boundary','Convergent boundary','Subduction']},
      {type:'matching', pairsPL:[{left:'Euroazjatycka',right:'Europa + większość Azji'},{left:'Afrykańska',right:'Afryka + część dna Atlantyku'},{left:'Północnoamerykańska',right:'Am. Północna + zach. Atlantyk'},{left:'Południowoamerykańska',right:'Am. Południowa + zach. Atlantyk'},{left:'Pacyficzna',right:'Największa, oceaniczna, Ognisty Pierścień'},{left:'Indoaustralijska',right:'Indie, Australia, Ocean Indyjski'},{left:'Antarktyczna',right:'Antarktyka + otaczające dno oceanu'}], pairsEN:[{left:'Eurasian',right:'Europe + most of Asia'},{left:'African',right:'Africa + part of Atlantic floor'},{left:'North American',right:'N. America + western Atlantic'},{left:'South American',right:'S. America + western Atlantic'},{left:'Pacific',right:'Largest, oceanic, Ring of Fire'},{left:'Indo-Australian',right:'India, Australia, Indian Ocean'},{left:'Antarctic',right:'Antarctica + surrounding ocean floor'}]},
      {type:'matching', pairsPL:[{left:'Nazca',right:'Mała, wsch. Pacyfik, subdukuje pod Am. Pd.'},{left:'Kokosowa',right:'Mała, przy Am. Środkowej'},{left:'Filipińska',right:'Mała, zach. Pacyfik'},{left:'Karaibska',right:'Mała, Morze Karaibskie'},{left:'Arabska',right:'Półwysep Arabski'},{left:'Juan de Fuca',right:'Mała, NW wybrzeże Am. Pn.'},{left:'Scotia',right:'Mała, między Am. Pd. a Antarktydą'}], pairsEN:[{left:'Nazca',right:'Small, east Pacific, subducts under S. America'},{left:'Cocos',right:'Small, near Central America'},{left:'Philippine',right:'Small, west Pacific'},{left:'Caribbean',right:'Small, Caribbean Sea'},{left:'Arabian',right:'Arabian Peninsula'},{left:'Juan de Fuca',right:'Small, NW coast of N. America'},{left:'Scotia',right:'Small, between S. America and Antarctica'}]},
      {type:'map_click', questionPL:'Wskaż na mapie Ognisty Pierścień Pacyfiku.', questionEN:'Click the Pacific Ring of Fire on the map.', mapId:'tectonic_plates', correctRegion:'pacific_ring'},
      {type:'flashcard', termPL:'Ryft', termEN:'Rift', defPL:'Dolina tektoniczna powstała przy rozciąganiu litosfery, np. Wielki Rów Afrykański', defEN:'Tectonic valley formed by lithospheric stretching, e.g. East African Rift', distractorsPL:['Graben','Horst','Grzbiet śródoceaniczny'], distractorsEN:['Graben','Horst','Mid-ocean ridge']},
      {type:'flashcard', termPL:'Subdukcja', termEN:'Subduction', defPL:'Wchodzenie cięższej płyty oceanicznej pod lżejszą kontynentalną; tworzy rów oceaniczny', defEN:'Denser oceanic plate diving under a lighter continental plate; forms an oceanic trench', distractorsPL:['Obdukcja','Ryft','Kolizja kontynentalna'], distractorsEN:['Obduction','Rift','Continental collision']}
    ]
  },

  // --- LESSON 9 — Procesy wewnętrzne ---
  {
    id: 9,
    section: 'litosfera',
    titlePL: 'Procesy wewnętrzne',
    titleEN: 'Endogenic Processes',
    exercises: [
      {type:'flashcard', termPL:'Trzęsienie ziemi', termEN:'Earthquake', defPL:'Gwałtowne drgania skorupy; hipocentrum (ognisko) i epicentrum (na powierzchni); skala Richtera', defEN:'Sudden crust vibrations; hypocenter (focus) and epicenter (surface); Richter scale', distractorsPL:['Wulkanizm','Plutonizm','Orogeneza'], distractorsEN:['Volcanism','Plutonism','Orogeny']},
      {type:'flashcard', termPL:'Wulkanizm', termEN:'Volcanism', defPL:'Wydobywanie się magmy na powierzchnię; lawa, piroklasty, gazy; typ efuzywny i eksplozywny', defEN:'Magma reaching the surface; lava, pyroclasts, gases; effusive and explosive types', distractorsPL:['Plutonizm','Trzęsienie ziemi','Intruzja'], distractorsEN:['Plutonism','Earthquake','Intrusion']},
      {type:'flashcard', termPL:'Plutonizm', termEN:'Plutonism', defPL:'Krzepnięcie magmy pod powierzchnią; tworzy intruzje: batolity, lakolity, żyły', defEN:'Magma solidifying below the surface; forms intrusions: batholiths, laccoliths, dykes', distractorsPL:['Wulkanizm','Metamorfizm','Orogeneza'], distractorsEN:['Volcanism','Metamorphism','Orogeny']},
      {type:'flashcard', termPL:'Orogeneza', termEN:'Orogeny', defPL:'Proces fałdowania i wypiętrzania gór; związany ze zbieżnością płyt litosfery', defEN:'Process of folding and uplifting mountains; related to plate convergence', distractorsPL:['Epejrogeneza','Erozja','Denudacja'], distractorsEN:['Epeirogeny','Erosion','Denudation']},
      {type:'flashcard', termPL:'Epejrogeneza', termEN:'Epeirogeny', defPL:'Powolne, pionowe ruchy dużych bloków skorupy (podnoszenie/obniżanie) bez fałdowania', defEN:'Slow vertical movements of large crustal blocks (uplift/subsidence) without folding', distractorsPL:['Orogeneza','Tektonika','Subdukcja'], distractorsEN:['Orogeny','Tectonics','Subduction']},
      {type:'flashcard', termPL:'Tsunami', termEN:'Tsunami', defPL:'Fala morska wywołana trzęsieniem dna oceanu, wulkanizmem podmorskim lub osuwiskiem', defEN:'Sea wave caused by an ocean-floor quake, submarine volcanism, or landslide', distractorsPL:['Pływy','Sztorm','Abrazja'], distractorsEN:['Tides','Storm','Abrasion']},
      {type:'matching', pairsPL:[{left:'Wulkan tarczowy',right:'Łagodne stoki, lawa bazaltowa, np. Mauna Loa'},{left:'Stratowulkan',right:'Strome stoki, naprzemienne warstwy lawy i piroklastów'},{left:'Kaldera',right:'Duże zagłębienie po eksplozji lub zapadnięciu stożka'},{left:'Gejzer',right:'Gorące źródło okresowo tryskające wodą i parą'},{left:'Fumarola',right:'Wydobywanie gazów wulkanicznych z szczelin'}], pairsEN:[{left:'Shield volcano',right:'Gentle slopes, basalt lava, e.g. Mauna Loa'},{left:'Stratovolcano',right:'Steep slopes, alternating lava and pyroclastic layers'},{left:'Caldera',right:'Large depression after explosion or cone collapse'},{left:'Geyser',right:'Hot spring periodically erupting water and steam'},{left:'Fumarole',right:'Volcanic gases escaping through fissures'}]},
      {type:'matching', pairsPL:[{left:'Skala Richtera',right:'Magnituda — energia trzęsienia (logarytmiczna)'},{left:'Skala Mercallego',right:'Intensywność — skutki odczuwane (I–XII)'},{left:'Sejsmograf',right:'Przyrząd rejestrujący fale sejsmiczne'},{left:'Hipocentrum',right:'Ognisko trzęsienia pod powierzchnią'},{left:'Epicentrum',right:'Punkt na powierzchni nad ogniskiem'}], pairsEN:[{left:'Richter scale',right:'Magnitude — energy of quake (logarithmic)'},{left:'Mercalli scale',right:'Intensity — perceived effects (I–XII)'},{left:'Seismograph',right:'Instrument recording seismic waves'},{left:'Hypocenter',right:'Focus of quake below surface'},{left:'Epicenter',right:'Point on surface above the focus'}]},
      {type:'map_click', questionPL:'Wskaż Ognisty Pierścień Pacyfiku — główna strefa wulkanizmu i trzęsień ziemi.', questionEN:'Click the Pacific Ring of Fire — the main zone of volcanism and earthquakes.', mapId:'tectonic_plates', correctRegion:'pacific_ring'},
      {type:'flashcard', termPL:'Ognisty Pierścień Pacyfiku', termEN:'Pacific Ring of Fire', defPL:'Strefa subdukcji otaczająca Ocean Spokojny; 75% wulkanów i 90% trzęsień ziemi świata', defEN:'Subduction zone surrounding the Pacific Ocean; 75% of volcanoes and 90% of earthquakes worldwide', distractorsPL:['Grzbiet Śródatlantycki','Ryft wschodnioafrykański','Pierścień Ognisty Atlantyku'], distractorsEN:['Mid-Atlantic Ridge','East African Rift','Atlantic Ring of Fire']}
    ]
  },

  // --- LESSON 10 — Procesy zewnętrzne ---
  {
    id: 10,
    section: 'litosfera',
    titlePL: 'Procesy zewnętrzne',
    titleEN: 'Exogenic Processes',
    exercises: [
      {type:'matching', pairsPL:[{left:'Erozja denna rzeczna',right:'Dolina V-kształtna, wodospady, przełomy'},{left:'Erozja boczna rzeczna',right:'Meandry, starorzecza, terasy zalewowe'},{left:'Akumulacja rzeczna',right:'Delta, ławica, mady'},{left:'Erozja lodowcowa',right:'Doliny U-kształtne, cyrki, wygłady'},{left:'Akumulacja lodowcowa',right:'Morena czołowa, sandry, ozy, kemy, drumliny'}], pairsEN:[{left:'River bed erosion',right:'V-shaped valley, waterfalls, gorges'},{left:'River lateral erosion',right:'Meanders, oxbow lakes, flood terraces'},{left:'River accumulation',right:'Delta, sandbar, alluvium'},{left:'Glacial erosion',right:'U-shaped valleys, cirques, polished surfaces'},{left:'Glacial accumulation',right:'Terminal moraine, outwash plains, eskers, kames, drumlins'}]},
      {type:'matching', pairsPL:[{left:'Akumulacja eoliczna',right:'Wydmy, barchany, pokrywy lessowe'},{left:'Abrazja morska',right:'Klif, platforma abrazyjna'},{left:'Krasowienie',right:'Jaskinie, stalaktyty, wywierzyska, mogoty'},{left:'Wietrzenie mrozowe',right:'Gołoborza, rumowiska skalne'},{left:'Osuwisko',right:'Nisza osuwiskowa, koluwium'}], pairsEN:[{left:'Aeolian accumulation',right:'Dunes, barchans, loess covers'},{left:'Marine abrasion',right:'Cliff, abrasion platform'},{left:'Karst processes',right:'Caves, stalactites, springs, mogotes'},{left:'Frost weathering',right:'Block fields, rock debris'},{left:'Landslide',right:'Landslide niche, colluvium'}]},
      {type:'flashcard', termPL:'Erozja denna', termEN:'Downcutting erosion', defPL:'Pogłębianie dna koryta rzeki; tworzy doliny V-kształtne, wodospady i przełomy', defEN:'Deepening of the river bed; creates V-shaped valleys, waterfalls, and gorges', distractorsPL:['Erozja boczna','Akumulacja','Abrazja'], distractorsEN:['Lateral erosion','Accumulation','Abrasion']},
      {type:'flashcard', termPL:'Meandry', termEN:'Meanders', defPL:'Zakola rzeki powstałe wskutek erozji bocznej; typowe dla biegu środkowego i dolnego', defEN:'River bends formed by lateral erosion; typical of the middle and lower course', distractorsPL:['Starorzecze','Delta','Przełom'], distractorsEN:['Oxbow lake','Delta','Gorge']},
      {type:'flashcard', termPL:'Morena czołowa', termEN:'Terminal moraine', defPL:'Wał z materiału skalnego usypanego na czole lodowca; wyznacza maksymalny zasięg', defEN:'Ridge of rock material deposited at a glacier\'s front; marks maximum extent', distractorsPL:['Sandr','Oz','Drumlin'], distractorsEN:['Outwash plain','Esker','Drumlin']},
      {type:'flashcard', termPL:'Kras', termEN:'Karst', defPL:'Rzeźba terenu w skałach węglanowych; jaskinie, ponory, wywierzyska, stalaktyty, stalagmity', defEN:'Landform in carbonate rocks; caves, sinkholes, springs, stalactites, stalagmites', distractorsPL:['Erozja rzeczna','Wietrzenie fizyczne','Akumulacja eoliczna'], distractorsEN:['River erosion','Physical weathering','Aeolian accumulation']},
      {type:'flashcard', termPL:'Gołoborze', termEN:'Block field (felsenmeer)', defPL:'Rumowisko skalne na stoku, powstałe w wyniku wietrzenia mrozowego (np. Łysica, Św. Krzyż)', defEN:'Rocky debris on a slope formed by frost weathering (e.g. Łysica, Święty Krzyż)', distractorsPL:['Morena','Sandr','Klif'], distractorsEN:['Moraine','Outwash plain','Cliff']},
      {type:'flashcard', termPL:'Klif', termEN:'Cliff', defPL:'Stroma ściana skalna na wybrzeżu, podcinana przez fale morskie (abrazja)', defEN:'Steep rock wall on the coast, undercut by sea waves (abrasion)', distractorsPL:['Plaża','Mierzeja','Laguna'], distractorsEN:['Beach','Sand spit','Lagoon']},
      {type:'flashcard', termPL:'Delta', termEN:'Delta', defPL:'Stożek napływowy w ujściu rzeki; rzeka rozdziela się na odnogi, osadza materiał', defEN:'Alluvial fan at a river mouth; river splits into distributaries, depositing material', distractorsPL:['Estuarium','Meandry','Starorzecze'], distractorsEN:['Estuary','Meanders','Oxbow lake']}
    ]
  },

  // --- LESSON 11 — Skały i minerały ---
  {
    id: 11,
    section: 'litosfera',
    titlePL: 'Skały i minerały',
    titleEN: 'Rocks and Minerals',
    exercises: [
      {type:'matching', pairsPL:[{left:'Granit',right:'Magmowa głębinowa, krystaliczna, twarda'},{left:'Bazalt',right:'Magmowa wylewna, ciemna, drobnoziarnista, dna oceanów'},{left:'Wapień',right:'Osadowa organiczna, CaCO₃, kras'},{left:'Piaskowiec',right:'Osadowa okruchowa, scementowane ziarna kwarcu'},{left:'Less',right:'Osadowa pyłowa, eoliczna, wąwozy, żyzne gleby'}], pairsEN:[{left:'Granite',right:'Plutonic igneous, crystalline, hard'},{left:'Basalt',right:'Volcanic igneous, dark, fine-grained, ocean floors'},{left:'Limestone',right:'Organic sedimentary, CaCO₃, karst'},{left:'Sandstone',right:'Clastic sedimentary, cemented quartz grains'},{left:'Loess',right:'Silty sedimentary, aeolian, ravines, fertile soils'}]},
      {type:'matching', pairsPL:[{left:'Glina lodowcowa',right:'Osadowa polodowcowa, nieposortowana'},{left:'Marmur',right:'Metamorficzna z wapienia'},{left:'Kwarcyt',right:'Metamorficzna z piaskowca, bardzo twarda'},{left:'Gnejs',right:'Metamorficzna z granitu, pasiasta tekstura'}], pairsEN:[{left:'Glacial till',right:'Glacial sedimentary, unsorted'},{left:'Marble',right:'Metamorphic from limestone'},{left:'Quartzite',right:'Metamorphic from sandstone, very hard'},{left:'Gneiss',right:'Metamorphic from granite, banded texture'}]},
      {type:'flashcard', termPL:'Skały magmowe', termEN:'Igneous rocks', defPL:'Powstają z krzepnięcia magmy; głębinowe (granit) lub wylewne (bazalt)', defEN:'Formed from solidifying magma; plutonic (granite) or volcanic (basalt)', distractorsPL:['Skały osadowe','Skały metamorficzne','Minerały'], distractorsEN:['Sedimentary rocks','Metamorphic rocks','Minerals']},
      {type:'flashcard', termPL:'Skały osadowe', termEN:'Sedimentary rocks', defPL:'Powstają z nagromadzenia osadów; okruchowe, organiczne lub chemiczne', defEN:'Formed from accumulated sediments; clastic, organic, or chemical', distractorsPL:['Skały magmowe','Skały metamorficzne','Minerały'], distractorsEN:['Igneous rocks','Metamorphic rocks','Minerals']},
      {type:'flashcard', termPL:'Skały metamorficzne', termEN:'Metamorphic rocks', defPL:'Powstają z przeobrażenia istniejących skał pod wpływem ciśnienia i temperatury', defEN:'Formed from transformation of existing rocks under pressure and temperature', distractorsPL:['Skały magmowe','Skały osadowe','Minerały'], distractorsEN:['Igneous rocks','Sedimentary rocks','Minerals']},
      {type:'flashcard', termPL:'Granit', termEN:'Granite', defPL:'Skała magmowa głębinowa; jasna, grubokrystaliczna (kwarc, skaleń, mika)', defEN:'Plutonic igneous rock; light, coarse-grained (quartz, feldspar, mica)', distractorsPL:['Bazalt','Gnejs','Sjenit'], distractorsEN:['Basalt','Gneiss','Syenite']},
      {type:'flashcard', termPL:'Bazalt', termEN:'Basalt', defPL:'Skała magmowa wylewna; ciemna, drobnoziarnista; buduje dna oceanów', defEN:'Volcanic igneous rock; dark, fine-grained; forms ocean floors', distractorsPL:['Granit','Gabro','Andezyt'], distractorsEN:['Granite','Gabbro','Andesite']},
      {type:'flashcard', termPL:'Marmur', termEN:'Marble', defPL:'Skała metamorficzna powstała z wapienia; używana w budownictwie i rzeźbie', defEN:'Metamorphic rock formed from limestone; used in construction and sculpture', distractorsPL:['Kwarcyt','Gnejs','Łupek'], distractorsEN:['Quartzite','Gneiss','Slate']},
      {type:'flashcard', termPL:'Less', termEN:'Loess', defPL:'Skała osadowa pyłowa pochodzenia eolicznego; tworzy wąwozy, daje żyzne gleby (czarnoziemy)', defEN:'Aeolian silty sedimentary rock; forms ravines, yields fertile soils (chernozems)', distractorsPL:['Piaskowiec','Glina','Iłowiec'], distractorsEN:['Sandstone','Clay','Mudstone']}
    ]
  },

  // --- LESSON 12 — Dzieje Ziemi ---
  {
    id: 12,
    section: 'litosfera',
    titlePL: 'Dzieje Ziemi',
    titleEN: 'Earth\'s History',
    exercises: [
      {type:'matching', pairsPL:[{left:'Kambr',right:'Eksplozja kambryjska, trylobity'},{left:'Ordowik-Sylur',right:'Graptolity, orogeneza kaledońska, pierwsze rośliny lądowe'},{left:'Dewon',right:'Wiek ryb, pierwsze płazy, lasy paprociowe'},{left:'Karbon',right:'Orogeneza hercyńska, bagna → węgiel kamienny'}], pairsEN:[{left:'Cambrian',right:'Cambrian explosion, trilobites'},{left:'Ordovician-Silurian',right:'Graptolites, Caledonian orogeny, first land plants'},{left:'Devonian',right:'Age of fish, first amphibians, fern forests'},{left:'Carboniferous',right:'Hercynian orogeny, swamps → hard coal'}]},
      {type:'matching', pairsPL:[{left:'Trias-Jura',right:'Dinozaury, Archaeopteryx, wapienie jurajskie'},{left:'Kreda',right:'Asteroida Chicxulub, koniec dinozaurów, kreda pisząca'},{left:'Paleogen-Neogen',right:'Rozwój ssaków, orogeneza alpejska'},{left:'Czwartorzęd',right:'Zlodowacenia, Homo sapiens, holocen'}], pairsEN:[{left:'Triassic-Jurassic',right:'Dinosaurs, Archaeopteryx, Jurassic limestones'},{left:'Cretaceous',right:'Chicxulub asteroid, end of dinosaurs, chalk'},{left:'Paleogene-Neogene',right:'Mammals diversify, Alpine orogeny'},{left:'Quaternary',right:'Glaciations, Homo sapiens, Holocene'}]},
      {type:'flashcard', termPL:'Era prekambryjska', termEN:'Precambrian', defPL:'Najdłuższa era (4,6 mld – 541 mln lat); powstanie skorupy, atmosfery, pierwszych organizmów', defEN:'Longest era (4.6 bln – 541 mln years); formation of crust, atmosphere, first organisms', distractorsPL:['Paleozoik','Mezozoik','Kenozoik'], distractorsEN:['Paleozoic','Mesozoic','Cenozoic']},
      {type:'flashcard', termPL:'Paleozoik', termEN:'Paleozoic', defPL:'Era starożytna (541–252 mln lat); eksplozja kambryjska, ryby, płazy, gady, węgiel kamienny', defEN:'Ancient era (541–252 mln yrs); Cambrian explosion, fish, amphibians, reptiles, coal', distractorsPL:['Prekambr','Mezozoik','Kenozoik'], distractorsEN:['Precambrian','Mesozoic','Cenozoic']},
      {type:'flashcard', termPL:'Mezozoik', termEN:'Mesozoic', defPL:'Era średnia (252–66 mln lat); dinozaury, Archaeopteryx, podział Pangei', defEN:'Middle era (252–66 mln yrs); dinosaurs, Archaeopteryx, breakup of Pangaea', distractorsPL:['Paleozoik','Kenozoik','Prekambr'], distractorsEN:['Paleozoic','Cenozoic','Precambrian']},
      {type:'flashcard', termPL:'Kenozoik', termEN:'Cenozoic', defPL:'Era nowożytna (66 mln lat – dziś); rozwój ssaków, orogeneza alpejska, zlodowacenia', defEN:'Modern era (66 mln yrs – present); mammal diversification, Alpine orogeny, glaciations', distractorsPL:['Mezozoik','Paleozoik','Prekambr'], distractorsEN:['Mesozoic','Paleozoic','Precambrian']},
      {type:'flashcard', termPL:'Orogeneza kaledońska', termEN:'Caledonian orogeny', defPL:'Sylur/dewon; Góry Skandynawskie, Góry Kaledońskie (Szkocja)', defEN:'Silurian/Devonian; Scandinavian Mts, Caledonian Mts (Scotland)', distractorsPL:['Orogeneza hercyńska','Orogeneza alpejska','Orogeneza waryscyjska'], distractorsEN:['Hercynian orogeny','Alpine orogeny','Variscan orogeny']},
      {type:'flashcard', termPL:'Orogeneza hercyńska', termEN:'Hercynian orogeny', defPL:'Karbon/perm; Sudety, Ural, Appalachy; towarzyszyły złoża węgla kamiennego', defEN:'Carboniferous/Permian; Sudetes, Urals, Appalachians; accompanied by coal deposits', distractorsPL:['Orogeneza kaledońska','Orogeneza alpejska','Orogeneza bajkalska'], distractorsEN:['Caledonian orogeny','Alpine orogeny','Baikal orogeny']},
      {type:'flashcard', termPL:'Orogeneza alpejska', termEN:'Alpine orogeny', defPL:'Kenozoik; Alpy, Himalaje, Karpaty, Andy; trwa do dziś', defEN:'Cenozoic; Alps, Himalayas, Carpathians, Andes; still ongoing', distractorsPL:['Orogeneza hercyńska','Orogeneza kaledońska','Orogeneza laramijska'], distractorsEN:['Hercynian orogeny','Caledonian orogeny','Laramide orogeny']},
      {type:'flashcard', termPL:'Pangea', termEN:'Pangaea', defPL:'Superkontynent istniejący pod koniec paleozoiku (~300 mln lat); rozpadł się w mezozoiku', defEN:'Supercontinent existing in the late Paleozoic (~300 mln yrs); broke up in the Mesozoic', distractorsPL:['Gondwana','Laurazja','Rodinia'], distractorsEN:['Gondwana','Laurasia','Rodinia']}
    ]
  },

  // ==========================================================================
  // SECTION: Atmosfera & Klimat (Lessons 13–17)
  // ==========================================================================

  // --- LESSON 13 — Budowa atmosfery ---
  {
    id: 13,
    section: 'atmosfera',
    titlePL: 'Budowa atmosfery',
    titleEN: 'Atmospheric Structure',
    exercises: [
      {type:'flashcard', termPL:'Troposfera', termEN:'Troposphere', defPL:'0–12 km; zawiera 80% masy atmosfery, tu powstaje pogoda; temp. spada ~6,5°C/km', defEN:'0–12 km; contains 80% of atmospheric mass, weather occurs here; temp. drops ~6.5°C/km', distractorsPL:['Stratosfera','Mezosfera','Termosfera'], distractorsEN:['Stratosphere','Mesosphere','Thermosphere']},
      {type:'flashcard', termPL:'Stratosfera', termEN:'Stratosphere', defPL:'12–50 km; warstwa ozonowa (absorbuje UV), temp. rośnie z wysokością', defEN:'12–50 km; ozone layer (absorbs UV), temperature increases with altitude', distractorsPL:['Troposfera','Mezosfera','Egzosfera'], distractorsEN:['Troposphere','Mesosphere','Exosphere']},
      {type:'flashcard', termPL:'Mezosfera', termEN:'Mesosphere', defPL:'50–80 km; temp. spada do ok. −90°C; spalają się meteory', defEN:'50–80 km; temp. drops to about −90°C; meteors burn up here', distractorsPL:['Stratosfera','Termosfera','Troposfera'], distractorsEN:['Stratosphere','Thermosphere','Troposphere']},
      {type:'flashcard', termPL:'Termosfera', termEN:'Thermosphere', defPL:'80–500 km; temp. do 2000°C (rzadki gaz); zorze polarne, jonosfera', defEN:'80–500 km; temp. up to 2000°C (thin gas); auroras, ionosphere', distractorsPL:['Mezosfera','Egzosfera','Stratosfera'], distractorsEN:['Mesosphere','Exosphere','Stratosphere']},
      {type:'flashcard', termPL:'Egzosfera', termEN:'Exosphere', defPL:'Powyżej ~500 km; przechodzi w przestrzeń kosmiczną, gazy uciekają w kosmos', defEN:'Above ~500 km; transitions to outer space, gases escape into space', distractorsPL:['Termosfera','Mezosfera','Stratosfera'], distractorsEN:['Thermosphere','Mesosphere','Stratosphere']},
      {type:'flashcard', termPL:'Warstwa ozonowa', termEN:'Ozone layer', defPL:'W stratosferze (~20–30 km); pochłania promieniowanie UV-B i UV-C', defEN:'In the stratosphere (~20–30 km); absorbs UV-B and UV-C radiation', distractorsPL:['Jonosfera','Tropopauza','Troposfera'], distractorsEN:['Ionosphere','Tropopause','Troposphere']},
      {type:'flashcard', termPL:'Efekt cieplarniany', termEN:'Greenhouse effect', defPL:'Atmosfera przepuszcza promieniowanie krótkofalowe, zatrzymuje długofalowe (IR); ogrzewa Ziemię', defEN:'Atmosphere lets shortwave radiation pass, traps longwave (IR); warms the Earth', distractorsPL:['Albedo','Inwersja temperatury','Konwekcja'], distractorsEN:['Albedo','Temperature inversion','Convection']},
      {type:'flashcard', termPL:'Inwersja temperatury', termEN:'Temperature inversion', defPL:'Temperatura rośnie z wysokością (odwrotnie niż normalnie); blokuje konwekcję, smog', defEN:'Temperature increases with altitude (opposite of normal); blocks convection, smog', distractorsPL:['Gradient termiczny','Efekt cieplarniany','Fen'], distractorsEN:['Thermal gradient','Greenhouse effect','Foehn']},
      {type:'matching', pairsPL:[{left:'Troposfera',right:'0–12 km, pogoda, 80% masy'},{left:'Stratosfera',right:'12–50 km, warstwa ozonowa'},{left:'Mezosfera',right:'50–80 km, spalanie meteorów'},{left:'Termosfera',right:'80–500 km, zorze polarne'},{left:'Egzosfera',right:'> 500 km, przejście w kosmos'}], pairsEN:[{left:'Troposphere',right:'0–12 km, weather, 80% of mass'},{left:'Stratosphere',right:'12–50 km, ozone layer'},{left:'Mesosphere',right:'50–80 km, meteors burn up'},{left:'Thermosphere',right:'80–500 km, auroras'},{left:'Exosphere',right:'> 500 km, transition to space'}]},
      {type:'flashcard', termPL:'Albedo', termEN:'Albedo', defPL:'Stosunek promieniowania odbitego do otrzymanego; śnieg ~80%, las ~10–20%', defEN:'Ratio of reflected to received radiation; snow ~80%, forest ~10–20%', distractorsPL:['Insolacja','Efekt cieplarniany','Konwekcja'], distractorsEN:['Insolation','Greenhouse effect','Convection']}
    ]
  },

  // --- LESSON 14 — Cyrkulacja atmosferyczna ---
  {
    id: 14,
    section: 'atmosfera',
    titlePL: 'Cyrkulacja atmosferyczna',
    titleEN: 'Atmospheric Circulation',
    exercises: [
      {type:'flashcard', termPL:'Pasaty', termEN:'Trade winds', defPL:'Stałe wiatry zwrotnikowe; NE na półkuli północnej, SE na południowej; napędzane komórką Hadleya', defEN:'Persistent tropical winds; NE in Northern Hemisphere, SE in Southern; driven by Hadley cell', distractorsPL:['Wiatry zachodnie','Monsun','Bryza'], distractorsEN:['Westerlies','Monsoon','Sea breeze']},
      {type:'flashcard', termPL:'Wiatry zachodnie', termEN:'Westerlies', defPL:'Stałe wiatry w strefie umiarkowanej; wieją od zwrotników ku biegunom, odchylone na zachód', defEN:'Persistent winds in the temperate zone; blow from tropics poleward, deflected westward', distractorsPL:['Pasaty','Monsun','Fen'], distractorsEN:['Trade winds','Monsoon','Foehn']},
      {type:'flashcard', termPL:'Monsun letni', termEN:'Summer monsoon', defPL:'Wiatr wiejący latem z oceanu na kontynent; przynosi obfite opady (np. Azja Pd.)', defEN:'Wind blowing in summer from ocean to continent; brings heavy rainfall (e.g. South Asia)', distractorsPL:['Monsun zimowy','Pasat','Bryza morska'], distractorsEN:['Winter monsoon','Trade wind','Sea breeze']},
      {type:'flashcard', termPL:'Monsun zimowy', termEN:'Winter monsoon', defPL:'Wiatr wiejący zimą z kontynentu na ocean; suchy i chłodny', defEN:'Wind blowing in winter from continent to ocean; dry and cool', distractorsPL:['Monsun letni','Wiatry zachodnie','Bryza lądowa'], distractorsEN:['Summer monsoon','Westerlies','Land breeze']},
      {type:'flashcard', termPL:'Fen (föhn)', termEN:'Foehn', defPL:'Ciepły, suchy wiatr spadający z gór po stronie zawietrznej; ogrzewa się ~1°C/100m (adiabata sucha)', defEN:'Warm, dry wind descending the leeward side of mountains; warms ~1°C/100m (dry adiabatic)', distractorsPL:['Bora','Bryza','Halny'], distractorsEN:['Bora','Breeze','Halny']},
      {type:'flashcard', termPL:'Bryza morska', termEN:'Sea breeze', defPL:'Wiatr lokalny wiejący za dnia z morza na ląd (ląd nagrzewa się szybciej)', defEN:'Local wind blowing from sea to land during the day (land heats faster)', distractorsPL:['Bryza lądowa','Monsun','Fen'], distractorsEN:['Land breeze','Monsoon','Foehn']},
      {type:'flashcard', termPL:'Komórka Hadleya', termEN:'Hadley cell', defPL:'Cyrkulacja między równikiem a zwrotnikami; powietrze wznosi się na równiku, opada na zwrotnikach', defEN:'Circulation between equator and tropics; air rises at equator, descends at tropics', distractorsPL:['Komórka Ferrela','Komórka polarna','Pasaty'], distractorsEN:['Ferrel cell','Polar cell','Trade winds']},
      {type:'flashcard', termPL:'Komórka Ferrela', termEN:'Ferrel cell', defPL:'Cyrkulacja w strefie umiarkowanej; napędzana pośrednio przez komórkę Hadleya i polarną', defEN:'Circulation in the temperate zone; indirectly driven by the Hadley and polar cells', distractorsPL:['Komórka Hadleya','Komórka polarna','Wiatry zachodnie'], distractorsEN:['Hadley cell','Polar cell','Westerlies']},
      {type:'matching', pairsPL:[{left:'Komórka Hadleya',right:'Równik → zwrotniki, pasaty'},{left:'Komórka Ferrela',right:'Strefa umiarkowana, wiatry zachodnie'},{left:'Komórka polarna',right:'Biegun → koło podbiegunowe, wiatry wschodnie'},{left:'Fen',right:'Ciepły suchy wiatr z gór, str. zawietrzna'},{left:'Bryza',right:'Wiatr lokalny, zmiana kierunku dzień/noc'}], pairsEN:[{left:'Hadley cell',right:'Equator → tropics, trade winds'},{left:'Ferrel cell',right:'Temperate zone, westerlies'},{left:'Polar cell',right:'Pole → polar circle, easterlies'},{left:'Foehn',right:'Warm dry mountain wind, leeward side'},{left:'Breeze',right:'Local wind, direction changes day/night'}]},
      {type:'flashcard', termPL:'Strefa ITCZ', termEN:'ITCZ', defPL:'Międzyzwrotnikowa Strefa Zbieżności; pasaty obu półkul spotykają się, intensywne opady konwekcyjne', defEN:'Intertropical Convergence Zone; trade winds from both hemispheres meet, intense convective rainfall', distractorsPL:['Front polarny','Komórka Hadleya','Wyż zwrotnikowy'], distractorsEN:['Polar front','Hadley cell','Subtropical high']}
    ]
  },

  // --- LESSON 15 — Fronty i zjawiska pogodowe ---
  {
    id: 15,
    section: 'atmosfera',
    titlePL: 'Fronty i zjawiska pogodowe',
    titleEN: 'Weather Fronts and Phenomena',
    exercises: [
      {type:'flashcard', termPL:'Front ciepły', termEN:'Warm front', defPL:'Ciepłe powietrze nasuwa się na chłodne; długotrwałe, równomierne opady; chmury warstwowe', defEN:'Warm air moves over cold; prolonged, steady precipitation; stratiform clouds', distractorsPL:['Front chłodny','Front zokluzji','Wyż baryczny'], distractorsEN:['Cold front','Occluded front','High-pressure system']},
      {type:'flashcard', termPL:'Front chłodny', termEN:'Cold front', defPL:'Chłodne powietrze wpycha się pod ciepłe; gwałtowne opady, burze; chmury kłębiaste', defEN:'Cold air pushes under warm; sudden downpours, storms; cumuliform clouds', distractorsPL:['Front ciepły','Front zokluzji','Niż baryczny'], distractorsEN:['Warm front','Occluded front','Low-pressure system']},
      {type:'flashcard', termPL:'Front zokluzji', termEN:'Occluded front', defPL:'Front chłodny dogania ciepły; ciepłe powietrze zostaje uniesione; osłabienie układu', defEN:'Cold front catches up with warm; warm air is lifted; system weakens', distractorsPL:['Front ciepły','Front chłodny','Antycyklon'], distractorsEN:['Warm front','Cold front','Anticyclone']},
      {type:'flashcard', termPL:'Niż baryczny (cyklon)', termEN:'Low-pressure system (cyclone)', defPL:'Powietrze wznosi się, zachmurzenie i opady; wiatry w kier. przeciwnym do ruchu wskazówek zegara (PN)', defEN:'Air rises, cloudiness and precipitation; winds counterclockwise (NH)', distractorsPL:['Wyż baryczny','Antycyklon','Front chłodny'], distractorsEN:['High-pressure system','Anticyclone','Cold front']},
      {type:'flashcard', termPL:'Wyż baryczny (antycyklon)', termEN:'High-pressure system (anticyclone)', defPL:'Powietrze opada, bezchmurna pogoda; wiatry zgodnie z ruchem wskazówek zegara (PN)', defEN:'Air descends, clear weather; winds clockwise (NH)', distractorsPL:['Niż baryczny','Cyklon','Front ciepły'], distractorsEN:['Low-pressure system','Cyclone','Warm front']},
      {type:'matching', pairsPL:[{left:'Front ciepły',right:'Równomierne opady, chmury warstwowe'},{left:'Front chłodny',right:'Gwałtowne opady, burze, chmury kłębiaste'},{left:'Front zokludowany',right:'Ciepłe powietrze uniesione, system słabnie'},{left:'Niż baryczny',right:'Konwergencja, wznoszenie, opady'},{left:'Wyż baryczny',right:'Dywergencja, opadanie, pogodna pogoda'}], pairsEN:[{left:'Warm front',right:'Steady precipitation, stratiform clouds'},{left:'Cold front',right:'Sudden rain, storms, cumuliform clouds'},{left:'Occluded front',right:'Warm air lifted, system weakens'},{left:'Low pressure',right:'Convergence, ascending, precipitation'},{left:'High pressure',right:'Divergence, descending, clear weather'}]},
      {type:'flashcard', termPL:'Chmury Cumulonimbus', termEN:'Cumulonimbus clouds', defPL:'Chmury burzowe; rozbudowane pionowo, przynoszą burze, gradobicia, trąby powietrzne', defEN:'Storm clouds; vertically developed, bring thunderstorms, hail, tornadoes', distractorsPL:['Cirrus','Stratus','Nimbostratus'], distractorsEN:['Cirrus','Stratus','Nimbostratus']},
      {type:'flashcard', termPL:'Trąba powietrzna (tornado)', termEN:'Tornado', defPL:'Gwałtowny wir powietrzny o pionowej osi; najsilniejsze w Tornado Alley (USA)', defEN:'Violent rotating column of air with vertical axis; strongest in Tornado Alley (USA)', distractorsPL:['Huragan','Tajfun','Cyklon tropikalny'], distractorsEN:['Hurricane','Typhoon','Tropical cyclone']},
      {type:'flashcard', termPL:'Huragan', termEN:'Hurricane', defPL:'Cyklon tropikalny na Atlantyku; wiatry >119 km/h, oko cyklonu, skala Saffira-Simpsona', defEN:'Tropical cyclone in the Atlantic; winds >119 km/h, eye of the storm, Saffir-Simpson scale', distractorsPL:['Tornado','Tajfun','Trąba powietrzna'], distractorsEN:['Tornado','Typhoon','Waterspout']}
    ]
  },

  // --- LESSON 16 — Strefy klimatyczne świata ---
  {
    id: 16,
    section: 'atmosfera',
    titlePL: 'Strefy klimatyczne świata',
    titleEN: 'World Climate Zones',
    exercises: [
      {type:'flashcard', termPL:'Klimat równikowy', termEN:'Equatorial climate', defPL:'T ~26°C cały rok, opady >2000 mm, brak pór roku; selva (las deszczowy)', defEN:'T ~26°C year-round, rainfall >2000 mm, no seasons; tropical rainforest', distractorsPL:['Klimat podrównikowy','Klimat zwrotnikowy','Klimat monsunowy'], distractorsEN:['Subequatorial climate','Tropical dry climate','Monsoon climate']},
      {type:'flashcard', termPL:'Klimat podrównikowy', termEN:'Subequatorial climate', defPL:'Pora deszczowa i pora sucha; sawanna, galeriowe lasy', defEN:'Wet and dry seasons; savanna, gallery forests', distractorsPL:['Klimat równikowy','Klimat zwrotnikowy','Klimat monsunowy'], distractorsEN:['Equatorial climate','Tropical dry climate','Monsoon climate']},
      {type:'flashcard', termPL:'Klimat zwrotnikowy suchy', termEN:'Tropical dry climate', defPL:'Pustynie; duża amplituda dobowa, opady <250 mm; Sahara, Atacama', defEN:'Deserts; high daily amplitude, rainfall <250 mm; Sahara, Atacama', distractorsPL:['Klimat podrównikowy','Klimat śródziemnomorski','Klimat subarktyczny'], distractorsEN:['Subequatorial climate','Mediterranean climate','Subarctic climate']},
      {type:'flashcard', termPL:'Klimat śródziemnomorski', termEN:'Mediterranean climate', defPL:'Lato suche i gorące, zima łagodna i wilgotna; roślinność — makia', defEN:'Hot dry summers, mild wet winters; vegetation — maquis (makia)', distractorsPL:['Klimat umiarkowany morski','Klimat zwrotnikowy','Klimat monsunowy'], distractorsEN:['Oceanic temperate climate','Tropical climate','Monsoon climate']},
      {type:'flashcard', termPL:'Klimat monsunowy', termEN:'Monsoon climate', defPL:'Mokre lato, sucha zima; Azja Południowa; ogromne sumy opadów', defEN:'Wet summer, dry winter; South Asia; enormous precipitation totals', distractorsPL:['Klimat podrównikowy','Klimat równikowy','Klimat śródziemnomorski'], distractorsEN:['Subequatorial climate','Equatorial climate','Mediterranean climate']},
      {type:'flashcard', termPL:'Klimat umiarkowany morski', termEN:'Oceanic temperate climate', defPL:'Łagodne zimy, chłodne lata, równomierne opady przez cały rok', defEN:'Mild winters, cool summers, even rainfall throughout the year', distractorsPL:['Klimat umiarkowany kontynentalny','Klimat umiarkowany przejściowy','Klimat subarktyczny'], distractorsEN:['Continental temperate climate','Transitional temperate climate','Subarctic climate']},
      {type:'flashcard', termPL:'Klimat umiarkowany kontynentalny', termEN:'Continental temperate climate', defPL:'Gorące lata, mroźne zimy, duża amplituda roczna temperatury', defEN:'Hot summers, cold winters, large annual temperature amplitude', distractorsPL:['Klimat umiarkowany morski','Klimat umiarkowany przejściowy','Klimat subarktyczny'], distractorsEN:['Oceanic temperate climate','Transitional temperate climate','Subarctic climate']},
      {type:'flashcard', termPL:'Klimat umiarkowany przejściowy', termEN:'Transitional temperate climate', defPL:'Między morskim a kontynentalnym; Polska — cechy obu typów', defEN:'Between oceanic and continental; Poland — features of both types', distractorsPL:['Klimat umiarkowany morski','Klimat umiarkowany kontynentalny','Klimat śródziemnomorski'], distractorsEN:['Oceanic temperate climate','Continental temperate climate','Mediterranean climate']},
      {type:'flashcard', termPL:'Klimat subarktyczny', termEN:'Subarctic climate', defPL:'Bardzo długie, mroźne zimy; krótkie, chłodne lata; tajga', defEN:'Very long, freezing winters; short, cool summers; taiga', distractorsPL:['Klimat arktyczny','Klimat umiarkowany kontynentalny','Klimat subpolarny'], distractorsEN:['Arctic climate','Continental temperate climate','Subpolar climate']},
      {type:'flashcard', termPL:'Klimat arktyczny', termEN:'Arctic climate', defPL:'Temperatura <0°C przez cały rok; lodowce, tundra, noc polarna', defEN:'Temperature <0°C year-round; glaciers, tundra, polar night', distractorsPL:['Klimat subarktyczny','Klimat umiarkowany kontynentalny','Klimat górski'], distractorsEN:['Subarctic climate','Continental temperate climate','Mountain climate']}
    ]
  },

  // --- LESSON 17 — Klimatogramy i ENSO ---
  {
    id: 17,
    section: 'atmosfera',
    titlePL: 'Klimatogramy i ENSO',
    titleEN: 'Climographs and ENSO',
    exercises: [
      {type:'flashcard', termPL:'Klimatogram', termEN:'Climograph', defPL:'Wykres przedstawiający średnie miesięczne temperatury i sumy opadów dla danej stacji', defEN:'Chart showing mean monthly temperatures and precipitation totals for a given station', distractorsPL:['Izoterma','Izohieta','Kartogram'], distractorsEN:['Isotherm','Isohyet','Choropleth map']},
      {type:'flashcard', termPL:'El Niño', termEN:'El Niño', defPL:'Anomalne ocieplenie wód wschodniego Pacyfiku; słabnięcie pasatów, ulewy w Am. Pd., susze w Indonezji', defEN:'Anomalous warming of eastern Pacific waters; weakened trade winds, floods in S. America, droughts in Indonesia', distractorsPL:['La Niña','ENSO','NAO'], distractorsEN:['La Niña','ENSO','NAO']},
      {type:'flashcard', termPL:'La Niña', termEN:'La Niña', defPL:'Anomalne ochłodzenie wód wsch. Pacyfiku; wzmocnione pasaty, odwrotne skutki El Niño', defEN:'Anomalous cooling of eastern Pacific waters; strengthened trade winds, opposite effects of El Niño', distractorsPL:['El Niño','ENSO','Monsun'], distractorsEN:['El Niño','ENSO','Monsoon']},
      {type:'matching', pairsPL:[{left:'Krok 1 El Niño',right:'Ciśnienie na wsch. Pacyfiku anomalnie niskie'},{left:'Krok 2 El Niño',right:'Pasat słabnie, ciepłe wody przesuwają się na wschód'},{left:'Krok 3 El Niño',right:'Silne ruchy konwekcyjne, intensywne opady ku Am. Pd.'},{left:'Krok 4 El Niño',right:'Ulewy na wybrzeżu Am. Pd., susze w Indonezji, brak ryb'}], pairsEN:[{left:'El Niño step 1',right:'Pressure anomalously low in eastern Pacific'},{left:'El Niño step 2',right:'Trade winds weaken, warm water shifts east'},{left:'El Niño step 3',right:'Strong convection, intense rainfall towards S. America'},{left:'El Niño step 4',right:'Floods on S. America coast, droughts in Indonesia, fish decline'}]},
      {type:'flashcard', termPL:'ENSO', termEN:'ENSO', defPL:'El Niño–Southern Oscillation; cykliczne wahania ciśnienia i temp. wód Pacyfiku', defEN:'El Niño–Southern Oscillation; cyclic fluctuations of pressure and Pacific water temperatures', distractorsPL:['NAO','PDO','AMO'], distractorsEN:['NAO','PDO','AMO']},
      {type:'flashcard', termPL:'Amplituda roczna temperatury', termEN:'Annual temperature amplitude', defPL:'Różnica między najcieplejszym a najchłodniejszym miesiącem; rośnie w głąb kontynentu', defEN:'Difference between the warmest and coldest month; increases inland', distractorsPL:['Amplituda dobowa','Średnia roczna','Izoterma'], distractorsEN:['Daily amplitude','Annual mean','Isotherm']},
      {type:'flashcard', termPL:'Kontynentalizm klimatu', termEN:'Climate continentality', defPL:'Wzrost amplitudy rocznej temperatury i spadek opadów w miarę oddalania się od oceanu', defEN:'Increasing annual temperature amplitude and decreasing precipitation away from the ocean', distractorsPL:['Morskość klimatu','Efekt cieplarniany','ENSO'], distractorsEN:['Maritime climate influence','Greenhouse effect','ENSO']},
      {type:'matching', pairsPL:[{left:'Klimatogram równikowy',right:'T ~26°C stała, opady duże cały rok'},{left:'Klimatogram monsunowy',right:'Szczyt opadów latem, sucha zima'},{left:'Klimatogram śródziemnomorski',right:'Suche gorące lato, opady zimą'},{left:'Klimatogram kontynentalny',right:'Duża amplituda T, opady letnie'},{left:'Klimatogram arktyczny',right:'T < 0°C, opady minimalne'}], pairsEN:[{left:'Equatorial climograph',right:'T ~26°C constant, high rainfall year-round'},{left:'Monsoon climograph',right:'Peak rainfall in summer, dry winter'},{left:'Mediterranean climograph',right:'Dry hot summer, winter rainfall'},{left:'Continental climograph',right:'High T amplitude, summer rainfall'},{left:'Arctic climograph',right:'T < 0°C, minimal precipitation'}]}
    ]
  },

  // ==========================================================================
  // SECTION: Hydrosfera (Lessons 18–20)
  // ==========================================================================

  // --- LESSON 18 — Wody powierzchniowe ---
  {
    id: 18,
    section: 'hydrosfera',
    titlePL: 'Wody powierzchniowe',
    titleEN: 'Surface Waters',
    exercises: [
      {type:'flashcard', termPL:'Dorzecze', termEN:'Drainage basin', defPL:'Obszar, z którego wody spływają do jednej rzeki głównej', defEN:'Area from which water drains into one main river', distractorsPL:['Zlewisko','Dział wodny','Ujście'], distractorsEN:['Catchment area','Watershed','River mouth']},
      {type:'flashcard', termPL:'Dział wodny', termEN:'Watershed (divide)', defPL:'Linia oddzielająca dorzecza dwóch rzek; biegnie grzbietami wzniesień', defEN:'Line separating two drainage basins; follows ridge crests', distractorsPL:['Dorzecze','Zlewisko','Dolina'], distractorsEN:['Drainage basin','Catchment','Valley']},
      {type:'flashcard', termPL:'Zlewisko', termEN:'Catchment area', defPL:'Obszar, z którego wody spływają do jednego morza lub oceanu (np. zlewisko Bałtyku)', defEN:'Area from which waters drain to one sea or ocean (e.g. Baltic catchment)', distractorsPL:['Dorzecze','Dział wodny','Obszar bezodpływowy'], distractorsEN:['Drainage basin','Watershed','Endorheic basin']},
      {type:'flashcard', termPL:'Wody podziemne', termEN:'Groundwater', defPL:'Wody gromadzące się w porach i szczelinach skał pod powierzchnią ziemi', defEN:'Water accumulated in pores and fractures of rocks below the surface', distractorsPL:['Wody powierzchniowe','Wody opadowe','Wody artezyjskie'], distractorsEN:['Surface water','Precipitation water','Artesian water']},
      {type:'flashcard', termPL:'Warstwa wodonośna', termEN:'Aquifer', defPL:'Warstwa skał przepuszczalnych nasycona wodą podziemną', defEN:'Layer of permeable rock saturated with groundwater', distractorsPL:['Warstwa nieprzepuszczalna','Strefa aeracji','Źródło'], distractorsEN:['Impermeable layer','Vadose zone','Spring']},
      {type:'flashcard', termPL:'Reżim rzeczny niwalny', termEN:'Nival river regime', defPL:'Zasilanie głównie roztopowe (śnieg); wezbranie wiosenne; np. rzeki nizinne Polski', defEN:'Fed mainly by snowmelt; spring flood; e.g. lowland rivers of Poland', distractorsPL:['Reżim pluwialny','Reżim glacjalny','Reżim deszczowy'], distractorsEN:['Pluvial regime','Glacial regime','Rainfall regime']},
      {type:'flashcard', termPL:'Reżim rzeczny pluwialny', termEN:'Pluvial river regime', defPL:'Zasilanie opadowe (deszcz); wezbrania związane z porą deszczową', defEN:'Rainfall-fed; floods related to the rainy season', distractorsPL:['Reżim niwalny','Reżim glacjalny','Reżim mieszany'], distractorsEN:['Nival regime','Glacial regime','Mixed regime']},
      {type:'flashcard', termPL:'Reżim rzeczny glacjalny', termEN:'Glacial river regime', defPL:'Zasilanie z topnienia lodowców; wezbranie letnie; np. rzeki alpejskie', defEN:'Fed by glacier melt; summer flood; e.g. Alpine rivers', distractorsPL:['Reżim niwalny','Reżim pluwialny','Reżim mieszany'], distractorsEN:['Nival regime','Pluvial regime','Mixed regime']},
      {type:'map_click', questionPL:'Wskaż na mapie dorzecze Wisły.', questionEN:'Click the Vistula drainage basin on the map.', mapId:'poland_rivers', correctRegion:'dorzecze_wisly'},
      {type:'map_click', questionPL:'Wskaż na mapie dorzecze Odry.', questionEN:'Click the Oder drainage basin on the map.', mapId:'poland_rivers', correctRegion:'dorzecze_odry'}
    ]
  },

  // --- LESSON 19 — Morza i oceany ---
  {
    id: 19,
    section: 'hydrosfera',
    titlePL: 'Morza i oceany',
    titleEN: 'Seas and Oceans',
    exercises: [
      {type:'flashcard', termPL:'Golfsztrom', termEN:'Gulf Stream', defPL:'Ciepły prąd morski Atlantyku: z Zatoki Meksykańskiej ku Europie Zachodniej; ociepla klimat Europy', defEN:'Warm Atlantic current: from the Gulf of Mexico towards Western Europe; warms European climate', distractorsPL:['Kuroszio','Prąd Kanaryjski','Prąd Labradorski'], distractorsEN:['Kuroshio','Canary Current','Labrador Current']},
      {type:'flashcard', termPL:'Kuroszio', termEN:'Kuroshio', defPL:'Ciepły prąd morski Pacyfiku: przy Japonii ku północy; odpowiednik Golfsztromu', defEN:'Warm Pacific current: near Japan heading north; counterpart to the Gulf Stream', distractorsPL:['Golfsztrom','Prąd Peruwiański','Prąd Kanaryjski'], distractorsEN:['Gulf Stream','Peru Current','Canary Current']},
      {type:'flashcard', termPL:'Prąd Peruwiański (Humboldta)', termEN:'Peru (Humboldt) Current', defPL:'Zimny prąd Pacyfiku: wzdłuż Am. Południowej ku północy; upwelling, rybołówstwo', defEN:'Cold Pacific current: along South America northward; upwelling, fishing', distractorsPL:['Golfsztrom','Kuroszio','Prąd Benguelski'], distractorsEN:['Gulf Stream','Kuroshio','Benguela Current']},
      {type:'flashcard', termPL:'Prąd Kanaryjski', termEN:'Canary Current', defPL:'Zimny prąd Atlantyku: wzdłuż NW Afryki ku południu', defEN:'Cold Atlantic current: along NW Africa southward', distractorsPL:['Golfsztrom','Prąd Labradorski','Prąd Peruwiański'], distractorsEN:['Gulf Stream','Labrador Current','Peru Current']},
      {type:'flashcard', termPL:'Prąd Labradorski', termEN:'Labrador Current', defPL:'Zimny prąd Atlantyku: z Arktyki wzdłuż Kanady ku południu; niesie góry lodowe', defEN:'Cold Atlantic current: from the Arctic along Canada southward; carries icebergs', distractorsPL:['Golfsztrom','Prąd Kanaryjski','Kuroszio'], distractorsEN:['Gulf Stream','Canary Current','Kuroshio']},
      {type:'matching', pairsPL:[{left:'Golfsztrom',right:'Atlantyk: Zat. Meksykańska → Europa Zach., ciepły'},{left:'Kuroszio',right:'Pacyfik: Japonia → północ, ciepły'},{left:'Prąd Peruwiański',right:'Pacyfik: Am. Pd. → północ, zimny'},{left:'Prąd Kanaryjski',right:'Atlantyk: NW Afryka → południe, zimny'},{left:'Prąd Labradorski',right:'Atlantyk: Arktyka → Kanada, zimny'}], pairsEN:[{left:'Gulf Stream',right:'Atlantic: Gulf of Mexico → W. Europe, warm'},{left:'Kuroshio',right:'Pacific: Japan → north, warm'},{left:'Peru Current',right:'Pacific: S. America → north, cold'},{left:'Canary Current',right:'Atlantic: NW Africa → south, cold'},{left:'Labrador Current',right:'Atlantic: Arctic → Canada, cold'}]},
      {type:'flashcard', termPL:'Zasolenie Bałtyku', termEN:'Baltic Sea salinity', defPL:'Niskie zasolenie (~7‰) z powodu dużego dopływu słodkiej wody i słabej wymiany z Atlantykiem', defEN:'Low salinity (~7‰) due to large freshwater inflow and limited exchange with the Atlantic', distractorsPL:['Zasolenie Morza Czerwonego','Zasolenie Morza Śródziemnego','Zasolenie Morza Martwego'], distractorsEN:['Red Sea salinity','Mediterranean salinity','Dead Sea salinity']},
      {type:'flashcard', termPL:'Upwelling', termEN:'Upwelling', defPL:'Wynoszenie zimnych, bogatych w składniki wód głębinowych na powierzchnię; strefy rybołówcze', defEN:'Rising of cold, nutrient-rich deep water to the surface; fishing zones', distractorsPL:['Downwelling','Prąd ciepły','Pływy'], distractorsEN:['Downwelling','Warm current','Tides']},
      {type:'flashcard', termPL:'Morze Martwe', termEN:'Dead Sea', defPL:'Najniżej położone jezioro świata (ok. −430 m n.p.m.); zasolenie ~340‰; brak odpływu', defEN:'Lowest lake in the world (~−430 m a.s.l.); salinity ~340‰; no outflow', distractorsPL:['Morze Kaspijskie','Jezioro Bajkał','Morze Aralskie'], distractorsEN:['Caspian Sea','Lake Baikal','Aral Sea']},
      {type:'map_click', questionPL:'Wskaż na mapie przebieg Golfsztromu.', questionEN:'Click the path of the Gulf Stream on the map.', mapId:'ocean_currents', correctRegion:'gulf_stream'}
    ]
  },

  // --- LESSON 20 — Rzeki i jeziora Polski ---
  {
    id: 20,
    section: 'hydrosfera',
    titlePL: 'Rzeki i jeziora Polski',
    titleEN: 'Rivers and Lakes of Poland',
    exercises: [
      {type:'flashcard', termPL:'Wisła', termEN:'Vistula', defPL:'Najdłuższa rzeka Polski — 1047 km; dorzecze 194 tys. km²; źródła na Baraniej Górze', defEN:'Longest river in Poland — 1047 km; basin 194,000 km²; source at Barania Góra', distractorsPL:['Odra','Warta','Bug'], distractorsEN:['Oder','Warta','Bug']},
      {type:'flashcard', termPL:'Odra', termEN:'Oder', defPL:'854 km; dorzecze 119 tys. km²; źródła w Czechach; zachodnia granica Polski', defEN:'854 km; basin 119,000 km²; source in Czechia; Poland\'s western border', distractorsPL:['Wisła','Warta','San'], distractorsEN:['Vistula','Warta','San']},
      {type:'flashcard', termPL:'Warta', termEN:'Warta', defPL:'808 km; główny dopływ Odry; przepływa przez Wielkopolskę', defEN:'808 km; main tributary of the Oder; flows through Wielkopolska', distractorsPL:['Odra','Wisła','Narew'], distractorsEN:['Oder','Vistula','Narew']},
      {type:'flashcard', termPL:'Bug', termEN:'Bug', defPL:'772 km; dopływ Wisły (przez Narew); wschodnia granica z Ukrainą i Białorusią', defEN:'772 km; tributary of the Vistula (via Narew); eastern border with Ukraine and Belarus', distractorsPL:['San','Dunajec','Pilica'], distractorsEN:['San','Dunajec','Pilica']},
      {type:'flashcard', termPL:'San', termEN:'San', defPL:'443 km; prawy dopływ Wisły; źródła w Bieszczadach', defEN:'443 km; right tributary of the Vistula; source in Bieszczady', distractorsPL:['Dunajec','Pilica','Narew'], distractorsEN:['Dunajec','Pilica','Narew']},
      {type:'flashcard', termPL:'Pilica', termEN:'Pilica', defPL:'319 km; lewy dopływ Wisły; największy lewy dopływ', defEN:'319 km; left tributary of the Vistula; largest left tributary', distractorsPL:['San','Warta','Dunajec'], distractorsEN:['San','Warta','Dunajec']},
      {type:'flashcard', termPL:'Dunajec', termEN:'Dunajec', defPL:'247 km; prawy dopływ Wisły; przełom w Pieninach — atrakcja turystyczna', defEN:'247 km; right tributary of the Vistula; gorge in the Pieniny — tourist attraction', distractorsPL:['San','Pilica','Bug'], distractorsEN:['San','Pilica','Bug']},
      {type:'matching', pairsPL:[{left:'Wisła',right:'1047 km, Barania Góra, dorzecze 194 tys. km²'},{left:'Odra',right:'854 km, Czechy, dorzecze 119 tys. km²'},{left:'Warta',right:'808 km, główny dopływ Odry'},{left:'Bug',right:'772 km, granica z Ukrainą'},{left:'San',right:'443 km, Bieszczady, prawy dopływ Wisły'},{left:'Pilica',right:'319 km, lewy dopływ Wisły'},{left:'Dunajec',right:'247 km, przełom w Pieninach'}], pairsEN:[{left:'Vistula',right:'1047 km, Barania Góra, basin 194k km²'},{left:'Oder',right:'854 km, Czechia, basin 119k km²'},{left:'Warta',right:'808 km, main tributary of Oder'},{left:'Bug',right:'772 km, border with Ukraine'},{left:'San',right:'443 km, Bieszczady, right tributary of Vistula'},{left:'Pilica',right:'319 km, left tributary of Vistula'},{left:'Dunajec',right:'247 km, gorge in Pieniny'}]},
      {type:'map_click', questionPL:'Wskaż na mapie Wisłę.', questionEN:'Click the Vistula river on the map.', mapId:'poland_rivers', correctRegion:'wisla'},
      {type:'map_click', questionPL:'Wskaż na mapie Odrę.', questionEN:'Click the Oder river on the map.', mapId:'poland_rivers', correctRegion:'odra'}
    ]
  },

  // ==========================================================================
  // SECTION: Gleby & Biosfera (Lessons 21–23)
  // ==========================================================================

  // --- LESSON 21 — Typy gleb ---
  {
    id: 21,
    section: 'gleby',
    titlePL: 'Typy gleb',
    titleEN: 'Soil Types',
    exercises: [
      {type:'flashcard', termPL:'Gleba bielicowa', termEN:'Podzol', defPL:'Pod lasami iglastymi; słabo rozwinięty poziom próchniczy; niska żyzność', defEN:'Under coniferous forests; poorly developed humus layer; low fertility', distractorsPL:['Gleba brunatna','Czarnoziem','Rędzina'], distractorsEN:['Brown soil','Chernozem','Rendzina']},
      {type:'flashcard', termPL:'Gleba brunatna', termEN:'Brown soil (cambisol)', defPL:'Pod lasami liściastymi; dobrze rozwinięty profil; średnia do wysokiej żyzność', defEN:'Under deciduous forests; well-developed profile; medium to high fertility', distractorsPL:['Gleba bielicowa','Czarnoziem','Mada'], distractorsEN:['Podzol','Chernozem','Alluvial soil']},
      {type:'flashcard', termPL:'Czarnoziem', termEN:'Chernozem', defPL:'Na lessach; gruby poziom próchniczy >80 cm; najwyższa żyzność w Polsce', defEN:'On loess; thick humus layer >80 cm; highest fertility in Poland', distractorsPL:['Gleba brunatna','Rędzina','Mada'], distractorsEN:['Brown soil','Rendzina','Alluvial soil']},
      {type:'flashcard', termPL:'Rędzina', termEN:'Rendzina', defPL:'Na wapieniach; płytka, szkieletowa; średnia żyzność', defEN:'On limestones; shallow, skeletal; medium fertility', distractorsPL:['Czarnoziem','Gleba brunatna','Gleba bielicowa'], distractorsEN:['Chernozem','Brown soil','Podzol']},
      {type:'flashcard', termPL:'Mada', termEN:'Alluvial soil', defPL:'W dolinach rzek; naniesiona przez wodę; wysoka żyzność', defEN:'In river valleys; deposited by water; high fertility', distractorsPL:['Czarnoziem','Rędzina','Gleba bagienna'], distractorsEN:['Chernozem','Rendzina','Peat soil']},
      {type:'flashcard', termPL:'Gleba bagienna/torfowa', termEN:'Peat soil', defPL:'Na bagnach; dużo materii organicznej, mało tlenu; niska żyzność (bez melioracji)', defEN:'On bogs; rich in organic matter, low oxygen; low fertility (without drainage)', distractorsPL:['Mada','Gleba bielicowa','Gleba inicjalna'], distractorsEN:['Alluvial soil','Podzol','Initial soil']},
      {type:'flashcard', termPL:'Gleba inicjalna', termEN:'Initial soil', defPL:'Na gołych skałach lub wydmach; brak wykształconego profilu; najniższa żyzność', defEN:'On bare rock or dunes; no developed profile; lowest fertility', distractorsPL:['Gleba bielicowa','Rędzina','Gleba bagienna'], distractorsEN:['Podzol','Rendzina','Peat soil']},
      {type:'matching', pairsPL:[{left:'Bielicowa',right:'Lasy iglaste, niska żyzność'},{left:'Brunatna',right:'Lasy liściaste, śred.-wysoka żyzność'},{left:'Czarnoziem',right:'Less, >80 cm próchnicy, najwyższa żyzność'},{left:'Rędzina',right:'Wapienie, płytka, średnia żyzność'},{left:'Mada',right:'Doliny rzek, naniesiona, wysoka żyzność'},{left:'Bagienna/torfowa',right:'Bagna, org., mało O₂, niska żyzność'},{left:'Inicjalna',right:'Skały/wydmy, brak profilu, niska żyzność'}], pairsEN:[{left:'Podzol',right:'Coniferous forests, low fertility'},{left:'Brown soil',right:'Deciduous forests, med-high fertility'},{left:'Chernozem',right:'Loess, >80 cm humus, highest fertility'},{left:'Rendzina',right:'Limestones, shallow, medium fertility'},{left:'Alluvial',right:'River valleys, deposited, high fertility'},{left:'Peat soil',right:'Bogs, organic, low O₂, low fertility'},{left:'Initial',right:'Rock/dunes, no profile, low fertility'}]},
      {type:'flashcard', termPL:'Profil glebowy', termEN:'Soil profile', defPL:'Przekrój pionowy gleby; poziomy: O (ściółka), A (próchniczy), B (wmywania), C (skała macierzysta)', defEN:'Vertical cross-section of soil; horizons: O (litter), A (humus), B (illuviation), C (parent rock)', distractorsPL:['Warstwa wodonośna','Pokrywa lessowa','Regolith'], distractorsEN:['Aquifer','Loess cover','Regolith']},
      {type:'flashcard', termPL:'Próchnica (humus)', termEN:'Humus', defPL:'Rozkładająca się materia organiczna w glebie; nadaje ciemny kolor, poprawia żyzność', defEN:'Decomposed organic matter in soil; gives dark colour, improves fertility', distractorsPL:['Minerały ilaste','Koloid','Lateryt'], distractorsEN:['Clay minerals','Colloid','Laterite']}
    ]
  },

  // --- LESSON 22 — Gleby Polski ---
  {
    id: 22,
    section: 'gleby',
    titlePL: 'Gleby Polski',
    titleEN: 'Soils of Poland',
    exercises: [
      {type:'map_click', questionPL:'Wskaż na mapie region czarnoziemów w Polsce (okolice Hrubieszowa/Lubelszczyzna).', questionEN:'Click the chernozem region of Poland (Hrubieszów/Lublin area).', mapId:'poland_soils', correctRegion:'czarnoziemy_lublin'},
      {type:'map_click', questionPL:'Wskaż na mapie region gleb brunatnych (Nizina Śląska).', questionEN:'Click the brown soil region (Silesian Lowland).', mapId:'poland_soils', correctRegion:'brunatne_slask'},
      {type:'map_click', questionPL:'Wskaż na mapie region gleb bielicowych (Bory Tucholskie).', questionEN:'Click the podzol region (Tuchola Forest).', mapId:'poland_soils', correctRegion:'bielicowe_bory'},
      {type:'map_click', questionPL:'Wskaż na mapie region mad (dolina Wisły).', questionEN:'Click the alluvial soil region (Vistula valley).', mapId:'poland_soils', correctRegion:'mady_wisla'},
      {type:'matching', pairsPL:[{left:'Czarnoziemy',right:'Wyżyna Lubelska, okolice Hrubieszowa'},{left:'Gleby brunatne',right:'Nizina Śląska, Wielkopolska'},{left:'Gleby bielicowe',right:'Bory Tucholskie, Puszcza Augustowska'},{left:'Mady',right:'Dolina Wisły, Żuławy'},{left:'Rędziny',right:'Wyżyna Krak.-Częstochowska, Niecka Nidziańska'}], pairsEN:[{left:'Chernozems',right:'Lublin Upland, Hrubieszów area'},{left:'Brown soils',right:'Silesian Lowland, Wielkopolska'},{left:'Podzols',right:'Tuchola Forest, Augustów Forest'},{left:'Alluvial soils',right:'Vistula Valley, Żuławy'},{left:'Rendzinas',right:'Kraków-Częstochowa Upland, Nida Basin'}]},
      {type:'flashcard', termPL:'Żuławy Wiślane', termEN:'Vistula Delta (Żuławy)', defPL:'Depresyjna delta Wisły; mady i gleby bagienne; intensywne rolnictwo dzięki melioracji', defEN:'Low-lying Vistula delta; alluvial and peat soils; intensive farming thanks to drainage', distractorsPL:['Kotlina Sandomierska','Nizina Mazowiecka','Pojezierze Mazurskie'], distractorsEN:['Sandomierz Basin','Masovian Lowland','Masurian Lakeland']},
      {type:'flashcard', termPL:'Degradacja gleb', termEN:'Soil degradation', defPL:'Pogarszanie się właściwości gleb wskutek erozji, zakwaszenia, zasolenia lub zanieczyszczenia', defEN:'Deterioration of soil properties due to erosion, acidification, salinization, or contamination', distractorsPL:['Melioracja','Rekultywacja','Nawożenie'], distractorsEN:['Land improvement','Reclamation','Fertilization']},
      {type:'flashcard', termPL:'Melioracja', termEN:'Land improvement (drainage)', defPL:'Zabiegi polepszające warunki wodne gleby: osuszanie lub nawadnianie', defEN:'Measures improving soil water conditions: drainage or irrigation', distractorsPL:['Degradacja','Rekultywacja','Erozja'], distractorsEN:['Degradation','Reclamation','Erosion']},
      {type:'flashcard', termPL:'Lateryt', termEN:'Laterite', defPL:'Gleba strefowa tropikalna; silne wymywanie, nagromadzenie tlenków Fe i Al; nieurodzajna', defEN:'Tropical zonal soil; heavy leaching, accumulation of Fe and Al oxides; infertile', distractorsPL:['Czarnoziem','Bielica','Brunatna'], distractorsEN:['Chernozem','Podzol','Brown soil']},
      {type:'flashcard', termPL:'Gleby górskie', termEN:'Mountain soils', defPL:'Płytkie, szkieletowe; piętrowość odpowiada strefom roślinnym; Karpaty, Sudety', defEN:'Shallow, skeletal; vertical zonation mirrors vegetation belts; Carpathians, Sudetes', distractorsPL:['Czarnoziemy','Mady','Rędziny'], distractorsEN:['Chernozems','Alluvial soils','Rendzinas']}
    ]
  },

  // --- LESSON 23 — Formacje roślinne świata ---
  {
    id: 23,
    section: 'gleby',
    titlePL: 'Formacje roślinne świata',
    titleEN: 'World Vegetation Formations',
    exercises: [
      {type:'flashcard', termPL:'Selva (las równikowy)', termEN:'Tropical rainforest (selva)', defPL:'Wiecznie zielony, wielopiętrowy las; największa bioróżnorodność; Amazonia, Kongo, Archipelag Malajski', defEN:'Evergreen, multi-layered forest; greatest biodiversity; Amazon, Congo, Malay Archipelago', distractorsPL:['Sawanna','Tajga','Makia'], distractorsEN:['Savanna','Taiga','Maquis']},
      {type:'flashcard', termPL:'Sawanna', termEN:'Savanna', defPL:'Tropikalna formacja trawiasta z rozproszonymi drzewami; pora sucha i deszczowa; Afryka, Am. Pd.', defEN:'Tropical grassland with scattered trees; dry and wet seasons; Africa, S. America', distractorsPL:['Selva','Step','Preria'], distractorsEN:['Rainforest','Steppe','Prairie']},
      {type:'flashcard', termPL:'Step', termEN:'Steppe', defPL:'Formacja trawiasta strefy umiarkowanej kontynentalnej; czarnoziemy; Ukraina, Kazachstan, prerie Am. Pn.', defEN:'Temperate continental grassland; chernozems; Ukraine, Kazakhstan, N. American prairies', distractorsPL:['Sawanna','Tundra','Makia'], distractorsEN:['Savanna','Tundra','Maquis']},
      {type:'flashcard', termPL:'Makia', termEN:'Maquis', defPL:'Twarda, wiecznie zielona roślinność krzewiasta; klimat śródziemnomorski', defEN:'Hard, evergreen shrub vegetation; Mediterranean climate', distractorsPL:['Selva','Tajga','Sawanna'], distractorsEN:['Rainforest','Taiga','Savanna']},
      {type:'flashcard', termPL:'Tajga', termEN:'Taiga', defPL:'Borealny las iglasty (świerk, jodła, modrzew); klimat subarktyczny; Syberia, Kanada, Skandynawia', defEN:'Boreal coniferous forest (spruce, fir, larch); subarctic climate; Siberia, Canada, Scandinavia', distractorsPL:['Tundra','Las liściasty','Selva'], distractorsEN:['Tundra','Deciduous forest','Rainforest']},
      {type:'flashcard', termPL:'Tundra', termEN:'Tundra', defPL:'Bezleśna formacja podbiegunowa; mchy, porosty, krzewinki; wieczna zmarzlina', defEN:'Treeless polar formation; mosses, lichens, dwarf shrubs; permafrost', distractorsPL:['Tajga','Step','Makia'], distractorsEN:['Taiga','Steppe','Maquis']},
      {type:'matching', pairsPL:[{left:'Selva',right:'Równikowy, wielopiętrowy las deszczowy'},{left:'Sawanna',right:'Podrównikowy, trawa + rozproszone drzewa'},{left:'Step/preria',right:'Umiarkowany kontynentalny, trawy, czarnoziemy'},{left:'Makia',right:'Śródziemnomorski, krzewy wiecznie zielone'},{left:'Tajga',right:'Subarktyczny, borealny las iglasty'},{left:'Tundra',right:'Arktyczny, mchy, porosty, zmarzlina'}], pairsEN:[{left:'Selva',right:'Equatorial, multi-layered rainforest'},{left:'Savanna',right:'Subequatorial, grass + scattered trees'},{left:'Steppe/prairie',right:'Continental temperate, grasses, chernozems'},{left:'Maquis',right:'Mediterranean, evergreen shrubs'},{left:'Taiga',right:'Subarctic, boreal coniferous forest'},{left:'Tundra',right:'Arctic, mosses, lichens, permafrost'}]},
      {type:'flashcard', termPL:'Piętrowość roślinna', termEN:'Altitudinal zonation', defPL:'Zmiana formacji roślinnych z wysokością: las → kosodrzewina → hale → turnie; analogia do strefowości', defEN:'Vegetation change with altitude: forest → dwarf pine → alpine meadows → rocky peaks; analogy to zonality', distractorsPL:['Strefowość','Sektorowość','Astrefowość'], distractorsEN:['Zonality','Sectorality','Azonality']},
      {type:'flashcard', termPL:'Pustynia gorąca', termEN:'Hot desert', defPL:'Opady <250 mm; duża amplituda dobowa; kserofity lub brak roślinności; Sahara, Atacama', defEN:'Precipitation <250 mm; high daily amplitude; xerophytes or barren; Sahara, Atacama', distractorsPL:['Step','Sawanna','Tundra'], distractorsEN:['Steppe','Savanna','Tundra']},
      {type:'flashcard', termPL:'Las liściasty strefy umiarkowanej', termEN:'Temperate deciduous forest', defPL:'Dęby, buki, graby; zrzucanie liści zimą; Europa Zach., wsch. Am. Pn., wsch. Azja', defEN:'Oaks, beeches, hornbeams; leaf fall in winter; W. Europe, E. N. America, E. Asia', distractorsPL:['Tajga','Selva','Makia'], distractorsEN:['Taiga','Rainforest','Maquis']}
    ]
  },

  // ==========================================================================
  // SECTION: Regiony Polski (Lessons 24–28)
  // ==========================================================================

  // --- LESSON 24 — Regiony Polski: Północ ---
  {
    id: 24,
    section: 'regiony',
    titlePL: 'Regiony Polski: Północ',
    titleEN: 'Regions of Poland: North',
    exercises: [
      {type:'flashcard', termPL:'Pobrzeże Szczecińskie', termEN:'Szczecin Coastland', defPL:'Pas nadmorski na NW Polski; mierzeje, jeziora przybrzeżne, klify', defEN:'Coastal strip in NW Poland; sand bars, coastal lakes, cliffs', distractorsPL:['Pobrzeże Gdańskie','Pobrzeże Koszalińskie','Pojezierze Pomorskie'], distractorsEN:['Gdańsk Coastland','Koszalin Coastland','Pomeranian Lakeland']},
      {type:'flashcard', termPL:'Pobrzeże Koszalińskie', termEN:'Koszalin Coastland', defPL:'Środkowy pas nadmorski; Słowiński Park Narodowy z ruchomymi wydmami', defEN:'Central coastal strip; Słowiński National Park with moving dunes', distractorsPL:['Pobrzeże Szczecińskie','Pobrzeże Gdańskie','Pojezierze Pomorskie'], distractorsEN:['Szczecin Coastland','Gdańsk Coastland','Pomeranian Lakeland']},
      {type:'flashcard', termPL:'Pobrzeże Gdańskie', termEN:'Gdańsk Coastland', defPL:'Wschodni pas nadmorski; Mierzeja Wiślana, Żuławy, Trójmiasto', defEN:'Eastern coastal strip; Vistula Spit, Żuławy, Tricity', distractorsPL:['Pobrzeże Koszalińskie','Pobrzeże Szczecińskie','Pojezierze Mazurskie'], distractorsEN:['Koszalin Coastland','Szczecin Coastland','Masurian Lakeland']},
      {type:'flashcard', termPL:'Pojezierze Pomorskie', termEN:'Pomeranian Lakeland', defPL:'Młodoglacjalna rzeźba; jeziora rynnowe i morenowe; Bory Tucholskie', defEN:'Young glacial landforms; tunnel and moraine lakes; Tuchola Forest', distractorsPL:['Pojezierze Wielkopolskie','Pojezierze Mazurskie','Pobrzeże Koszalińskie'], distractorsEN:['Wielkopolska Lakeland','Masurian Lakeland','Koszalin Coastland']},
      {type:'flashcard', termPL:'Pojezierze Wielkopolskie', termEN:'Wielkopolska Lakeland', defPL:'Pojezierze w środkowo-zachodniej Polsce; rzeźba polodowcowa, rolnictwo', defEN:'Lakeland in central-western Poland; glacial landforms, agriculture', distractorsPL:['Pojezierze Pomorskie','Pojezierze Mazurskie','Nizina Podlaska'], distractorsEN:['Pomeranian Lakeland','Masurian Lakeland','Podlasie Lowland']},
      {type:'flashcard', termPL:'Pojezierze Mazurskie', termEN:'Masurian Lakeland', defPL:'Kraina Wielkich Jezior Mazurskich; Śniardwy, Mamry; młoda rzeźba polodowcowa', defEN:'Great Masurian Lakes; Śniardwy, Mamry; young glacial landforms', distractorsPL:['Pojezierze Pomorskie','Pojezierze Wielkopolskie','Nizina Mazowiecka'], distractorsEN:['Pomeranian Lakeland','Wielkopolska Lakeland','Masovian Lowland']},
      {type:'matching', pairsPL:[{left:'Pobrzeże Szczecińskie',right:'NW, mierzeje, jeziora przybrzeżne'},{left:'Pobrzeże Koszalińskie',right:'Środk., Słowiński PN, ruchome wydmy'},{left:'Pobrzeże Gdańskie',right:'Wsch., Mierzeja Wiślana, Żuławy'},{left:'Pojezierze Pomorskie',right:'Jeziora rynnowe, Bory Tucholskie'},{left:'Pojezierze Wielkopolskie',right:'Środ.-zach., rolnictwo, polodowcowa rzeźba'},{left:'Pojezierze Mazurskie',right:'Wielkie Jeziora, Śniardwy, Mamry'}], pairsEN:[{left:'Szczecin Coastland',right:'NW, spits, coastal lakes'},{left:'Koszalin Coastland',right:'Central, Słowiński NP, moving dunes'},{left:'Gdańsk Coastland',right:'East, Vistula Spit, Żuławy'},{left:'Pomeranian Lakeland',right:'Tunnel lakes, Tuchola Forest'},{left:'Wielkopolska Lakeland',right:'Central-west, agriculture, glacial'},{left:'Masurian Lakeland',right:'Great Lakes, Śniardwy, Mamry'}]},
      {type:'map_click', questionPL:'Wskaż na mapie Pojezierze Mazurskie.', questionEN:'Click the Masurian Lakeland on the map.', mapId:'poland_macroregions', correctRegion:'pojezierze_mazurskie'},
      {type:'map_click', questionPL:'Wskaż na mapie Pobrzeże Gdańskie.', questionEN:'Click the Gdańsk Coastland on the map.', mapId:'poland_macroregions', correctRegion:'pobrzeze_gdanskie'}
    ]
  },

  // --- LESSON 25 — Regiony Polski: Niziny i Wyżyny ---
  {
    id: 25,
    section: 'regiony',
    titlePL: 'Regiony Polski: Niziny i Wyżyny',
    titleEN: 'Regions of Poland: Lowlands and Uplands',
    exercises: [
      {type:'flashcard', termPL:'Nizina Południowowielkopolska', termEN:'South Wielkopolska Lowland', defPL:'Płaska nizina; intensywne rolnictwo, czarnoziemy i gleby brunatne', defEN:'Flat lowland; intensive agriculture, chernozems and brown soils', distractorsPL:['Nizina Mazowiecka','Nizina Podlaska','Nizina Śląska'], distractorsEN:['Masovian Lowland','Podlasie Lowland','Silesian Lowland']},
      {type:'flashcard', termPL:'Nizina Mazowiecka', termEN:'Masovian Lowland', defPL:'Największa nizina; centralna Polska; Warszawa; dolina Wisły, Bugu, Narwi', defEN:'Largest lowland; central Poland; Warsaw; valleys of Vistula, Bug, Narew', distractorsPL:['Nizina Podlaska','Nizina Pd-Wielkopolska','Kotlina Sandomierska'], distractorsEN:['Podlasie Lowland','S. Wielkopolska Lowland','Sandomierz Basin']},
      {type:'flashcard', termPL:'Nizina Podlaska', termEN:'Podlasie Lowland', defPL:'NE Polska; Puszcza Białowieska, Biebrzański PN; naturalne krajobrazy, słabe gleby', defEN:'NE Poland; Białowieża Forest, Biebrza NP; natural landscapes, poor soils', distractorsPL:['Nizina Mazowiecka','Pojezierze Mazurskie','Nizina Pd-Wielkopolska'], distractorsEN:['Masovian Lowland','Masurian Lakeland','S. Wielkopolska Lowland']},
      {type:'flashcard', termPL:'Wyżyna Śląska', termEN:'Silesian Upland', defPL:'Górnictwo i przemysł; GOP; złoża węgla kamiennego, cynku, ołowiu', defEN:'Mining and industry; Upper Silesian Industrial Region; coal, zinc, lead deposits', distractorsPL:['Wyżyna Krakowsko-Częstochowska','Wyżyna Lubelska','Wyżyna Kielecka'], distractorsEN:['Kraków-Częstochowa Upland','Lublin Upland','Kielce Upland']},
      {type:'flashcard', termPL:'Wyżyna Krakowsko-Częstochowska', termEN:'Kraków-Częstochowa Upland', defPL:'Jura; wapienie, kras, ostańce (Maczuga Herkulesa); OPN', defEN:'Jura; limestones, karst, monadnocks (Maczuga Herkulesa); Ojców NP', distractorsPL:['Wyżyna Śląska','Wyżyna Kielecka','Niecka Nidziańska'], distractorsEN:['Silesian Upland','Kielce Upland','Nida Basin']},
      {type:'flashcard', termPL:'Niecka Nidziańska', termEN:'Nida Basin', defPL:'Gips, złoża siarki; łagodna rzeźba, rędziny', defEN:'Gypsum, sulfur deposits; gentle relief, rendzinas', distractorsPL:['Wyżyna Lubelska','Kotlina Sandomierska','Wyżyna Śląska'], distractorsEN:['Lublin Upland','Sandomierz Basin','Silesian Upland']},
      {type:'flashcard', termPL:'Wyżyna Lubelska', termEN:'Lublin Upland', defPL:'Less, czarnoziemy; intensywne rolnictwo; wąwozy lessowe (Kazimierz Dolny)', defEN:'Loess, chernozems; intensive farming; loess ravines (Kazimierz Dolny)', distractorsPL:['Wyżyna Kielecka','Niecka Nidziańska','Roztocze'], distractorsEN:['Kielce Upland','Nida Basin','Roztocze']},
      {type:'flashcard', termPL:'Wyżyna Kielecka', termEN:'Kielce Upland', defPL:'Góry Świętokrzyskie; najstarsze góry w Polsce (orogeneza kaledońska); gołoborza', defEN:'Świętokrzyskie Mts; oldest mountains in Poland (Caledonian orogeny); block fields', distractorsPL:['Wyżyna Śląska','Wyżyna Lubelska','Niecka Nidziańska'], distractorsEN:['Silesian Upland','Lublin Upland','Nida Basin']},
      {type:'flashcard', termPL:'Kotlina Sandomierska', termEN:'Sandomierz Basin', defPL:'Rozległa kotlina na południu; Puszcza Sandomierska, mady, zagrożenie powodziowe', defEN:'Vast basin in the south; Sandomierz Forest, alluvial soils, flood risk', distractorsPL:['Nizina Mazowiecka','Niecka Nidziańska','Wyżyna Lubelska'], distractorsEN:['Masovian Lowland','Nida Basin','Lublin Upland']},
      {type:'map_click', questionPL:'Wskaż na mapie Wyżynę Krakowsko-Częstochowską.', questionEN:'Click the Kraków-Częstochowa Upland on the map.', mapId:'poland_macroregions', correctRegion:'wyzyna_krakowsko_czestochowska'},
      {type:'map_click', questionPL:'Wskaż na mapie Wyżynę Lubelską.', questionEN:'Click the Lublin Upland on the map.', mapId:'poland_macroregions', correctRegion:'wyzyna_lubelska'}
    ]
  },

  // --- LESSON 26 — Regiony Polski: Góry ---
  {
    id: 26,
    section: 'regiony',
    titlePL: 'Regiony Polski: Góry',
    titleEN: 'Regions of Poland: Mountains',
    exercises: [
      {type:'flashcard', termPL:'Karkonosze', termEN:'Karkonosze (Giant Mountains)', defPL:'Najwyższe góry Sudetów; Śnieżka 1602 m; kotły lodowcowe, torfowiska', defEN:'Highest in the Sudetes; Śnieżka 1602 m; glacial cirques, peat bogs', distractorsPL:['Góry Stołowe','Beskidy','Tatry'], distractorsEN:['Table Mountains','Beskids','Tatras']},
      {type:'flashcard', termPL:'Góry Stołowe', termEN:'Table Mountains', defPL:'Sudety; płaskie szczyty z piaskowca; Szczeliniec Wielki, Błędne Skały', defEN:'Sudetes; flat sandstone plateaus; Szczeliniec Wielki, Błędne Skały', distractorsPL:['Karkonosze','Bieszczady','Pieniny'], distractorsEN:['Karkonosze','Bieszczady','Pieniny']},
      {type:'flashcard', termPL:'Beskidy', termEN:'Beskids', defPL:'Część Karpat Zewnętrznych; flisz karpacki; Beskid Śląski, Żywiecki, Sądecki, Niski', defEN:'Part of Outer Carpathians; Carpathian flysch; Silesian, Żywiec, Sącz, Low Beskids', distractorsPL:['Tatry','Pieniny','Bieszczady'], distractorsEN:['Tatras','Pieniny','Bieszczady']},
      {type:'flashcard', termPL:'Bieszczady', termEN:'Bieszczady', defPL:'SE Polska; połoniny (bezleśne grzbiety), Tarnica 1346 m; dzika przyroda, wilki, niedźwiedzie', defEN:'SE Poland; poloniny (treeless ridges), Tarnica 1346 m; wild nature, wolves, bears', distractorsPL:['Beskidy','Tatry','Pieniny'], distractorsEN:['Beskids','Tatras','Pieniny']},
      {type:'flashcard', termPL:'Tatry Wysokie', termEN:'High Tatras', defPL:'Granitowe, alpejski charakter; Rysy 2499 m (najwyższy szczyt PL); cyrki, stawy', defEN:'Granite, alpine character; Rysy 2499 m (highest peak in PL); cirques, tarns', distractorsPL:['Tatry Zachodnie','Pieniny','Bieszczady'], distractorsEN:['Western Tatras','Pieniny','Bieszczady']},
      {type:'flashcard', termPL:'Tatry Zachodnie', termEN:'Western Tatras', defPL:'Wapienno-dolomitowe; łagodniejsze; jaskinie (Wielka Śnieżna), Dolina Kościeliska', defEN:'Limestone-dolomite; gentler; caves (Wielka Śnieżna), Kościeliska Valley', distractorsPL:['Tatry Wysokie','Beskidy','Gorce'], distractorsEN:['High Tatras','Beskids','Gorce']},
      {type:'flashcard', termPL:'Pieniny', termEN:'Pieniny', defPL:'Małe, wapienne góry; przełom Dunajca, Trzy Korony 982 m; Pieniński PN', defEN:'Small, limestone mountains; Dunajec gorge, Trzy Korony 982 m; Pieniny NP', distractorsPL:['Tatry','Beskidy','Bieszczady'], distractorsEN:['Tatras','Beskids','Bieszczady']},
      {type:'matching', pairsPL:[{left:'Karkonosze',right:'Sudety, Śnieżka 1602 m, kotły lodowcowe'},{left:'Góry Stołowe',right:'Sudety, piaskowiec, Szczeliniec Wielki'},{left:'Beskidy',right:'Karpaty Zewn., flisz karpacki'},{left:'Bieszczady',right:'SE, połoniny, Tarnica 1346 m'},{left:'Tatry Wysokie',right:'Granit, Rysy 2499 m, alpejskie'},{left:'Tatry Zachodnie',right:'Wapień, jaskinie, Kościeliska'},{left:'Pieniny',right:'Wapienne, przełom Dunajca, Trzy Korony'}], pairsEN:[{left:'Karkonosze',right:'Sudetes, Śnieżka 1602 m, glacial cirques'},{left:'Table Mountains',right:'Sudetes, sandstone, Szczeliniec Wielki'},{left:'Beskids',right:'Outer Carpathians, flysch'},{left:'Bieszczady',right:'SE, poloniny, Tarnica 1346 m'},{left:'High Tatras',right:'Granite, Rysy 2499 m, alpine'},{left:'Western Tatras',right:'Limestone, caves, Kościeliska'},{left:'Pieniny',right:'Limestone, Dunajec gorge, Trzy Korony'}]},
      {type:'map_click', questionPL:'Wskaż na mapie Tatry.', questionEN:'Click the Tatras on the map.', mapId:'poland_macroregions', correctRegion:'tatry'},
      {type:'map_click', questionPL:'Wskaż na mapie Bieszczady.', questionEN:'Click the Bieszczady on the map.', mapId:'poland_macroregions', correctRegion:'bieszczady'}
    ]
  },

  // --- LESSON 27 — Zlodowacenia w Polsce ---
  {
    id: 27,
    section: 'regiony',
    titlePL: 'Zlodowacenia w Polsce',
    titleEN: 'Glaciations in Poland',
    exercises: [
      {type:'flashcard', termPL:'Zlodowacenie Odry (Południowopolskie)', termEN:'Oder (South-Polish) Glaciation', defPL:'Najstarsze duże; lądolód sięgnął do środkowej Polski; stara, zatarta rzeźba polodowcowa', defEN:'Oldest major glaciation; ice sheet reached central Poland; old, eroded glacial landforms', distractorsPL:['Zlodowacenie Warty','Zlodowacenie Wisły','Zlodowacenie Sanu'], distractorsEN:['Warta Glaciation','Vistula Glaciation','San Glaciation']},
      {type:'flashcard', termPL:'Zlodowacenie Warty (Środkowopolskie)', termEN:'Warta (Middle-Polish) Glaciation', defPL:'Pojezierza środkowej Polski; przejściowa rzeźba polodowcowa', defEN:'Lakelands of central Poland; transitional glacial landforms', distractorsPL:['Zlodowacenie Odry','Zlodowacenie Wisły','Zlodowacenie Sanu'], distractorsEN:['Oder Glaciation','Vistula Glaciation','San Glaciation']},
      {type:'flashcard', termPL:'Zlodowacenie Wisły (Bałtyckie)', termEN:'Vistula (Baltic) Glaciation', defPL:'Najmłodsze; najdalej na północ; młoda wyraźna rzeźba — jeziora, moreny, ozy, kemy', defEN:'Most recent; farthest north; young, distinct landforms — lakes, moraines, eskers, kames', distractorsPL:['Zlodowacenie Warty','Zlodowacenie Odry','Zlodowacenie Sanu'], distractorsEN:['Warta Glaciation','Oder Glaciation','San Glaciation']},
      {type:'matching', pairsPL:[{left:'Zlodowacenie Odry',right:'Do środkowej PL, stara rzeźba polodowcowa'},{left:'Zlodowacenie Warty',right:'Pojezierza środ. PL, przejściowa rzeźba'},{left:'Zlodowacenie Wisły',right:'Najdalej na PN, młoda rzeźba, jeziora, moreny wyraźne'}], pairsEN:[{left:'Oder Glaciation',right:'To central Poland, old glacial landforms'},{left:'Warta Glaciation',right:'Central lakelands, transitional landforms'},{left:'Vistula Glaciation',right:'Farthest north, young landforms, lakes, clear moraines'}]},
      {type:'flashcard', termPL:'Sandr', termEN:'Outwash plain (sandur)', defPL:'Rozległa, płaska powierzchnia piaszczysto-żwirowa przed czołem moreny; wody roztopowe', defEN:'Extensive flat sandy-gravel surface in front of a moraine; meltwater deposits', distractorsPL:['Morena czołowa','Oz','Kem'], distractorsEN:['Terminal moraine','Esker','Kame']},
      {type:'flashcard', termPL:'Oz', termEN:'Esker', defPL:'Wydłużony wał piaszczysto-żwirowy; osadzony w tunelu lodowcowym', defEN:'Elongated sand-gravel ridge; deposited in a glacial tunnel', distractorsPL:['Sandr','Drumlin','Kem'], distractorsEN:['Outwash plain','Drumlin','Kame']},
      {type:'flashcard', termPL:'Kem', termEN:'Kame', defPL:'Pagórek piaszczysto-żwirowy; osadzony w szczelinie lub zagłębieniu na lodowcu', defEN:'Sand-gravel hillock; deposited in a crevasse or depression on a glacier', distractorsPL:['Oz','Drumlin','Sandr'], distractorsEN:['Esker','Drumlin','Outwash plain']},
      {type:'flashcard', termPL:'Drumlin', termEN:'Drumlin', defPL:'Podłużne wzgórze morenowe o kształcie odwróconej łyżki; równoległy do kierunku ruchu lodowca', defEN:'Elongated moraine hill shaped like an inverted spoon; parallel to glacier movement', distractorsPL:['Oz','Kem','Morena denna'], distractorsEN:['Esker','Kame','Ground moraine']},
      {type:'flashcard', termPL:'Jezioro rynnowe', termEN:'Tunnel valley lake', defPL:'Długie, wąskie, głębokie jezioro w rynnie wyżłobionej przez wody podlodowcowe', defEN:'Long, narrow, deep lake in a channel carved by subglacial water', distractorsPL:['Jezioro morenowe','Jezioro przybrzeżne','Jezioro krasowe'], distractorsEN:['Moraine lake','Coastal lake','Karst lake']},
      {type:'flashcard', termPL:'Pradolina', termEN:'Urstromtal (glacial valley)', defPL:'Szeroka dolina o płaskim dnie; wody roztopowe płynęły równolegle do czoła lądolodu', defEN:'Broad flat-bottomed valley; meltwater flowed parallel to the ice sheet margin', distractorsPL:['Rynna polodowcowa','Morena czołowa','Sandr'], distractorsEN:['Tunnel valley','Terminal moraine','Outwash plain']}
    ]
  },

  // --- LESSON 28 — Jednostki geologiczne i surowce ---
  {
    id: 28,
    section: 'regiony',
    titlePL: 'Jednostki geologiczne i surowce',
    titleEN: 'Geological Units and Mineral Resources',
    exercises: [
      {type:'flashcard', termPL:'Węgiel kamienny', termEN:'Hard coal', defPL:'Główne złoża w GOP (Górny Śląsk); powstał w karbonie; energetyka, koksownictwo', defEN:'Main deposits in Upper Silesian Industrial Region; formed in the Carboniferous; energy, coking', distractorsPL:['Węgiel brunatny','Miedź','Sól kamienna'], distractorsEN:['Brown coal','Copper','Rock salt']},
      {type:'flashcard', termPL:'Węgiel brunatny', termEN:'Brown coal (lignite)', defPL:'Bełchatów, Turów, Konin; odkrywkowy; niska kaloryczność, duża emisja CO₂', defEN:'Bełchatów, Turów, Konin; open-pit mining; low calorific value, high CO₂ emissions', distractorsPL:['Węgiel kamienny','Ropa naftowa','Gaz ziemny'], distractorsEN:['Hard coal','Crude oil','Natural gas']},
      {type:'flashcard', termPL:'Miedź (LGOM)', termEN:'Copper (LGOM)', defPL:'Legnicko-Głogowski Okręg Miedziowy: Lubin, Polkowice, Głogów; KGHM — eksport', defEN:'Legnica-Głogów Copper District: Lubin, Polkowice, Głogów; KGHM — export', distractorsPL:['Cynk i ołów','Siarka','Sól kamienna'], distractorsEN:['Zinc and lead','Sulfur','Rock salt']},
      {type:'flashcard', termPL:'Sól kamienna', termEN:'Rock salt', defPL:'Wieliczka, Bochnia, Kłodawa, Inowrocław; formacja permska (cechsztyńska)', defEN:'Wieliczka, Bochnia, Kłodawa, Inowrocław; Permian (Zechstein) formation', distractorsPL:['Siarka','Miedź','Gips'], distractorsEN:['Sulfur','Copper','Gypsum']},
      {type:'flashcard', termPL:'Siarka', termEN:'Sulfur', defPL:'Region tarnobrzeski; Polska była największym eksporterem w XX w.', defEN:'Tarnobrzeg area; Poland was the largest exporter in the 20th century', distractorsPL:['Sól kamienna','Miedź','Węgiel kamienny'], distractorsEN:['Rock salt','Copper','Hard coal']},
      {type:'flashcard', termPL:'Cynk i ołów', termEN:'Zinc and lead', defPL:'Górny Śląsk; towarzyszą złożom węgla; przemysł hutniczy', defEN:'Upper Silesia; associated with coal deposits; metallurgy', distractorsPL:['Miedź','Siarka','Sól kamienna'], distractorsEN:['Copper','Sulfur','Rock salt']},
      {type:'flashcard', termPL:'Wapienie', termEN:'Limestones', defPL:'Wyżyna Krakowsko-Częstochowska; budowlane, kras, ostańce', defEN:'Kraków-Częstochowa Upland; construction, karst, monadnocks', distractorsPL:['Piaskowce','Granity','Gipsy'], distractorsEN:['Sandstones','Granites','Gypsum']},
      {type:'flashcard', termPL:'Gips', termEN:'Gypsum', defPL:'Niecka Nidziańska; przemysł budowlany', defEN:'Nida Basin; construction industry', distractorsPL:['Wapienie','Siarka','Sól kamienna'], distractorsEN:['Limestones','Sulfur','Rock salt']},
      {type:'matching', pairsPL:[{left:'Węgiel kamienny',right:'GOP (Górny Śląsk)'},{left:'Węgiel brunatny',right:'Bełchatów, Turów, Konin'},{left:'Miedź',right:'LGOM: Lubin, Polkowice, Głogów'},{left:'Sól kamienna',right:'Wieliczka, Bochnia, Kłodawa, Inowrocław'},{left:'Siarka',right:'Region tarnobrzeski'},{left:'Cynk i ołów',right:'Górny Śląsk'},{left:'Wapienie',right:'Wyż. Krakowsko-Częstochowska'},{left:'Gips',right:'Niecka Nidziańska'}], pairsEN:[{left:'Hard coal',right:'Upper Silesian Industrial Region'},{left:'Brown coal',right:'Bełchatów, Turów, Konin'},{left:'Copper',right:'LGOM: Lubin, Polkowice, Głogów'},{left:'Rock salt',right:'Wieliczka, Bochnia, Kłodawa, Inowrocław'},{left:'Sulfur',right:'Tarnobrzeg area'},{left:'Zinc and lead',right:'Upper Silesia'},{left:'Limestones',right:'Kraków-Częstochowa Upland'},{left:'Gypsum',right:'Nida Basin'}]},
      {type:'map_click', questionPL:'Wskaż na mapie lokalizację LGOM (miedź).', questionEN:'Click the LGOM (copper) location on the map.', mapId:'poland_minerals', correctRegion:'lgom'},
      {type:'map_click', questionPL:'Wskaż na mapie GOP (węgiel kamienny).', questionEN:'Click the Upper Silesian Industrial Region (hard coal) on the map.', mapId:'poland_minerals', correctRegion:'gop'}
    ]
  },

  // ==========================================================================
  // SECTION: Demografia & Urbanizacja (Lessons 29–31)
  // ==========================================================================

  // --- LESSON 29 — Współczynniki demograficzne ---
  {
    id: 29,
    section: 'demografia',
    titlePL: 'Współczynniki demograficzne',
    titleEN: 'Demographic Indicators',
    exercises: [
      {type:'flashcard', termPL:'Współczynnik feminizacji', termEN:'Feminization ratio', defPL:'Liczba kobiet na 100 mężczyzn; w Polsce >100 (więcej kobiet)', defEN:'Number of women per 100 men; in Poland >100 (more women)', distractorsPL:['Współczynnik maskulinizacji','Przyrost naturalny','Wsp. urbanizacji'], distractorsEN:['Masculinization ratio','Natural increase','Urbanization rate']},
      {type:'flashcard', termPL:'Przyrost naturalny', termEN:'Natural increase', defPL:'Różnica między liczbą urodzeń a liczbą zgonów w danym okresie', defEN:'Difference between the number of births and deaths in a given period', distractorsPL:['Przyrost rzeczywisty','Saldo migracji','Wsp. urodzeń'], distractorsEN:['Actual increase','Net migration','Birth rate']},
      {type:'flashcard', termPL:'Przyrost rzeczywisty', termEN:'Actual population change', defPL:'Przyrost naturalny + saldo migracji; rzeczywista zmiana ludności', defEN:'Natural increase + net migration; real population change', distractorsPL:['Przyrost naturalny','Saldo migracji','Współczynnik dzietności'], distractorsEN:['Natural increase','Net migration','Fertility rate']},
      {type:'flashcard', termPL:'Współczynnik obciążenia demograficznego', termEN:'Dependency ratio', defPL:'Stosunek ludności w wieku nieprodukcyjnym do produkcyjnego (× 100)', defEN:'Ratio of non-working-age to working-age population (× 100)', distractorsPL:['Wsp. feminizacji','Wsp. urbanizacji','Wsp. dzietności'], distractorsEN:['Feminization ratio','Urbanization rate','Fertility rate']},
      {type:'calculation', questionPL:'Ludność 690 422, mężczyźni 314 636. Oblicz współczynnik feminizacji.', questionEN:'Population 690,422; males 314,636. Calculate the feminization ratio.', answer:119.4, tolerance:0.2, unit:'', hintPL:'kobiety = ludność − mężczyźni; wsp. = kobiety / mężczyźni × 100', hintEN:'women = population − men; ratio = women / men × 100'},
      {type:'calculation', questionPL:'Urodzenia 6192, zgony 10 014. Oblicz przyrost naturalny.', questionEN:'Births 6,192; deaths 10,014. Calculate natural increase.', answer:-3822, tolerance:0, unit:'', hintPL:'PN = urodzenia − zgony', hintEN:'NI = births − deaths'},
      {type:'calculation', questionPL:'PN = −3822, saldo migracji = −1198. Oblicz przyrost rzeczywisty.', questionEN:'NI = −3,822; net migration = −1,198. Calculate actual population change.', answer:-5020, tolerance:0, unit:'', hintPL:'PR = PN + saldo migracji', hintEN:'APC = NI + net migration'},
      {type:'calculation', questionPL:'Ludność = 690 422, przyrost rzeczywisty = −5020. Jaka będzie ludność po roku?', questionEN:'Population = 690,422; actual change = −5,020. What will the population be after one year?', answer:685402, tolerance:0, unit:'', hintPL:'L₁ = L₀ + PR', hintEN:'P₁ = P₀ + APC'},
      {type:'calculation', questionPL:'Ludność: w wieku produkcyjnym 400 tys., przedprodukcyjnym 80 tys., poprodukcyjnym 120 tys. Wsp. obciążenia demograficznego?', questionEN:'Population: working-age 400k, pre-working 80k, post-working 120k. Dependency ratio?', answer:50, tolerance:0.5, unit:'', hintPL:'(przedprod + poprod) / produkcyjne × 100', hintEN:'(pre-working + post-working) / working × 100'},
      {type:'calculation', questionPL:'Ludność miejska 23,3 mln, ogółem 38 mln. Współczynnik urbanizacji?', questionEN:'Urban population 23.3 mln, total 38 mln. Urbanization rate?', answer:61.3, tolerance:0.5, unit:'%', hintPL:'miejska / ogółem × 100', hintEN:'urban / total × 100'}
    ]
  },

  // --- LESSON 30 — Fazy urbanizacji ---
  {
    id: 30,
    section: 'demografia',
    titlePL: 'Fazy urbanizacji',
    titleEN: 'Urbanization Phases',
    exercises: [
      {type:'flashcard', termPL:'Urbanizacja właściwa', termEN:'Urbanization proper', defPL:'Wzrost ludności miejskiej; napływ ze wsi do miast; industrializacja', defEN:'Growth of urban population; influx from rural areas to cities; industrialization', distractorsPL:['Suburbanizacja','Dezurbanizacja','Reurbanizacja'], distractorsEN:['Suburbanization','Deurbanization','Reurbanization']},
      {type:'flashcard', termPL:'Suburbanizacja', termEN:'Suburbanization', defPL:'Odpływ ludności z centrum miasta na przedmieścia; rozwój motoryzacji, domy jednorodzinne', defEN:'Outflow from city center to suburbs; car ownership growth, single-family homes', distractorsPL:['Urbanizacja właściwa','Dezurbanizacja','Reurbanizacja'], distractorsEN:['Urbanization proper','Deurbanization','Reurbanization']},
      {type:'flashcard', termPL:'Dezurbanizacja', termEN:'Deurbanization', defPL:'Odpływ ludności z całej aglomeracji; kryzys miasta, upadek przemysłu', defEN:'Population outflow from the entire agglomeration; urban crisis, industrial decline', distractorsPL:['Suburbanizacja','Reurbanizacja','Urbanizacja'], distractorsEN:['Suburbanization','Reurbanization','Urbanization']},
      {type:'flashcard', termPL:'Reurbanizacja', termEN:'Reurbanization', defPL:'Powrót ludności do centrum; rewitalizacja starych dzielnic, gentryfikacja', defEN:'Return to the city center; revitalization of old districts, gentrification', distractorsPL:['Dezurbanizacja','Suburbanizacja','Urbanizacja'], distractorsEN:['Deurbanization','Suburbanization','Urbanization']},
      {type:'flashcard', termPL:'Aglomeracja monocentryczna', termEN:'Monocentric agglomeration', defPL:'Jedno duże miasto centralne z otaczającymi je mniejszymi; np. Warszawa', defEN:'One large central city surrounded by smaller ones; e.g. Warsaw', distractorsPL:['Konurbacja','Megalopolis','Metropolia'], distractorsEN:['Conurbation','Megalopolis','Metropolis']},
      {type:'flashcard', termPL:'Konurbacja', termEN:'Conurbation', defPL:'Zespół miast o zbliżonej wielkości bez wyraźnego centrum; np. GOP (Katowice, Gliwice, Bytom…)', defEN:'Group of similarly sized cities without a clear center; e.g. Upper Silesia (Katowice, Gliwice…)', distractorsPL:['Aglomeracja monocentryczna','Megalopolis','Metropolia'], distractorsEN:['Monocentric agglomeration','Megalopolis','Metropolis']},
      {type:'flashcard', termPL:'Megalopolis', termEN:'Megalopolis', defPL:'Łańcuch powiązanych aglomeracji; np. BosWash (Boston–Waszyngton) w USA', defEN:'Chain of connected agglomerations; e.g. BosWash (Boston–Washington) in the USA', distractorsPL:['Konurbacja','Aglomeracja','Metropolia'], distractorsEN:['Conurbation','Agglomeration','Metropolis']},
      {type:'matching', pairsPL:[{left:'Urbanizacja właściwa',right:'Napływ do miast, industrializacja'},{left:'Suburbanizacja',right:'Odpływ na przedmieścia, motoryzacja'},{left:'Dezurbanizacja',right:'Odpływ z aglomeracji, kryzys miasta'},{left:'Reurbanizacja',right:'Powrót do centrum, rewitalizacja, gentryfikacja'}], pairsEN:[{left:'Urbanization proper',right:'Influx to cities, industrialization'},{left:'Suburbanization',right:'Outflow to suburbs, car ownership'},{left:'Deurbanization',right:'Outflow from agglomeration, urban crisis'},{left:'Reurbanization',right:'Return to center, revitalization, gentrification'}]},
      {type:'matching', pairsPL:[{left:'Aglomeracja monocentryczna',right:'Jedno centrum, np. Warszawa, Kraków'},{left:'Konurbacja',right:'Wiele miast, brak centrum, np. GOP'},{left:'Megalopolis',right:'Łańcuch aglomeracji, np. BosWash'}], pairsEN:[{left:'Monocentric agglomeration',right:'One center, e.g. Warsaw, Kraków'},{left:'Conurbation',right:'Many cities, no center, e.g. Upper Silesia'},{left:'Megalopolis',right:'Chain of agglomerations, e.g. BosWash'}]},
      {type:'flashcard', termPL:'Gentryfikacja', termEN:'Gentrification', defPL:'Napływ zamożniejszych mieszkańców do zdegradowanych dzielnic; wzrost cen, wypieranie biedniejszych', defEN:'Influx of wealthier residents into degraded neighborhoods; rising prices, displacement of poorer residents', distractorsPL:['Rewitalizacja','Suburbanizacja','Dezurbanizacja'], distractorsEN:['Revitalization','Suburbanization','Deurbanization']}
    ]
  },

  // --- LESSON 31 — Ludność i migracje Polski ---
  {
    id: 31,
    section: 'demografia',
    titlePL: 'Ludność i migracje Polski',
    titleEN: 'Population and Migration in Poland',
    exercises: [
      {type:'flashcard', termPL:'Piramida wieku', termEN:'Population pyramid', defPL:'Wykres przedstawiający strukturę ludności wg wieku i płci; typy: progresywna, stacjonarna, regresywna', defEN:'Chart showing population structure by age and sex; types: progressive, stationary, regressive', distractorsPL:['Klimatogram','Kartogram','Kartodiagram'], distractorsEN:['Climograph','Choropleth map','Proportional symbol map']},
      {type:'flashcard', termPL:'Starzenie się społeczeństwa', termEN:'Population aging', defPL:'Wzrost udziału osób starszych (65+); spadek dzietności, wydłużanie życia; Polska, Europa, Japonia', defEN:'Increasing share of elderly (65+); declining fertility, longer lifespan; Poland, Europe, Japan', distractorsPL:['Eksplozja demograficzna','Niż demograficzny','Boom demograficzny'], distractorsEN:['Population explosion','Baby bust','Baby boom']},
      {type:'flashcard', termPL:'Emigracja zarobkowa', termEN:'Economic emigration', defPL:'Wyjazd za granicę w celu podjęcia pracy; Polska po 2004 — UK, Niemcy, Holandia', defEN:'Moving abroad for employment; Poland after 2004 — UK, Germany, Netherlands', distractorsPL:['Imigracja','Repatriacja','Migracja wewnętrzna'], distractorsEN:['Immigration','Repatriation','Internal migration']},
      {type:'flashcard', termPL:'Saldo migracji', termEN:'Net migration', defPL:'Różnica między imigracją a emigracją; Polska — ujemne (więcej wyjeżdża niż przyjeżdża)', defEN:'Difference between immigration and emigration; Poland — negative (more leave than arrive)', distractorsPL:['Przyrost naturalny','Przyrost rzeczywisty','Wsp. urbanizacji'], distractorsEN:['Natural increase','Actual change','Urbanization rate']},
      {type:'matching', pairsPL:[{left:'Faza I przejścia demograficznego',right:'Wysoka urodzeniowość, wysoka umieralność, niski PN'},{left:'Faza II',right:'Wysoka urodzeniowość, spadek umieralności, wysoki PN'},{left:'Faza III',right:'Spadek urodzeniowości, niska umieralność, malejący PN'},{left:'Faza IV',right:'Niska urodzeniowość, niska umieralność, niski/ujemny PN'},{left:'Faza V',right:'Bardzo niska urodzeniowość, rosnąca umieralność (starzenie), ujemny PN'}], pairsEN:[{left:'Phase I demographic transition',right:'High birth rate, high death rate, low NI'},{left:'Phase II',right:'High birth rate, falling death rate, high NI'},{left:'Phase III',right:'Falling birth rate, low death rate, decreasing NI'},{left:'Phase IV',right:'Low birth rate, low death rate, low/negative NI'},{left:'Phase V',right:'Very low birth rate, rising death rate (aging), negative NI'}]},
      {type:'flashcard', termPL:'Współczynnik dzietności (TFR)', termEN:'Total Fertility Rate (TFR)', defPL:'Średnia liczba dzieci przypadająca na jedną kobietę; zastępowalność pokoleń: ~2.1', defEN:'Average number of children per woman; replacement level: ~2.1', distractorsPL:['Współczynnik urodzeń','Wsp. zgonów','Wsp. feminizacji'], distractorsEN:['Birth rate','Death rate','Feminization ratio']},
      {type:'flashcard', termPL:'Depopulacja', termEN:'Depopulation', defPL:'Systematyczny spadek liczby ludności danego obszaru; emigracja + ujemny PN', defEN:'Systematic decline in the population of an area; emigration + negative natural increase', distractorsPL:['Eksplozja demograficzna','Suburbanizacja','Urbanizacja'], distractorsEN:['Population explosion','Suburbanization','Urbanization']},
      {type:'calculation', questionPL:'Ludność 38 mln, urodzenia 305 tys., zgony 420 tys. Oblicz współczynnik przyrostu naturalnego (‰).', questionEN:'Population 38 mln, births 305k, deaths 420k. Calculate the natural increase rate (‰).', answer:-3.03, tolerance:0.1, unit:'‰', hintPL:'PN = (urodzenia − zgony) / ludność × 1000', hintEN:'NI rate = (births − deaths) / population × 1000'},
      {type:'calculation', questionPL:'Imigracja 50 tys., emigracja 85 tys. Oblicz saldo migracji.', questionEN:'Immigration 50k, emigration 85k. Calculate net migration.', answer:-35000, tolerance:0, unit:'', hintPL:'saldo = imigracja − emigracja', hintEN:'net migration = immigration − emigration'},
      {type:'flashcard', termPL:'Przejście demograficzne', termEN:'Demographic transition', defPL:'Model opisujący zmianę struktury urodzeń i zgonów wraz z rozwojem gospodarczym; 4–5 faz', defEN:'Model describing the change in birth and death patterns with economic development; 4–5 phases', distractorsPL:['Piramida wieku','Eksplozja demograficzna','Depopulacja'], distractorsEN:['Population pyramid','Population explosion','Depopulation']}
    ]
  },

  // ==========================================================================
  // SECTION: Gospodarka & Przemysł (Lessons 32–34)
  // ==========================================================================

  // --- LESSON 32 — Rolnictwo Polski i świata ---
  {
    id: 32,
    section: 'gospodarka',
    titlePL: 'Rolnictwo Polski i świata',
    titleEN: 'Agriculture in Poland and the World',
    exercises: [
      {type:'flashcard', termPL:'Rolnictwo intensywne', termEN:'Intensive agriculture', defPL:'Duże nakłady pracy/kapitału na ha; wysokie plony; Europa Zach., Japonia', defEN:'High labor/capital input per hectare; high yields; Western Europe, Japan', distractorsPL:['Rolnictwo ekstensywne','Rolnictwo żarowe','Monokultura'], distractorsEN:['Extensive agriculture','Slash-and-burn','Monoculture']},
      {type:'flashcard', termPL:'Rolnictwo ekstensywne', termEN:'Extensive agriculture', defPL:'Małe nakłady na dużym areale; niższe plony; stepy, prerie', defEN:'Low inputs on large area; lower yields; steppes, prairies', distractorsPL:['Rolnictwo intensywne','Rolnictwo plantacyjne','Pasterstwo'], distractorsEN:['Intensive agriculture','Plantation agriculture','Pastoralism']},
      {type:'flashcard', termPL:'Rolnictwo plantacyjne', termEN:'Plantation agriculture', defPL:'Wielkoobszarowe uprawy jednej rośliny na eksport; herbata, kawa, kauczuk; kraje tropikalne', defEN:'Large-scale single-crop farming for export; tea, coffee, rubber; tropical countries', distractorsPL:['Rolnictwo intensywne','Rolnictwo samozaopatrzeniowe','Monokultura'], distractorsEN:['Intensive agriculture','Subsistence farming','Monoculture']},
      {type:'matching', pairsPL:[{left:'Pszenica',right:'Umiarkowany, najważniejszy zboże, Chiny, Indie, USA'},{left:'Ryż',right:'Monsunowy/równikowy, Azja Pd-Wsch., uprawa na mokro'},{left:'Kukurydza',right:'Ciepły umiarkowany, USA, Chiny, Brazylia'},{left:'Bawełna',right:'Zwrotnikowy, Chiny, Indie, USA, Pakistan'},{left:'Kawa',right:'Tropikalny, Brazylia, Wietnam, Kolumbia'}], pairsEN:[{left:'Wheat',right:'Temperate, most important cereal, China, India, USA'},{left:'Rice',right:'Monsoon/equatorial, SE Asia, wet cultivation'},{left:'Maize',right:'Warm temperate, USA, China, Brazil'},{left:'Cotton',right:'Tropical, China, India, USA, Pakistan'},{left:'Coffee',right:'Tropical, Brazil, Vietnam, Colombia'}]},
      {type:'flashcard', termPL:'Uwarunkowania rolnictwa w Polsce', termEN:'Agriculture conditions in Poland', defPL:'Klimat umiarkowany przejściowy, gleby średnie (brunatne, bielicowe), rozdrobnione gospodarstwa', defEN:'Transitional temperate climate, medium soils (brown, podzols), fragmented farms', distractorsPL:['Klimat monsunowy','Czarnoziemy dominujące','Latyfundia'], distractorsEN:['Monsoon climate','Dominant chernozems','Latifundia']},
      {type:'map_click', questionPL:'Wskaż na mapie region najżyźniejszych gleb w Polsce (czarnoziemy — Wyżyna Lubelska).', questionEN:'Click Poland\'s most fertile soil region (chernozems — Lublin Upland).', mapId:'poland_agriculture', correctRegion:'czarnoziemy_lublin'},
      {type:'matching', pairsPL:[{left:'Żyto i ziemniaki',right:'Gleby słabe, Polska wschodnia i północna'},{left:'Pszenica i buraki cukrowe',right:'Gleby żyzne, Wielkopolska, Żuławy, Kujawy'},{left:'Owoce miękkie',right:'Polska środkowa (sandomierskie, grójecki)'},{left:'Hodowla bydła',right:'Podlasie, Wielkopolska'},{left:'Hodowla trzody chlewnej',right:'Wielkopolska, Kujawy'}], pairsEN:[{left:'Rye and potatoes',right:'Poor soils, eastern and northern Poland'},{left:'Wheat and sugar beets',right:'Fertile soils, Wielkopolska, Żuławy, Kujawy'},{left:'Soft fruits',right:'Central Poland (Sandomierz, Grójec area)'},{left:'Cattle farming',right:'Podlasie, Wielkopolska'},{left:'Pig farming',right:'Wielkopolska, Kujawy'}]},
      {type:'flashcard', termPL:'Monokultura', termEN:'Monoculture', defPL:'Uprawa jednej rośliny na dużym obszarze; wyczerpuje glebę, wymaga nawożenia', defEN:'Growing a single crop over a large area; depletes soil, requires fertilization', distractorsPL:['Płodozmian','Rolnictwo ekologiczne','Agroturystyka'], distractorsEN:['Crop rotation','Organic farming','Agritourism']},
      {type:'flashcard', termPL:'Rewolucja zielona', termEN:'Green Revolution', defPL:'Wprowadzenie wysokoplonnych odmian zbóż, nawozów i nawadniania w krajach rozwijających się (lata 60-70.)', defEN:'Introduction of high-yield crop varieties, fertilizers, and irrigation in developing countries (1960s-70s)', distractorsPL:['Rewolucja przemysłowa','Rewolucja neolityczna','Globalizacja'], distractorsEN:['Industrial revolution','Neolithic revolution','Globalization']}
    ]
  },

  // --- LESSON 33 — Przemysł i energetyka ---
  {
    id: 33,
    section: 'gospodarka',
    titlePL: 'Przemysł i energetyka',
    titleEN: 'Industry and Energy',
    exercises: [
      {type:'flashcard', termPL:'I rewolucja przemysłowa', termEN:'First Industrial Revolution', defPL:'XVIII wiek; maszyna parowa, mechanizacja, węgiel; Wielka Brytania', defEN:'18th century; steam engine, mechanization, coal; Great Britain', distractorsPL:['II rewolucja','III rewolucja','IV rewolucja'], distractorsEN:['2nd revolution','3rd revolution','4th revolution']},
      {type:'flashcard', termPL:'II rewolucja przemysłowa', termEN:'Second Industrial Revolution', defPL:'XIX wiek; elektryczność, produkcja masowa, ropa naftowa, stal', defEN:'19th century; electricity, mass production, petroleum, steel', distractorsPL:['I rewolucja','III rewolucja','IV rewolucja'], distractorsEN:['1st revolution','3rd revolution','4th revolution']},
      {type:'flashcard', termPL:'III rewolucja przemysłowa', termEN:'Third Industrial Revolution', defPL:'Lata 70. XX w.; automatyzacja, komputery, elektronika, telekomunikacja', defEN:'1970s; automation, computers, electronics, telecommunications', distractorsPL:['I rewolucja','II rewolucja','IV rewolucja'], distractorsEN:['1st revolution','2nd revolution','4th revolution']},
      {type:'flashcard', termPL:'IV rewolucja przemysłowa', termEN:'Fourth Industrial Revolution', defPL:'XXI w.; IoT, sztuczna inteligencja, inteligentne fabryki, druk 3D', defEN:'21st century; IoT, artificial intelligence, smart factories, 3D printing', distractorsPL:['I rewolucja','II rewolucja','III rewolucja'], distractorsEN:['1st revolution','2nd revolution','3rd revolution']},
      {type:'flashcard', termPL:'Dezindustrializacja', termEN:'Deindustrialization', defPL:'Spadek udziału przemysłu w gospodarce; normy ekologiczne, przenoszenie produkcji do KSR', defEN:'Declining share of industry in the economy; environmental regulations, relocating production to developing countries', distractorsPL:['Reindustrializacja','Industrializacja','Klaster'], distractorsEN:['Reindustrialization','Industrialization','Cluster']},
      {type:'flashcard', termPL:'Klaster', termEN:'Cluster', defPL:'Skupisko powiązanych firm i instytucji w jednym regionie; synergia, innowacje', defEN:'Concentration of related companies and institutions in one region; synergy, innovation', distractorsPL:['Specjalna Strefa Ekonomiczna','Dezindustrializacja','Outsourcing'], distractorsEN:['Special Economic Zone','Deindustrialization','Outsourcing']},
      {type:'flashcard', termPL:'Dolina Lotnicza', termEN:'Aviation Valley', defPL:'Klaster przemysłu lotniczego w woj. podkarpackim; Mielec, Rzeszów, Sędziszów', defEN:'Aviation industry cluster in Podkarpacie region; Mielec, Rzeszów, Sędziszów', distractorsPL:['LGOM','GOP','Klaster IT'], distractorsEN:['LGOM','Upper Silesian IR','IT cluster']},
      {type:'flashcard', termPL:'KGHM', termEN:'KGHM', defPL:'Miedź — LGOM (Lubin, Polkowice); jeden z największych producentów miedzi na świecie; eksport', defEN:'Copper — LGOM (Lubin, Polkowice); one of the world\'s largest copper producers; exports', distractorsPL:['PGE','PKN Orlen','JSW'], distractorsEN:['PGE','PKN Orlen','JSW']},
      {type:'matching', pairsPL:[{left:'I rewolucja',right:'XVIII w., maszyna parowa, węgiel'},{left:'II rewolucja',right:'XIX w., elektryczność, ropa, masowa produkcja'},{left:'III rewolucja',right:'Lata 70. XX w., komputery, automatyzacja'},{left:'IV rewolucja',right:'XXI w., IoT, AI, inteligentne fabryki'},{left:'Dezindustrializacja',right:'Spadek przemysłu, przenoszenie do KSR'}], pairsEN:[{left:'1st revolution',right:'18th c., steam engine, coal'},{left:'2nd revolution',right:'19th c., electricity, oil, mass production'},{left:'3rd revolution',right:'1970s, computers, automation'},{left:'4th revolution',right:'21st c., IoT, AI, smart factories'},{left:'Deindustrialization',right:'Industry decline, relocating to developing countries'}]},
      {type:'flashcard', termPL:'OZE', termEN:'Renewable Energy Sources (RES)', defPL:'Odnawialne Źródła Energii: wiatr, słońce, biomasa, woda, geotermia', defEN:'Renewable Energy Sources: wind, solar, biomass, water, geothermal', distractorsPL:['Paliwa kopalne','Energia jądrowa','Gaz łupkowy'], distractorsEN:['Fossil fuels','Nuclear energy','Shale gas']}
    ]
  },

  // --- LESSON 34 — Handel i globalizacja ---
  {
    id: 34,
    section: 'gospodarka',
    titlePL: 'Handel i globalizacja',
    titleEN: 'Trade and Globalization',
    exercises: [
      {type:'flashcard', termPL:'Globalizacja', termEN:'Globalization', defPL:'Proces integracji gospodarek, kultur i społeczeństw na skalę światową; przepływ kapitału, towarów, ludzi', defEN:'Process of worldwide economic, cultural, and social integration; flow of capital, goods, people', distractorsPL:['Regionalizacja','Autarkia','Protekcjonizm'], distractorsEN:['Regionalization','Autarky','Protectionism']},
      {type:'flashcard', termPL:'KTN (korporacja transnarodowa)', termEN:'TNC (transnational corporation)', defPL:'Firma działająca w wielu krajach; centrala w kraju macierzystym, filie za granicą', defEN:'Company operating in many countries; headquarters in home country, subsidiaries abroad', distractorsPL:['MŚP','SSE','Klaster'], distractorsEN:['SME','SEZ','Cluster']},
      {type:'flashcard', termPL:'PKB (Produkt Krajowy Brutto)', termEN:'GDP (Gross Domestic Product)', defPL:'Wartość wszystkich dóbr i usług wyprodukowanych w kraju w ciągu roku', defEN:'Value of all goods and services produced in a country during a year', distractorsPL:['PNB','HDI','Dochód narodowy'], distractorsEN:['GNP','HDI','National income']},
      {type:'flashcard', termPL:'HDI (Wskaźnik Rozwoju Społecznego)', termEN:'HDI (Human Development Index)', defPL:'Mierzy rozwój: zdrowie (długość życia), edukacja, zamożność (PKB per capita)', defEN:'Measures development: health (life expectancy), education, income (GDP per capita)', distractorsPL:['PKB','WNP','Wskaźnik Giniego'], distractorsEN:['GDP','GNP','Gini index']},
      {type:'matching', pairsPL:[{left:'UE',right:'Wspólny rynek, swobodny przepływ towarów/ludzi/kapitału'},{left:'WTO',right:'Światowa Organizacja Handlu, regulacja handlu'},{left:'MFW',right:'Międzynarodowy Fundusz Walutowy, stabilność finansowa'},{left:'Bank Światowy',right:'Pomoc rozwojowa, kredyty dla KSR'},{left:'NAFTA/USMCA',right:'Strefa wolnego handlu Am. Północnej'}], pairsEN:[{left:'EU',right:'Common market, free movement of goods/people/capital'},{left:'WTO',right:'World Trade Organization, trade regulation'},{left:'IMF',right:'International Monetary Fund, financial stability'},{left:'World Bank',right:'Development aid, loans for developing countries'},{left:'NAFTA/USMCA',right:'North American free trade zone'}]},
      {type:'flashcard', termPL:'Outsourcing', termEN:'Outsourcing', defPL:'Przenoszenie procesów biznesowych do zewnętrznych firm, często za granicę (offshoring)', defEN:'Transferring business processes to external companies, often abroad (offshoring)', distractorsPL:['Insourcing','Klaster','Franchise'], distractorsEN:['Insourcing','Cluster','Franchise']},
      {type:'flashcard', termPL:'SSE (Specjalna Strefa Ekonomiczna)', termEN:'SEZ (Special Economic Zone)', defPL:'Obszar z ulgami podatkowymi i preferencjami dla inwestorów; przyciąganie kapitału zagranicznego', defEN:'Area with tax incentives and investor preferences; attracting foreign capital', distractorsPL:['Klaster','KTN','Strefa wolnego handlu'], distractorsEN:['Cluster','TNC','Free trade zone']},
      {type:'matching', pairsPL:[{left:'Kraje wysoko rozwinięte',right:'Wysoki PKB per capita, HDI >0.8, usługi dominują'},{left:'Kraje średnio rozwinięte',right:'Rosnąca industrializacja, HDI 0.5–0.8'},{left:'Kraje słabo rozwinięte (LDC)',right:'Niski PKB, HDI <0.5, dominacja rolnictwa'},{left:'BRICS',right:'Brazylia, Rosja, Indie, Chiny, RPA — wschodzące potęgi'}], pairsEN:[{left:'Highly developed countries',right:'High GDP per capita, HDI >0.8, services dominate'},{left:'Medium developed countries',right:'Growing industrialization, HDI 0.5–0.8'},{left:'Least developed countries (LDC)',right:'Low GDP, HDI <0.5, agriculture dominates'},{left:'BRICS',right:'Brazil, Russia, India, China, South Africa — emerging powers'}]},
      {type:'flashcard', termPL:'Bilans handlowy', termEN:'Trade balance', defPL:'Różnica między wartością eksportu a importu; dodatni = nadwyżka, ujemny = deficyt', defEN:'Difference between exports and imports value; positive = surplus, negative = deficit', distractorsPL:['PKB','HDI','Saldo migracji'], distractorsEN:['GDP','HDI','Net migration']},
      {type:'flashcard', termPL:'Usługi jako III sektor', termEN:'Services as tertiary sector', defPL:'Handel, transport, finanse, turystyka, edukacja; dominuje w krajach rozwiniętych (>60% PKB)', defEN:'Trade, transport, finance, tourism, education; dominates in developed countries (>60% GDP)', distractorsPL:['Przemysł (II sektor)','Rolnictwo (I sektor)','Sektor high-tech'], distractorsEN:['Industry (secondary)','Agriculture (primary)','High-tech sector']}
    ]
  },

  // ==========================================================================
  // SECTION: Problemy środowiskowe (Lessons 35–36)
  // ==========================================================================

  // --- LESSON 35 — Zagrożenia przyrodnicze ---
  {
    id: 35,
    section: 'srodowisko',
    titlePL: 'Zagrożenia przyrodnicze',
    titleEN: 'Natural Hazards',
    exercises: [
      {type:'flashcard', termPL:'Powódź', termEN:'Flood', defPL:'Wezbranie wody przekraczające stany alarmowe; przyczyny: opady, roztopy, zatory lodowe', defEN:'Water level exceeding alarm thresholds; causes: rainfall, snowmelt, ice jams', distractorsPL:['Susza','Osuwisko','Huragan'], distractorsEN:['Drought','Landslide','Hurricane']},
      {type:'flashcard', termPL:'Susza', termEN:'Drought', defPL:'Długotrwały niedobór opadów; spadek poziomu wód, straty rolnicze', defEN:'Prolonged precipitation deficit; declining water levels, agricultural losses', distractorsPL:['Powódź','Erozja','Pożar'], distractorsEN:['Flood','Erosion','Wildfire']},
      {type:'flashcard', termPL:'Tsunami', termEN:'Tsunami', defPL:'Fala oceaniczna wywołana trzęsieniem dna, erupcją podmorską lub osuwiskiem; katastrofalne na wybrzeżach', defEN:'Ocean wave caused by seafloor quake, submarine eruption, or landslide; catastrophic on coasts', distractorsPL:['Sztorm','Pływy','Powódź'], distractorsEN:['Storm','Tides','Flood']},
      {type:'flashcard', termPL:'Trzęsienie ziemi', termEN:'Earthquake', defPL:'Gwałtowne drgania skorupy; strefy sejsmiczne wzdłuż granic płyt', defEN:'Sudden crustal vibrations; seismic zones along plate boundaries', distractorsPL:['Wulkanizm','Osuwisko','Powódź'], distractorsEN:['Volcanism','Landslide','Flood']},
      {type:'flashcard', termPL:'Cyklon tropikalny', termEN:'Tropical cyclone', defPL:'Potężny układ niżowy nad ciepłym oceanem; huragan (Atlantyk), tajfun (Pacyfik), cyklon (Ind.)', defEN:'Powerful low-pressure system over warm ocean; hurricane (Atlantic), typhoon (Pacific), cyclone (Indian)', distractorsPL:['Tornado','Monsun','Pasaty'], distractorsEN:['Tornado','Monsoon','Trade winds']},
      {type:'flashcard', termPL:'Osuwisko', termEN:'Landslide', defPL:'Grawitacyjne zsuwanie się mas skalnych lub ziemnych; nisza osuwiskowa, koluwium', defEN:'Gravitational sliding of rock or earth masses; landslide niche, colluvium', distractorsPL:['Powódź','Lawina','Erozja'], distractorsEN:['Flood','Avalanche','Erosion']},
      {type:'map_click', questionPL:'Wskaż na mapie Ognisty Pierścień Pacyfiku — główna strefa trzęsień i wulkanów.', questionEN:'Click the Pacific Ring of Fire — main zone of earthquakes and volcanoes.', mapId:'world_hazards', correctRegion:'pacific_ring'},
      {type:'map_click', questionPL:'Wskaż na mapie strefę monsunową Azji Południowej — region zagrożony powodziami.', questionEN:'Click the South Asian monsoon zone — region at risk of flooding.', mapId:'world_hazards', correctRegion:'south_asia_monsoon'},
      {type:'matching', pairsPL:[{left:'Powódź',right:'Wezbranie wody, opady, roztopy'},{left:'Susza',right:'Niedobór opadów, straty rolnicze'},{left:'Trzęsienie ziemi',right:'Drgania skorupy, strefy sejsmiczne'},{left:'Cyklon tropikalny',right:'Huragan/tajfun, ciepły ocean, silne wiatry'},{left:'Osuwisko',right:'Zsuwanie mas skalnych, grawitacja'}], pairsEN:[{left:'Flood',right:'Water surge, rainfall, snowmelt'},{left:'Drought',right:'Precipitation deficit, crop losses'},{left:'Earthquake',right:'Crustal vibrations, seismic zones'},{left:'Tropical cyclone',right:'Hurricane/typhoon, warm ocean, strong winds'},{left:'Landslide',right:'Sliding rock masses, gravity'}]},
      {type:'flashcard', termPL:'Lawina', termEN:'Avalanche', defPL:'Gwałtowne zsuwanie się mas śniegu ze stoku górskiego; zagrożenie w Tatrach, Alpach', defEN:'Sudden sliding of snow masses down a mountain slope; threat in Tatras, Alps', distractorsPL:['Osuwisko','Powódź','Erozja'], distractorsEN:['Landslide','Flood','Erosion']}
    ]
  },

  // --- LESSON 36 — Ochrona środowiska ---
  {
    id: 36,
    section: 'srodowisko',
    titlePL: 'Ochrona środowiska',
    titleEN: 'Environmental Protection',
    exercises: [
      {type:'flashcard', termPL:'Protokół montrealski (1987)', termEN:'Montreal Protocol (1987)', defPL:'Międzynarodowe porozumienie o ograniczeniu substancji niszczących warstwę ozonową (FCKW)', defEN:'International agreement to reduce ozone-depleting substances (CFCs)', distractorsPL:['Porozumienie paryskie','Protokół z Kioto','Ramsar'], distractorsEN:['Paris Agreement','Kyoto Protocol','Ramsar Convention']},
      {type:'flashcard', termPL:'Porozumienie paryskie (2015)', termEN:'Paris Agreement (2015)', defPL:'Cel: ograniczenie globalnego ocieplenia do 1,5–2°C powyżej poziomu przedindustrialnego; redukcja emisji CO₂', defEN:'Goal: limit global warming to 1.5–2°C above pre-industrial level; CO₂ emission reduction', distractorsPL:['Protokół montrealski','Protokół z Kioto','Szczyt w Rio'], distractorsEN:['Montreal Protocol','Kyoto Protocol','Rio Summit']},
      {type:'flashcard', termPL:'OZE (Odnawialne Źródła Energii)', termEN:'Renewable Energy Sources', defPL:'Wiatr, słońce, biomasa, energia wodna, geotermia; alternatywa dla paliw kopalnych', defEN:'Wind, solar, biomass, hydropower, geothermal; alternative to fossil fuels', distractorsPL:['Paliwa kopalne','Energia jądrowa','Gaz łupkowy'], distractorsEN:['Fossil fuels','Nuclear energy','Shale gas']},
      {type:'flashcard', termPL:'Efekt cieplarniany wzmocniony', termEN:'Enhanced greenhouse effect', defPL:'Wzrost stężenia gazów cieplarnianych (CO₂, CH₄, N₂O) przez działalność człowieka → globalne ocieplenie', defEN:'Rising greenhouse gas concentrations (CO₂, CH₄, N₂O) from human activity → global warming', distractorsPL:['Efekt cieplarniany naturalny','Dziura ozonowa','Smog'], distractorsEN:['Natural greenhouse effect','Ozone hole','Smog']},
      {type:'flashcard', termPL:'Dziura ozonowa', termEN:'Ozone hole', defPL:'Spadek stężenia ozonu w stratosferze, gł. nad Antarktydą; UV-B dociera do powierzchni', defEN:'Decrease in ozone concentration in the stratosphere, mainly over Antarctica; UV-B reaches the surface', distractorsPL:['Efekt cieplarniany','Smog','Kwaśne deszcze'], distractorsEN:['Greenhouse effect','Smog','Acid rain']},
      {type:'flashcard', termPL:'Kwaśne deszcze', termEN:'Acid rain', defPL:'Opady o pH < 5,6; SO₂ i NOₓ z spalania paliw → niszczenie lasów, zakwaszanie jezior', defEN:'Precipitation with pH < 5.6; SO₂ and NOₓ from fuel combustion → forest damage, lake acidification', distractorsPL:['Smog','Eutrofizacja','Efekt cieplarniany'], distractorsEN:['Smog','Eutrophication','Greenhouse effect']},
      {type:'matching', pairsPL:[{left:'Protokół montrealski',right:'1987, ochrona warstwy ozonowej, zakaz FCKW'},{left:'Protokół z Kioto',right:'1997, redukcja emisji gazów cieplarnianych'},{left:'Porozumienie paryskie',right:'2015, limit ocieplenia do 1,5–2°C'},{left:'Konwencja Ramsar',right:'Ochrona obszarów wodno-błotnych'},{left:'CITES',right:'Kontrola handlu zagrożonymi gatunkami'}], pairsEN:[{left:'Montreal Protocol',right:'1987, ozone layer protection, CFC ban'},{left:'Kyoto Protocol',right:'1997, greenhouse gas emission reduction'},{left:'Paris Agreement',right:'2015, limit warming to 1.5–2°C'},{left:'Ramsar Convention',right:'Protection of wetlands'},{left:'CITES',right:'Control of trade in endangered species'}]},
      {type:'flashcard', termPL:'Park narodowy', termEN:'National park', defPL:'Najwyższa forma ochrony przyrody w PL; 23 parki; ochrona ścisła i częściowa', defEN:'Highest form of nature protection in Poland; 23 parks; strict and partial protection', distractorsPL:['Park krajobrazowy','Rezerwat przyrody','Natura 2000'], distractorsEN:['Landscape park','Nature reserve','Natura 2000']},
      {type:'flashcard', termPL:'Zrównoważony rozwój', termEN:'Sustainable development', defPL:'Rozwój zaspokajający potrzeby obecnych pokoleń bez ograniczania możliwości przyszłych', defEN:'Development meeting present needs without compromising the ability of future generations', distractorsPL:['Globalizacja','Industrializacja','Dezindustrializacja'], distractorsEN:['Globalization','Industrialization','Deindustrialization']},
      {type:'matching', pairsPL:[{left:'Energia wiatrowa',right:'Turbiny, farmy wiatrowe, morska i lądowa'},{left:'Energia słoneczna',right:'Panele fotowoltaiczne, kolektory słoneczne'},{left:'Biomasa',right:'Drewno, odpady organiczne, biogaz'},{left:'Energia wodna',right:'Elektrownie wodne, zapory, MEW'},{left:'Geotermia',right:'Ciepło z wnętrza Ziemi, uzdrowiska'}], pairsEN:[{left:'Wind energy',right:'Turbines, wind farms, offshore and onshore'},{left:'Solar energy',right:'Photovoltaic panels, solar collectors'},{left:'Biomass',right:'Wood, organic waste, biogas'},{left:'Hydropower',right:'Hydroelectric plants, dams, small HPP'},{left:'Geothermal',right:'Heat from Earth\'s interior, spas'}]},
      {type:'flashcard', termPL:'Ślad węglowy', termEN:'Carbon footprint', defPL:'Całkowita emisja gazów cieplarnianych (w ekwiwalencie CO₂) związana z osobą, produktem lub firmą', defEN:'Total greenhouse gas emissions (in CO₂ equivalent) associated with a person, product, or company', distractorsPL:['Ślad ekologiczny','Ślad wodny','Emisja'], distractorsEN:['Ecological footprint','Water footprint','Emission']}
    ]
  }
];
