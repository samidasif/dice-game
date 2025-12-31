function roll_dice(){
    let output = document.querySelector("output")

   const  number = Math.round(Math.random() * 6)
   console.log(number)

   if(number == 1){
    output = "⚀"
   }   else if(number == 2){
   output = "⚁"
   }   else if(number == 3){
    output = "⚂"
   }   else if(number == 4){
    output = "⚃"
   }   else if(number == 5){
    output = "⚄"
   }   else if(number == 6){
    output = "⚅"
   }    else{
   output = "Try Again"
   }
   document.getElementById("output").innerText = output
}