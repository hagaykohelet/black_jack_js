export function build_standard_deck() {
    let card = {}
    let deck = []
    let suits = ["H", "C", "D", "S"]
    let ranks = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"]
    for (let suit of suits) {
        card = {}
        for (let rank of ranks) {

            card = { rank: rank, suit: suit }
            deck.push(card)
        }
    }

    return deck

}

export function shuffle_by_suit(deck, swaps = 5000) {
    for (let swap = 0; swap <= swaps;) {
        let i = Math.floor(Math.random() * 52)
        let j = Math.floor(Math.random() * 52)
        if (deck[i].suit == "H" && j % 5 != 0) {
            continue
        }
        else if (deck[i].suit == "C" && j % 3 != 0) {
            continue
        }
        else if (deck[i].suit == "D" && j % 2 != 0) {
            continue
        }
        else if (deck[i].suit == "S" && j % 7 != 0) {
            continue
        }
        else if (i == j) {
            continue
        }
        else {
            let temp = deck[i]
            deck[i] = deck[j]
            deck[j] = temp
            swap ++ 
        }
    }return deck
}


let deck = build_standard_deck()
// console.log(deck);




// let shufffle_deck = shuffle_by_suit(deck)
// console.log(shufffle_deck.length);
