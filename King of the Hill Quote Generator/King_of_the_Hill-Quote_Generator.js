//Created random number generating variables for use in selecting character and quote
const randomName = Math.floor(Math.random() * 5);
const randomQuote = Math.floor(Math.random() * 3);
const episodeSelector = randomQuote;

//Created object to house all data and computations for quote generator
const kingOfTheHillObject = {
    //Created key-value pair with array storing character names
    name: ['Hank', 'Dale', 'Bobby', 'Peggy', 'Boomhauer'],
    //Created key-value pair of an object with nested arrays storing quotes for each character
    quote: {
        Hank: [
            "Why would anyone do drugs when they could just mow a lawn?",
            "That boy ain't right.",
            "I sell propane and propane accessories."
        ],
        Dale: [
            "Pocket Sand!",
            `If you're gonna shoot me I want Bobby Hill to take the shot, cause he'll put me down clean.`,
            "I'm skeptical that you could, yet intrigued that you may."
        ],
        Bobby: [
            "That's my purse! I don't know you!",
            "Well I need a window seat, because this flower is wiltin' ",
            "I'm a little worried about being a slut."
        ],
        Peggy: [
            "The proof is in the pudding, and I am that pudding.",
            "You get Nancy and I get Dale? Who's the clear winner there, huh? Dale!",
            "That's right Bobby. I think you will find that I have no testicles. Where's your secret weapon now, huh?"
        ],
        Boomhauer: [
            "Tell y'what man, you talk'n bout ol' meanin' ah life, man, go read tha' ol hitchiker's guide, man, y'know talkin' bout ol, 42, man.",
            "Dang ol' love, man.",
            "I tell you what man, that Y2K man. That old mainframe gonna come crashin' down on that old grid, man."
        ]
    },
    //Created key-value pair of an object with nested arrays storing the season and episode for each quote
    episode: {
        hankEpisodes: [
            "Season 9, Episode 11",
            "Season 1, Episode 1",
            "Season 1, Episode 3"
        ],
        daleEpisodes: [
            "Season 6, Episode 2",
            "Season 3, Episode 20",
            "Season 3, Episode 9"
        ],
        bobbyEpisodes: [
            "Season 6, Episode 1",
            "Season 4, Episode 6",
            "Season 1, Episode 6"
        ],
        peggyEpisodes: [
            "Season 8, Episode 22",
            "Season 6, Episode 19",
            "Season 6, Episode 1"
        ],
        boomhauerEpisodes: [
            "Season 3, Episode 1",
            "Season 6, Episode 20",
            "Season 4, Episode 10"
        ]
   },
    //Created method to generate quote   
    generateQuote () {
        console.log('');
        console.log("King of the Hill Quote Generator");
        console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
        console.log('');

        //Created variables to store the randomly selected character, quote, and episode
        let selectChar = this.name[randomName];
        let selectQuote = this.quote[selectChar];
        let selectEpisode = '';

        //Created if/else statement to select correct season/episode that corresponds with quote
        if (selectChar === 'Hank') {
            selectEpisode = this.episode.hankEpisodes[episodeSelector];
        } else if (selectChar === 'Dale') {
            selectEpisode = this.episode.daleEpisodes[episodeSelector];
        } else if (selectChar === 'Bobby') {
            selectEpisode = this.episode.bobbyEpisodes[episodeSelector];
        } else if (selectChar === 'Peggy') {
            selectEpisode = this.episode.peggyEpisodes[episodeSelector];
        } else if (selectChar === 'Boomhauer') {
            selectEpisode = this.episode.boomhauerEpisodes[episodeSelector];
        }


        console.log(`${selectChar} said "${selectQuote[randomQuote]}" during ${selectEpisode}.`)
        console.log();
   }

}

kingOfTheHillObject.generateQuote();