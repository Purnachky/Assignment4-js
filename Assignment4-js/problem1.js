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
// fine = totalFine(200);
// console.log(fine);
