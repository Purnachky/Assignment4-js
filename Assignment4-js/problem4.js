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
