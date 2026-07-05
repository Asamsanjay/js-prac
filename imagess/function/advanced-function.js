/*let sanjau=[];

let sam=['sam','san','ma']
sam.forEach((value)=>{
if(value==='san'){
    sanjau.push(value);
  
}


});console.log(sanjau);*/
/*let add =function funcAdd(){
    console.log(2+3);
};
add();
add();*/

let advfun=document.querySelector('.advFunc');
function mainDelay(){
    advfun.innerHTML='loading...'
setInterval(function delay(){
advfun.innerHTML='finished'
},1000);};
const add = function() {
        console.log(2 + 3);
      };

      add();
      add();

      function runTwice(fun) {
        fun();
        fun();
      }

      runTwice(function() {
        console.log('12b');
      });
         
      runTwice(add);
let car=document.querySelector('.cart-button')
let cardis=document.querySelector('.display-cart')
function addCart(){
    cardis.innerHTML='added to cart';
setInterval(function(){
    cardis.innerHTML='';
},2000)
}

      let timeoutId;

      function displayMessage() {
     let messageRec =document.querySelector('.js-message')
    messageRec.innerHTML='added'

clearTimeout(timeoutId);
    timeoutId=setTimeout(function(){
        messageRec.innerHTML='';
    },2000)
    }
function tittleChange(){
    setTimeout(function(){
        document.title="(2)new messages"
    },1000)
    setTimeout(function(){
        document.title='';
    },2000)
}

let titleMsg=0;
function addMsgg(){
     titleMsg++;
   setInterval(function(){
    document.title=`(${titleMsg}) new messages `;
},1000)
setInterval(function(){
    document.title='app';
},2500)

}
let saveRev;
function removeMsgg(){
    titleMsg--;
    if(titleMsg<0){
        document.title='App'
        
    }
    
   saveRev= setInterval(function(){
       if(titleMsg<0){
        document.title='App'
        
    }
        document.title=`(${titleMsg}) new message`
    },1000)
 setTimeout(function(){
       if(titleMsg<0){
        document.title='App'
     }
    document.title='app';
},2500)
}

console.log(titleMsg);
const multiply=(num1,num2)=>{return num1*num2}


console.log("multiply 2 num",multiply(2,4));

let countPositive=nums=>{
    let positivenum=0;
    nums.forEach((element) => {
        if(element>0){
            positivenum++;
        }
      
    });
      console.log(  positivenum);
}



countPositive([2,3,-5,7,-8,10]);
countPositive([2,-3,5]);

let addNum=(arr,num)=>{return arr.map((values)=>values+num )}
console.log(addNum([0,-3,-2],2));   



function removedEgg(food){
        let removeEgg=0;
   return food.filter((val)=>{
        if(val==='egg'&&removeEgg<2){
            removeEgg++;
            return false
        }
        else{
            return true
        }

    })
    
   }
console.log(removedEgg(['oil' ,'samosa' ,'egg','pan','egg','egg' ]));




