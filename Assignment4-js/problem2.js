function  onlyCharacter( str ) {
          if(typeof str === "string"){
                let stringFormat = str.replaceAll(" ", "").toUpperCase();
               console.log(stringFormat);
            return str;
          }else{
            return "Invalid";
          }
    
}

