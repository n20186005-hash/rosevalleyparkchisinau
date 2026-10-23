import type { Topic } from './types';

export const foodTopics: Topic[] = [
  {
    slug: 'restaurants-nearby',
    group: 'food',
    path: { en: 'restaurants-nearby', ro: 'restaurante-apropiate' },
    metaTitle: {
      en: 'Restaurants Near Rose Valley Park — Chișinău',
      ro: 'Restaurante lângă Parcul Valea Trandafirilor — Chișinău',
    },
    metaDescription: {
      en: 'A practical guide to restaurants near Rose Valley Park, filtered by entrance, cuisine and occasion, with where each one sits.',
      ro: 'Ghid practic cu restaurante lângă Parcul Valea Trandafirilor, filtrate după intrare, bucătărie și ocazie, cu locul fiecăruia.',
    },
    image: '/images/rose-valley-park-5.jpg',
    content: {
      en: {
        title: 'Restaurants Near Rose Valley Park',
        subtitle: 'Where to eat before or after the park',
        lead: 'The streets around the park — especially Strada Valea Trandafirilor and Bulevardul Decebal — have a useful mix of restaurants, from Italian pizzerias to Moldovan and European dining. Pick by which entrance you use.',
        sections: [
          { heading: 'By the Valea Trandafirilor entrance', body: 'This quieter side is home to sit-down restaurants such as Mi Piace, an Italian kitchen with a terrace right by the park. Good for a relaxed dinner after a walk.' },
          { heading: 'By the Decebal entrance', body: 'The south-west side has more choice and is closest to the fountain. Family restaurants such as Jumbo sit in this part of Botanica, a short ride or walk from the gate.' },
          { heading: 'For a longer plan', body: 'Shopping MallDova, on Strada Arborilor, adds a food court, cafes and a cinema a little further out — useful when you want shopping or a rainy-day option.' },
        ],
        faq: [
          { q: 'What restaurants are closest to the park?', a: 'Mi Piace sits on Strada Valea Trandafirilor by the north-east entrance; Jumbo and other Botanica restaurants are near the Decebal side.' },
          { q: 'Is there pizza near Rose Valley Park?', a: 'Yes — Mi Piace is an Italian restaurant and pizzeria on Strada Trandafirilor 4, next to the park.' },
          { q: 'Where do locals go after the park?', a: 'Many combine the park with dinner at a Botanica restaurant or a visit to the food court at Shopping MallDova.' },
        ],
        updated: 'October 2026',
      },
      ro: {
        title: 'Restaurante lângă Parcul Valea Trandafirilor',
        subtitle: 'Unde mănânci înainte sau după parc',
        lead: 'Străzile din jurul parcului — mai ales strada Valea Trandafirilor și bulevardul Decebal — au un amestec util de restaurante, de la pizzerii italienești la bucătărie moldovenească și europeană. Alege în funcție de intrarea pe care o folosești.',
        sections: [
          { heading: 'La intrarea Valea Trandafirilor', body: 'Această parte mai liniștită găzduiește restaurante de ședere precum Mi Piace, o bucătărie italiană cu terasă chiar lângă parc. Bună pentru o cină relaxată după o plimbare.' },
          { heading: 'La intrarea Decebal', body: 'Partea sud-vestică are mai multă varietate și este cea mai apropiată de havuz. Restaurante de familie precum Jumbo se află în această parte a Botanicăi, la scurtă călătorie sau plimbare de poartă.' },
          { heading: 'Pentru un plan mai lung', body: 'Shopping MallDova, de pe strada Arborilor, adaugă un food court, cafenele și un cinematograf puțin mai departe — util când vrei shopping sau o opțiune de zi ploioasă.' },
        ],
        faq: [
          { q: 'Ce restaurante sunt cele mai apropiate de parc?', a: 'Mi Piace se află pe strada Valea Trandafirilor, lângă intrarea nord-estică; Jumbo și alte restaurante din Botanica sunt aproape de partea Decebal.' },
          { q: 'Există pizza lângă Parcul Valea Trandafirilor?', a: 'Da — Mi Piace este restaurant și pizzerie italiană pe strada Trandafirilor 4, lângă parc.' },
          { q: 'Unde merg localnicii după parc?', a: 'Mulți îmbină parcul cu cina la un restaurant din Botanica sau o vizită la food court-ul de la Shopping MallDova.' },
        ],
        updated: 'Octombrie 2026',
      },
    },
  },
  {
    slug: 'coffee-desserts',
    group: 'food',
    path: { en: 'coffee-desserts', ro: 'cafenele-si-deserturi' },
    metaTitle: {
      en: 'Coffee & Desserts Near Rose Valley Park',
      ro: 'Cafenele și deserturi lângă Parcul Valea Trandafirilor',
    },
    metaDescription: {
      en: 'Where to stop for coffee, cake and a break near Rose Valley Park, including cafes in Shopping MallDova.',
      ro: 'Unde te oprești pentru cafea, prăjituri și o pauză lângă Parcul Valea Trandafirilor, inclusiv cafenelele din Shopping MallDova.',
    },
    image: '/images/rose-valley-park-8.jpg',
    content: {
      en: {
        title: 'Coffee & Desserts Near the Park',
        subtitle: 'Quick breaks and sweet stops',
        lead: 'For a coffee or a slice of cake, the most reliable spots are the cafes along the park’s edges and the dessert counters inside Shopping MallDova, a short walk or ride away.',
        sections: [
          { heading: 'Cafes by the entrances', body: 'Small cafes sit near both main entrances, handy for a takeaway coffee before you walk or a sit-down after. Addresses change, so check the current ones on a maps app.' },
          { heading: 'Inside Shopping MallDova', body: 'The mall on Strada Arborilor has several coffee and dessert outlets in its food court, with seating, toilets and shelter — ideal on a rainy or very hot day.' },
          { heading: 'Pairing with a walk', body: 'A common pattern is a morning walk around the lake followed by coffee at a Valea Trandafirilor cafe, or an afternoon at the mall with a pastry.' },
        ],
        faq: [
          { q: 'Where is the nearest coffee near the park?', a: 'Cafes sit near both main entrances; the most sheltered options with seating and toilets are inside Shopping MallDova.' },
          { q: 'Is there dessert at the mall?', a: 'Yes, the food court at Shopping MallDova has several dessert and coffee outlets.' },
          { q: 'Can I get coffee and then walk?', a: 'Yes — buy a takeaway near an entrance and follow the lake loop.' },
        ],
        updated: 'October 2026',
      },
      ro: {
        title: 'Cafenele și deserturi lângă parc',
        subtitle: 'Pauze rapide și opriri dulci',
        lead: 'Pentru o cafea sau o felie de prăjitură, cele mai sigure locuri sunt cafenelele de la marginea parcului și tejghelele cu deserturi din Shopping MallDova, la scurtă plimbare sau călătorie.',
        sections: [
          { heading: 'Cafenele la intrări', body: 'Cafenele mici se află lângă ambele intrări principale, utile pentru o cafea la pachet înainte de plimbare sau de stat după. Adresele se schimbă, așa că verifică pe o aplicație de hărți.' },
          { heading: 'În Shopping MallDova', body: 'Mall-ul de pe strada Arborilor are mai multe cafenele și deserturi în food court, cu locuri de stat, toalete și adăpost — ideal într-o zi ploioasă sau foarte caldă.' },
          { heading: 'Combinat cu o plimbare', body: 'Un obicei frecvent este plimbarea de dimineață în jurul lacului urmată de o cafea la o cafenea de pe Valea Trandafirilor, sau o după-amiază la mall cu o prăjitură.' },
        ],
        faq: [
          { q: 'Unde este cea mai apropiată cafea de parc?', a: 'Cafenele se află lângă ambele intrări principale; opțiunile cu locuri de stat și toalete sunt în Shopping MallDova.' },
          { q: 'Este desert la mall?', a: 'Da, food court-ul de la Shopping MallDova are mai multe cafenele și deserturi.' },
          { q: 'Pot lua cafea și apoi să mă plimb?', a: 'Da — cumpără la pachet lângă o intrare și urmează circuitul lacului.' },
        ],
        updated: 'Octombrie 2026',
      },
    },
  },
  {
    slug: 'moldovan-food-nearby',
    group: 'food',
    path: { en: 'moldovan-food-nearby', ro: 'mancare-moldoveneasca' },
    metaTitle: {
      en: 'Moldovan Food Near Rose Valley Park',
      ro: 'Mâncare moldovenească lângă Parcul Valea Trandafirilor',
    },
    metaDescription: {
      en: 'Where to try Moldovan dishes near the park, what to order, and how to spot a kitchen that serves local food.',
      ro: 'Unde încerci preparate moldovenești lângă parc, ce să comanzi și cum recunoști o bucătărie care servește mâncare locală.',
    },
    image: '/images/rose-valley-park-3.jpg',
    content: {
      en: {
        title: 'Moldovan Food Near the Park',
        subtitle: 'Try the local table',
        lead: 'Chișinău’s restaurants serve a warm mix of Moldovan and wider European dishes. Near the park you can find Moldovan plates at family restaurants in Botanica and in the MallDova food court.',
        sections: [
          { heading: 'Dishes to look for', body: 'Typical local items include mămăligă (polenta), sarmale (cabbage or vine leaves stuffed with rice and meat), placinte (pastries) and sour soups. Menus list these in Romanian and often in English or Russian.' },
          { heading: 'Where to eat them', body: 'Family restaurants on the Decebal side of Botanica and the food court at Shopping MallDova are the easiest places to try Moldovan dishes without leaving the area.' },
          { heading: 'Drinks', body: 'Moldovan wine is the classic pairing; local brandy (divin) is also common. If you want to keep it light, ask for a non-alcoholic option from the menu.' },
        ],
        faq: [
          { q: 'Where can I try Moldovan food near the park?', a: 'Family restaurants in Botanica and the food court at Shopping MallDova are the closest places with Moldovan dishes.' },
          { q: 'What is a typical Moldovan dish?', a: 'Look for mămăligă, sarmale, placinte and sour soups; these appear on most local menus.' },
          { q: 'Do restaurants show English menus?', a: 'Many do, at least in part; the Romanian dish names are the ones to recognise.' },
        ],
        updated: 'October 2026',
      },
      ro: {
        title: 'Mâncare moldovenească lângă parc',
        subtitle: 'Încearcă masa locală',
        lead: 'Restaurantele din Chișinău servesc un amestec cald de preparate moldovenești și mai largi europene. Lângă parc găsești feluri moldovenești la restaurante de familie din Botanica și în food court-ul de la MallDova.',
        sections: [
          { heading: 'Feluri de căutat', body: 'Preparatele locale tipice includ mămăligă, sarmale, plăcinte și supe acrișoare. Meniurile le listează în română și adesea în engleză sau rusă.' },
          { heading: 'Unde să le mănânci', body: 'Restaurantele de familie de pe partea Decebal a Botanicăi și food court-ul de la Shopping MallDova sunt locurile cele mai ușoare să încerci preparate moldovenești fără să părăsești zona.' },
          { heading: 'Băuturi', body: 'Vinul moldovenesc este asocierea clasică; și brandul local (divin) este frecvent. Dacă vrei să rămâi la ceva ușor, cere o opțiune fără alcool din meniu.' },
        ],
        faq: [
          { q: 'Unde pot încerca mâncare moldovenească lângă parc?', a: 'Restaurantele de familie din Botanica și food court-ul de la Shopping MallDova sunt cele mai apropiate locuri cu feluri moldovenești.' },
          { q: 'Care este un fel moldovenesc tipic?', a: 'Caută mămăligă, sarmale, plăcinte și supe acrișoare; acestea apar pe majoritatea meniurilor locale.' },
          { q: 'Restaurantele arată meniuri în engleză?', a: 'Multe da, măcar parțial; numele românești ale felurilor sunt cele de recunoscut.' },
        ],
        updated: 'Octombrie 2026',
      },
    },
  },
  {
    slug: 'family-restaurants',
    group: 'food',
    path: { en: 'family-restaurants', ro: 'restaurante-cu-copiii' },
    metaTitle: {
      en: 'Family Restaurants Near Rose Valley Park',
      ro: 'Restaurante pentru familii lângă Parcul Valea Trandafirilor',
    },
    metaDescription: {
      en: 'Kid-friendly restaurants near the park with space, children’s menus and easy access from the entrances.',
      ro: 'Restaurante prietenoase cu copiii lângă parc, cu spațiu, meniuri pentru copii și acces ușor de la intrări.',
    },
    image: '/images/rose-valley-park-14.jpg',
    content: {
      en: {
        title: 'Family Restaurants Near the Park',
        subtitle: 'Eating out with children',
        lead: 'A park visit pairs well with a relaxed family meal. Botanica has several restaurants with space for strollers and children’s portions; the mall adds a soft-play and cinema option.',
        sections: [
          { heading: 'What to look for', body: 'Choose restaurants with a children’s menu, high chairs if needed, and enough space for a stroller. Family spots such as Jumbo on the Decebal side fit this well.' },
          { heading: 'Combine with play', body: 'Let the children use the playground or Ferris wheel first, then eat nearby. The Decebal entrance keeps food and play close together.' },
          { heading: 'Rainy-day fallback', body: 'If the weather turns, Shopping MallDova has a food court, a play area and a cinema all under one roof, a short ride from the park.' },
        ],
        faq: [
          { q: 'Are there kid-friendly restaurants near the park?', a: 'Yes — Botanica has family restaurants with children’s portions; Jumbo on the Decebal side is a common choice.' },
          { q: 'Do they have children’s menus?', a: 'Many family restaurants do; confirm the current children’s options when you arrive or book.' },
          { q: 'What if it rains?', a: 'Shopping MallDova combines a food court, play area and cinema under one roof, close to the park.' },
        ],
        updated: 'October 2026',
      },
      ro: {
        title: 'Restaurante pentru familii lângă parc',
        subtitle: 'Masa în oraș cu copiii',
        lead: 'O vizită la parc se potrivește cu o masă de familie relaxată. Botanica are mai multe restaurante cu spațiu pentru cărucioare și porții pentru copii; mall-ul adaugă un loc de joacă și cinematograf.',
        sections: [
          { heading: 'La ce să cauți', body: 'Alege restaurante cu meniu pentru copii, scaune înalte dacă ai nevoie și suficient spațiu pentru cărucior. Locuri de familie precum Jumbo, pe partea Decebal, se potrivesc bine.' },
          { heading: 'Combină cu joaca', body: 'Lasă copiii să folosească locul de joacă sau roata panoramică mai întâi, apoi mănâncă în apropiere. Intarea Decebal ține mâncarea și joaca apropiate.' },
          { heading: 'Rezervă pentru zi ploioasă', body: 'Dacă vremea se schimbă, Shopping MallDova are food court, zonă de joacă și cinematograf sub același acoperiș, la scurtă distanță de parc.' },
        ],
        faq: [
          { q: 'Există restaurante prietenoase cu copiii lângă parc?', a: 'Da — Botanica are restaurante de familie cu porții pentru copii; Jumbo, pe partea Decebal, este o alegere frecventă.' },
          { q: 'Au meniuri pentru copii?', a: 'Multe restaurante de familie au; confirmă opțiunile curente pentru copii la sosire sau la rezervare.' },
          { q: 'Ce faci dacă plouă?', a: 'Shopping MallDova combină food court, zonă de joacă și cinematograf sub același acoperiș, aproape de parc.' },
        ],
        updated: 'Octombrie 2026',
      },
    },
  },
  {
    slug: 'mi-piace',
    group: 'food',
    path: { en: 'mi-piace', ro: 'mi-piace' },
    metaTitle: {
      en: 'Mi Piace Restaurant — By Rose Valley Park',
      ro: 'Restaurantul Mi Piace — Lângă Parcul Valea Trandafirilor',
    },
    metaDescription: {
      en: 'Mi Piace Ristorante & Pizzeria on Strada Trandafirilor 4: Italian food, pizza, terrace and how it connects to the park.',
      ro: 'Mi Piace Ristorante & Pizzeria de pe strada Trandafirilor 4: mâncare italiană, pizza, terasă și cum se leagă de parc.',
    },
    image: '/images/rose-valley-park-5.jpg',
    content: {
      en: {
        title: 'Mi Piace — Italian Dining by the Park',
        subtitle: 'Strada Trandafirilor 4, next to Rose Valley Park',
        lead: 'Mi Piace Ristorante & Pizzeria sits at Strada Trandafirilor 4 and describes itself as located beside the park. It is a natural dinner stop after a walk, with Italian mains, pizza and a terrace.',
        sections: [
          { heading: 'Location and the park link', body: 'The restaurant is on the north-east side of the park, by the Valea Trandafirilor entrance. You can walk from the lake loop to the table in a few minutes.' },
          { heading: 'What they serve', body: 'Expect Italian cuisine: pasta, pizza from a wood-fired style oven, and mains. The terrace is pleasant in warm months. Check the current menu and hours on the restaurant’s own site before you go.' },
          { heading: 'Planning your visit', body: 'It works well as the "eat" end of a park visit. For groups or weekends, book ahead; confirm the address and opening times through the official channel.' },
        ],
        faq: [
          { q: 'Where is Mi Piace?', a: 'At Strada Trandafirilor 4, on the north-east side of Rose Valley Park, by the Valea Trandafirilor entrance.' },
          { q: 'What kind of food is it?', a: 'Italian — pasta, pizza and mains, with a terrace in warm weather.' },
          { q: 'Should I book?', a: 'For groups or weekends it is wise to book; confirm the current menu and hours on the restaurant’s official site.' },
        ],
        updated: 'October 2026',
      },
      ro: {
        title: 'Mi Piace — Masa italiană lângă parc',
        subtitle: 'Strada Trandafirilor 4, lângă Parcul Valea Trandafirilor',
        lead: 'Mi Piace Ristorante & Pizzeria se află pe strada Trandafirilor 4 și se descrie ca fiind situat lângă parc. Este un popas natural de cină după o plimbare, cu feluri italienești, pizza și o terasă.',
        sections: [
          { heading: 'Locația și legătura cu parcul', body: 'Restaurantul este pe partea nord-estică a parcului, lângă intrarea Valea Trandafirilor. Poți merge de la circuitul lacului la masă în câteva minute.' },
          { heading: 'Ce servesc', body: 'Așteaptă-te la bucătărie italiană: paste, pizza din cuptor pe vatră și feluri principale. Terasa este plăcută în lunile calde. Verifică meniul și programul curent pe site-ul propriu al restaurantului înainte să pleci.' },
          { heading: 'Planifică vizita', body: 'Funcționează bine ca partea de "mâncare" a unei vizite la parc. Pentru grupuri sau weekend, rezervă din timp; confirmă adresa și programul pe canalul oficial.' },
        ],
        faq: [
          { q: 'Unde este Mi Piace?', a: 'Pe strada Trandafirilor 4, pe partea nord-estică a Parcului Valea Trandafirilor, lângă intrarea Valea Trandafirilor.' },
          { q: 'Ce fel de mâncare este?', a: 'Italiană — paste, pizza și feluri principale, cu terasă în vreme caldă.' },
          { q: 'Ar trebui să rezerv?', a: 'Pentru grupuri sau weekend este bine să rezervi; confirmă meniul și programul curent pe site-ul oficial al restaurantului.' },
        ],
        updated: 'Octombrie 2026',
      },
    },
  },
  {
    slug: 'jumbo-restaurant',
    group: 'food',
    path: { en: 'jumbo-restaurant', ro: 'restaurantul-jumbo' },
    metaTitle: {
      en: 'Jumbo Restaurant Chișinău — Near Rose Valley Park',
      ro: 'Restaurantul Jumbo Chișinău — Lângă Parcul Valea Trandafirilor',
    },
    metaDescription: {
      en: 'Jumbo is a well-known family restaurant in Botanica, a short ride from Rose Valley Park, with Moldovan and European dishes.',
      ro: 'Jumbo este un restaurant de familie cunoscut în Botanica, la scurtă distanță de Parcul Valea Trandafirilor, cu preparate moldovenești și europene.',
    },
    image: '/images/rose-valley-park-14.jpg',
    content: {
      en: {
        title: 'Jumbo Restaurant — A Botanica Family Favourite',
        subtitle: 'Close to the Decebal side of the park',
        lead: 'Jumbo is a long-established family restaurant in the Botanica district, a short taxi or bus ride from the Decebal entrance of Rose Valley Park. It is known for generous portions and a broad menu.',
        sections: [
          { heading: 'What to expect', body: 'The kitchen serves Moldovan and European dishes in a large dining room suited to families and groups. It is a practical choice after a park visit on the south-west side.' },
          { heading: 'Getting there from the park', body: 'From the Decebal entrance, Jumbo is a short ride into Botanica. Confirm the exact current address and hours on the restaurant’s official page before you go.' },
          { heading: 'Best for', body: 'Larger groups, celebrations and families who want a full sit-down meal rather than a quick snack.' },
        ],
        faq: [
          { q: 'Where is Jumbo restaurant?', a: 'It is in the Botanica district, a short ride from the Decebal entrance of Rose Valley Park. Confirm the current address on the official page.' },
          { q: 'What food does Jumbo serve?', a: 'Moldovan and European dishes in a large family-friendly dining room.' },
          { q: 'Is it good for groups?', a: 'Yes — it is a common choice for families and celebrations because of its size and broad menu.' },
        ],
        updated: 'October 2026',
      },
      ro: {
        title: 'Restaurantul Jumbo — Un favorit de familie din Botanica',
        subtitle: 'Aproape de partea Decebal a parcului',
        lead: 'Jumbo este un restaurant de familie cu tradiție în sectorul Botanica, la scurtă cursă cu taxiul sau autobuzul de la intrarea Decebal a Parcului Valea Trandafirilor. Este cunoscut pentru porții generoase și un meniu larg.',
        sections: [
          { heading: 'La ce să te aștepți', body: 'Bucătăria servește preparate moldovenești și europene într-o sală mare, potrivită familiilor și grupurilor. Este o alegere practică după o vizită la parc, pe partea sud-vestică.' },
          { heading: 'Cum ajungi de la parc', body: 'De la intrarea Decebal, Jumbo este la scurtă distanță în Botanica. Confirmă adresa exactă și programul curent pe pagina oficială a restaurantului înainte să pleci.' },
          { heading: 'Cel mai bun pentru', body: 'Grupuri mai mare, aniversări și familii care vor o masă completă la masă, nu un snack rapid.' },
        ],
        faq: [
          { q: 'Unde este restaurantul Jumbo?', a: 'Este în sectorul Botanica, la scurtă distanță de intrarea Decebal a Parcului Valea Trandafirilor. Confirmă adresa curentă pe pagina oficială.' },
          { q: 'Ce mâncare servește Jumbo?', a: 'Preparate moldovenești și europene într-o sală mare, prietenoasă cu familia.' },
          { q: 'Este bun pentru grupuri?', a: 'Da — este o alegere frecventă pentru familii și aniversări, datorită dimensiunii și meniului larg.' },
        ],
        updated: 'Octombrie 2026',
      },
    },
  },
  {
    slug: 'malldova-food-drinks',
    group: 'food',
    path: { en: 'malldova-food-drinks', ro: 'malldova-restaurante' },
    metaTitle: {
      en: 'Shopping MallDova Food & Drinks — Near the Park',
      ro: 'Mâncare și băutură la Shopping MallDova — Lângă parc',
    },
    metaDescription: {
      en: 'The food court, cafes and restaurants inside Shopping MallDova on Strada Arborilor, a short trip from Rose Valley Park.',
      ro: 'Food court-ul, cafenelele și restaurantele din Shopping MallDova de pe strada Arborilor, la scurtă distanță de Parcul Valea Trandafirilor.',
    },
    image: '/images/rose-valley-park-8.jpg',
    content: {
      en: {
        title: 'Food & Drinks at Shopping MallDova',
        subtitle: 'A one-roof option near the park',
        lead: 'Shopping MallDova, on Strada Arborilor 21, is a short ride from Rose Valley Park and bundles a food court, cafes and restaurants under one roof — handy for groups, bad weather or a cinema night.',
        sections: [
          { heading: 'What is inside', body: 'The mall’s food court covers multiple cuisines and price levels, with chains such as New York among the coffee and quick options. Seating, toilets and shelter make it easy with children.' },
          { heading: 'Getting there', body: 'From the Decebal entrance, a taxi or short bus ride reaches Strada Arborilor. Check the mall’s official site for the current restaurant list and opening hours.' },
          { heading: 'Pairing with the park', body: 'A common plan is a morning or afternoon in the park, then lunch or a film at the mall. It also works as the rainy-day fallback.' },
        ],
        faq: [
          { q: 'What is the address of Shopping MallDova?', a: 'Strada Arborilor 21, a short ride from Rose Valley Park.' },
          { q: 'What food is at the mall?', a: 'A food court with several cuisines plus cafes and quick options such as New York.' },
          { q: 'Is it good on a rainy day?', a: 'Yes — food, toilets, seating and a cinema are all under one roof.' },
        ],
        updated: 'October 2026',
      },
      ro: {
        title: 'Mâncare și băutură la Shopping MallDova',
        subtitle: 'O opțiune sub același acoperiș lângă parc',
        lead: 'Shopping MallDova, de pe strada Arborilor 21, este la scurtă distanță de Parcul Valea Trandafirilor și adună sub același acoperiș un food court, cafenele și restaurante — util pentru grupuri, vreme rea sau o seară de film.',
        sections: [
          { heading: 'Ce este înăuntru', body: 'Food court-ul mall-ului acoperă mai multe bucătării și niveluri de preț, cu lanțuri precum New York printre opțiunile de cafea și rapid. Locurile de stat, toaletele și adăpostul îl fac ușor cu copiii.' },
          { heading: 'Cum ajungi', body: 'De la intrarea Decebal, un taxi sau scurtă cursă cu autobuzul ajunge pe strada Arborilor. Verifică site-ul oficial al mall-ului pentru lista curentă de restaurante și program.' },
          { heading: 'Combinat cu parcul', body: 'Un plan frecvent este dimineața sau după-amiaza în parc, apoi prânzul sau un film la mall. Funcționează și ca rezervă pentru zi ploioasă.' },
        ],
        faq: [
          { q: 'Care este adresa Shopping MallDova?', a: 'Strada Arborilor 21, la scurtă distanță de Parcul Valea Trandafirilor.' },
          { q: 'Ce mâncare este la mall?', a: 'Un food court cu mai multe bucătării plus cafenele și opțiuni rapide precum New York.' },
          { q: 'Este bun într-o zi ploioasă?', a: 'Da — mâncarea, toaletele, locurile de stat și un cinematograf sunt sub același acoperiș.' },
        ],
        updated: 'Octombrie 2026',
      },
    },
  },
  {
    slug: 'picnic-supplies',
    group: 'food',
    path: { en: 'picnic-supplies', ro: 'provizii-pentru-picnic' },
    metaTitle: {
      en: 'Where to Buy Picnic Supplies Near Rose Valley Park',
      ro: 'De unde cumperi provizii pentru picnic lângă Parcul Valea Trandafirilor',
    },
    metaDescription: {
      en: 'Shops, bakeries and drinks for a park picnic near Rose Valley Park, and how to carry and clean up responsibly.',
      ro: 'Magazine, brutării și băuturi pentru un picnic în parc lângă Parcul Valea Trandafirilor și cum să porți și strângi responsabil.',
    },
    image: '/images/rose-valley-park-6.jpg',
    content: {
      en: {
        title: 'Picnic Supplies Near the Park',
        subtitle: 'Grab, carry and clean up',
        lead: 'A picnic by the lake is easy to arrange: buy bread, cheese, fruit and drinks at the small shops and bakeries near the entrances, then settle on the grass or a bench.',
        sections: [
          { heading: 'Where to shop', body: 'Corner shops and bakeries line the streets by both entrances, and Shopping MallDova has a supermarket for a bigger shop. Prices and stock change, so check what is open on the day.' },
          { heading: 'What to bring', body: 'A reusable bag, water, napkins and a small rubbish bag keep things simple. In summer, buy cold drinks last so they stay cool on the walk in.' },
          { heading: 'Leave no trace', body: 'Take all packaging and leftovers with you to a bin. Open fires and barbecues are not appropriate in a city park; keep picnics to cold food.' },
        ],
        faq: [
          { q: 'Where can I buy picnic food near the park?', a: 'Small shops and bakeries are by both entrances; Shopping MallDova has a supermarket for a larger shop.' },
          { q: 'Can I barbecue in the park?', a: 'No — open fires and barbecues are not suitable in a city park. Keep picnics to cold food and take all waste with you.' },
          { q: 'Is there a supermarket nearby?', a: 'Yes, Shopping MallDova on Strada Arborilor has a supermarket a short ride away.' },
        ],
        updated: 'October 2026',
      },
      ro: {
        title: 'Provizii pentru picnic lângă parc',
        subtitle: 'Cumpără, du și strânge',
        lead: 'Un picnic lângă lac se aranjează ușor: cumperi pâine, brânză, fructe și băuturi de la magazinele și brutăriile mici de lângă intrări, apoi te așezi pe gazon sau o bancă.',
        sections: [
          { heading: 'Unde să faci cumpărăturile', body: 'Magazinele de colț și brutăriile mărginesc străzile de lângă ambele intrări, iar Shopping MallDova are un supermarket pentru un drum mai mare. Prețurile și stocul se schimbă, așa că verifică ce e deschis în ziua respectivă.' },
          { heading: 'Ce să iei', body: 'O geantă reutilizabilă, apă, șervețele și un sac mic pentru gunoi păstrează lucrurile simple. Vara, cumpără băuturile reci ultimele, ca să rămână răcoroase pe drum.' },
          { heading: 'Fără urme', body: 'Du tot ambalajul și resturile la un coș. Focurile deschise și grătarele nu sunt potrivite într-un parc de oraș; păstrează picnicurile la mâncare rece.' },
        ],
        faq: [
          { q: 'De unde cumpăr mâncare de picnic lângă parc?', a: 'Magazinele și brutăriile mici sunt lângă ambele intrări; Shopping MallDova are un supermarket pentru un drum mai mare.' },
          { q: 'Pot face grătar în parc?', a: 'Nu — focurile deschise și grătarele nu sunt potrivite într-un parc de oraș. Păstrează picnicurile la mâncare rece și du tot deșeul cu tine.' },
          { q: 'Există un supermarket în apropiere?', a: 'Da, Shopping MallDova de pe strada Arborilor are un supermarket la scurtă distanță.' },
        ],
        updated: 'Octombrie 2026',
      },
    },
  },
];
