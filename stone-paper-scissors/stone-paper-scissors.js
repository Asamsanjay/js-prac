     document.querySelector('.result-div');
     let resu=document.querySelector('.result-div');
     document.querySelector('.result');
     let finalResu=document.querySelector('.result');
     document.querySelector('.pick-div');
     let pickDiv=     document.querySelector('.pick-div');

let computermove='';
function computerMove(){
let computer=Math.random();
if(computer>0&&computer<1/3){
    computermove='stone'
}
else if(computer>1/3&&computer<2/3){
    computermove='paper'
}
else{
    computermove='scissors'
}
return computermove;
}
let finalResult='';
 let result={
    win:0,
    lose:0,
    tie:0
 };
 document.body.addEventListener('keydown',(event)=>{
    if(event.key==='a'){ 
console.log(event.key);
if(!isAutoPlay){
   stopAutoPlay=setInterval(function(){
const playerMove=computerMove();
playgame(playerMove);

   console.log(isAutoPlay)
 },1000)
 isAutoPlay=true;}
   
    else{
        clearInterval(stopAutoPlay);
         isAutoPlay=false;

         console.log(isAutoPlay);
         
    }
       if(autoplay.innerHTML==='AUTO PLAY'){
        autoplay.innerHTML='STOP PLAYING'
    }
    else if(autoplay.innerHTML==='STOP PLAYING'){
        autoplay.innerHTML='AUTO PLAY'
    }
  }})
 let isAutoPlay  = false;
 let stopAutoPlay;
 //advanced eventlistener version!!!
 document.querySelector('.eventAutoplay')
  .addEventListener('click',()=>{
 if(!isAutoPlay){
   stopAutoPlay=setInterval(function(){
const playerMove=computerMove();
playgame(playerMove);

   console.log(isAutoPlay)
 },1000)
 isAutoPlay=true;}
   
    else{
        clearInterval(stopAutoPlay);
         isAutoPlay=false;

         console.log(isAutoPlay);
         
    }

  })
  
let autoplay=document.querySelector('.eventAutoplay')
 document.querySelector('.eventAutoplay').addEventListener('click',()=>{
    
    if(autoplay.innerHTML==='AUTO PLAY'){
        autoplay.innerHTML='STOP PLAYING'
    }
    else if(autoplay.innerHTML==='STOP PLAYING'){
        autoplay.innerHTML='AUTO PLAY'
    }
 })

  //simple onclick version


 /*function autoPlay(){
    if(!isAutoPlay){
   stopAutoPlay=setInterval(function(){
const playerMove=computerMove();
playgame(playerMove);

    },1000)
 isAutoPlay=true;}
   
    else{
        clearInterval(stopAutoPlay);
         isAutoPlay=false;
    }
 }*/
function playgame(playerMove){
    computerMove();

if(playerMove==='stone'){
    stone(playerMove);
}
else if(playerMove==='paper'){
    paper(playerMove);
}
else{
    scissors(playerMove);
}


resu.innerHTML=`<p class="para1">WIN: ${result.win}</p>  <p class="para2"> LOSE: ${result.lose}</p>  <p class="para3"> TIE: ${result.tie}</p>`
    finalResu.innerHTML=finalResult;
    pickDiv.innerHTML=`<p class="pick-css">YOUR MOVE   <img class="stone-paper-image" src="${playerMove}.png"> 
      <img class="stone-paper-image" src="${computermove}.png">   COMPUTER  MOVE </p>`
}
function stone(playerMove){
    if(playerMove==='stone'&&computermove==='stone'){
        finalResult='MATCH TIE';
    result.tie+=1;
}
else if(playerMove==='stone'&&computermove==='scissors'){
    result.win+=1;
    finalResult='YOU WIN';
}
else if(playerMove==='stone'&&computermove==='paper'){
 finalResult='YOU LOSE';
    result.lose+=1;
}
}
function paper(playerMove){
if(playerMove==='paper'&&computermove==='paper'){
    result.tie+=1;
    finalResult='MATCH TIE';
}
else if(playerMove==='paper'&&computermove==='stone'){
    result.win+=1;
    finalResult='YOU WIN';
}
else if(playerMove==='paper'&&computermove==='scissors'){
    result.lose+=1;
    finalResult='YOU LOSE';
}
}
function scissors(playerMove){
if(playerMove==='scissors'&&computermove==='scissors'){
    result.tie+=1;
    finalResult='MATCH TIE';
}
else if(playerMove==='scissors'&&computermove==='paper'){
    result.win+=1;
finalResult='YOU WIN';
}
else if(playerMove==='scissors'&&computermove==='stone'){
    result.lose+=1;
    finalResult='YOU LOSE';
}
}

document.querySelector('.eventReset').addEventListener('click',()=>{
       result.win=0,
    result.lose=0,
    result.tie=0;
    resu.innerHTML=`<p class="para1">win:${result.win}</p>
    <p class="para2"> lose:${result.lose}</p>
    <p class="para3"> tie:${result.tie}</p>`
    finalResult='';
})
let resetScore=document.querySelector('.eventReset')
document.body.addEventListener('keydown',(set)=>{
    if(set.key==='r'){
        console.log(set.key);
        
         result.win=0,
    result.lose=0,
    result.tie=0;
    resu.innerHTML=`<p class="para1">win:${result.win}</p>
    <p class="para2"> lose:${result.lose}</p>
    <p class="para3"> tie:${result.tie}</p>`
    finalResult='';
    }
})
/*function reset(){
   result.win=0,
    result.lose=0,
    result.tie=0;
    resu.innerHTML=`<p class="para1">win:${result.win}</p>
    <p class="para2"> lose:${result.lose}</p>
    <p class="para3"> tie:${result.tie}</p>`
    finalResult='';

}*/