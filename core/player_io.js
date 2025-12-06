import readline from "readline-sync";

export function ask_player_action(){
    while(true){
    const choice = readline.question(`please choose "H" for hit or "S" for dealer play:  `)
    if (choice == "H" || choice == "S"){ 
    return choice}
    else{
        console.log(`you need enter only "H" or "S"!`);
    }
}}




