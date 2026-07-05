     document.querySelector('.result-div');
     let resu=document.querySelector('.result-div');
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

 let result={
    win:0,
    lose:0,
    tie:0
 };
 function autoPlay(){
    setInterval(function(){
const playerMove=computerMove();
playgame(playerMove);

    },1000)
 }
function playgame(playerMove){
    computerMove();

if(playerMove==='stone'){
    stone();
}
else if(playerMove==='paper'){
    paper();
}
else{
    scissors();
}


resu.innerHTML=`<p class="para1">win:${result.win}</p>
    <p class="para2"> lose:${result.lose}</p>
    <p class="para3"> tie:${result.tie}</p>`
}
function stone(){
    if(playerMove==='stone'&&computermove==='stone'){
    result.tie+=1;
}
else if(playerMove==='stone'&&computermove==='scissors'){
    result.win+=1;
}
else if(playerMove==='stone'&&computermove==='paper'){
    result.lose+=1;
}
}
function paper(){
if(playerMove==='paper'&&computermove==='paper'){
    result.tie+=1;
}
else if(playerMove==='paper'&&computermove==='stone'){
    result.win+=1;
}
else if(playerMove==='paper'&&computermove==='scissors'){
    result.lose+=1;
}
}
function scissors(){
if(playerMove==='scissors'&&computermove==='scissors'){
    result.tie+=1;
}
else if(playerMove==='scissors'&&computermove==='paper'){
    result.win+=1;}
else if(playerMove==='scissors'&&computermove==='stone'){
    result.lose+=1;
}
}