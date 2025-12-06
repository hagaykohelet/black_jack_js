import readline from "readline-sync";
import { run_full_game } from "./core/game_logic.js";
import { build_standard_deck,shuffle_by_suit } from "./core/deck.js";


let player = {hand:[]}
let dealer = {hand:[]}
let deck = build_standard_deck()
let shuffle_deck = shuffle_by_suit(deck)
run_full_game(shuffle_deck,player,dealer)
