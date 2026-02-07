const quizData = {
    categories: [
        {
            id: "historie",
            name: "Historie",
            icon: "📜",
            questions: [
                { q: "Hvilket år fikk Norge sin grunnlov?", a: "1814" },
                { q: "Hvem var Norges første konge etter unionsoppløsningen i 1905?", a: "Kong Haakon VII" },
                { q: "Hvilket år falt Berlinmuren?", a: "1989" },
                { q: "Hvem var den første presidenten i USA?", a: "George Washington" },
                { q: "Hvilket slag i 1030 førte til Olav den helliges død?", a: "Slaget på Stiklestad" },
                { q: "Når startet første verdenskrig?", a: "1914" },
                { q: "Hvem oppdaget Amerika i 1492?", a: "Kristoffer Columbus" },
                { q: "Når begynte den tyske okkupasjonen av Norge?", a: "9. april 1940" },
                { q: "Hvem var Julius Caesar?", a: "Romersk diktator og hærfører" },
                { q: "Hvilket år landet mennesker på månen første gang?", a: "1969" },
                { q: "Hva het den norske kongen som samlet Norge til ett rike?", a: "Harald Hårfagre" },
                { q: "Hvem var Napoleon Bonaparte?", a: "Fransk keiser og militær leder" },
                { q: "Når ble FN grunnlagt?", a: "1945" },
                { q: "Hvem var Kleopatra?", a: "Den siste farao av Egypt" },
                { q: "Hvilket vikingskip ble funnet i Vestfold i 1904?", a: "Osebergskipet" }
            ]
        },
        {
            id: "geografi",
            name: "Geografi",
            icon: "🗺️",
            questions: [
                { q: "Hva er Norges lengste fjord?", a: "Sognefjorden (205 km)" },
                { q: "Hva er verdens høyeste fjell?", a: "Mount Everest (8849 m)" },
                { q: "Hva heter Norges høyeste fjell?", a: "Galdhøpiggen (2469 m)" },
                { q: "Hvilken elv er verdens lengste?", a: "Nilen (ca. 6650 km)" },
                { q: "Hva heter Norges største innsjø?", a: "Mjøsa" },
                { q: "Hva er verdens største land i areal?", a: "Russland" },
                { q: "Hvilken øygruppe tilhører Norge og ligger langt nord?", a: "Svalbard" },
                { q: "Hva er hovedstaden i Australia?", a: "Canberra" },
                { q: "Hva heter den lengste elven i Norge?", a: "Glomma (621 km)" },
                { q: "Hvilken ørken er verdens største?", a: "Sahara" },
                { q: "Hva er Norges sørligste punkt på fastlandet?", a: "Lindesnes" },
                { q: "Hvor mange kontinenter finnes det?", a: "7" },
                { q: "Hva heter platået mellom Oslo og Bergen?", a: "Hardangervidda" },
                { q: "Hvilken kanal forbinder Atlanterhavet og Stillehavet?", a: "Panamakanalen" },
                { q: "Hva er hovedstaden i Canada?", a: "Ottawa" }
            ]
        },
        {
            id: "kultur",
            name: "Kultur og Kunst",
            icon: "🎭",
            questions: [
                { q: "Hvilken norsk kunstner malte 'Skrik'?", a: "Edvard Munch" },
                { q: "Hvem malte Mona Lisa?", a: "Leonardo da Vinci" },
                { q: "Hvilken forfatter skrev 'Et dukkehjem'?", a: "Henrik Ibsen" },
                { q: "Hvem skrev 'Romeo og Julie'?", a: "William Shakespeare" },
                { q: "Hvilken komponist er kjent for 'Peer Gynt-suiten'?", a: "Edvard Grieg" },
                { q: "Hvem komponerte den 9. symfonien med 'Ode til gleden'?", a: "Ludwig van Beethoven" },
                { q: "Hva feires 17. mai i Norge?", a: "Grunnlovsdagen / Nasjonaldagen" },
                { q: "Hvem skrev 'Harry Potter'-bøkene?", a: "J.K. Rowling" },
                { q: "Hvilken norsk forfatter vant Nobelprisen i litteratur i 1928?", a: "Sigrid Undset" },
                { q: "Hvem malte taket i Det sixtinske kapell?", a: "Michelangelo" },
                { q: "Hva er 'rosemaling'?", a: "Tradisjonell norsk dekorativ malingsteknikk" },
                { q: "Hvem skrev '1984'?", a: "George Orwell" },
                { q: "Hvilken by arrangerer årlig Festspillene i Norge?", a: "Bergen" },
                { q: "Hvem komponerte 'De fire årstider'?", a: "Antonio Vivaldi" },
                { q: "Hva er en 'stavkirke'?", a: "Middelaldersk trekirke bygget med staver" }
            ]
        },
        {
            id: "vitenskap",
            name: "Vitenskap",
            icon: "🔬",
            questions: [
                { q: "Hva er det kjemiske symbolet for vann?", a: "H₂O" },
                { q: "Hvem utviklet relativitetsteorien?", a: "Albert Einstein" },
                { q: "Hva er lysets hastighet (ca.)?", a: "300 000 km/s" },
                { q: "Hvilken planet er nærmest solen?", a: "Merkur" },
                { q: "Hvem oppdaget penicillin?", a: "Alexander Fleming" },
                { q: "Hva er det største organet i menneskekroppen?", a: "Huden" },
                { q: "Hvilken norsk forsker fikk Nobelpris for hjerneforskning i 2014?", a: "May-Britt og Edvard Moser" },
                { q: "Hva er DNA en forkortelse for?", a: "Deoksyribonukleinsyre" },
                { q: "Hvor mange planeter er det i solsystemet?", a: "8" },
                { q: "Hvem formulerte tyngdeloven?", a: "Isaac Newton" },
                { q: "Hva er fotosyntese?", a: "Prosessen der planter lager sukker fra sollys" },
                { q: "Hva er absolutt nullpunkt i Celsius?", a: "-273,15 °C" },
                { q: "Hvilken forsker er kjent for evolusjonsteorien?", a: "Charles Darwin" },
                { q: "Hva er atomnummeret til karbon?", a: "6" },
                { q: "Hvem oppfant telefonen?", a: "Alexander Graham Bell" }
            ]
        },
        {
            id: "sport",
            name: "Sport",
            icon: "⚽",
            questions: [
                { q: "Hvilken idrett er Norge best på i vinter-OL?", a: "Langrenn" },
                { q: "Hvilket land har vunnet flest VM i fotball?", a: "Brasil (5 ganger)" },
                { q: "Hvem har flest Grand Slam-titler i tennis (herrer)?", a: "Novak Djokovic" },
                { q: "Hvilken by arrangerte vinter-OL i 1994?", a: "Lillehammer" },
                { q: "Hvem er Erling Braut Haaland?", a: "Norsk fotballspiller (Manchester City)" },
                { q: "Hvor mange spillere er det på et fotballag?", a: "11" },
                { q: "Hvem vant flest gullmedaljer i OL av norske utøvere?", a: "Marit Bjørgen (8 gull)" },
                { q: "Hvilket land er cricket mest populært i?", a: "India" },
                { q: "Hvem er Magnus Carlsen?", a: "Verdensmester i sjakk" },
                { q: "Hvor arrangeres Tour de France?", a: "Frankrike" },
                { q: "Hvilket norsk fotballag har vunnet flest ligatitler?", a: "Rosenborg BK" },
                { q: "Hvem er Usain Bolt?", a: "Jamaicansk sprinter, verdens raskeste mann" },
                { q: "Hva kalles langrennsløpet fra Rena til Lillehammer?", a: "Birkebeinerrennet" },
                { q: "Hvor mange runder er det i en boksekamp (profesjonell)?", a: "12 runder" },
                { q: "Hvem er den mestvinnende Formel 1-føreren?", a: "Lewis Hamilton / Michael Schumacher (7 titler)" }
            ]
        },
        {
            id: "mat",
            name: "Mat og Drikke",
            icon: "🍽️",
            questions: [
                { q: "Hva er brunost laget av?", a: "Myse (fra geit- eller kumelk)" },
                { q: "Hvilket land kommer sushi fra?", a: "Japan" },
                { q: "Hva er hovedingrediensen i guacamole?", a: "Avokado" },
                { q: "Hva er 'rakfisk'?", a: "Fermentert ørret eller røye" },
                { q: "Hvilket land kommer pizza opprinnelig fra?", a: "Italia" },
                { q: "Hva er tradisjonell 'rømmegrøt'?", a: "Grøt laget av rømme og mel" },
                { q: "Hva er saffran?", a: "Verdens dyreste krydder, fra krokusblomster" },
                { q: "Hvilken drikk er Norges nasjonalsprit?", a: "Akevitt" },
                { q: "Hva er 'paella'?", a: "Spansk risrett med sjømat/kjøtt" },
                { q: "Hva er 'smalahove'?", a: "Kokt eller røkt sauehode (vestlandsrett)" },
                { q: "Hvilket land kommer tacos opprinnelig fra?", a: "Mexico" },
                { q: "Hva er 'fenalår'?", a: "Saltet og tørket lammelår" },
                { q: "Hva er wasabi?", a: "Japansk pepperrot, sterk grønn pasta" },
                { q: "Hva er Grandiosa?", a: "Norges mest solgte frossenpizza" },
                { q: "Hvilket land er kjent for croissanter?", a: "Frankrike" }
            ]
        },
        {
            id: "musikk",
            name: "Musikk",
            icon: "🎵",
            questions: [
                { q: "Hvilken norsk artist er kjent for sangen 'Take On Me'?", a: "a-ha" },
                { q: "Hvem er kjent som 'King of Pop'?", a: "Michael Jackson" },
                { q: "Hva heter Norges nasjonalsang?", a: "Ja, vi elsker dette landet" },
                { q: "Hvilket band sang 'Bohemian Rhapsody'?", a: "Queen" },
                { q: "Hvilken norsk DJ er kjent for tropisk house?", a: "Kygo" },
                { q: "Hvem er kjent som 'Queen of Pop'?", a: "Madonna" },
                { q: "Hvem skrev musikken til Peer Gynt?", a: "Edvard Grieg" },
                { q: "Hvilket band er kjent for 'Stairway to Heaven'?", a: "Led Zeppelin" },
                { q: "Hvem synger 'Runaway' (2015)?", a: "Aurora" },
                { q: "Hvem var frontfigur i Nirvana?", a: "Kurt Cobain" },
                { q: "Hva heter det tradisjonelle norske instrumentet som ligner en fele?", a: "Hardingfele" },
                { q: "Hvilket band sang 'Yesterday'?", a: "The Beatles" },
                { q: "Hvilken norsk artist vant Eurovision i 1985?", a: "Bobbysocks" },
                { q: "Hvem komponerte 'Für Elise'?", a: "Ludwig van Beethoven" },
                { q: "Hvilken norsk rapper er kjent som 'Karpe'?", a: "Karpe (Magdi og Chirag)" }
            ]
        },
        {
            id: "film",
            name: "Film og TV",
            icon: "🎬",
            questions: [
                { q: "Hvilken film vant Oscar for beste film i 2020?", a: "Parasite" },
                { q: "Hvem spiller James Bond i 'No Time to Die'?", a: "Daniel Craig" },
                { q: "Hvilken regissør laget 'Titanic' og 'Avatar'?", a: "James Cameron" },
                { q: "Hva heter trollmannskolen i Harry Potter?", a: "Galtvort (Hogwarts)" },
                { q: "Hvem regisserte 'Kon-Tiki' (2012)?", a: "Joachim Rønning og Espen Sandberg" },
                { q: "Hvilken skuespiller spiller Iron Man?", a: "Robert Downey Jr." },
                { q: "Hva heter TV-serien om en kjemilærer som lager metamfetamin?", a: "Breaking Bad" },
                { q: "Hvilken norsk film vant publikumsprisen i Berlin 2022?", a: "Verdens verste menneske" },
                { q: "Hvem regisserte 'The Dark Knight'-trilogien?", a: "Christopher Nolan" },
                { q: "Hva heter den norske TV-serien om ungdom på Hartvig Nissen?", a: "Skam" },
                { q: "Hvem spiller Gandalf i 'Ringenes Herre'?", a: "Ian McKellen" },
                { q: "Hvilken animasjonsstudio laget 'Toy Story'?", a: "Pixar" },
                { q: "Hva heter hovedpersonen i 'The Matrix'?", a: "Neo" },
                { q: "Hvem spiller Joker i filmen fra 2019?", a: "Joaquin Phoenix" },
                { q: "Hvilken norsk skuespillerinne var med i 'Ex Machina'?", a: "Sonoya Mizuno er ikke norsk - filmen har ingen norske skuespillere" }
            ]
        },
        {
            id: "natur",
            name: "Natur og Dyr",
            icon: "🦌",
            questions: [
                { q: "Hva er Norges nasjonalfugl?", a: "Fossekall" },
                { q: "Hva er verdens største dyr?", a: "Blåhval" },
                { q: "Hva kalles nordlyset på latin?", a: "Aurora borealis" },
                { q: "Hvilket dyr er kjent for å sove 20 timer om dagen?", a: "Koala (eller dovendyr)" },
                { q: "Hva er Norges nasjonalblomst?", a: "Bergfrue" },
                { q: "Hvor mange bein har en edderkopp?", a: "8" },
                { q: "Hva kalles den største isbreen i Norge?", a: "Jostedalsbreen" },
                { q: "Hva er verdens raskeste landdyr?", a: "Gepard" },
                { q: "Hva er 'midnattssol'?", a: "Sol som ikke går ned om sommeren i nord" },
                { q: "Hvilken fugl kan fly baklengs?", a: "Kolibri" },
                { q: "Hvilke store rovdyr lever i Norge? (nevn ett)", a: "Bjørn, ulv, gaupe eller jerv" },
                { q: "Hva er verdens største regnskog?", a: "Amazonas" },
                { q: "Hva er 'moltebær'?", a: "En oransje bær som vokser på myr" },
                { q: "Hvor mange hjerter har en blekksprut?", a: "3" },
                { q: "Hva er 'polarnatt'?", a: "Periode uten dagslys om vinteren i nord" }
            ]
        },
        {
            id: "teknologi",
            name: "Teknologi",
            icon: "💻",
            questions: [
                { q: "Hvem grunnla Microsoft?", a: "Bill Gates og Paul Allen" },
                { q: "Hva står 'HTML' for?", a: "HyperText Markup Language" },
                { q: "Hvem grunnla Apple sammen med Steve Wozniak?", a: "Steve Jobs" },
                { q: "Hva er 'Opera Software' kjent for?", a: "Nettleseren Opera (norsk selskap)" },
                { q: "Hvilket år ble iPhone lansert?", a: "2007" },
                { q: "Hva er kunstig intelligens (KI)?", a: "Datamaskiner som simulerer menneskelig intelligens" },
                { q: "Hvem grunnla Tesla?", a: "Elon Musk (med flere)" },
                { q: "Hva er blockchain?", a: "Desentralisert digital transaksjonslogg" },
                { q: "Hvilket selskap eier Instagram?", a: "Meta (tidligere Facebook)" },
                { q: "Hva er 5G?", a: "Femte generasjon mobilnett" },
                { q: "Hvem grunnla Amazon?", a: "Jeff Bezos" },
                { q: "Hva er en algoritme?", a: "Trinnvis oppskrift for å løse et problem" },
                { q: "Hvilket norsk selskap laget spillmotoren 'Funcom'?", a: "Funcom (norsk spillselskap)" },
                { q: "Hva står 'USB' for?", a: "Universal Serial Bus" },
                { q: "Hvem oppfant World Wide Web?", a: "Tim Berners-Lee" }
            ]
        }
    ]
};
