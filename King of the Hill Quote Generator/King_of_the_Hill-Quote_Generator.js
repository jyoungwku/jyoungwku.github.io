const randomNum = Math.floor(Math.random() * 3);

console.log(randomNum);

const kingOfTheHillObject = {
    name: ['Hank', 'Dale', 'Bobby', 'Peggy', 'Boomhauer'],
    quote: {
        hank: [
            "Why would anyone do drugs when they could just mow a lawn?",
            "That boy ain't right.",
            "I sell propane and propane accessories."
        ],
        dale: [
            "Pocket Sand!",
            `If you're gonna shoot me I want Bobby Hill to take the shot, cause he'll put me down clean.`,
            "I'm skeptical that you could, yet intrigued that you may."
        ],
        bobby: [
            "That's my purse! I don't know you!",
            "Well I need a window seat, because this flower is wiltin' ",
            "I'm a little worried about being a slut"
        ],
        peggy: [
            "The proof is in the pudding, and I am that pudding.",
            "You get Nancy and I get Dale? Who's the clear winner there, huh? Dale!",
            "That's right Bobby. I think you will find that I have no testicles. Where's your secret weapon now, huh?"
        ],
        boomhauer: [
            "Tell y'what man, you talk'n bout ol' meanin' ah life, man, go read tha' ol hitchiker's guide, man, y'know talkin' bout ol, 42, man.",
            "Dang ol' love, man.",
            "I tell you what man, that Y2K man. That old mainframe gonna come crashin' down on that old grid, man."
        ]
    }
}

console.log(kingOfTheHillObject.quote.dale[1]);