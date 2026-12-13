 module.exports = [
    {
        id: 1,
        number: 1,
        title: "Hva er terminalen?",
        title_option: "Hva er option og argumenter?",
        time: 2,
        status: "locked",
        category: "Terminal:",
        description: "Terminalen er et tesktbasert grensesnitt som lar deg som bruker styre datamskinenen din med tekst kommandoer uten at du behøver å klikke. Programmet som tolker teksten i terminlen kalles for ett shell. Vi skal se på kommandoene pwd, ls, mkdir, touch, cd, man, og cat i dette nanolæringskurset. La oss komme i gang med å bruke kommandoene!",
        description_option: "Options er ett tillegg man skriver etter en kommando for å endre hvordan kommandoen utføres.",
        description_argument: "Et argument i Linux er informasjon man gir til en kommando og forteller kommandoen hva den skal jobbe med. ",
        commands: [
            {cmd: "pwd", text: "Viser hele stien til mappen du er i"},
            {cmd: "ls", text: "Viser innhold i mappen"},
            {cmd: "mkdir", text: "Lager en mappe i mappen du er i"},
            {cmd: "touch", text: "lager en fil i mappen du er i"},
            {cmd: "cd", text: "Bytter mappe"},
            {cmd: "man", text: "Viser innhold i mappen"},
            {cmd: "cat", text: "Leser filer og viser innholdet"}
        ],
        examples: [
            {cmd: "ls -l", text: "Her brukes en kommando med option"},
            {cmd: "cd /", text: "Her brukes en kommando med et argument "},
            {cmd: "cd /", text: "Her brukes en kommando med et argumemt"},
        ]
    },
    {
        id: 2,
        number: 2,
        title: "cd",
        title_option: "Argument",
        time: 2,
        status: "locked",
        category: "Commands:",  
        description: "cd kommandoen gjør det mulig for brukeren å navigere mellom mapper på datamaskinen sin. cd står for change directory. Man kan bruke kommandoen med et argumentent som forteller hva kommandoen skal gjøre noe med",
        commands: [
            {cmd: "cd", text: "Viser mappen du står i"},
        ],
        examples: [
            {cmd: "cd ~", text: "Går til hjemmemappen din"},
            {cmd: "cd /", text: "Går til root som er den øverste mappen som alle andre mapper og filer befinner seg i"},
            {cmd: "cd ..", text: "Går til den overordna mappen som den mappen du er i ligger i"}
        ],
        tree: `/
├── home
│   └── ola
│       ├── Documents
│       └── Downloads
└── etc`
    },
    {
        id: 3,
        number: 3,
        title: "ls",
        title_option: "Options",
        time: 2,
        status: "locked",
        category: "Commands:",
        description: "ls er en kommando som lar deg se innholdet i en mappe. Kommandoen brukes for å gjøre det lettere å se hvilke mapper eller filler du jobber med eller for å skjekke om en fil eller mappe eksisterer i mappen. ls kommandoen har mange andre nyttige funksjoner som vi ser på mer i eksemplene ved bruk av options.",
        commands: [
            {cmd: "cd", text: "Viser mappen du står i"},
            {cmd: "ls", text: "Viser innhold i mappen"}
        ],
        examples: [
            {cmd: "ls -l", text: "Viser innholde i mappen linje for linje med informasjon om mapper og filer"},
            {cmd: "ls -a", text: "Viser alle mapper og filer inkludert sjulte filer"},
            {cmd: "ls -la", text: "Viser innholde i mappen linje for linje med informasjon om mapper og filer, inkludert sjulte filer"}
        ],
        tree: ` ls
        
Documents  Downloads`
    },
    {
        id: 4,
        number: 4,
        title: "pwd",
        title_option: "Eksempel",
        usage_area: "Det finnes options til kommandoen men er sjeldent brukt, men her er et senario hvordan kommandoen blir brukt i praksis.",
        time: 2,
        status: "locked",
        category: "Commands",
        description: "pwd kommandoen står for print working directory og denne kommandoen viser den fullstedninge filstien til mappen du bruker kommandoen på. Kommandoen blir brukt ofte ved når noen har mistet oversikten over hvilken mappe en befinner seg i. ",
        commands: [
            {cmd: "pwd", text: "Viser mappen du står i"},
        ],
        examples: [
            {cmd: "cd /nettside", text: "Går til mappen du velger"},
            {cmd: "pwd", text: "Sjekker om man har kommet inn på valgt mappe"},
            {cmd: "ls", text: "Viser alt innholde i mappen"}
        ],
        tree: ` pwd
        
/home/username`
    },
    {
        id: 5,
        number: 5,
        title: "mkdir",
        title_option: "Option og argument",
        time: 2,
        status: "locked",
        category: "Commands:",
        description: "mkdir står for make directory. Directory er det engelske ordet for mappe og når du da bruker kommandoen mkdir lages det en mappe i den mappen du står i. ",
        commands: [
            {cmd: "mkdir", text: "Viser mappen du står i"},
        ],
        examples: [
            {cmd: "mkdir bilder", text: "Lager en mappe som heter bilder hvor argumentet er navnet på mappen du lager"},
            {cmd: "mkdir -v bilder", text: "Laget en mappe som heter bilder. Vi legger -v som står for verbose som skriver ut en bekreftelse på at mappen er laget"}
        ],
        tree: ` mkdir bilder

Documents  Downloads`   
    },
    {
        id: 6,
        number: 6,
        title: "touch",
        title_option: "Option og argument",
        time: 2,
        status: "locked",
        category: "Commands:",
        description: "touch er en kommando som lar deg opprette filer raskt. Man kan opprette en eller flere filer men en kommando som gjør opprettelse av filer mer effektivt",
        commands: [
            {cmd: "touch", text: "Viser mappen du står i"},
        ],
        examples: [
            {cmd: "touch index.html main.css script.js", text: "Lager flere filer med mellom rom mellom vært argument"},
            {cmd: "touch -c", text: "Lager ikke filen om den allerede eksisterer"},
        ],
        tree: ` touch index.html

Documents  Downloads`  
    },
    {
        id: 7,
        number: 7,
        title: "cat",
        title_option: "Option og jokertegn",
        usage_area: "Jokertegn betyr (hva som helst). Kommandoen som brukes i visningen nede viser alt innhold i filene i mappen du er i som slutter på .txt",
        time: 2,
        status: "locked",
        category: "Commands:",
        description: "cat er en kommando som viser innholdet in filer. cat står for concatenate. cat ender ikke filene men viser innholde i filen i terminalen",
        commands: [
            {cmd: "cat", text: "Viser mappen du står i"},
        ],
        examples: [
            {cmd: "cat index.html", text: "Viser innholdet i index.html filen i terminalen"},
            {cmd: "cat index.html main.css script.js", text: "Viser innholdet av alle filene etter hverandre"},
            {cmd: "cat *.css", text: "Viser innholdet i alle filene i mappen som har .txt som filendelse"},

        ],
        tree: ` cat index.html


app.get("/", async (req, res) =>{

    const burger = await Burger.find();
    console.log(burger)

    res.render("index", {burger})

})
`  
    },
    {
        id: 8,
        number: 8,
        title: "man",
        title_option: "Option og argument",
        time: 2,
        status: "locked",
        category: "Hjelp:",
        description: "Kommandoen man er en forkortelse for manual og er manualsiden for en annen kommando. Du kan bruke for eksempel man på alle kommandoene som vi har gått igjennom i denne nanolæringskurset.",
        commands: [
            {cmd: "man", text: "Viser mappen du står i"},

        ],
        examples: [
            {cmd: "cat index.html", text: "Viser innholdet i index.html filen i terminalen"},
            {cmd: "cat index.html main.css script.js", text: "Viser innholde av alle filene etter hverandre"},
            {cmd: "cat *.css", text: "Viser alle filene i mappen som har .txt som filendelse"},

        ],
        tree: ` man ls

-C Force multi-column output; this 
    is the default 
    when output is to a terminal.


`  
    },

]