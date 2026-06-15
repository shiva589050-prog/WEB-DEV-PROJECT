
let input = document.querySelector("#userNumber");
let submitBtn = document.querySelector("#submitBtn");
let resetbtn = document.querySelector(".resetbtn");
let resultbox = document.querySelector(".resultbox");
let livescore = document.querySelector(".livescore");
let livescore2 =document.querySelector(".livescore2");
let SUM2 =document.querySelector(".AVERAGENUM");
let spidernumber =document.querySelector(".spidernum");
let pdiff =document.querySelector(".playerDiff");
let rdiff =document.querySelector(".randomDiff");

   let userNumber ;
   let playerDiff ;
    let randomDiff ;
    let winner ;
    let isgenerated = false;
submitBtn.addEventListener("click", () => {
    input.disabled = true;
    
});

livescore.addEventListener("click",()=>{ 
     userNumber = Number(input.value);
     showNumber(userNumber);
 });
livescore2.addEventListener("click",()=>{ 
if (!isgenerated) {
       randomvalue = Math.floor(Math.random() * 100);
       let  isgenerated = true; 
      livescore2.innerText = randomNumber();
   }
     Average(randomvalue,userNumber);
  });
    

function showNumber(num){
  livescore.innerText = num;
 };

 
  function randomNumber() {
if(isgenerated == false ){
    randomvalue = Math.floor(Math.random()*100);
    return randomvalue;
}
  };
SUM2.addEventListener("click",() =>{
  SUM2.innerText = Average(randomvalue, userNumber);
 spidernumber.innerText = spidernum();
  let diffu = playerspider();
 pdiff.innerText =playerspider();
  let diffr = randomspider();
 rdiff.innerText =randomspider();
 let result = checkwinner(diffu,diffr);
    resultbox.innerText = result;
});

 
 function Average(randomvalue, userNumber) {
    let avg = (randomvalue + userNumber) / 2;
    console.log(  "average number:", avg);
    return avg;
 };

function spidernum() {
    console.log("user", userNumber);
    console.log("random", randomvalue);

    let avg = Average(randomvalue, userNumber);

    let spider = Math.floor(avg * 0.8);
    console.log("spidernumber",spider);
    return spider;
}; 

function playerspider(){
     let spiderv = spidernum();
    console.log("spiderv =", spiderv);
    console.log("userNumber =", userNumber);
    let playerDiff = Math.abs(spiderv - userNumber);
    console.log("playerDiff =", playerDiff);

    return playerDiff;
};

function randomspider(){
    let spiderv = spidernum();
    console.log("spiderv =", spiderv);
    console.log("random =", randomvalue);
    let randomDiff = Math.abs(spiderv - randomvalue);
   console.log("randomDiff =", randomDiff);

    return randomDiff;
    

};
function checkwinner(diffu, diffr){
   if(diffu > diffr){
      console.log("user is winner");
      winner = "user";
   }
else if(diffu < diffr){
    console.log("bot is winner");
    winner ="bot";
}
else{
   console.log("none is winner game is tie");
   winner = "tie!";
}
 alert("congrulation winner");
return winner;
};

resetbtn.addEventListener("click", () => {
    isgenerated = false;
    userNumber = ""; 
    input.value = "";
    input.disabled = false; 
    resultbox.innerText = "";
    livescore.innerText = "";
    livescore2.innerText = "";
    spidernumber.innerText = "";
    pdiff.innerText = "";
    rdiff.innerText = "";
    SUM2.innerText = ""; 
  console.log("Game reset successfully!");
});


