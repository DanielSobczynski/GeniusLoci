const translations = {
    pl: {
        navServices: "Usługi",
        navWhy: "Dlaczego ja?",
        navPortfolio: "Portfolio",
        navContact: "Kontakt",

        navPackages: "Pakiety",
        packagesTitle: "Gotowe pakiety usług GIS",
        packagesIntro: "Konkretne rozwiązania dla nieruchomości, biznesu i zespołów pracujących z danymi przestrzennymi.",
        packageCta: "Zapytaj o wycenę",
        packagesNoteTitle: "Nie wiesz, który pakiet wybrać?",
        packagesNoteText: "Opisz problem i oczekiwany rezultat — dobiorę odpowiedni zakres. Podane kwoty są orientacyjne; ostateczna cena i termin są potwierdzane po ocenie danych, obszaru i złożoności zadania.",
        packagesLegal: "Spatial Property Check ma charakter informacyjny i nie zastępuje opinii prawnej, urbanistycznej ani pełnego due diligence nieruchomości.",
        packageInquiryPrefix: "Wybrany pakiet: ",
        pkg1Kicker: "Nieruchomości",
        pkg1Desc: "Przestrzenna ocena działki lub nieruchomości przed zakupem, sprzedażą albo rozpoczęciem inwestycji.",
        pkg1Item1: "Otoczenie, infrastruktura i dostępność",
        pkg1Item2: "Uwarunkowania przestrzenne i kontekst MPZP",
        pkg1Item3: "Mapa tematyczna i zwięzły raport PDF",
        pkg1Price: "od 400 zł",
        pkg2Kicker: "Dane i automatyzacja",
        pkg2Desc: "Usprawnienie powtarzalnej pracy z tabelami, plikami i danymi przestrzennymi.",
        pkg2Item1: "Łączenie, czyszczenie i standaryzacja danych",
        pkg2Item2: "Geokodowanie lub operacje przestrzenne",
        pkg2Item3: "Prosty skrypt Python lub automatyczny raport",
        pkg2Price: "od 500 zł",
        pkg3Kicker: "Jakość danych GIS",
        pkg3Desc: "Porządkowanie i naprawa danych GIS, które są niespójne, błędne lub trudne do dalszego wykorzystania.",
        pkg3Item1: "Naprawa geometrii i kontrola poprawności",
        pkg3Item2: "Transformacje układów współrzędnych",
        pkg3Item3: "Deduplikacja i konwersja formatów",
        pkg3Price: "od 400 zł",
        pkg4Kicker: "Procesy GIS B2B",
        pkg4Desc: "Automatyzacja powtarzalnych procesów przetwarzania i aktualizacji danych w środowisku GIS.",
        pkg4Item1: "Modelowanie procesu i dobór narzędzi",
        pkg4Item2: "Skrypt Python / ArcPy lub workflow FME",
        pkg4Item3: "Testy, walidacja i dokumentacja uruchomienia",
        pkg4Price: "od 1 000 zł",
        pkg5Kicker: "Lokalizacja i routing",
        pkg5Desc: "Analiza dostępności, lokalizacji i sieci transportowych wspierająca decyzje biznesowe i logistyczne.",
        pkg5Item1: "Izochrony i obszary obsługi",
        pkg5Item2: "Porównanie lokalizacji i dostępności",
        pkg5Item3: "Routing i analiza sieciowa",
        pkg5Price: "od 800 zł",

        heroSubtitle: "Specjalistyczny konsulting GIS",
        heroTitle: "Analizy przestrzenne GIS dla nieruchomości i biznesu",
        heroDesc: "Duch miejsca ukryty w danych. Analizy przestrzenne, wizualizacje, modelowanie terenu i automatyzacja przetwarzania danych dla biznesu, nauki i rynku nieruchomości.",
        heroBtn: "Porozmawiajmy o Twoim projekcie",

        sectionServicesTitle: "Usługi analiz przestrzennych GIS",

        cardDevTitle: "Analizy GIS dla Deweloperów i Inwestorów",
        cardDevDesc: "Analizy chłonności terenu, optymalizacja ukształtowania działki (LiDAR/NMT), ocena ograniczeń przestrzennych oraz weryfikacja zapisów MPZP.",

        cardOzeTitle: "Analizy GIS dla OZE i Fotowoltaiki",
        cardOzeDesc: "Analizy potencjału solarnego, badania widoczności i oddziaływania krajobrazowego, przesiewanie terenu (site screening) pod farmy PV oraz ocena stref ochronnych.",

        cardRETitle: "Analizy GIS dla Nieruchomości",
        cardREDesc: "Raporty atrakcyjności działek, mapy izochron (czasów dojazdu), uzbrojenia terenu i dostępności infrastruktury ułatwiające obrót nieruchomościami.",

        cardSciTitle: "GIS dla Nauki i Archeologii",
        cardSciDesc: "Zaawansowane przetwarzanie danych przestrzennych, cyfrowe modele terenu, detekcja mikrorzeźby oraz identyfikacja obiektów z danych LiDAR do publikacji.",

        cardB2BTitle: "Biznes i Automatyzacja GIS",
        cardB2BDesc: "Automatyzacja powtarzalnych procesów GIS w Python/ArcPy, tworzenie narzędzi FME oraz dedykowanych aplikacji na platformach ESRI.",

        cardEsgTitle: "Ochrona Środowiska i ESG",
        cardEsgDesc: "Analizy ryzyka powodziowego i suszowego, wyznaczanie stref retencji, analiza miejskich wysp ciepła oraz ocena ryzyk klimatycznych na potrzeby raportowania ESG.",

        cardGeoTitle: "Geomarketing i Analizy Rynkowe",
        cardGeoDesc: "Wyznaczanie stref ciążenia (Catchment Area), analizy demograficzne i przestrzenne nasycenia rynku, wspierające wybór optymalnych lokalizacji dla handlu i usług.",

        cardRoutingTitle: "Routing i Analizy Sieciowe",
        cardRoutingDesc: "Optymalizacja tras dostaw (VRP), modelowanie kosztów transportu, wyznaczanie stref obsługi (Service Areas) oraz analizy dostępności komunikacyjnej dla łańcuchów dostaw.",

        sectionWhyTitle: "Dlaczego Genius Loci?",
        whySubtitle: "Łączę wiedzę geograficzną, analizę danych przestrzennych i technologie GIS, aby przekładać złożone dane na użyteczne informacje.",

        why1Title: "Specjalistyczna wiedza GIS",
        why1Desc: "Analizy przestrzenne, modelowanie terenu, dane LiDAR, analizy sieciowe i automatyzacja procesów GIS.",

        why2Title: "Doświadczenie projektowe",
        why2Desc: "Praca z rzeczywistymi danymi przestrzennymi i projektami wymagającymi dokładności, powtarzalności oraz kontroli jakości.",

        why3Title: "Technologie i automatyzacja",
        why3Desc: "Python, ArcGIS, FME i narzędzia geospatial pozwalające automatyzować powtarzalne zadania i tworzyć dedykowane rozwiązania.",

        why4Title: "Dane, które wspierają decyzje",
        why4Desc: "Nie chodzi tylko o stworzenie mapy. Celem analizy jest dostarczenie informacji, które pomagają lepiej ocenić lokalizację, ryzyko lub potencjał projektu.",

        why5Title: "Indywidualne podejście",
        why5Desc: "Zakres analizy dobieram do konkretnego problemu, dostępnych danych i potrzeb projektu.",

        sectionProcessTitle: "Jak wygląda współpraca?",
        processSubtitle: "Od określenia problemu do gotowego wyniku analizy.",

        process1Title: "Określenie problemu",
        process1Desc: "Ustalamy cel projektu, zakres analizy oraz oczekiwany rezultat.",

        process2Title: "Dane i metodologia",
        process2Desc: "Dobieram odpowiednie dane przestrzenne oraz metody analizy.",

        process3Title: "Analiza GIS",
        process3Desc: "Wykonuję analizę, modelowanie przestrzenne lub automatyzację procesu.",

        process4Title: "Wynik i rekomendacje",
        process4Desc: "Otrzymujesz mapę, raport, aplikację lub inne rozwiązanie dopasowane do projektu.",

        sectionPortfolioTitle: "Przykładowe analizy przestrzenne GIS",
        portfolioSubtitle: "Interaktywne realizacje pokazujące możliwości analiz przestrzennych, modelowania terenu, analiz dostępności i analiz sieciowych.",

        port1Title: "Analiza potencjału i zagrożeń działki",
        port1Desc: "Ocena odległości do infrastruktury, uzbrojenia terenu oraz analiza zagrożeń (strefy zalewowe, osuwiskowe).",

        port2Title: "Analiza widoczności (Viewshed) dla OZE",
        port2Desc: "Modelowanie oddziaływania krajobrazowego i widoczności projektowanej farmy fotowoltaicznej z otaczających terenów.",

        port3Title: "Mapa izochron – Dostępność czasowa",
        port3Desc: "Analiza stref czasu dojazdu (samochodem, pieszo, transportem publicznym) z wybranej nieruchomości.",

        port4Title: "Serwis routingowy dla danych badawczych",
        port4Desc: "Zaawansowana analiza sieciowa i optymalizacja tras dla projektów naukowych, historycznych oraz logistycznych.",

        sectionContactTitle: "Skontaktuj się ze mną",
        contactSubtitle: "Szukasz wsparcia przy analizie przestrzennej lub automatyzacji procesów GIS?",
        contactLinkedin: "Zobacz mój profil",
        contactGoogle: "Profil Firmowy",

        footerRights: "Genius Loci - Analizy Przestrzenne. Wszelkie prawa zastrzeżone."
    },

    en: {
        navServices: "Services",
        navWhy: "Why Me?",
        navPortfolio: "Portfolio",
        navContact: "Contact",

        navPackages: "Packages",
        packagesTitle: "GIS Service Packages",
        packagesIntro: "Practical solutions for real estate, business, and teams working with geospatial data.",
        packageCta: "Request a quote",
        packagesNoteTitle: "Not sure which package is right for you?",
        packagesNoteText: "Describe your problem and desired outcome, and I will recommend the appropriate scope. Prices are indicative; the final quote and delivery time are confirmed after reviewing the data, area, and task complexity.",
        packagesLegal: "Spatial Property Check is an informational service and does not replace legal or planning advice or full real estate due diligence.",
        packageInquiryPrefix: "Selected package: ",
        pkg1Kicker: "Real Estate",
        pkg1Desc: "A spatial assessment of a plot or property before purchase, sale, or investment.",
        pkg1Item1: "Surroundings, infrastructure, and accessibility",
        pkg1Item2: "Spatial constraints and local zoning context",
        pkg1Item3: "Thematic map and concise PDF report",
        pkg1Price: "from PLN 400",
        pkg2Kicker: "Data & Automation",
        pkg2Desc: "Streamlining repetitive work with spreadsheets, files, and geospatial data.",
        pkg2Item1: "Data merging, cleaning, and standardization",
        pkg2Item2: "Geocoding or spatial operations",
        pkg2Item3: "A simple Python script or automated report",
        pkg2Price: "from PLN 500",
        pkg3Kicker: "GIS Data Quality",
        pkg3Desc: "Cleaning and repairing GIS data that is inconsistent, invalid, or difficult to reuse.",
        pkg3Item1: "Geometry repair and validation",
        pkg3Item2: "Coordinate reference system transformations",
        pkg3Item3: "Deduplication and format conversion",
        pkg3Price: "from PLN 400",
        pkg4Kicker: "GIS Workflows B2B",
        pkg4Desc: "Automating repetitive data processing and update workflows in a GIS environment.",
        pkg4Item1: "Workflow assessment and tool selection",
        pkg4Item2: "Python / ArcPy script or FME workflow",
        pkg4Item3: "Testing, validation, and run documentation",
        pkg4Price: "from PLN 1,000",
        pkg5Kicker: "Location & Routing",
        pkg5Desc: "Accessibility, location, and transport network analysis to support business and logistics decisions.",
        pkg5Item1: "Isochrones and service areas",
        pkg5Item2: "Location and accessibility comparison",
        pkg5Item3: "Routing and network analysis",
        pkg5Price: "from PLN 800",

        heroSubtitle: "Specialized GIS Consultancy",
        heroTitle: "GIS Spatial Analysis for Real Estate and Business",
        heroDesc: "The spirit of a place revealed through data. Spatial analysis, visualization, terrain modeling, and data processing automation for business, research, and real estate.",
        heroBtn: "Let's discuss your project",

        sectionServicesTitle: "GIS Spatial Analysis Services",

        cardDevTitle: "GIS Analysis for Developers & Investors",
        cardDevDesc: "Site capacity analysis, terrain optimization based on LiDAR/DEM data, spatial constraint evaluation, and zoning plan verification.",

        cardOzeTitle: "GIS Analysis for Renewable Energy & Solar PV",
        cardOzeDesc: "Solar potential assessment, visibility and landscape impact analysis, PV site screening, and environmental constraint mapping.",

        cardRETitle: "GIS Analysis for Real Estate",
        cardREDesc: "Property attractiveness reports, isochrone travel-time mapping, utility availability, and infrastructure analysis to support real estate transactions.",

        cardSciTitle: "GIS for Science & Archaeology",
        cardSciDesc: "Advanced spatial data processing, digital elevation models, micro-relief detection, and LiDAR-based feature identification for research and publications.",

        cardB2BTitle: "Business & GIS Automation",
        cardB2BDesc: "Automation of repetitive GIS workflows in Python/ArcPy, FME tools, and custom spatial application development on ESRI platforms.",

        cardEsgTitle: "Environment & ESG Analytics",
        cardEsgDesc: "Flood and drought risk analysis, retention zone mapping, urban heat island assessment, and climate risk evaluation for ESG reporting.",

        cardGeoTitle: "Geomarketing & Market Analysis",
        cardGeoDesc: "Catchment area delineation, spatial demographic analysis, and market saturation assessment to support retail and service location planning.",

        cardRoutingTitle: "Routing & Network Analysis",
        cardRoutingDesc: "Delivery route optimization (VRP), transportation cost modeling, service area generation, and accessibility analysis for supply chains.",

        sectionWhyTitle: "Why Genius Loci?",
        whySubtitle: "I combine geographic knowledge, spatial data analysis, and GIS technologies to turn complex data into useful information.",

        why1Title: "Specialized GIS Expertise",
        why1Desc: "Spatial analysis, terrain modeling, LiDAR data, network analysis, and GIS workflow automation.",

        why2Title: "Project Experience",
        why2Desc: "Experience working with real-world spatial data and projects requiring accuracy, repeatability, and quality control.",

        why3Title: "Technology & Automation",
        why3Desc: "Python, ArcGIS, FME, and geospatial tools for automating repetitive tasks and building dedicated solutions.",

        why4Title: "Data That Supports Decisions",
        why4Desc: "The goal is not simply to create a map, but to provide information that helps assess a location, risk, or project potential.",

        why5Title: "Individual Approach",
        why5Desc: "The scope of each analysis is tailored to the specific problem, available data, and project requirements.",

        sectionProcessTitle: "How Does the Process Work?",
        processSubtitle: "From defining the problem to delivering the final analysis.",

        process1Title: "Define the Problem",
        process1Desc: "We establish the project objective, analysis scope, and expected outcome.",

        process2Title: "Data & Methodology",
        process2Desc: "I select the appropriate spatial data and analytical methods.",

        process3Title: "GIS Analysis",
        process3Desc: "I perform the analysis, spatial modeling, or process automation.",

        process4Title: "Results & Recommendations",
        process4Desc: "You receive a map, report, application, or other solution tailored to the project.",

        sectionPortfolioTitle: "GIS Spatial Analysis Portfolio",
        portfolioSubtitle: "Interactive projects demonstrating spatial analysis, terrain modeling, accessibility analysis, and network analysis.",

        port1Title: "Site Potential & Hazard Analysis",
        port1Desc: "Distance assessment to infrastructure and utilities, including flood and landslide risk zone analysis.",

        port2Title: "Viewshed Analysis for Renewable Energy",
        port2Desc: "Landscape impact modeling and visibility assessment for proposed photovoltaic installations.",

        port3Title: "Isochrone Map – Accessibility & Travel Time",
        port3Desc: "Travel time zone analysis by car, walking, and public transport from a selected property.",

        port4Title: "Routing Service for Research Data",
        port4Desc: "Advanced network analysis and route optimization for academic, historical, and logistics projects.",

        sectionContactTitle: "Get in Touch",
        contactSubtitle: "Looking for spatial analysis support or GIS process automation?",
        contactLinkedin: "View my profile",
        contactGoogle: "Business Profile",

        footerRights: "Genius Loci - Spatial Analytics. All rights reserved."
    }
};


