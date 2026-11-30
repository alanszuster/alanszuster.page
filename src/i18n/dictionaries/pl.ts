import type { Dictionary } from "./en";

// Polish marks gender in first-person past tense ("rozwijałem" / "rozwijałam"),
// so the texts use present tense and noun phrases ("Udział w…", "Projekt i
// budowa…") instead. Technical terms that Polish engineers use in English
// (platform engineering, landing zone, pipeline, skills) are kept as they are.
export const pl: Dictionary = {
  meta: {
    title: "Alan Szuster - Site Reliability Engineer",
    description:
      "Site Reliability Engineer w obszarze chmury, platform i AI: produkcyjny Kubernetes na GKE i AKS, GCP i Azure, Terraform, agenci AI.",
    keywords: [
      "Alan Szuster",
      "Site Reliability Engineer",
      "SRE",
      "Kubernetes",
      "GKE",
      "AKS",
      "Google Cloud",
      "Azure",
      "Terraform",
      "DevOps",
      "Platform Engineering",
      "agenci AI",
    ],
    ogLocale: "pl_PL",
  },
  nav: {
    ariaLabel: "Nawigacja główna",
    skipLink: "Przejdź do treści",
    homeAria: "Przejdź do sekcji głównej",
    logoAlt: "Logo AS",
    toggleMenu: "Przełącz menu mobilne",
    home: "Strona główna",
    about: "O mnie",
    experience: "Doświadczenie",
    projects: "Projekty",
    skills: "Umiejętności",
    playground: "AI/ML Playground",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "E-mail",
    switch: { label: "EN", name: "English", lang: "en" },
  },
  hero: {
    eyebrow:
      "Cloud • Platform • DevOps • AIOps • Software Engineering • AI Engineering",
    subtitle: "Site Reliability Engineer",
    // Typed out one after another in the terminal line under the title.
    typed: [
      "Kubernetes na GKE i AKS",
      "Terraform i IaC",
      "Agenci AI i MCP",
      "Obciążenia GPU i LLM",
      "Platform engineering",
    ],
    intro:
      "Zajmuję się infrastrukturą chmurową i platform engineeringiem w GCP i Azure, ze szczególnym naciskiem na Kubernetes, orkiestrację kontenerów, Infrastructure as Code, automatyzację CI/CD i środowiska cloud-native.",
    detail:
      "Projektuję, utrzymuję i ulepszam infrastrukturę, automatyzuję procesy oraz tworzę narzędzia i rozwiązania w Pythonie, Terraformie, JavaScripcie, Node.js, TypeScripcie i Bashu. Pracuję zarówno nad infrastrukturą, jak i nad rozwojem w obszarze AI/ML, w tym nad obciążeniami GPU, modelami LLM, uczeniem maszynowym i rozwiązaniami Agentic AI.",
    downloadCv: "Pobierz CV",
    contact: "Napisz do mnie",
    photoAlt: "Portret Alana Szustera",
  },
  about: {
    title: "O mnie",
    paragraphs: [
      "Pracuję jako Cloud & AI Engineer w obszarze infrastruktury chmurowej, platform engineeringu, automatyzacji i nowoczesnych technologii AI, w tym Agentic AI, modeli LLM i uczenia maszynowego.",
      "Na co dzień projektuję i utrzymuję środowiska chmurowe, zajmuję się Infrastructure as Code (IaC), tworzę automatyzacje i koduję rozwiązania rzeczywistych problemów inżynierskich. Rozwijam też rozwiązania oparte na AI, integruję modele LLM i agentów AI z praktycznymi procesami oraz eksperymentuję z nowymi podejściami do automatyzacji, systemów inteligentnych i aplikacji opartych na AI.",
    ],
  },
  experience: {
    title: "Doświadczenie",
    company: "Salling Group A/S",
    roles: [
      {
        title: "Site Reliability Engineer",
        period: "maj 2024 — obecnie",
        summary:
          "Utrzymanie produkcyjnych platform Kubernetes i chmurowych w GCP i Azure, a także agentów AI i obciążeń ML.",
      },
      {
        title: "ServiceNow Developer",
        period: "gru 2022 — maj 2024",
        summary:
          "Rozwój i integracja platformy ServiceNow: ITSM i aplikacje dedykowane.",
      },
      {
        title: "IT Operator",
        period: "sty 2022 — lis 2022",
        summary:
          "Wsparcie pierwszej linii dla aplikacji biznesowych używanych w handlu detalicznym.",
      },
    ],
  },
  projects: {
    title: "Projekty",
    lead: "Wybrane projekty z pracy i z mojego czasu wolnego.",
    readMore: "Czytaj więcej →",
    readMoreAria: "Czytaj więcej o projekcie: {title}",
    work: [
      {
        title: "Migracja z OpenShift do GKE",
        summary:
          "Udział w migracji ponad 300 produkcyjnych aplikacji z OpenShift do GKE Autopilot w Szwecji, w tym nowa landing zone, infrastruktura sieciowa, integracje z bazami danych i całkowicie przebudowany pipeline CI/CD.",
        tags: ["GKE Autopilot", "Migracja", "CI/CD", "Sieci"],
      },
      {
        title: "Migracja centrum danych on-prem do Azure VMware Solution",
        summary:
          "Udział w przeniesieniu około 700 maszyn wirtualnych wraz z bazami danych z lokalnego centrum danych do Azure VMware Solution (AVS).",
        tags: ["Azure", "AVS", "Migracja"],
      },
      {
        title: "Agentic AI Fashion Trendbook",
        summary:
          "Projekt i budowa rozwiązania agentowego AI do prognozowania trendów modowych w dziale tekstyliów. Zbiera i analizuje dane z internetu i mediów społecznościowych, wskazuje sezony mody i generuje raporty trendów dla projektantów, dostępne w aplikacji webowej opartej o Azure Blob Storage.",
        tags: ["Agentic AI", "Azure"],
      },
      {
        title: "Wewnętrzny agentowy asystent AI dla chmury",
        summary:
          "Projekt i budowa wewnętrznego agentowego asystenta AI dla procesów inżynierskich. Łączy wiele skills, narzędzi i serwerów MCP, aby automatyzować zadania zespołu.",
        tags: ["Agentic AI", "MCP"],
      },
      {
        title: "Wdrażanie obciążeń AI/ML, Auki-Labs",
        summary:
          "Udział we wdrażaniu obciążeń AI/ML w środowisku GKE Salling Group: obciążenia GPU, konfiguracja infrastruktury, pipeline'y CI/CD, sieci, WAF i klaster Redis.",
        tags: ["GKE", "GPU", "WAF", "Redis"],
      },
      {
        title: "Automatyczne skalowanie AlloyDB",
        summary:
          "Automatyczne skalowanie pionowe i poziome AlloyDB na podstawie metryk CPU i pamięci, dla dynamicznego dopasowania zasobów i efektywniejszego wykorzystania infrastruktury.",
        tags: ["AlloyDB", "Google Cloud", "Automatyzacja"],
      },
      {
        title: "Sieci w chmurze i łączność hybrydowa",
        summary:
          "Praca nad architekturą sieci w GCP i Azure: projekt VPC/VNet, routing, równoważenie obciążenia i bezpieczna łączność między chmurą a środowiskami on-premises.",
        tags: ["GCP", "Azure", "VPC / VNet"],
      },
      {
        title: "Platform engineering GKE i AKS",
        summary:
          "Platformy Kubernetes w Google Cloud i Azure: zarządzanie klastrami, provisioning, wdrożenia aplikacji, sieci, integracje CI/CD i automatyzacja, na GKE Autopilot, GKE Standard i AKS.",
        tags: ["GKE", "AKS", "Kubernetes"],
      },
    ],
    items: {
      doodleai: {
        title: "DoodleAI: API do rozpoznawania szkiców",
        summary:
          "Sieć CNN rozpoznająca odręczne szkice w 120 kategoriach, udostępniona jako API. Skuteczność top-1: 92%. Zasila AI Playground na tej stronie.",
        description: [
          "DoodleAI to REST API rozpoznające odręczne szkice. Konwolucyjna sieć neuronowa wytrenowana na zbiorze Quick, Draw! od Google klasyfikuje rysunek do jednej ze 120 kategorii i zwraca trzy najbardziej prawdopodobne odpowiedzi.",
          "Zasila AI Playground na tej stronie. Przeglądarka przycina i przerysowuje Twój szkic tak, aby pasował do danych treningowych, a trasy API tej strony wywołują DoodleAI po stronie serwera, dzięki czemu dane uwierzytelniające nigdy nie trafiają do przeglądarki.",
          "Model został wytrenowany na darmowym GPU w Kaggle (T4 x2) i jest serwowany przez ONNX Runtime z aplikacji Flask w Dockerze, wdrażanej na Hugging Face Spaces przez GitHub Actions.",
        ],
        highlights: [
          "Skuteczność 92,09% top-1 i 98,41% top-3 na 120 000 rysunków testowych (po 1000 na klasę).",
          "Kalibracja prawdopodobieństw obniżyła oczekiwany błąd kalibracji z 0,0656 do 0,0194.",
          "Pipeline treningowy z zapisem eksperymentów i bramką decydującą, który model trafia na produkcję.",
          "Uwierzytelnianie i limit żądań na adres IP dla każdego endpointu poza publiczną sondą stanu.",
        ],
        linkLabels: { github: "Zobacz na GitHubie", live: "Wypróbuj na żywo" },
      },
      portfolio: {
        title: "Ta strona",
        summary:
          "Portfolio w Next.js z działającym AI Playground, ochroną przed botami i pipeline'em CI wdrażającym na Vercel.",
        description: [
          "Ta strona to aplikacja Next.js napisana w TypeScripcie. Poza zwykłymi sekcjami zawiera działający AI Playground: rysujesz na płótnie, a model zgaduje, co to jest.",
          "Playground komunikuje się z własnymi trasami API strony, które wywołują DoodleAI po stronie serwera z użyciem krótkotrwałych tokenów wystawianych przez Vercel, więc nie ma wspólnego sekretu do przechowywania ani wycieku.",
          "Strony są renderowane po stronie serwera, więc wyszukiwarki widzą pełną treść bez uruchamiania JavaScriptu. Metadane, dane strukturalne, sitemapę i manifest generuje Next.js. Strona jest dostępna po angielsku i po polsku.",
        ],
        highlights: [
          "Limitowanie żądań i wykrywanie botów na brzegu sieci, walidacja danych wejściowych w trasach API.",
          "GitHub Actions uruchamia lint, sprawdzanie typów, testy i audyt zależności przy każdej zmianie, a main wdraża się na Vercel.",
          "Rygorystyczne nagłówki bezpieczeństwa, w tym Content Security Policy.",
          "Testy w Jest i React Testing Library dla komponentów i tras API.",
        ],
        linkLabels: { github: "Zobacz na GitHubie" },
      },
    },
  },
  projectPage: {
    homeAria: "Przejdź do strony głównej",
    allProjects: "← Wszystkie projekty",
    crumbHome: "Strona główna",
    crumbProjects: "Projekty",
    stackLabel: "Stos technologiczny",
    about: "O projekcie",
    highlights: "Najważniejsze",
    back: "← Wróć do wszystkich projektów",
    type: "Projekt",
  },
  skills: {
    title: "Umiejętności",
    lead: "Stos technologiczny, którego używam na co dzień przy platformach, chmurze i AI.",
  },
  notFound: {
    title: "Nie znaleziono strony",
    text: "Strona, której szukasz, nie istnieje.",
    redirecting: "Przekierowanie na stronę główną za 3 sekundy...",
    goHome: "Przejdź na stronę główną",
  },
  playground: {
    title: "AI Playground",
    subtitle: "Narysuj szkic, a model spróbuje go rozpoznać.",
    aboutIntro: "To działające demo projektu",
    aboutLink: "doodleai",
    aboutRest:
      ", mojego własnego systemu rozpoznawania szkiców. Autorska konwolucyjna sieć neuronowa, wytrenowana na zbiorze Quick, Draw! od Google, rozpoznaje 120 kategorii rysunków odręcznych i zwraca trzy najbardziej prawdopodobne odpowiedzi wraz z poziomem pewności.",
    facts: [
      "Python + TensorFlow",
      "Autorska sieć CNN",
      "REST API z uwierzytelnianiem OIDC i limitowaniem żądań",
      "Docker",
      "Hosting na Hugging Face Spaces",
    ],
    note: "Twój rysunek trafia przez serwer tej strony do API modelu, więc dane uwierzytelniające nigdy nie trafiają do Twojej przeglądarki. Demo ma limit żądań, więc zrób krótką przerwę między kolejnymi próbami.",
    apiStatus: "Status API:",
    health: {
      healthy: "sprawne",
      unhealthy: "niesprawne",
      notReachable: "niedostępne",
      auth_failed: "API jest dostępne, ale uwierzytelnianie się nie powiodło",
      model_unavailable: "API jest dostępne, ale model nie jest załadowany",
      unreachable: "API jest niedostępne",
      misconfigured: "API nie jest skonfigurowane",
    },
    canvasLabel: "Pole do rysowania. Rysuj myszką, palcem lub rysikiem.",
    undo: "Cofnij",
    clear: "Wyczyść",
    predict: "Rozpoznaj rysunek",
    predicting: "Rozpoznawanie…",
    getClasses: "Pokaż kategorie",
    getRandom: "Losuj kategorię",
    slowNotice:
      "Budzenie modelu, pierwsze rozpoznanie może potrwać dłużej…",
    topGuesses: "Najlepsze odpowiedzi",
    lowConfidence:
      "Model nie jest tego pewien. Spróbuj narysować jeden prosty obiekt, duży, jedną ciągłą linią.",
    knownClasses: "Znane kategorie:",
    tryToDraw: "Spróbuj narysować:",
    hit: "Trafione! Model to rozpoznał.",
    close: "Blisko! To było w trzech najlepszych odpowiedziach modelu.",
    miss: "Tym razem się nie udało. Wyczyść i spróbuj ponownie.",
    errorLabel: "Błąd:",
    you: "Ty",
    errors: {
      drawFirst: "Najpierw coś narysuj, a potem uruchom rozpoznawanie.",
      connect: "Nie udało się połączyć z serwerem",
      timeout: "Model odpowiadał zbyt długo. Spróbuj ponownie.",
      byStatus: {
        400: "Nie udało się przetworzyć rysunku. Narysuj coś i spróbuj ponownie.",
        429: "Zbyt wiele prób w krótkim czasie. Poczekaj minutę i spróbuj ponownie.",
        403: "Nie udało się zweryfikować Twojej przeglądarki. Odśwież stronę i spróbuj ponownie.",
        504: "Model odpowiadał zbyt długo. Spróbuj ponownie.",
      },
      generic: "Wystąpił błąd",
      preferApiMessage: false,
    },
    log: {
      title: "Dziennik żądań",
      note: "Tylko żądania Twojej przeglądarki. Bez logów serwera.",
      empty: "Czekam na pierwsze żądanie…",
    },
    howTitle: "Jak korzystać:",
    how: [
      "Narysuj na płótnie jeden prosty obiekt myszką, palcem lub rysikiem",
      "Kliknij „Rozpoznaj rysunek”, aby AI przeanalizowało Twoje dzieło",
      "Szkic jest automatycznie przycinany, centrowany i skalowany do postaci zgodnej z danymi treningowymi, zanim zostanie wysłany",
      "Użyj „Pokaż kategorie”, aby zobaczyć wszystkie dostępne kategorie rysunków",
      "Użyj „Losuj kategorię”, aby dostać wyzwanie: model powie, czy się udało",
      "Kliknij „Wyczyść”, aby zacząć od nowa",
    ],
  },
};
