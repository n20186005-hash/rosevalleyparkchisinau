import type { Topic } from './types';

export const accessTopics: Topic[] = [
  {
    slug: 'map-entrances',
    group: 'access',
    path: { en: 'map-entrances', ro: 'harta-si-intrari' },
    metaTitle: {
      en: 'Rose Valley Park Map & Entrances — Chișinău',
      ro: 'Harta și intrările Parcului Valea Trandafirilor — Chișinău',
    },
    metaDescription: {
      en: 'Find the entrances, lake, musical fountain and playground on a simple map of Rose Valley Park in Chișinău, with the closest entry for each area.',
      ro: 'Găsește intrările, lacul, havuzul muzical și locul de joacă pe o hartă simplă a Parcului Valea Trandafirilor din Chișinău, cu cel mai apropiat acces pentru fiecare zonă.',
    },
    image: '/images/rose-valley-park-2.jpg',
    content: {
      en: {
        title: 'Rose Valley Park Map & Main Entrances',
        subtitle: 'Where the lake, fountain and playground sit, and how to reach each one',
        lead: 'Rose Valley Park is a long, narrow green space in the Botanica district, built around an artificial lake. Most visitors enter from Bulevardul Decebal on the south-west side or from Strada Valea Trandafirilor on the north-east side.',
        sections: [
          { heading: 'The lake and its shoreline', body: 'The lake sits in the centre of the park and is the easiest landmark to navigate by. A walking path rings the water, and most benches, the fountain and the playground are within a short walk of it.' },
          { heading: 'Decebal entrance (south-west)', body: 'The entrance from Bulevardul Decebal is the most used: it is closest to the musical fountain, the main alleys, and the bus and trolleybus stops on Decebal. Choose this entry if you arrive by public transport.' },
          { heading: 'Valea Trandafirilor entrance (north-east)', body: 'From Strada Valea Trandafirilor you reach the quieter, leafy end of the park, near several restaurants including Mi Piace. This side is good for a calm walk or a meal before or after your visit.' },
        ],
        faq: [
          { q: 'Where is the main entrance to Rose Valley Park?', a: 'There is no single "main" gate. The most practical entry is from Bulevardul Decebal, near the musical fountain and the public transport stops.' },
          { q: 'Is the park one straight path or a loop?', a: 'It is an elongated park around a lake. A loop path follows the shoreline and connects the two main entrances, so you can walk in a circle and exit where you started.' },
          { q: 'How do I find the musical fountain?', a: 'Enter from Bulevardul Decebal; the musical fountain is a short walk inside that entrance, beside the central lake.' },
        ],
        updated: 'October 2026',
      },
      ro: {
        title: 'Harta și intrările principale ale Parcului Valea Trandafirilor',
        subtitle: 'Unde se află lacul, havuzul și locul de joacă și cum ajungi la fiecare',
        lead: 'Parcul Valea Trandafirilor este un spațiu verde lung și îngust în sectorul Botanica, construit în jurul unui lac artificial. Cei mai mulți vizitatori intră de pe bulevardul Decebal, în partea sud-vestică, sau de pe strada Valea Trandafirilor, în partea nord-estică.',
        sections: [
          { heading: 'Lacul și malul său', body: 'Lacul se află în centrul parcului și este cel mai ușor punct de orientare. O alee pietonală înconjoară apa, iar majoritatea băncilor, havuzul și locul de joacă sunt la scurtă distanță de el.' },
          { heading: 'Intrarea Decebal (sud-vest)', body: 'Intrarea de pe bulevardul Decebal este cea mai folosită: este cea mai apropiată de havuzul muzical, de aleile principale și de stațiile de autobuz și troleibuz de pe Decebal. Alege această intrare dacă vii cu transportul public.' },
          { heading: 'Intrarea Valea Trandafirilor (nord-est)', body: 'De pe strada Valea Trandafirilor ajungi în partea liniștită și umbroasă a parcului, în apropierea mai multor restaurante, inclusiv Mi Piace. Această zonă e bună pentru o plimbare calmă sau o masă înainte ori după vizită.' },
        ],
        faq: [
          { q: 'Unde este intrarea principală în Parcul Valea Trandafirilor?', a: 'Nu există o singură poartă "principală". Intrarea cea mai practică este de pe bulevardul Decebal, lângă havuzul muzical și stațiile de transport public.' },
          { q: 'Parcul este o alee dreaptă sau un circuit?', a: 'Este un parc alungit în jurul unui lac. O alee în formă de circuit urmează malul și leagă cele două intrări principale, așa că poți face un cerc și ieși de unde ai intrat.' },
          { q: 'Cum găsesc havuzul muzical?', a: 'Intră de pe bulevardul Decebal; havuzul muzical este la scurtă distanță în interiorul acelei intrări, lângă lacul central.' },
        ],
        updated: 'Octombrie 2026',
      },
    },
  },
  {
    slug: 'from-city-centre',
    group: 'access',
    path: { en: 'from-city-centre', ro: 'din-centrul-chisinaului' },
    metaTitle: {
      en: 'How to Get to Rose Valley Park from Chișinău Centre',
      ro: 'Cum ajungi la Parcul Valea Trandafirilor din centrul Chișinăului',
    },
    metaDescription: {
      en: 'Practical directions from central Chișinău to Rose Valley Park by bus, trolleybus, taxi and on foot, with the best entrance to use.',
      ro: 'Indicații practice din centrul Chișinăului către Parcul Valea Trandafirilor cu autobuzul, troleibuzul, taxiul și pe jos, cu cea mai bună intrare de folosit.',
    },
    image: '/images/rose-valley-park-18.jpg',
    content: {
      en: {
        title: 'Getting to Rose Valley Park from the City Centre',
        subtitle: 'Bus, trolleybus, taxi and walking options',
        lead: 'Rose Valley Park lies in the Botanica district, a few kilometres south of the historic centre. It is quick to reach by public transport, taxi or rideshare; walking the whole way is possible but long.',
        sections: [
          { heading: 'By bus or trolleybus', body: 'Several trolleybus and bus lines run along Bulevardul Decebal, which borders the park’s south-west side. Ask for the stop nearest the Decebal entrance and walk in from there. Check current line numbers and times with local transit before you travel.' },
          { heading: 'By taxi or rideshare', body: 'A taxi or rideshare from the centre to the Decebal entrance is short and inexpensive by local standards. Show the driver "Parcul Valea Trandafirilor, Bulevardul Decebal" to avoid confusion with other parks.' },
          { heading: 'Walking', body: 'On foot the trip is roughly a half-hour to forty-minute walk from the central squares, mostly along busy boulevards. Most visitors prefer transport for at least part of the way.' },
        ],
        faq: [
          { q: 'How far is Rose Valley Park from the centre of Chișinău?', a: 'It is a few kilometres south, in Botanica. By bus or trolleybus it is a short ride; on foot it is closer to forty minutes.' },
          { q: 'Which entrance should I aim for from the centre?', a: 'The Decebal entrance is the easiest to reach by public transport and has the most stops nearby.' },
          { q: 'Is there a direct trolleybus?', a: 'Trolleybuses run along Bulevardul Decebal, but line numbers and routes change. Confirm the current option with local transit or a maps app on the day of travel.' },
        ],
        updated: 'October 2026',
      },
      ro: {
        title: 'Cum ajungi la Parcul Valea Trandafirilor din centrul Chișinăului',
        subtitle: 'Opțiuni cu autobuzul, troleibuzul, taxiul și pe jos',
        lead: 'Parcul Valea Trandafirilor se află în sectorul Botanica, la câțiva kilometri sud de centrul istoric. Este ușor de ajuns cu transportul public, taxiul sau aplicația de ride-sharing; drumul pe jos este posibil, dar lung.',
        sections: [
          { heading: 'Cu autobuzul sau troleibuzul', body: 'Mai multe linii de troleibuz și autobuz circulă pe bulevardul Decebal, care mărginește partea sud-vestică a parcului. Cere stația cea mai apropiată de intrarea Decebal și mergi de acolo. Verifică numerele și orele curente cu transportul local înainte de plecare.' },
          { heading: 'Cu taxiul sau ride-sharing', body: 'Un taxi sau o cursă de ride-sharing din centru până la intrarea Decebal este scurtă și ieftină după standardele locale. Arată șoferului "Parcul Valea Trandafirilor, Bulevardul Decebal" pentru a evita confuzia cu alte parcuri.' },
          { heading: 'Pe jos', body: 'Pe jos drumul este de aproximativ o jumătate de oră până la patruzeci de minute de la piețele centrale, în mare parte pe bulevarde aglomerate. Cei mai mulți vizitatori preferă transportul măcar pe o parte din drum.' },
        ],
        faq: [
          { q: 'Cât de departe este Parcul Valea Trandafirilor de centrul Chișinăului?', a: 'Este la câțiva kilometri sud, în Botanica. Cu autobuzul sau troleibuzul e o cursă scurtă; pe jos e mai aproape de patruzeci de minute.' },
          { q: 'La ce intrare trebuie să ajung din centru?', a: 'Intrarea Decebal este cea mai ușor de ajuns cu transportul public și are cele mai multe stații în apropiere.' },
          { q: 'Există un troleibuz direct?', a: 'Troleibuzele circulă pe bulevardul Decebal, dar numerele și traseele se schimbă. Confirmă opțiunea curentă cu transportul local sau o aplicație de hărți în ziua călătoriei.' },
        ],
        updated: 'Octombrie 2026',
      },
    },
  },
  {
    slug: 'from-airport',
    group: 'access',
    path: { en: 'from-airport', ro: 'de-la-aeroport' },
    metaTitle: {
      en: 'Chișinău Airport to Rose Valley Park — Transport Guide',
      ro: 'De la Aeroportul Chișinău la Parcul Valea Trandafirilor — Ghid de transport',
    },
    metaDescription: {
      en: 'How to travel from Chișinău International Airport to Rose Valley Park: taxi, rideshare, bus and the easiest route for travellers with luggage.',
      ro: 'Cum călătorești de la Aeroportul Internațional Chișinău la Parcul Valea Trandafirilor: taxi, ride-sharing, autobuz și cel mai ușor traseu pentru călătorii cu bagaje.',
    },
    image: '/images/rose-valley-park-1.jpg',
    content: {
      en: {
        title: 'From Chișinău Airport to Rose Valley Park',
        subtitle: 'Arriving by plane and heading to the park',
        lead: 'Chișinău International Airport (RMO) is south-east of the city. From there, Rose Valley Park is best reached by taxi or rideshare, with public buses as a cheaper alternative if you travel light.',
        sections: [
          { heading: 'Taxi or rideshare (recommended)', body: 'A taxi or rideshare from the airport to the Decebal entrance takes roughly 25–40 minutes depending on traffic. Agree on the price or use a metered/app ride, and give the driver "Parcul Valea Trandafirilor, Bulevardul Decebal".' },
          { heading: 'Public transport', body: 'Buses and minibuses connect the airport area with the city; from there you change to a trolleybus or bus along Bulevardul Decebal. This is cheaper but slower and awkward with luggage.' },
          { heading: 'Luggage and timing', body: 'If you arrive with suitcases, a direct ride is far easier than two changes. Keep some cash or a local payment app ready, and allow extra time during morning and evening peaks.' },
        ],
        faq: [
          { q: 'How long is the drive from the airport to the park?', a: 'About 25–40 minutes by taxi depending on traffic and the exact entrance.' },
          { q: 'Can I take a bus directly from the airport?', a: 'There is no direct bus to the park entrance; you change in the city. Most travellers with luggage prefer a taxi or rideshare.' },
          { q: 'Where should the driver drop me?', a: 'Ask for the Decebal entrance of Parcul Valea Trandafirilor; it is the side with the musical fountain and the transport stops.' },
        ],
        updated: 'October 2026',
      },
      ro: {
        title: 'De la Aeroportul Chișinău la Parcul Valea Trandafirilor',
        subtitle: 'Ajungi cu avionul și vrei la parc',
        lead: 'Aeroportul Internațional Chișinău (RMO) se află în sud-estul orașului. De acolo, Parcul Valea Trandafirilor se ajunge cel mai bine cu taxiul sau ride-sharing, autobuzele fiind o alternativă mai ieftină dacă călătorești ușor.',
        sections: [
          { heading: 'Taxi sau ride-sharing (recomandat)', body: 'Un taxi sau o cursă de ride-sharing de la aeroport la intrarea Decebal durează circa 25–40 de minute, în funcție de trafic. Stabilește prețul sau folosește o cursă cu apometru/aplicație și dă șoferului "Parcul Valea Trandafirilor, Bulevardul Decebal".' },
          { heading: 'Transport public', body: 'Autobuzele și microbuzele leagă zona aeroportului de oraș; de acolo schimbi în troleibuz sau autobuz pe bulevardul Decebal. Este mai ieftin, dar mai lent și incomod cu bagaje.' },
          { heading: 'Bagaje și timp', body: 'Dacă ajungi cu valize, o cursă directă este mult mai ușoară decât două schimbări. Păstrează bani cash sau o aplicație locală de plată și lasă timp suplimentar la orele de vârf.' },
        ],
        faq: [
          { q: 'Cât durează drumul cu mașina de la aeroport la parc?', a: 'Aproximativ 25–40 de minute cu taxiul, în funcție de trafic și de intrarea exactă.' },
          { q: 'Pot lua un autobuz direct de la aeroport?', a: 'Nu există autobuz direct până la intrarea parcului; schimbi în oraș. Cei mai mulți călători cu bagaje preferă taxiul sau ride-sharing.' },
          { q: 'Unde ar trebui să mă lase șoferul?', a: 'Cere intrarea Decebal a Parcului Valea Trandafirilor; este partea cu havuzul muzical și stațiile de transport.' },
        ],
        updated: 'Octombrie 2026',
      },
    },
  },
  {
    slug: 'parking',
    group: 'access',
    path: { en: 'parking', ro: 'parcare' },
    metaTitle: {
      en: 'Parking at Rose Valley Park — Where to Leave the Car',
      ro: 'Parcare la Parcul Valea Trandafirilor — Unde lași mașina',
    },
    metaDescription: {
      en: 'Street parking near Rose Valley Park in Chișinău, which entrances have space, and what to check before you drive.',
      ro: 'Parcare pe stradă lângă Parcul Valea Trandafirilor din Chișinău, ce intrări au spațiu și ce să verifici înainte să pleci cu mașina.',
    },
    image: '/images/rose-valley-park-14.jpg',
    content: {
      en: {
        title: 'Parking Near Rose Valley Park',
        subtitle: 'Street parking, entrances and practical tips',
        lead: 'There is no large dedicated park-and-ride car park at Rose Valley Park. Most visitors who drive use street parking along Bulevardul Decebal and Strada Valea Trandafirilor, which fills up on warm weekends.',
        sections: [
          { heading: 'Street parking on Decebal', body: 'The south-west side, by the Decebal entrance and the fountain, has the most on-street parking and is closest to the restaurants and transport. Arrive earlier on sunny weekends to find a spot.' },
          { heading: 'Street parking on Valea Trandafirilor', body: 'The north-east side has quieter residential street parking and is handy if you plan to eat at Mi Piace or another nearby restaurant.' },
          { heading: 'What to check', body: 'Parking rules and payment on Chișinău streets change; look for signs and any meter or app requirement before leaving the car, and never block gateways or driveways.' },
        ],
        faq: [
          { q: 'Is there a car park inside the park?', a: 'No large dedicated car park exists inside the park. Visitors use on-street parking on the surrounding streets.' },
          { q: 'Which entrance is best for drivers?', a: 'The Decebal entrance has the most street parking and is closest to the fountain and restaurants.' },
          { q: 'Do I have to pay to park?', a: 'Some Chișinău streets require payment and others are free; rules change, so check the signs on the day of your visit.' },
        ],
        updated: 'October 2026',
      },
      ro: {
        title: 'Parcare lângă Parcul Valea Trandafirilor',
        subtitle: 'Parcare pe stradă, intrări și sfaturi practice',
        lead: 'Nu există o parcare mare dedicată în Parcul Valea Trandafirilor. Cei mai mulți vizitatori care vin cu mașina folosesc parcarea pe stradă de pe bulevardul Decebal și strada Valea Trandafirilor, care se umple în weekend-urile călduroase.',
        sections: [
          { heading: 'Parcare pe stradă pe Decebal', body: 'Partea sud-vestică, la intrarea Decebal și havuz, are cea mai multă parcare pe stradă și este cea mai apropiată de restaurante și transport. Vino mai devreme în weekend-urile însorite pentru a găsi loc.' },
          { heading: 'Parcare pe stradă pe Valea Trandafirilor', body: 'Partea nord-estică are parcare rezidențială mai liniștită și este utilă dacă vrei să mănânci la Mi Piace sau un alt restaurant din apropiere.' },
          { heading: 'Ce să verifici', body: 'Regulile și plata parcării pe străzile din Chișinău se schimbă; caută indicatoarele și orice cerință de parcometru sau aplicație înainte să lași mașina și nu bloca niciodată porțile sau aleile.' },
        ],
        faq: [
          { q: 'Există o parcare în interiorul parcului?', a: 'Nu există o parcare mare dedicată în parc. Vizitatorii folosesc parcarea pe stradă din jurul parcului.' },
          { q: 'Ce intrare este cea mai bună pentru șoferi?', a: 'Intrarea Decebal are cea mai multă parcare pe stradă și este cea mai apropiată de havuz și restaurante.' },
          { q: 'Trebuie să plătesc parcarea?', a: 'Unele străzi din Chișinău cer plată, altele sunt gratuite; regulile se schimbă, așa că verifică indicatoarele în ziua vizitei.' },
        ],
        updated: 'Octombrie 2026',
      },
    },
  },
  {
    slug: 'hours-fees',
    group: 'access',
    path: { en: 'hours-fees', ro: 'program-si-tarife' },
    metaTitle: {
      en: 'Rose Valley Park Opening Hours & Fees — Free Entry',
      ro: 'Programul și tarifele Parcului Valea Trandafirilor — Intrarea gratuită',
    },
    metaDescription: {
      en: 'Rose Valley Park is open 24 hours and free to enter. Read what is free and what costs money, including the amusement rides.',
      ro: 'Parcul Valea Trandafirilor este deschis non-stop și intrarea este gratuită. Află ce este gratuit și ce costă, inclusiv călătoriile din parc.',
    },
    image: '/images/rose-valley-park-3.jpg',
    content: {
      en: {
        title: 'Opening Hours & Fees',
        subtitle: 'The park is free — the rides are not',
        lead: 'Rose Valley Park is a public park and is open around the clock with free entry. You pay only for optional attractions such as the amusement rides and the Ferris wheel.',
        sections: [
          { heading: 'Park access', body: 'The grounds, paths, lake shore and benches are open 24 hours and free. Early mornings and evenings are popular with walkers and runners.' },
          { heading: 'Paid attractions', body: 'The amusement area and the Ferris wheel (roata panoramică) are run by operators and charge per ride. Prices and opening times for these change through the season, so check on site.' },
          { heading: 'How to avoid surprises', body: 'Plan the free parts of your visit as fixed, and treat ride prices and times as "verify on the day". Bring cash for small operators, as cards are not always accepted.' },
        ],
        faq: [
          { q: 'Is Rose Valley Park free?', a: 'Yes. Entry to the park and the grounds is free and open 24 hours. You pay only for optional rides.' },
          { q: 'What are the opening hours?', a: 'The park itself is accessible around the clock. Individual attractions like the Ferris wheel keep their own seasonal hours.' },
          { q: 'How much are the rides?', a: 'Ride prices are set by the operators and change; check the posted price at each attraction on the day of your visit.' },
        ],
        updated: 'October 2026',
      },
      ro: {
        title: 'Programul și tarifele Parcului Valea Trandafirilor',
        subtitle: 'Parcul este gratuit — călătoriile nu',
        lead: 'Parcul Valea Trandafirilor este un parc public, deschis non-stop, cu intrare gratuită. Plătești doar pentru atracții opționale, cum ar fi călătoriile din parc și roata panoramică.',
        sections: [
          { heading: 'Accesul în parc', body: 'Aleile, malul lacului și băncile sunt deschise non-stop și gratuite. Diminețile devreme și serile sunt populare printre cei care se plimbă sau aleargă.' },
          { heading: 'Atracții cu plată', body: 'Zona de distracții și roata panoramică sunt operate de către administratori și se taxează per călătorie. Prețurile și programul se schimbă pe parcursul sezonului, așa că verifică pe loc.' },
          { heading: 'Cum eviți surprizele', body: 'Planifică ca fixe părțile gratuite ale vizitei și tratează prețurile și orele călătoriilor ca "de verificat în ziua respectivă". Ia cash pentru operatorii mici, căci cardul nu e mereu acceptat.' },
        ],
        faq: [
          { q: 'Parcul Valea Trandafirilor este gratuit?', a: 'Da. Intrarea în parc și în incintă este gratuită și non-stop. Plătești doar pentru călătoriile opționale.' },
          { q: 'Care este programul de vizitare?', a: 'Parcul însuși este accesibil non-stop. Atracțiile individuale, cum e roata panoramică, au propriul program sezonier.' },
          { q: 'Cât costă călătoriile?', a: 'Prețurile călătoriilor sunt stabilite de operatori și se schimbă; verifică prețul afișat la fiecare atracție în ziua vizitei.' },
        ],
        updated: 'Octombrie 2026',
      },
    },
  },
  {
    slug: 'visitor-facilities',
    group: 'access',
    path: { en: 'visitor-facilities', ro: 'facilitati-vizitatori' },
    metaTitle: {
      en: 'Toilets & Visitor Facilities at Rose Valley Park',
      ro: 'Toalete și facilități pentru vizitatori în Parcul Valea Trandafirilor',
    },
    metaDescription: {
      en: 'What facilities exist in Rose Valley Park — benches, paths, refreshments and where to find toilets nearby.',
      ro: 'Ce facilități există în Parcul Valea Trandafirilor — bănci, alei, răcoritoare și unde găsești toalete în apropiere.',
    },
    image: '/images/rose-valley-park-6.jpg',
    content: {
      en: {
        title: 'Visitor Facilities in the Park',
        subtitle: 'What to expect on site',
        lead: 'Rose Valley Park is a classic city park: paved alleys, many benches, green lawns and a lake. Purpose-built facilities are limited, so plan around the restaurants and the mall just outside.',
        sections: [
          { heading: 'Seating and shade', body: 'Benches line the main paths and the lake shore, and there is plenty of grass for picnics. Trees give good shade in summer but less in winter.' },
          { heading: 'Toilets', body: 'Public toilets inside the park are limited and not always open. The reliable option is the cafes and restaurants around the Decebal entrance and Shopping MallDova, a short walk away.' },
          { heading: 'Food and drink', body: 'There are snack kiosks at busy times, but the steadiest places to buy food and use a toilet are the restaurants along Valea Trandafirilor and the food court at MallDova.' },
        ],
        faq: [
          { q: 'Are there public toilets in the park?', a: 'They are limited and not always open. Most visitors use the cafes, restaurants and MallDova near the entrances.' },
          { q: 'Where can I sit and rest?', a: 'Benches run along the main alleys and lake shore, and there is open lawn for picnics.' },
          { q: 'Is there drinking water?', a: 'Bring your own bottle; on-site fountains are not reliable, so buy water from a kiosk or café if needed.' },
        ],
        updated: 'October 2026',
      },
      ro: {
        title: 'Facilități pentru vizitatori în parc',
        subtitle: 'La ce să te aștepți pe loc',
        lead: 'Parcul Valea Trandafirilor este un parc clasic de oraș: alei pavate, multe bănci, gazon verde și un lac. Facilitățile special construite sunt limitate, așa că organizează-te în jurul restaurantelor și mall-ului de la margine.',
        sections: [
          { heading: 'Locuri de stat și umbră', body: 'Băncile mărginesc aleile principale și malul lacului, iar iarba e suficientă pentru picnic. Copacii dau umbră bună vara, mai puțin iarna.' },
          { heading: 'Toalete', body: 'Toaletele publice din parc sunt limitate și nu sunt mereu deschise. Opțiunea sigură sunt cafenelele și restaurantele de lângă intrarea Decebal și Shopping MallDova, la scurtă distanță.' },
          { heading: 'Mâncare și băutură', body: 'Există chioșcuri cu gustări în perioadele aglomerate, dar locurile sigure unde cumperi mâncare și folosești o toaletă sunt restaurantele de pe Valea Trandafirilor și food court-ul de la MallDova.' },
        ],
        faq: [
          { q: 'Există toalete publice în parc?', a: 'Sunt limitate și nu sunt mereu deschise. Cei mai mulți vizitatori folosesc cafenelele, restaurantele și MallDova de lângă intrări.' },
          { q: 'Unde pot sta și mă odihni?', a: 'Băncile merg de-a lungul aleilor principale și al malului lacului, iar gazonul e deschis pentru picnic.' },
          { q: 'Există apă de băut?', a: 'Ia-ți propria sticlă; fântânile din parc nu sunt de încredere, așa că cumpără apă de la un chioșc sau o cafenea dacă ai nevoie.' },
        ],
        updated: 'Octombrie 2026',
      },
    },
  },
  {
    slug: 'accessibility',
    group: 'access',
    path: { en: 'accessibility', ro: 'accesibilitate' },
    metaTitle: {
      en: 'Wheelchair & Stroller Access at Rose Valley Park',
      ro: 'Accesibilitate pentru scaun rulant și cărucior în Parcul Valea Trandafirilor',
    },
    metaDescription: {
      en: 'Which paths are paved and step-free at Rose Valley Park, and which entrance is easiest for wheelchairs and strollers.',
      ro: 'Care alei sunt pavate și fără trepte în Parcul Valea Trandafirilor și ce intrare este cea mai ușoară pentru scaune cu rotile și cărucioare.',
    },
    image: '/images/rose-valley-park-9.jpg',
    content: {
      en: {
        title: 'Accessibility in Rose Valley Park',
        subtitle: 'For wheelchairs, strollers and limited mobility',
        lead: 'The main alleys of Rose Valley Park are paved and gently graded, which makes much of the park usable for wheelchairs and strollers. Some side paths are rougher and slope toward the lake.',
        sections: [
          { heading: 'Best entrance', body: 'The Decebal entrance meets the pavement at street level, so it is the easiest starting point for wheelchairs and strollers. From there the central loop is mostly smooth.' },
          { heading: 'Surfaces', body: 'The ring path around the lake is the smoothest and most even. Side trails into the grass or down to the water can be uneven, so keep to the main loop if mobility is limited.' },
          { heading: 'Practical tips', body: 'Visit in dry weather, when paved paths are easiest. Bring a companion for the steeper grade near the lake, and use the restaurants or MallDova for accessible toilets.' },
        ],
        faq: [
          { q: 'Is Rose Valley Park wheelchair accessible?', a: 'The main paved alleys and the lake loop are accessible. Some side paths are rougher, so stay on the central loop.' },
          { q: 'Which entrance is best for a stroller?', a: 'The Decebal entrance is at street level and leads onto smooth paths, making it the easiest choice.' },
          { q: 'Are there accessible toilets?', a: 'Reliable accessible toilets are at the entrances’ restaurants and at Shopping MallDova rather than inside the park.' },
        ],
        updated: 'October 2026',
      },
      ro: {
        title: 'Accesibilitate în Parcul Valea Trandafirilor',
        subtitle: 'Pentru scaune cu rotile, cărucioare și mobilitate redusă',
        lead: 'Aleile principale ale Parcului Valea Trandafirilor sunt pavate și ușor înclinate, ceea ce face ca o mare parte din parc să fie utilisabilă pentru scaune cu rotile și cărucioare. Unele alei laterale sunt mai neregulate și coboară spre lac.',
        sections: [
          { heading: 'Cea mai bună intrare', body: 'Intrarea Decebal întâlnește trotuarul la nivelul străzii, așa că este cel mai ușor punct de pornire pentru scaune cu rotile și cărucioare. De acolo circuitul central este în mare parte neted.' },
          { heading: 'Suprafețele', body: 'Aleea în formă de inel din jurul lacului este cea mai netedă și mai uniformă. Potecile laterale spre gazon sau spre apă pot fi neregulate, așa că rămâi pe circuitul principal dacă mobilitatea este limitată.' },
          { heading: 'Sfaturi practice', body: 'Vizitează pe vreme uscată, când aleile pavate sunt cele mai ușoare. Ia un companion pentru panta mai abruptă de lângă lac și folosește restaurantele sau MallDova pentru toalete accesibile.' },
        ],
        faq: [
          { q: 'Parcul Valea Trandafirilor este accesibil cu scaunul cu rotile?', a: 'Aleile principale pavate și circuitul lacului sunt accesibile. Unele alei laterale sunt mai neregulate, așa că rămâi pe circuitul central.' },
          { q: 'Ce intrare este cea mai bună pentru cărucior?', a: 'Intrarea Decebal este la nivelul străzii și duce spre alei netede, fiind cea mai ușoară alegere.' },
          { q: 'Există toalete accesibile?', a: 'Toaletele accesibile de încredere sunt la restaurantele de la intrări și la Shopping MallDova, nu în interiorul parcului.' },
        ],
        updated: 'Octombrie 2026',
      },
    },
  },
  {
    slug: 'history',
    group: 'access',
    path: { en: 'history', ro: 'istoria-parcului' },
    metaTitle: {
      en: 'History of Rose Valley Park, Chișinău',
      ro: 'Istoria Parcului Valea Trandafirilor, Chișinău',
    },
    metaDescription: {
      en: 'When Rose Valley Park was created, why it is named after roses, and the monuments you can still see today.',
      ro: 'Când a fost creat Parcul Valea Trandafirilor, de ce poartă numele trandafirilor și monumentele pe care le poți vedea și azi.',
    },
    image: '/images/rose-valley-park-11.jpg',
    content: {
      en: {
        title: 'The History of Rose Valley Park',
        subtitle: 'From a rose plantation to a city park',
        lead: 'Rose Valley Park (Parcul Valea Trandafirilor) takes its name from the rose plantations that once grew where the park now stands. It was laid out as a public park in the second half of the 20th century.',
        sections: [
          { heading: 'The name', body: 'The valley was known for rose cultivation before it became a park, and the name "Valea Trandafirilor" — Valley of Roses — was kept for the green space that replaced the plantings.' },
          { heading: 'Creation as a park', body: 'The park was developed around an artificial lake and opened to the public in the late 1960s, becoming one of the best-loved green spaces in the Botanica district.' },
          { heading: 'Monuments today', body: 'Inside the park you can still see memorials such as the Chernobyl victims’ memorial and older chapel and tomb remains that link the space to the city’s history.' },
        ],
        faq: [
          { q: 'Why is it called Rose Valley Park?', a: 'The area was once used for rose plantations, and the name Valley of Roses was kept when the public park was created.' },
          { q: 'When was the park created?', a: 'It was developed as a public park around an artificial lake and opened in the late 1960s.' },
          { q: 'What historic monuments are inside?', a: 'The park contains memorials including the Chernobyl victims’ memorial and older chapel and tomb remains.' },
        ],
        updated: 'October 2026',
      },
      ro: {
        title: 'Istoria Parcului Valea Trandafirilor',
        subtitle: 'De la o plantație de trandafiri la un parc de oraș',
        lead: 'Parcul Valea Trandafirilor își trage numele de la plantațiile de trandafiri care creșteau odinioară acolo unde se află azi parcul. A fost amenajat ca parc public în a doua jumătate a secolului XX.',
        sections: [
          { heading: 'Numele', body: 'Valea era cunoscută pentru cultivarea trandafirilor înainte de a deveni parc, iar numele "Valea Trandafirilor" a fost păstrat pentru spațiul verde care a înlocuit plantațiile.' },
          { heading: 'Amenajarea ca parc', body: 'Parcul a fost dezvoltat în jurul unui lac artificial și deschis publicului la sfârșitul anilor 1960, devenind unul dintre cele mai iubite spații verzi ale sectorului Botanica.' },
          { heading: 'Monumente azi', body: 'În parc mai poți vedea memoriale precum memorialul victimelor de la Cernobîl și rămășițele vechii capele și morminte, care leagă spațiul de istoria orașului.' },
        ],
        faq: [
          { q: 'De ce se numește Parcul Valea Trandafirilor?', a: 'Zona a fost folosită odinioară pentru cultivarea trandafirilor, iar numele Valea Trandafirilor a fost păstrat când s-a creat parcul public.' },
          { q: 'Când a fost creat parcul?', a: 'A fost dezvoltat ca parc public în jurul unui lac artificial și deschis la sfârșitul anilor 1960.' },
          { q: 'Ce monumente istorice sunt înăuntru?', a: 'Parcul conține memoriale, inclusiv memorialul victimelor de la Cernobîl și rămășițele vechii capele și morminte.' },
        ],
        updated: 'Octombrie 2026',
      },
    },
  },
];
