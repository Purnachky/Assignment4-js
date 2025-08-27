function  resultReport( marks ) {
          // You have to write your code here
          let sum = 0;
          let pass = 0;
          let fail = 0;
      for (let i = 1; i<=marks.length; i++){
        let mark = marks[i];
        sum += marks;
        if(mark>=40){
           pass++;
        }else{
          fail++;
        }
      }
      let avg = Math.round(sum/marks.length);
      let result = {finalScore: avg, pass: pass, fail: fail};
      console.log(result);

}
resultReport([98, 87, 67, 91, 92, 33, 87]);

