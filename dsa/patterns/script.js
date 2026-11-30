// 1 outer loop count the Node. of rows/lines
// 2 inner loops count the Node. of columns focus on the cols and connect them
// 3 print the pattern you want inside the inner loop like "*"
// 4 observe symetri (optional step)

function patternOne(){
    for (let i=0; i<10; i++) {
       let rows = "";
       for (let j=0; j<10; j++){
       rows+= "* "
       } 
       console.log(rows, i); 
    } 
}
// patternOne();

function patternTwo(n){
    for(let i=0; i<n; i++){
        let row = "";
        for(let j=0; j<i; j++){
            row+= '*'
        }
        console.log(row);
        
    }
}
// patternTwo(20)

function patternThree(n){
    for(let i=1; i<n; i++){
        let row = "";
        for(let j=0; j<i; j++){
            row += j
        }
        console.log(row);
    }
}
// patternThree(5)

function patternFour(n){
    for(let i=1; i<n; i++){
        let row = "";
        for(let j=0; j<i; j++){
            row += i
        }
        console.log(row);
    }
}
// patternFour(5)

function patternfive(n){
    for(let i=1; i<n; i++){
        let row = "";
        for(let j=1; j<n-i+1; j++){
            row += "* "
        }
        console.log(row);
    }
}
// patternfive(5)

function patternSix(n){
    for(let i=1; i<n; i++){
        let row = "";
        for(let j=1; j<n-i+1; j++){
            row += j
        }
        console.log(row);
    }
}
// patternSix(5)

function pattern7(n){
   for(let i=0; i<n; i++){
    let row = " "
    for(let j=0; j<i; j++){
       row+= " "
    }

     for(let j=0; j<2*n - (2*i+1); j++){
        row+= "*"
    }

     for(let j=0; j<i; j++){
        row+= " "
    }
    console.log(row);
    
   }
}
// pattern7(5)

function pattern8(n){
 for(let i=0; i<n; i++){
    let row = "";
    
    // for(let j=0; j<n; j++){
    //    row+= " "
    // }

    for(let j=0; j<n-i-1; j++){
          row+= " "
    }

    for(let j=0; j<2*i+1; j++){
        row+= "*"
    }
    console.log(row);
 }
  for(let i=0; i<n; i++){
    let row = "";
         for(let j=0; j<n; j++){
         row+= ""
    }
     for(let j=0; j<i; j++){
         row+= " "
    }
     for(let j=0; j<2*n - (2*i+1); j++){
        row+= "*"
    }
    console.log(row);
    
    }
}
pattern8(5)