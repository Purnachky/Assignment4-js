function totalFine( fare ) {
    if(typeof fare == "number" && fare >= 1){
    let serCharge = 0.20;
    let serviceCharge = 30;
    let fine = fare + fare*serCharge + serviceCharge;
    return fine;
    }else{
        return "Invalid";
    }
    
}

function  onlyCharacter( str ) {
          if(typeof str === "string"){
                let stringFormat = str.replaceAll(" ", "").toUpperCase();
               console.log(stringFormat);
            return str;
          }else{
            return "Invalid";
          }
    
}

function  bestTeam( player1, player2 ) {
 let score1 = player1.foul + player1.cardY + player1.cardR;
 let score2 = player2.foul + player2.cardY + player2.cardR;
 if (typeof player1 !== "object" && typeof player2 !== "object" && score1 < score2 || score1 > score2 ){
      return player1.name;
 }else if(score1 === score2){
    return "Tie";
 }else{
     return "Invalid";
 }
}

function  isSame(arr1 , arr2 ) {
    let i = 0;
    i++;
if(Array.isArray(arr1) && Array.isArray(arr2) && arr1[i] === arr2[i]){
        return true;
}else if(arr1.length === arr2.length ){
    return false;
}
else{
    return "Invalid";
}
}