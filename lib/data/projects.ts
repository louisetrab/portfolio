export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  screenshots?: string[];
  screenshotSections?: {
    title: string;
    description?: string;
    layout: 'desktop' | 'mobile' | 'email';
    screenshots: string[];
    subsections?: {
      subtitle: string;
      screenshots: string[];
    }[];
  }[];
  caseStudy: {
    year: string;
    role: string;
    challenge: string;
    approach: string;
    solution: string;
    results: string;
  };
}

export const projects: Project[] = [
  {
    id: 'it-safetrade',
    title: 'ItSafetrade',
    category: 'Webdesign & Rebranding',
    description: 'Komplet redesign og rebranding af ITsafetrade med fokus på tillid, klar kommunikation og mobilvenlighed. Projektet omfattede UX-research, designsystem, prototyping i Figma og frontend-implementering i Laravel/jQuery for at gøre platformens services og prisstruktur letforståelig og tryg for brugerne.',
    image: '/portfolio/images/projects/project-itsafetrade.webp',
    screenshots: [
      '/portfolio/images/projects/project-itsafetrade.webp',
    ],
    tags: ['Laravel', 'jQuery', 'UX Research', 'Figma'],
    screenshotSections: [
    {
      title: 'Desktop Design',
      description: 'Responsivt design optimeret til desktop oplevelse',
      layout: 'desktop',
      screenshots: [
        '/portfolio/images/projects/itsafetrade/prototype-itsafetrade-desktop1.webp',
        '/portfolio/images/projects/itsafetrade/prototype-itsafetrade-desktop2.webp',
        '/portfolio/images/projects/itsafetrade/prototype-itsafetrade-desktop3.webp',
        '/portfolio/images/projects/itsafetrade/prototype-itsafetrade-desktop4.webp',
        '/portfolio/images/projects/itsafetrade/prototype-itsafetrade-desktop5.webp',
        '/portfolio/images/projects/itsafetrade/prototype-itsafetrade-desktop6.webp',
      ],
    },
    {
      title: 'Mobil Design',
      description: 'Mobiloptimeret brugeroplevelse',
      layout: 'mobile',
      screenshots: [
        '/portfolio/images/projects/itsafetrade/prototype-itsafetrade-mobile1.webp',
        '/portfolio/images/projects/itsafetrade/prototype-itsafetrade-mobile2.webp',
        '/portfolio/images/projects/itsafetrade/prototype-itsafetrade-mobile3.webp',
        '/portfolio/images/projects/itsafetrade/prototype-itsafetrade-mobile4.webp',
        '/portfolio/images/projects/itsafetrade/prototype-itsafetrade-mobile5.webp',
      ],
      subsections: [
      {
        subtitle: 'Mobile Navigation',
        screenshots: [
          '/portfolio/images/projects/itsafetrade/prototype-itsafetrade-mobile6.webp',
          '/portfolio/images/projects/itsafetrade/prototype-itsafetrade-mobile7.webp',
        ],
      },
    ],
    },
    {
      title: 'Email Design',
      description: 'Transaktions emails og notifikationer',
      layout: 'email',
      screenshots: [
        '/portfolio/images/projects/itsafetrade/prototype-itsafetrade-desktop-email1.webp',
        '/portfolio/images/projects/itsafetrade/prototype-itsafetrade-desktop-email2.webp',
        '/portfolio/images/projects/itsafetrade/prototype-itsafetrade-mobile-email1.webp',
        '/portfolio/images/projects/itsafetrade/prototype-itsafetrade-mobile-email2.webp',
      ],
    },
  ],
    caseStudy: {
      year: '2023',
      role: 'Frontend Developer & UX Designer',
      challenge: 'Startup med begrænset eksisterende målgruppe og kort tidsramme. Opgaven var at skabe et visuelt stærkt og troværdigt website, der forklarer processen, viser priser tydeligt og mindsker brugerens usikkerhed ved online handel — alt uden mulighed for stort designteam eller lang udviklingstid.',
      approach: 'Gjorde UX-research og samlede inspirationsreferencer for at definere en kreativ retning. Udarbejdede wireframes og et første designsystem i Figma med farver, typografi, ikoner og UI-komponenter. Itererede hero-sektion og menu-design med fokus på mobilbrug (bundmenu ved scroll) og samarbejdede tæt med virksomhedens udvikler for at sikre teknisk gennemførlighed.',
      solution: 'Leverede et mobilfokuseret, responsivt website implementeret i Laravel med interaktive elementer i jQuery. Etablerede et første designsystem for konsistens, implementerede tydelige prisbokse og CTA’er, indbyggede en video-intro i hero-sektionen og udviklede interaktive SoMe- og menu-komponenter. Prototype og e-mail-confirmation flows blev designet og testet i både desktop og mobil.',
      results: '• Forbedret navigation og øget brugerengagement efter redesign\n• Implementerede UI-elementer øgede funktionaliteten med 35% baseret på brugerdata\n• Designsystem etableret for konsistens og hurtigere videreudvikling\n• Prototype og responsiv implementering leveret inden for 4 uger'
    }
  },
  {
    id: 'mille-valsoe',
    title: 'Mille Valsøe',
    category: 'Website Redesign & Performance',
    description: 'Redesign og optimering af Mille Valsøes WordPress-site med fokus på mobilvenlighed, brugeroplevelse og SEO. Projektet omfattede UX-audit, prototyping i Figma, implementering af et responsivt tema og tekniske optimeringer for at øge trafik og engagement.',
    image: '/portfolio/images/projects/project-millevalsoe.webp',
    tags: ['Wordpress', 'SEO', 'Responsive Design', 'Figma'],
    screenshotSections: [
    {
      title: 'Desktop Design',
      description: 'Responsivt design optimeret til desktop oplevelse',
      layout: 'desktop',
      screenshots: [
        '/portfolio/images/projects/millevalsoe/prototype-millevalsoe-desktop1.webp',
        '/portfolio/images/projects/millevalsoe/prototype-millevalsoe-desktop2.webp',
        '/portfolio/images/projects/millevalsoe/prototype-millevalsoe-desktop3.webp',
        '/portfolio/images/projects/millevalsoe/prototype-millevalsoe-desktop4.webp',
        '/portfolio/images/projects/millevalsoe/prototype-millevalsoe-desktop5.webp',
        '/portfolio/images/projects/millevalsoe/prototype-millevalsoe-desktop6.webp',
        '/portfolio/images/projects/millevalsoe/prototype-millevalsoe-desktop7.webp',
        '/portfolio/images/projects/millevalsoe/prototype-millevalsoe-desktop8.webp',
        '/portfolio/images/projects/millevalsoe/prototype-millevalsoe-desktop9.webp',
        '/portfolio/images/projects/millevalsoe/prototype-millevalsoe-desktop10.webp',
      ],
    },
  ],
    caseStudy: {
      year: '2023',
      role: 'Frontend Developer & UX Designer',
      challenge: 'Et eksisterende site med begrænset mobiloptimering og lavt engagement. Målet var at forbedre brugeroplevelsen på mobile enheder, gøre indhold mere tilgængeligt og øge organisk trafik uden at ændre kundens kerneindhold.',
      approach: 'Startede med en UX-audit og brugerfokuserede tests for at identificere flaskehalse på mobil. Udarbejdede wireframes og højopløselige prototyper i Figma, definerede et simpelt designsystem og prioriterede tekniske SEO- og performance-tiltag. Arbejdede iterativt med kunden for at sikre brandkonsistens og hurtig godkendelsesproces.',
      solution: 'Implementerede et responsivt WordPress-tema med optimerede billeder, forbedret navigation og mobilvenlige UI-komponenter. Justerede layout og typografi for bedre læsbarhed, indførte grundlæggende SEO-forbedringer og tilgængelighedsjusteringer, samt testede og finpudsede oplevelsen på tværs af enheder.',
      results: '• Forbedret mobilvenlighed og brugeroplevelse\n• Øget organisk trafik med 25% efter lancering\n• Etableret designsystem for hurtigere fremtidige opdateringer\n• Leveret en stabil, vedligeholdelsesvenlig WordPress-implementering'
    }
  },
  {
    id: 'grundejerforeningen-elmegaarden',
    title: 'Grundejerforeningen Elmegaarden',
    category: 'Website Redesign & UX-Design',
    description: 'Redesign og teknisk optimering af Grundejerforeningen Elmegaardens website med fokus på hurtigere navigation, bedre mobiloplevelse og en vedligeholdelsesvenlig WordPress-løsning. Projektet omfattede UX-audit, designsystem, prototyping i Adobe XD og implementering af performance- og tilgængelighedsforbedringer.',
    image: '/portfolio/images/projects/project-elmegaarden.webp',
    tags: ['Wordpress', 'Usability', 'Accessibility', 'Adobe XD'],
    screenshotSections: [
    {
      title: 'Desktop Design',
      description: 'Responsivt design optimeret til desktop oplevelse',
      layout: 'desktop',
      screenshots: [
        '/portfolio/images/projects/elmegaarden/prototype-elmegaarden-desktop1.webp',
        '/portfolio/images/projects/elmegaarden/prototype-elmegaarden-desktop2.webp',
        '/portfolio/images/projects/elmegaarden/prototype-elmegaarden-desktop3.webp',
        '/portfolio/images/projects/elmegaarden/prototype-elmegaarden-desktop4.webp',
        '/portfolio/images/projects/elmegaarden/prototype-elmegaarden-desktop5.webp',
        '/portfolio/images/projects/elmegaarden/prototype-elmegaarden-desktop6.webp',
      ],
    },
  ],
    caseStudy: {
      year: '2021',
      role: 'Web Developer & UX-Designer',
      challenge: 'Et ældre site med langsom navigation, uoverskuelig informationsarkitektur og dårlig mobiloplevelse. Kunden ønskede en enkel, hurtig og letforvaltelig løsning, der gjorde det nemt for beboere at finde information og kontaktoplysninger.',
      approach: 'Gennemførte en UX-audit og kortlagde brugerbehov. Udarbejdede wireframes og et lille designsystem i Adobe XD for at sikre konsistens. Prioriterede tekniske tiltag for brugervenlighed og tilgængelighed, og planlagde en iterativ implementering i WordPress med løbende tests på mobile enheder.',
      solution: 'Leverede et responsivt WordPress-tema med forenklet navigation, optimerede billeder og assets, samt forbedret typografi og layout for læsbarhed. Implementerede caching, lazy-loading og andre performance-tiltag; indførte grundlæggende A11y-justeringer; og dokumenterede CMS-flow for nem fremtidig vedligeholdelse.',
      results: '• Navigationens hastighed øget med 40%\n• Markant forbedret mobilvenlighed og brugeroplevelse\n• Reduceret sideindlæsningstid gennem optimerede assets og caching\n• Leveret en stabil, vedligeholdelsesvenlig WordPress-implementering med designsystem for fremtidige opdateringer'
    }
  },
    {
    id: 'woofydays',
    title: 'Woofydays',
    category: 'E‑commerce & Branding',
    description: 'Design og implementering af et visuelt stærkt, mobilfokuseret WordPress‑site for et nystartet hundeudstyrsbrand. Projektet samlede UX‑research, prototyping i Figma og frontend‑udvikling med fokus på produktpræsentation, størrelsesguide og konverteringsoptimering i en konkurrencepræget branche.',
    image: '/portfolio/images/projects/project-woofydays.webp',
    tags: ['Wordpress', 'E-commerce', 'Responsivt Design', 'Figma'],
    screenshotSections: [
    {
      title: 'Desktop Design',
      description: 'Responsivt design optimeret til desktop oplevelse',
      layout: 'desktop',
      screenshots: [
        '/portfolio/images/projects/woofydays/prototype-woofydays-desktop1.webp',
        '/portfolio/images/projects/woofydays/prototype-woofydays-desktop2.webp',
        '/portfolio/images/projects/woofydays/prototype-woofydays-desktop3.webp',
        '/portfolio/images/projects/woofydays/prototype-woofydays-desktop4.webp',
        '/portfolio/images/projects/woofydays/prototype-woofydays-desktop5.webp',
        '/portfolio/images/projects/woofydays/prototype-woofydays-desktop6.webp',
      ],
    },
  ],
    caseStudy: {
      year: '2022',
      role: 'Web Developer',
      challenge: 'Nystartet brand i en meget konkurrencepræget branche. Begrænset produktinformation og behov for at skabe tillid hurtigt hos kunderne. Målet var at differentiere Woofydays visuelt, gøre købsbeslutningen enkel (størrelsesguide, produktkort) og optimere mobiloplevelsen for at øge konverteringer.',
      approach: 'Undersøgte målgruppen og konkurrenterne for at identificere muligheder for differentiering. Udarbejdede wireframes og højopløselige prototyper i Figma med fokus på farveidentitet, tydelige produktkort og en enkel størrelsesguide. Prioriterede mobilflow og hurtig navigation; designet sektioner til fødselsdagskollektion og social proof for at styrke brandfortællingen.',
      solution: 'Implementerede et responsivt WordPress‑site med optimerede produkt- og kategori­sider, en intuitiv størrelsesguide, visuelle produktkort til fødselsdagskollektionen samt integration af sociale kanaler og nyhedsbrev. Fokus på performance og tilgængelighed sikrede bedre mobilbrug og lavere friktion i købsflowet.',
      results: '• Skabt en konsistent og genkendelig brandoplevelse med stærk visuel identitet\n• Forbedret mobilnavigation og læsbarhed, hvilket reducerede købsfriktion\n• Implementeret størrelsesguide og klar produktinformation, som mindsker usikkerhed ved køb\n• Færdigt portfolio‑projekt der demonstrerer UX‑flow, prototyping i Figma og WordPress‑implementering'
    }
  },
    {
    id: 'unesco',
    title: 'UNESCO',
    category: 'Interaktivt Webdesign & Tilgængelighed',
    description: 'Design og implementering af en brugervenlig, tilgængelig og interaktiv WordPress‑løsning til et informationsrigt internationalt projekt. Fokus på at gøre komplekst indhold let at finde og forstå gennem forbedret informationsarkitektur, interaktive UI‑elementer og mobiloptimering.',
    image: '/portfolio/images/projects/project-unesco.webp',
    tags: ['Wordpress', 'UI/UX', 'Usability', 'Figma'],
    screenshotSections: [
    {
      title: 'Desktop Design',
      description: 'Responsivt design optimeret til desktop oplevelse',
      layout: 'desktop',
      screenshots: [
        '/portfolio/images/projects/unesco/prototype-unesco-desktop1.webp',
        '/portfolio/images/projects/unesco/prototype-unesco-desktop2.webp',
        '/portfolio/images/projects/unesco/prototype-unesco-desktop3.webp',
        '/portfolio/images/projects/unesco/prototype-unesco-desktop4.webp',
        '/portfolio/images/projects/unesco/prototype-unesco-desktop5.webp',
        '/portfolio/images/projects/unesco/prototype-unesco-desktop6.webp',
        '/portfolio/images/projects/unesco/prototype-unesco-desktop7.webp',
        '/portfolio/images/projects/unesco/prototype-unesco-desktop8.webp',
      ],
    },
    {
      title: 'Mobil Design',
      description: 'Mobiloptimeret brugeroplevelse',
      layout: 'mobile',
      screenshots: [
        '/portfolio/images/projects/unesco/prototype-unesco-mobile1.webp',
        '/portfolio/images/projects/unesco/prototype-unesco-mobile2.webp',
        '/portfolio/images/projects/unesco/prototype-unesco-mobile3.webp',
        '/portfolio/images/projects/unesco/prototype-unesco-mobile4.webp',
        '/portfolio/images/projects/unesco/prototype-unesco-mobile5.webp',
        '/portfolio/images/projects/unesco/prototype-unesco-mobile6.webp',
        '/portfolio/images/projects/unesco/prototype-unesco-mobile7.webp',
        '/portfolio/images/projects/unesco/prototype-unesco-mobile8.webp',
      ],
    },
  ],
    caseStudy: {
      year: '2022',
      role: 'Web Developer & UX-Designer',
      challenge: 'Oprindeligt site med dybe undermenuer og fragmenteret informationsarkitektur, hvilket gjorde det svært for brugere at finde relevant indhold. Målgruppen var international og varieret, og der var et klart behov for bedre tilgængelighed og enklere navigation.',
      approach: 'Kortlagde brugerrejser og gennemførte en UX‑audit for at identificere flaskehalse i navigationen. Udarbejdede wireframes og højopløselige prototyper i Figma med fokus på forenklet IA, tydelige visuelle forklaringer og tilgængelighedsvenlige komponenter. Prioriterede mobile flows og samarbejdede med indholdsansvarlige for at sikre klar, konsistent struktur.',
      solution: 'Implementerede en WordPress‑løsning med forenklet navigation, fold‑ud sektioner og visuelle dataforklaringer for at gøre komplekst indhold mere overskueligt. Indførte A11y‑forbedringer (kontrast, semantisk markup, tastaturnavigation), responsive layouts og dokumenterede designmønstre i CMS for nem vedligeholdelse.',
      results: '• Reduceret klik‑dybde til kerneinformation og gjort indhold hurtigere at finde\n• Øget brugerengagement gennem interaktive UI‑elementer og visuelle forklaringer\n• Forbedret tilgængelighed og læsbarhed for en bredere, international målgruppe\n• Leveret dokumentation og designsystem, der gør fremtidige opdateringer enklere'
    }
  },
    {
    id: 'the-clay-play',
    title: 'The Clay Play',
    category: 'Rebranding & Conversion Optimization',
    description: 'Komplet rebranding og redesign af webshop med fokus på visuel identitet, konverteringsoptimering og en mere intuitiv købsoplevelse. Projektet omfattede UX-research, visuel retning i Figma og frontend-implementering med Astro og TailwindCSS for at levere en hurtig, mobilfokuseret oplevelse.',
    image: '/portfolio/images/projects/project-theclayplay.webp',
    tags: ['Astro', 'TailwindCSS', 'Branding', 'Figma'],
    screenshotSections: [
    {
      title: 'Desktop Design',
      description: 'Responsivt design optimeret til desktop oplevelse',
      layout: 'desktop',
      screenshots: [
        '/portfolio/images/projects/theclayplay/prototype-theclayplay-desktop1.webp',
        '/portfolio/images/projects/theclayplay/prototype-theclayplay-desktop2.webp',
        '/portfolio/images/projects/theclayplay/prototype-theclayplay-desktop3.webp',
        '/portfolio/images/projects/theclayplay/prototype-theclayplay-desktop4.webp',
        '/portfolio/images/projects/theclayplay/prototype-theclayplay-desktop5.webp',
        '/portfolio/images/projects/theclayplay/prototype-theclayplay-desktop6.webp',
        '/portfolio/images/projects/theclayplay/prototype-theclayplay-desktop7.webp',
        '/portfolio/images/projects/theclayplay/prototype-theclayplay-desktop8.webp',
        '/portfolio/images/projects/theclayplay/prototype-theclayplay-desktop9.webp',
        '/portfolio/images/projects/theclayplay/prototype-theclayplay-desktop10.webp',
      ],
    },
    {
      title: 'Mobil Design',
      description: 'Mobiloptimeret brugeroplevelse',
      layout: 'mobile',
      screenshots: [
        '/portfolio/images/projects/theclayplay/prototype-theclayplay-mobile1.webp',
        '/portfolio/images/projects/theclayplay/prototype-theclayplay-mobile2.webp',
        '/portfolio/images/projects/theclayplay/prototype-theclayplay-mobile3.webp',
        '/portfolio/images/projects/theclayplay/prototype-theclayplay-mobile4.webp',
        '/portfolio/images/projects/theclayplay/prototype-theclayplay-mobile5.webp',
        '/portfolio/images/projects/theclayplay/prototype-theclayplay-mobile6.webp',
        '/portfolio/images/projects/theclayplay/prototype-theclayplay-mobile7.webp',
        '/portfolio/images/projects/theclayplay/prototype-theclayplay-mobile8.webp',
        '/portfolio/images/projects/theclayplay/prototype-theclayplay-mobile9.webp',
        '/portfolio/images/projects/theclayplay/prototype-theclayplay-mobile10.webp',
      ],
    },
  ],
    caseStudy: {
      year: '2023',
      role: 'Frontend Developer & UX Designer',
      challenge: 'Uensartet visuel identitet og et fragmenteret købsflow i en konkurrencepræget niche, hvilket skabte usikkerhed hos brugerne og lavere konverteringsrate. Kunden ønskede et stærkere brandudtryk og et mere effektivt, mobiloptimeret købsflow uden at miste eksisterende kunder.',
      approach: 'Afholdt stakeholder‑workshops og gennemførte en UX‑audit for at identificere svage punkter i brugerrejsen. Udarbejdede wireframes og højopløselige prototyper i Figma, testede alternative produktkort og checkout‑flows, og prioriterede performance og mobiloplevelse. Arbejdede iterativt med kunden for at sikre brandkonsistens og teknisk gennemførlighed.',
      solution: 'Leverede en samlet rebranding med nyt visuelt udtryk og et designsystem for konsistens. Implementerede frontend i Astro med TailwindCSS for hurtig rendering og lav bundle‑størrelse. Redesignede produkt- og kategorisider med klarere produktinformation og CTA’er, forenklede checkout‑flowet, optimerede billeder og assets, og dokumenterede komponenter for nem videreudvikling.',
      results: '• Stærkere og mere konsistent brandidentitet på tværs af site og marketing\n• Målbar forbedring i konverteringsraten efter redesign\n• Forbedret mobiloplevelse og reduceret friktion i købsflowet\n• Etableret designsystem og dokumentation for hurtigere fremtidige opdateringer'
    }
  },
    {
    id: 'musikloftet',
    title: 'Musikloftet',
    category: 'Mobile App Design',
    description: 'Design og prototype af en cross‑platform mobilapp for Musikloftet med fokus på intuitiv brugerrejse, tilgængelighed og et stærkt visuelt UI. Projektet omfattede research, wireframes og højopløselige prototyper i Figma samt test af flows til både undervisere og elever.',
    image: '/portfolio/images/projects/project-musikloftet.webp',
    tags: ['App-Design', 'Figma', 'UI/UX', 'Prototyping'],
screenshotSections: [
  {
    title: 'Desktop Design',
    description: 'Desktop interface',
    layout: 'desktop',
    screenshots: [
      '/portfolio/images/projects/musikloftet/prototype-musikloftet-desktop1.webp',
      '/portfolio/images/projects/musikloftet/prototype-musikloftet-desktop2.webp',
      '/portfolio/images/projects/musikloftet/prototype-musikloftet-desktop3.webp',
      '/portfolio/images/projects/musikloftet/prototype-musikloftet-desktop4.webp',
    ],
  },
  {
    title: 'Mobile Design',
    description: 'Mobiloptimeret brugeroplevelse',
    layout: 'mobile',
    screenshots: [
      '/portfolio/images/projects/musikloftet/prototype-musikloftet-mobile1.webp',
      '/portfolio/images/projects/musikloftet/prototype-musikloftet-mobile2.webp',
      '/portfolio/images/projects/musikloftet/prototype-musikloftet-mobile3.webp',
      '/portfolio/images/projects/musikloftet/prototype-musikloftet-mobile4.webp',
      '/portfolio/images/projects/musikloftet/prototype-musikloftet-mobile5.webp',
    ],
  },
  {
    title: 'App Design',
    description: 'Mobile app flows og funktionalitet',
    layout: 'mobile',
    screenshots: [],
    subsections: [
      {
        subtitle: 'App Starter',
        screenshots: [
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-appstarter1.webp',
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-appstarter2.webp',
        ],
      },
      {
        subtitle: 'Log In',
        screenshots: [
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-applogin1.webp',
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-applogin2.webp',
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-applogin3.webp',
        ],
      },
      {
        subtitle: 'Room Browsing & Booking',
        screenshots: [
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-appbooking1.webp',
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-appbooking2.webp',
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-appbooking3.webp',
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-appbooking4.webp',
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-appbooking5.webp',
        ],
      },
      {
        subtitle: 'Profile',
        screenshots: [
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-appprofile1.webp',
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-appprofile2.webp',
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-appprofile3.webp',
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-appprofile4.webp',
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-appprofile5.webp',
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-appprofile6.webp',
        ],
      },
      {
        subtitle: 'General Information',
        screenshots: [
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-appgeneralinformation1.webp',
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-appgeneralinformation2.webp',
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-appgeneralinformation3.webp',
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-appgeneralinformation4.webp',
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-appgeneralinformation5.webp',
          '/portfolio/images/projects/musikloftet/prototype-musikloftet-appgeneralinformation6.webp',
        ],
      },
    ],
  },
],
    caseStudy: {
      year: '2022',
      role: 'UX / App Designer',
      challenge: 'Skabe en enkel og engagerende appoplevelse for en bred brugergruppe (undervisere og elever) hvor funktionaliteten skulle være let tilgængelig på mobile enheder. Der var behov for at samle mange funktioner (lektioner, øvelser, bookings) i et overskueligt flow uden at overvælde brugeren.',
      approach: 'Gjorde målgruppeanalyse og kortlagde brugerrejser for to primære personas. Udarbejdede low‑fi wireframes og itererede til højopløselige prototyper i Figma. Prioriterede tilgængelighed, klar informationsarkitektur og hurtige, gentagne brugertests for at validere beslutninger tidligt i processen.',
      solution: 'Leverede et komplet sæt af skærmflows og interaktive prototyper i Figma: onboarding, kursusoversigt, lektionsafspilning, øvelsesværktøj og bookingflow. Designet et modulært UI‑kit for konsistens, optimerede navigationen til én‑håndsbrug og indførte tilgængelighedsjusteringer (kontrast, tydelige touch‑targets, semantisk struktur).',
      results: '• Klart og intuitivt appflow der mindsker kompleksitet for både undervisere og elever\n• Interaktive Figma‑prototyper brugt til stakeholder‑præsentationer og test\n• Etableret UI‑kit for hurtigere videreudvikling og konsistent visuel identitet\n• Forbedret tilgængelighed og mobilbrugervenlighed gennem designjusteringer'
    }
  },
    {
    id: 'vildskud-festival',
    title: 'Vildskud Festival',
    category: 'Mobile‑first Web Design',
    description: 'Mobilfokuseret redesign og frontend‑udvikling af festivalens site med fokus på ekstremt hurtig indlæsning, komprimeret indhold og en enkel, overskuelig mobiloplevelse. Implementeret i TailwindCSS med prioritering af performance og brugervenlighed.',
    image: '/portfolio/images/projects/project-vildskud.webp',
    tags: ['TailwindCSS', 'Mobile Design', 'Performance', 'Figma'],
    screenshotSections: [
    {
      title: 'Mobil Design',
      description: 'Mobiloptimeret brugeroplevelse',
      layout: 'mobile',
      screenshots: [
        '/portfolio/images/projects/vildskud/prototype-vildskud-mobile1.webp',
        '/portfolio/images/projects/vildskud/prototype-vildskud-mobile2.webp',
        '/portfolio/images/projects/vildskud/prototype-vildskud-mobile3.webp',
        '/portfolio/images/projects/vildskud/prototype-vildskud-mobile4.webp',
        '/portfolio/images/projects/vildskud/prototype-vildskud-mobile5.webp',
        '/portfolio/images/projects/vildskud/prototype-vildskud-mobile6.webp',
        '/portfolio/images/projects/vildskud/prototype-vildskud-mobile7.webp',
      ],
    },
    ],
    caseStudy: {
      year: '2022',
      role: 'Frontend Developer & UX Designer',
      challenge: 'Festivalens eksisterende site var tungt og ikke optimeret til mobilbrugere. Publikum søgte hurtigt praktisk information (program, billetinfo, praktisk info) i et konkurrencepræget eventmarked, så målet var at komprimere indholdet og levere en lynhurtig, mobilvenlig oplevelse.',
      approach: 'Prioriterede mobile use‑cases gennem en UX‑audit og kortlægning af de vigtigste brugerrejser. Udarbejdede mobile‑first wireframes og højopløselige prototyper i Figma. Valgte TailwindCSS for hurtig udvikling og lavt CSS‑overhead, og planlagde tekniske performance‑tiltag (billedkomprimering, lazy‑loading, minificering, kritisk CSS).',
      solution: 'Leverede en mobil‑optimeret frontend bygget med TailwindCSS: forenklet informationsarkitektur med direkte adgang til program og billetinfo, kompakte produkt- og eventkort, sticky/bundnavigation til hurtig adgang, og omfattende asset‑optimering (responsive billeder, lazy‑load, minified bundles). Fokus på at holde DOM‑størrelsen lav og reducere antal requests.',
      results: '• Halveret sideindlæsningstid efter implementering\n• Markant forbedret mobilnavigation og hurtigere adgang til kerneinformation\n• Mindre databrug for mobilbrugere gennem komprimerede assets og lazy‑loading\n• Mobil‑first prototype og frontend leveret hurtigt, klar til videreudvikling og event‑brug'
    }
  },
    {
    id: 'victor-helena',
    title: 'Victor & Helena',
    category: 'Event Website & Microsite',
    description: 'Design og udvikling af en personlig bryllupsside med fokus på klar information, nem tilmelding og en smuk, mobilvenlig oplevelse. Projektet omfattede koncept, visuel design i Figma og frontend‑implementering i WordPress med CMS‑flow for nem opdatering af gæsteinformation.',
    image: '/portfolio/images/projects/project-vogh.webp',
    tags: ['Wordpress', 'Responsive Design', 'UX', 'Figma'],
    screenshotSections: [
    {
      title: 'Desktop Design',
      description: 'Responsivt design optimeret til desktop oplevelse',
      layout: 'desktop',
      screenshots: [
        '/portfolio/images/projects/vogh/prototype-vogh-desktop1.webp',
        '/portfolio/images/projects/vogh/prototype-vogh-desktop2.webp',
        '/portfolio/images/projects/vogh/prototype-vogh-desktop3.webp',
        '/portfolio/images/projects/vogh/prototype-vogh-desktop4.webp',
        '/portfolio/images/projects/vogh/prototype-vogh-desktop5.webp',
      ],
    },
  ],
    caseStudy: {
      year: '2024',
      role: 'Frontend Developer & Web Designer',
      challenge: 'Skabe en enkel, tillidsvækkende og mobiloptimeret bryllupsside der samlede praktisk information (adresser, overnatning, ønskeliste) og gjorde det nemt for gæster at tilmelde sig — uden at kompromittere på æstetik eller privatliv.',
      approach: 'Udarbejdede wireframes og højopløselige designs i Figma med fokus på hurtig adgang til kerneinformation. Prioriterede et kort, overskueligt informationsflow og et simpelt RSVP‑formularflow. Planlagde CMS‑struktur i WordPress så værtsparret selv kunne opdatere praktiske detaljer og ønskeliste uden teknisk hjælp.',
      solution: 'Leverede et responsivt WordPress‑micro‑site med: tydelige sektioner for adresse og overnatning; en integreret ønskeliste; et enkelt, valideret RSVP‑formularflow; og en mobilfokuseret layoutstruktur. Implementerede CMS‑skabeloner og dokumenterede hvordan indhold opdateres i WordPress.',
      results: '• Centraliseret al bryllupsinformation, hvilket reducerede gæsternes spørgsmål via e‑mail\n• Intuitivt RSVP‑flow øgede tilmeldingsraten og gjorde administrationen lettere for værtsparret\n• Mobilvenligt design sikrede god oplevelse for gæster på farten'
    }
  }
];