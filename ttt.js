let btns = document.querySelectorAll(".b");
let resetBtn = document.querySelector("#resetBtn");
let msg_cont = document.querySelector(".msg-cont");
let msg = document.querySelector("#msg");
let new_btn = document.querySelector("#newBtn");

let turnO =true;//player -> X and O
let count =0;

const winPattern = [
    [0,1,2] , 
    [3,4,5] , 
    [6,7,8] ,
    [0,3,6] ,
    [1,4,7] , 
    [2,5,8] ,
    [0,4,8] , 
    [2,4,6]
];

btns.forEach((btn) => {
    btn.addEventListener("click",()=> {
    if(turnO == true){
        btn.innerText="O";
        turnO = false;
    }else{
          btn.innerText="X";
        turnO = true;
    }
    btn.disabled =true;
    count++;
    checkWinner();
    })
});

const disableBtn = () => {
   for(let btn of btns){
    btn.disabled = true;
   }
}
const enableBtn = () => {
   for(let btn of btns){
    btn.disabled = false;
    btn.innerText="";
   }
}
const showWinner = (winner) =>{
msg.innerText = `Congratulations , Winner is ${winner}`;
msg_cont.classList.remove("hide");
disableBtn();
}
const checkDraw = () =>{
msg.innerText = "Match is Draw!";
msg_cont.classList.remove("hide");
}

const checkWinner = () =>{
  for (pattern of winPattern){
   let pos1 = btns[pattern[0]].innerText ;
   let pos2 = btns[pattern[1]].innerText ;
   let pos3 = btns[pattern[2]].innerText ;
   if(pos1 != "" && pos2 != "" && pos3 != ""){
    if(pos1 === pos2 && pos2 === pos3){
        showWinner(pos1);
        return;
    }
   }
   if(count == 9){
    checkDraw();
   }
  }
};
const resetGame =() =>{
    turnO =true;
    count =0;
    enableBtn();
    msg_cont.classList.add("hide");
};
new_btn.addEventListener("click" ,resetGame);
resetBtn.addEventListener("click", resetGame);