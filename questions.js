const quizData = {
    categories: [
        {
            id: "historie",
            name: "Norsk Historie",
            icon: "📜",
            questions: [
                { q: "Hvilket år fikk Norge sin grunnlov?", a: "1814" },
                { q: "Hvem var Norges første konge etter unionsoppløsningen i 1905?", a: "Kong Haakon VII" },
                { q: "Hva het skipet som vikingene brukte til å krysse Atlanterhavet?", a: "Langskip" },
                { q: "Hvilket år ble Norge selvstendig fra Sverige?", a: "1905" },
                { q: "Hvem grunnla Oslo (opprinnelig Christiania)?", a: "Kong Christian IV i 1624" },
                { q: "Hva kalles den norske motstandsbevegelsen under andre verdenskrig?", a: "Hjemmefronten" },
                { q: "Hvilket slag i 1030 førte til Olav den helliges død?", a: "Slaget på Stiklestad" },
                { q: "Hvem oppdaget Amerika før Columbus, ifølge norsk historie?", a: "Leiv Eiriksson" },
                { q: "Når begynte den tyske okkupasjonen av Norge?", a: "9. april 1940" },
                { q: "Hva het den norske kongen som samlet Norge til ett rike?", a: "Harald Hårfagre" },
                { q: "Hvilket år ble Stortinget opprettet?", a: "1814" },
                { q: "Hva het Norges hovedstad før den ble kalt Oslo?", a: "Christiania (også kalt Kristiania)" },
                { q: "Hvem var statsminister i Norge under andre verdenskrig (eksilregjeringen)?", a: "Johan Nygaardsvold" },
                { q: "Hvilket vikingskip ble funnet i Vestfold i 1904?", a: "Osebergskipet" },
                { q: "Når ble Norge kristnet?", a: "Rundt år 1000" }
            ]
        },
        {
            id: "geografi",
            name: "Norsk Geografi",
            icon: "🗺️",
            questions: [
                { q: "Hva er Norges lengste fjord?", a: "Sognefjorden (205 km)" },
                { q: "Hva heter Norges høyeste fjell?", a: "Galdhøpiggen (2469 m)" },
                { q: "Hvilken by er Norges nest største?", a: "Bergen" },
                { q: "Hva heter Norges største innsjø?", a: "Mjøsa" },
                { q: "Hvilket fylke er størst i areal?", a: "Troms og Finnmark" },
                { q: "Hva kalles området nord for polarsirkelen?", a: "Nord-Norge eller Arktis" },
                { q: "Hvilken øygruppe tilhører Norge og ligger langt nord?", a: "Svalbard" },
                { q: "Hva heter den lengste elven i Norge?", a: "Glomma (621 km)" },
                { q: "Hvilken by er kjent som 'Nordens Paris'?", a: "Tromsø" },
                { q: "Hvor mange kommuner har Norge (omtrent)?", a: "356 kommuner" },
                { q: "Hva heter platået mellom Oslo og Bergen?", a: "Hardangervidda" },
                { q: "Hvilken by ligger lengst nord i verden (over 10 000 innbyggere)?", a: "Hammerfest" },
                { q: "Hva er Norges sørligste punkt på fastlandet?", a: "Lindesnes" },
                { q: "Hvilken kystlinje er Norges lengste?", a: "Ca. 25 000 km (med øyer over 100 000 km)" },
                { q: "Hva heter fjellet som er synlig fra Bergen sentrum?", a: "Ulriken" }
            ]
        },
        {
            id: "kultur",
            name: "Kultur og Tradisjoner",
            icon: "🎭",
            questions: [
                { q: "Hva feires 17. mai i Norge?", a: "Grunnlovsdagen / Nasjonaldagen" },
                { q: "Hva heter den tradisjonelle norske bunaden?", a: "Bunad" },
                { q: "Hvilken norsk kunstner malte 'Skrik'?", a: "Edvard Munch" },
                { q: "Hva er 'rosemaling'?", a: "Tradisjonell norsk dekorativ malingsteknikk" },
                { q: "Hvilken dag spiser nordmenn tradisjonelt pinnekjøtt?", a: "Julaften (24. desember)" },
                { q: "Hva kalles den norske folkeeventyrsamlingen?", a: "Asbjørnsen og Moes eventyr" },
                { q: "Hvilken forfatter skrev 'Et dukkehjem'?", a: "Henrik Ibsen" },
                { q: "Hva er en 'stabbur'?", a: "Tradisjonelt norsk lagerbygg på stolper" },
                { q: "Hvilken komponist er kjent for 'Peer Gynt-suiten'?", a: "Edvard Grieg" },
                { q: "Hva er 'Syttende Mai-toget'?", a: "Barnetoget på nasjonaldagen" },
                { q: "Hvilken norsk forfatter vant Nobelprisen i litteratur i 1928?", a: "Sigrid Undset" },
                { q: "Hva er 'lutefisk'?", a: "Tørket fisk behandlet med lut" },
                { q: "Hvilken by arrangerer årlig Festspillene?", a: "Bergen" },
                { q: "Hva er 'stavkirke'?", a: "Middelaldersk trekirke bygget med staver" },
                { q: "Hvilken dag feires Sankthans i Norge?", a: "23. juni (Jonsok)" }
            ]
        },
        {
            id: "kjendiser",
            name: "Norske Kjendiser",
            icon: "⭐",
            questions: [
                { q: "Hvilken norsk artist er kjent for sangen 'Take On Me'?", a: "a-ha (Morten Harket)" },
                { q: "Hvem er den mest suksessrike norske langrennsløperen gjennom tidene?", a: "Marit Bjørgen" },
                { q: "Hvilken norsk skuespiller spilte i 'Thor'-filmene?", a: "Stellan Skarsgård (svensk) - Ellers er det ingen norske hovedroller" },
                { q: "Hvem vant Nobelprisen i litteratur i 2023 fra Norge?", a: "Jon Fosse" },
                { q: "Hvilken norsk artist laget 'Kygo'?", a: "Kyrre Gørvell-Dahll" },
                { q: "Hvem er Magnus Carlsen?", a: "Verdensmester i sjakk" },
                { q: "Hvilken norsk komiker er kjent for 'Ylvis' og 'The Fox'?", a: "Bård og Vegard Ylvisåker" },
                { q: "Hvem er Norges mest kjente polarforsker?", a: "Fridtjof Nansen" },
                { q: "Hvilken norsk artist heter Anne-Marie?", a: "Aurora (Aurora Aksnes)" },
                { q: "Hvem vant ski-VM i hopp flest ganger?", a: "Bjørn Wirkola (med 3 seiere)" },
                { q: "Hvilken norsk forfatter skrev 'Sofies verden'?", a: "Jostein Gaarder" },
                { q: "Hvem er Erling Braut Haaland?", a: "Norsk fotballspiller (Manchester City)" },
                { q: "Hvilken norsk eventyrers ekspedisjon krysset Atlanterhavet med Kon-Tiki?", a: "Thor Heyerdahl" },
                { q: "Hvem er Ada Hegerberg?", a: "Norsk fotballspiller, vinner av Ballon d'Or" },
                { q: "Hvilken norsk artist er kjent som 'Master of Puppets'?", a: "Det er Metallica (amerikansk) - Det finnes ingen kjent norsk artist med dette tilnavnet" }
            ]
        },
        {
            id: "mat",
            name: "Norsk Mat og Drikke",
            icon: "🍽️",
            questions: [
                { q: "Hva er brunost laget av?", a: "Geitemyse (kokt myse fra geit- eller kumelk)" },
                { q: "Hva er 'rakfisk'?", a: "Fermentert (raket) ørret eller røye" },
                { q: "Hvilken fisk er mest brukt i 'fiskekaker'?", a: "Torsk eller sei" },
                { q: "Hva er tradisjonell 'rømmegrøt'?", a: "Grøt laget av rømme og mel" },
                { q: "Hva kalles den tynne, myke norske lefsen?", a: "Lefse" },
                { q: "Hvilken drikk er Norges nasjonalsprit?", a: "Akevitt (aquavit)" },
                { q: "Hva er 'kjøttkaker i brun saus'?", a: "Tradisjonell norsk kjøttrett med brunsaus" },
                { q: "Hva er 'smalahove'?", a: "Kokt eller røkt sauehoode (vestlandsrett)" },
                { q: "Hvilken type pølse spises ofte på 17. mai?", a: "Grillpølse (ofte i lompe)" },
                { q: "Hva er 'multekrem'?", a: "Dessert laget med multer og krem" },
                { q: "Hva er 'raspeball' (eller 'komle')?", a: "Potetball/potetbolle, ofte servert med kjøtt" },
                { q: "Hvilken ost har hull og kommer fra Jarlsberg?", a: "Jarlsberg-ost" },
                { q: "Hva er 'fenalår'?", a: "Saltet og tørket lammelår" },
                { q: "Hva kalles de norske julekakene med kardemomme?", a: "Julekaker eller fattigmann, krumkaker, etc." },
                { q: "Hva er 'Grandiosa'?", a: "Norges mest solgte frossenpizza" }
            ]
        },
        {
            id: "sport",
            name: "Norsk Sport",
            icon: "⛷️",
            questions: [
                { q: "Hvilken idrett er Norge best på i vinter-OL?", a: "Langrenn (og skiskyting)" },
                { q: "Hva heter Norges nasjonalarena for fotball?", a: "Ullevaal Stadion" },
                { q: "Hvilken norsk skihopper har flest verdenscupseire?", a: "Gregor Schlierenzauer er ikke norsk - Roar Ljøkelsøy eller Anders Jacobsen blant norske" },
                { q: "Hvilket norsk fotballag har vunnet flest ligatitler?", a: "Rosenborg BK" },
                { q: "Hva kalles langrennsløpet fra Rena til Lillehammer?", a: "Birkebeinerrennet" },
                { q: "Hvem vant flest gullmedaljer i OL av norske utøvere?", a: "Marit Bjørgen (8 gull)" },
                { q: "Hvilken by arrangerte vinter-OL i 1994?", a: "Lillehammer" },
                { q: "Hva heter det lange sykkelrittet fra Trondheim til Oslo?", a: "Styrkeprøven" },
                { q: "Hvilken norsk håndballspiller er regnet som verdens beste?", a: "Sander Sagosen (blant herrene)" },
                { q: "Hvilket norsk lag spiller i Eliteserien (fotball) fra Trondheim?", a: "Rosenborg BK" },
                { q: "Hvem er Johannes Thingnes Bø?", a: "Norsk skiskytter, verdensmester" },
                { q: "Hvilken norsk by er kjent for 'Holmenkollen'?", a: "Oslo" },
                { q: "Hva er 'Skarverennet'?", a: "Langt turrenn på ski (38 km)" },
                { q: "Hvilken norsk fotballspiller spilte for Manchester United?", a: "Ole Gunnar Solskjær" },
                { q: "Hva kalles den norske ski-VM-arenaen i Trondheim?", a: "Granåsen" }
            ]
        },
        {
            id: "natur",
            name: "Natur og Dyreliv",
            icon: "🦌",
            questions: [
                { q: "Hva er Norges nasjonalfugl?", a: "Fossekall" },
                { q: "Hvilken rovdyr lever i norske fjell og er svært sjelden?", a: "Jerv" },
                { q: "Hva kalles fenomenet med lys på nattehimmelen i nord?", a: "Nordlys (aurora borealis)" },
                { q: "Hvilken fisk er viktigst for norsk fiskeindustri?", a: "Laks (oppdrettslaks)" },
                { q: "Hva er Norges nasjonalblomst?", a: "Bergfrue (Saxifraga cotyledon)" },
                { q: "Hvilken fugl er kjent for å hekke i norske fjellområder og si 'ryp-ryp'?", a: "Rype (lirype eller fjellrype)" },
                { q: "Hva kalles de store isbreene i Norge?", a: "Jostedalsbreen er størst" },
                { q: "Hvilken hai finnes i norske farvann?", a: "Håkjerring (Grønlandshåkjerring)" },
                { q: "Hva er 'midnattssol'?", a: "Sol som ikke går ned om sommeren nord for polarsirkelen" },
                { q: "Hvilke store rovdyr lever i Norge? (nevn minst tre)", a: "Bjørn, ulv, gaupe, jerv" },
                { q: "Hva er 'moltebær'?", a: "En oransje bær som vokser på myr" },
                { q: "Hvilken hval kan man se langs norskekysten?", a: "Spekkhoggere, vågehval, knølhval m.fl." },
                { q: "Hva kalles de store fuglefjellene på norskekysten?", a: "Fuglefjell (f.eks. Runde, Røst)" },
                { q: "Hvilken type skog dominerer i Norge?", a: "Barskog (gran og furu)" },
                { q: "Hva er 'polarnatt'?", a: "Periode uten dagslys om vinteren nord for polarsirkelen" }
            ]
        },
        {
            id: "musikk",
            name: "Norsk Musikk",
            icon: "🎵",
            questions: [
                { q: "Hvilken norsk artist vant Eurovision i 1985?", a: "Bobbysocks med 'La det swinge'" },
                { q: "Hva heter Norges nasjonalsang?", a: "Ja, vi elsker dette landet" },
                { q: "Hvilken norsk black metal-band er mest kjent internasjonalt?", a: "Mayhem, Burzum, eller Darkthrone" },
                { q: "Hvem skrev musikken til Peer Gynt?", a: "Edvard Grieg" },
                { q: "Hvilken norsk artist er kjent for 'Gabrielle'?", a: "Gabrielle (Susanne Sundfør også populær)" },
                { q: "Hva heter bandet til Morten Harket?", a: "a-ha" },
                { q: "Hvilken norsk DJ er kjent for tropisk house?", a: "Kygo" },
                { q: "Hvem synger 'Runaway' (2015)?", a: "Aurora" },
                { q: "Hvilken norsk artist er kjent som 'Sissel'?", a: "Sissel Kyrkjebø" },
                { q: "Hva heter programmet for talentfulle unge musikere på NRK?", a: "Idol eller The Voice" },
                { q: "Hvilken norsk rapper er kjent for 'Karpe'?", a: "Karpe Diem (Magdi og Chirag)" },
                { q: "Hvem komponerte 'Morgenstemning'?", a: "Edvard Grieg (fra Peer Gynt)" },
                { q: "Hvilken by arrangerer årlig 'Øyafestivalen'?", a: "Oslo" },
                { q: "Hva heter det tradisjonelle norske instrumentet som ligner en fele?", a: "Hardingfele" },
                { q: "Hvilken norsk artist vant Melodi Grand Prix i 2019?", a: "KEiiNO med 'Spirit in the Sky'" }
            ]
        },
        {
            id: "politikk",
            name: "Politikk og Samfunn",
            icon: "🏛️",
            questions: [
                { q: "Hva heter Norges parlament?", a: "Stortinget" },
                { q: "Hvor mange mandater er det i Stortinget?", a: "169 mandater" },
                { q: "Hvem er Norges statsoverhode?", a: "Kong Harald V" },
                { q: "Hva heter Norges statsminister (per 2024)?", a: "Jonas Gahr Støre" },
                { q: "Hvilket parti er størst på høyresiden i Norge?", a: "Høyre" },
                { q: "Hva er 'NAV'?", a: "Arbeids- og velferdsforvaltningen" },
                { q: "Hvor ligger Regjeringskvartalet?", a: "Oslo" },
                { q: "Hva kalles den norske velferdsmodellen?", a: "Den nordiske/skandinaviske modellen" },
                { q: "Hvilket fond forvalter Norges oljeinntekter?", a: "Statens pensjonsfond utland (Oljefondet)" },
                { q: "Hvem kan stemme ved stortingsvalg i Norge?", a: "Norske statsborgere over 18 år" },
                { q: "Hva heter det norske flagget?", a: "Det norske flagget (rødt med blått kors i hvit kant)" },
                { q: "Hva er BNP per innbygger i Norge (omtrent)?", a: "Blant de høyeste i verden (ca. 90 000 USD)" },
                { q: "Hvilket år ble kvinner i Norge stemmeberettigede?", a: "1913" },
                { q: "Hva er 'allemannsretten'?", a: "Retten til fri ferdsel i naturen" },
                { q: "Hvilken by er Norges administrative hovedstad?", a: "Oslo" }
            ]
        },
        {
            id: "vitenskap",
            name: "Vitenskap og Teknologi",
            icon: "🔬",
            questions: [
                { q: "Hvilken nordmann oppfant binderssen?", a: "Johan Vaaler" },
                { q: "Hva er 'Aker Solutions' kjent for?", a: "Offshore olje- og gassteknologi" },
                { q: "Hvilken norsk forsker fikk Nobelpris i fysiologi/medisin?", a: "May-Britt Moser og Edvard Moser (2014)" },
                { q: "Hva forsker SINTEF på?", a: "Teknologi, naturvitenskap, samfunnsforskning" },
                { q: "Hvilken norsk by har NTNU?", a: "Trondheim" },
                { q: "Hva heter Norges romfartsorganisasjon?", a: "Norsk Romsenter" },
                { q: "Hvilken teknologi er Kongsberg kjent for?", a: "Maritim teknologi og forsvarssystemer" },
                { q: "Hva er 'Equinor' (tidligere Statoil)?", a: "Norsk energiselskap (olje, gass, fornybar)" },
                { q: "Hvilken norsk oppfinnelse brukes i mobiltelefoner?", a: "GSM-teknologi (bidrag fra norske forskere)" },
                { q: "Hva het den første norske satellitten?", a: "Norway-1 (1997)" },
                { q: "Hvilken by har Havforskningsinstituttet?", a: "Bergen" },
                { q: "Hva er 'Opera Software' kjent for?", a: "Nettleseren Opera" },
                { q: "Hvilken norsk forskningsstasjon ligger på Svalbard?", a: "Ny-Ålesund forskningsstasjon" },
                { q: "Hva er CICERO?", a: "Senter for klimaforskning i Oslo" },
                { q: "Hvem grunnla telenor?", a: "Staten Norge (opprinnelig Telegrafverket)" }
            ]
        }
    ]
};
