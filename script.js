
const modal = document.querySelector(".modal")
const startGameModal = document.querySelector(".start-game")
const gameOverModal = document.querySelector(".game-over")
const startButton = document.querySelector(".btn-start");
const restartButton = document.querySelector(".btn-restart")
const board = document.querySelector(".board");

let highScoreElement = document.querySelector("#high-score")
let scoreElement = document.querySelector("#score")
let timeElement = document.querySelector("#time")

const blockHeight = 30;
const blockWidth = 30;


let highScore = localStorage.getItem("highScore") || 0;
let score = 0;
let time = `00-00`;

highScoreElement.innerText = highScore;

const cols = Math.floor(board.clientWidth/blockHeight);
const rows = Math.floor(board.clientHeight/blockHeight);
let IntervalId = null
let timeIntervalId = null;

let food = {x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)};


const Arr = []
let snake = [
  {x:1,y:3},
]
let direction = "down"

for(let row=0;row<rows;row++){
  for(let col = 0;col<cols;col++){
      const block = document.createElement("div");
   block.classList.add("block");
   board.appendChild(block);
   Arr[`${row}-${col}`] = block
  }
}



function render(){

  
  let head = null;

  Arr[`${food.x}-${food.y}`].classList.add("food");

  if(direction === "left"){
    head = {x:snake[0].x, y:snake[0].y-1}
  }
  else if(direction ==='right'){
    head = {x:snake[0].x,y:snake[0].y+1}
  }
  else if(direction === "down"){   
    head = {x:snake[0].x+1,y:snake[0].y}
  }
  else if(direction ==="up"){
      head = {x:snake[0].x-1,y:snake[0].y}
  }

  if(head.x <0 || head.x>=rows || head.y<0 ||head.y>=cols){
    clearInterval(IntervalId);
    modal.style.display = "flex";
    startGameModal.style.display = "none"
    gameOverModal.style.display = "flex"
    return ;
  }
  
 

  // food consume logic 
  if(head.x===food.x && head.y===food.y)
  {
    Arr[`${food.x}-${food.y}`].classList.remove("food");
    food = {x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)};
    Arr[`${food.x}-${food.y}`].classList.add("food");
    snake.unshift(head)

    score+=10;
    scoreElement.innerText = score;

    if(score>highScore){
      highScore = score;
      localStorage.setItem("highScore",highScore.toString())
    }
  }   



  snake.forEach(segment=>{
     Arr[`${segment.x}-${segment.y}`].classList.remove("fill")
  })

  snake.unshift(head);
  snake.pop()

  snake.forEach(segment=>{
     Arr[`${segment.x}-${segment.y}`].classList.add("fill");
  });

}




addEventListener("keydown",(e)=>{
  if(e.key === "ArrowUp"){
    direction = "up"
  }
  else if(e.key === "ArrowDown"){
    direction = 'down'
  }
  else if(e.key === "ArrowLeft"){
    direction ="left"
  }
  else if(e.key === "ArrowRight"){
    direction = "right"
  }
})



startButton.addEventListener("click",(e)=>{
modal.style.display = "none"
IntervalId = setInterval(()=>{
  render()
},400)


timeIntervalId = setInterval(()=>{
  let [min,sec]  =time.split("-").map(Number);
  if(sec ===59){
    min+=1;
    sec = 0
  }
  else{
    sec+=1
  }

  time = `${min}-${sec}`
  timeElement.innerText = time
},1000)

})



restartButton.addEventListener("click",restartGame)
function restartGame(){

  Arr[`${food.x}-${food.y}`].classList.remove("food");
  snake.forEach(segment=>{
     Arr[`${segment.x}-${segment.y}`].classList.remove("fill");
  });



  modal.style.display = "none";
  score = 0;
  time = `00-00`
  scoreElement.innerText = score;
  highScoreElement.innerText =localStorage.getItem("highScore");
  timeElement.innerText = time
  direction = "down"
   snake = [{x:1,y:3},];
  food = {x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)};
  IntervalId = setInterval(()=>{
  render()
},400)
 

}