let selectedPackageName = "";

function updateSelectedPackageLine() {
    const selectedPackageLine = document.getElementById('selected-package');
    if (!selectedPackageLine || !selectedPackageName) return;
    const lang = document.documentElement.lang === 'en' ? 'en' : 'pl';
    const prefix = translations[lang].packageInquiryPrefix || '';
    selectedPackageLine.textContent = prefix + selectedPackageName;
    selectedPackageLine.hidden = false;
}


function setLanguage(lang) {
    localStorage.setItem('preferredLang', lang);

    // Aktualizacja języka dokumentu dla SEO i czytników ekranu
    document.documentElement.lang = lang;

    // Aktualizacja wszystkich elementów z data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');

        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    // Aktualizacja aktywnego przycisku języka
    const btnPl = document.getElementById('btn-pl');
    const btnEn = document.getElementById('btn-en');

    if (btnPl && btnEn) {
        btnPl.classList.toggle('active', lang === 'pl');
        btnEn.classList.toggle('active', lang === 'en');
    }

    if (typeof updateSelectedPackageLine === 'function') updateSelectedPackageLine();

    // Aktualizacja języka interaktywnych map
    const mapIframes = document.querySelectorAll('iframe.portfolio-map');

    mapIframes.forEach(iframe => {
        if (iframe.src) {
            const baseUrl = iframe.src.split('?')[0];
            iframe.src = `${baseUrl}?lang=${lang}`;
        }
    });
}


