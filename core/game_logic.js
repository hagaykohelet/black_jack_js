import readline from "readline-sync";

import { build_standard_deck, shuffle_by_suit } from "./deck.js"
import { ask_player_action } from "./player_io.js"

export function calculate_hand_value(hand) {
    let sum_hand = 0
    for (let i = 0; i < hand.length; i++) {
        if (hand[i].rank == "J" || hand[i].rank == "Q" || hand[i].rank == "K") {
            sum_hand += 10
        }
        else if (hand[i].rank == "A") {
            sum_hand += 1
        }
        else {
            sum_hand += Number(hand[i].rank)
        }
    } return sum_hand
}

export function deal_two_each(deck, player, dealer) {
    for (let i = 0; i < 2; i++) {
        let cards_player = deck.shift()
        let cards_dealer = deck.shift()
        player.hand.push(cards_player)
        dealer.hand.push(cards_dealer)
    }

    let player_sum = calculate_hand_value(player.hand)
    let dealer_sum = calculate_hand_value(dealer.hand)
    console.log(`the sum of player hand is ${player_sum}`)
    console.log(`the sum of dealer hand is ${dealer_sum}`);
}



export function dealer_play(deck, dealer) {
    while (calculate_hand_value(dealer.hand) <= 17) {
        let card = deck.shift()
        dealer.hand.push(card)
    }
    if (calculate_hand_value(dealer.hand) > 21) {
        console.log("deler lose! over 21");
        return false
    }
    else if (calculate_hand_value(dealer.hand) > 17 && calculate_hand_value(dealer.hand) < 21) {
        return true
    }
    return
}

export function run_full_game(deck, player, dealer) {
    deal_two_each(deck, player, dealer)
    while (true) {

        let choice = ask_player_action()
        if (choice == "H") {
            let card = deck.shift()
            player.hand.push(card)
            let calculate = calculate_hand_value(player.hand)
            console.log(`the sum of your hand is ${calculate}`);
            if (calculate > 21) {
        console.log("over 21");
                console.log( `your sum hand is ${calculate} over 21`)
            }

        } else if (choice == "S") {
            while (true) {
                let dealer_turn = dealer_play(deck, dealer)
                if (dealer_turn == false) {
                    return
                }
                else if (dealer_turn == true) {
                    let player_calculate = calculate_hand_value(player.hand)
                    let dealer_claculate = calculate_hand_value(dealer.hand)
                    let player_hand = 21 - player_calculate
                    let dealer_hand = 21 - dealer_claculate
                    if (player_calculate > dealer_claculate) {
                        console.log(`the winner is player with ${player_calculate}`);
                        return
                    }
                    else if (dealer_claculate > player_calculate) {
                        console.log(`the winner is delaer with ${dealer_claculate}`);
                        return
                    }
                    else {
                        return (`equality`)
                    }
                }
            }
        }
    }

}




// let deck = build_standard_deck()
// shuffle_by_suit(deck)
// console.log(deck);
// let sum = calculate_hand_value(deck)
// // console.log(deck[21].rank);
// console.log(sum);
// deal_two_each(deck, { hand: [] }, { hand: [] })
// dealer_play(deck,{hand:[]})
// let player = {hand:[]}
// let dealer = {hand:}
// run_full_game()