document.addEventListener('DOMContentLoaded', () => {

    // Domyślnie język polski
    const savedLang = localStorage.getItem('preferredLang') || 'pl';

    setLanguage(savedLang);

    // Przyciski zmiany języka
    const btnPl = document.getElementById('btn-pl');
    const btnEn = document.getElementById('btn-en');

    if (btnPl) {
        btnPl.addEventListener('click', () => setLanguage('pl'));
    }

    if (btnEn) {
        btnEn.addEventListener('click', () => setLanguage('en'));
    }

    // Wybór pakietu i przygotowanie wiadomości e-mail z tematem zapytania.
    const contactEmail = document.getElementById('contact-email');

    document.querySelectorAll('.package-btn').forEach(button => {
        button.addEventListener('click', () => {
            selectedPackageName = button.dataset.package || '';
            updateSelectedPackageLine();

            if (contactEmail && selectedPackageName) {
                const lang = document.documentElement.lang === 'en' ? 'en' : 'pl';
                const subject = `Genius Loci – ${selectedPackageName}`;
                const body = lang === 'en'
                    ? `Hello,\\n\\nI am interested in the ${selectedPackageName} package. Please contact me to discuss the scope and quote.\\n\\nBest regards,`
                    : `Dzień dobry,\\n\\nInteresuje mnie pakiet ${selectedPackageName}. Proszę o kontakt w sprawie zakresu i wyceny.\\n\\nPozdrawiam,`;
                contactEmail.href = `mailto:geniuslocids@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            }
        });
    });

    // Aktualny rok w stopce
    const yearSpan = document.getElementById('year');

    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});