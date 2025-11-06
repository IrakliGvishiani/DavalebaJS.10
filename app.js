
let easyy = document.querySelector('.easyy')

let mediumm = document.querySelector('.mediumm')

let easyBest = localStorage.getItem('theBestScore')

let modes = document.querySelector('.modes')


    
 function easyMode () {

    modes.style.display = 'none'

 let timeNum = 5

let amountCircles = 4
let count = 0
let timers = document.querySelector('#timer')
let timerInterval = ''
let colorsFlex = document.querySelector('#colorsFlex')


let playAgain = document.querySelector('#playagainw')
let playAgainL = document.querySelector('#playagainl')
let best = document.querySelector('#bestscore')
let bestscor = Number(localStorage.getItem('theBestScore'))
best.innerHTML = `Best Score : ${bestscor}`
let finish = document.querySelector('#finish')
let lost = document.querySelector('#lost')
let score = document.querySelector('#countScore')
score.innerHTML = `Score : ${count}`


function random(){
                let r = Math.ceil(Math.random()*256)
    let g = Math.ceil(Math.random()*256)
    let b = Math.ceil(Math.random()*256)

    return `rgb(${r},${g},${b})`
}
let round = document.querySelector('#rounds')

colorsFlex.style.width = '15%'
let roundCount = 0
best.innerHTML = `Best Score : ${bestscor}`
function circles (amount){
    
    let main = document.querySelector('main')
    
    
    colorsFlex.innerHTML = ''
    
    
    let colorArray = []
    
    for(let i = 0;i<amount;i++){
        let circle = document.createElement('div')
        
        circle.addEventListener('click',() => {
            
            if(circle.style.backgroundColor == main.style.backgroundColor){
                count+=5
                score.innerHTML = `Score : ${count}`
                
                
                nextRound()
                updateBestScore()
              
            }
        else{
               
                count-=7
                score.innerHTML = `Score : ${count}`
                nextRound()
                updateBestScore()
        }})

    

        circle.style.width = '100px'
        circle.style.height = '100px'
        circle.style.borderRadius = '50%'
        
        let randomColor = random()
        colorArray.push(randomColor)
        circle.style.backgroundColor = randomColor
         
         
colorsFlex.appendChild(circle)
    }   


    let guessColor = Math.floor(Math.random()*colorArray.length)

main.style.backgroundColor = colorArray[guessColor]


   
}
function nextRound (){
    // if(roundCount >= 20) {
    //     finish.style.display = 'flex'
    //     colorsFlex.style.display = 'none'
    //     clearInterval(timerInterval)
    // }
   
    roundCount++
  round.innerHTML = `Round ${roundCount}/20`
   updateRound()
  circles(amountCircles)
 
  timer()
}

function timer(time){
   time = timeNum
    clearInterval(timerInterval)
timers.innerHTML = `Timer : ${time}`

 timerInterval = setInterval(() => {
    time--
    timers.innerHTML = `Timer : ${time}`
    if(time == 0){
        clearInterval(timerInterval)
        lost.style.display = 'flex'
        colorsFlex.style.display = 'none'
    }
    if(roundCount == 20){
        clearInterval(timerInterval)
        
    }

}, 1000);



}


function updateRound (){

                    
    

                if(roundCount == 5){
                    amountCircles = 8
                    colorsFlex.style.width = '40%'
                    timeNum = 4
                     
                     
                }
                if(roundCount == 10){
                    amountCircles = 14
                    colorsFlex.style.width = '65%'
                    timeNum = 3
                }

                if(roundCount == 15){
                    amountCircles = 16
                     colorsFlex.style.width = '75%'
                     timeNum = 2
                }
                  if(roundCount == 20){
                    
                    finish.style.display = 'flex'
                    clearInterval(timerInterval)
                    colorsFlex.style.display = 'none'
                    updateBestScore()
                }
                

}

function updateBestScore(){
    if(count > bestscor){
        bestscor = count;
        localStorage.setItem('theBestScore', bestscor);
    }
    best.innerHTML = `Best Score : ${bestscor}`;
}


function againPlay(){

      count = 0
  score.innerHTML = `Score : ${count}`
    timeNum = 5
    colorsFlex.style.width = '15%'
  
  amountCircles = 4
   

  roundCount = 0
  round.innerHTML = `Round ${roundCount}/20`
   lost.style.display = 'none'
   finish.style.display = 'none'
    circles(amountCircles)

  colorsFlex.style.display = 'flex'
updateRound()
  timer()
}

    
    
    

playAgain.addEventListener('click',againPlay)

playAgainL.addEventListener('click',againPlay)




circles(amountCircles)

timer()



}


function mediumMode () {
    
    modes.style.display = 'none'

 let timeNum = 4

let amountCircles = 6
let count = 0
let timers = document.querySelector('#timer')
let timerInterval = ''
let colorsFlex = document.querySelector('#colorsFlex')


let playAgain = document.querySelector('#playagainw')
let playAgainL = document.querySelector('#playagainl')
let best = document.querySelector('#bestscore')
let bestscor = Number(localStorage.getItem('BestScore'))
best.innerHTML = `Best Score : ${bestscor}`
let finish = document.querySelector('#finish')
let lost = document.querySelector('#lost')
let score = document.querySelector('#countScore')
score.innerHTML = `Score : ${count}`
function random(){
                let r = Math.ceil(Math.random()*256)
    let g = Math.ceil(Math.random()*256)
    let b = Math.ceil(Math.random()*256)

    return `rgb(${r},${g},${b})`
}
let round = document.querySelector('#rounds')

colorsFlex.style.width = '15%'
let roundCount = 0
best.innerHTML = `Best Score : ${bestscor}`
function circles (amount){
    
    let main = document.querySelector('main')
    
    
    colorsFlex.innerHTML = ''
    
    
    let colorArray = []
    
    for(let i = 0;i<amount;i++){
        let circle = document.createElement('div')
        
        circle.addEventListener('click',() => {
            
            if(circle.style.backgroundColor == main.style.backgroundColor){
                count+=5
                score.innerHTML = `Score : ${count}`
                
                
                nextRound()
                updateBestScore()
              
            }
        else{
               
                count-=7
                score.innerHTML = `Score : ${count}`
                nextRound()
                updateBestScore()
        }})

    

        circle.style.width = '100px'
        circle.style.height = '100px'
        circle.style.borderRadius = '50%'
        
        let randomColor = random()
        colorArray.push(randomColor)
        circle.style.backgroundColor = randomColor
         
         
colorsFlex.appendChild(circle)
    }   


    let guessColor = Math.floor(Math.random()*colorArray.length)

main.style.backgroundColor = colorArray[guessColor]


   
}
function nextRound (){
    // if(roundCount >= 20) {
    //     finish.style.display = 'flex'
    //     colorsFlex.style.display = 'none'
    //     clearInterval(timerInterval)
    // }
   
    roundCount++
  round.innerHTML = `Round ${roundCount}/20`
   updateRound()
  circles(amountCircles)
 
  timer()
}

function timer(time){
   time = timeNum
    clearInterval(timerInterval)
timers.innerHTML = `Timer : ${time}`

 timerInterval = setInterval(() => {
    time--
    timers.innerHTML = `Timer : ${time}`
    if(time == 0){
        clearInterval(timerInterval)
        lost.style.display = 'flex'
        colorsFlex.style.display = 'none'
    }
    if(roundCount == 20){
        clearInterval(timerInterval)
        
    }

}, 1000);



}


function updateRound (){

                    
    

                if(roundCount == 5){
                    amountCircles = 10
                    colorsFlex.style.width = '40%'
                    timeNum = 3
                     
                     
                }
                if(roundCount == 10){
                    amountCircles = 18
                    colorsFlex.style.width = '65%'
                    timeNum = 3
                }

                if(roundCount == 15){
                    amountCircles = 22
                     colorsFlex.style.width = '75%'
                     timeNum = 2
                }
                  if(roundCount == 20){
                    
                    finish.style.display = 'flex'
                    clearInterval(timerInterval)
                    colorsFlex.style.display = 'none'
                    updateBestScore()
                }
                

}

function updateBestScore(){
    if(count > bestscor){
        bestscor = count;
        localStorage.setItem('BestScore', bestscor);
    }
    best.innerHTML = `Best Score : ${bestscor}`;
}


function againPlay(){

      count = 0
  score.innerHTML = `Score : ${count}`
    timeNum = 5
    colorsFlex.style.width = '15%'
  
  amountCircles = 6
   

  roundCount = 0
  round.innerHTML = `Round ${roundCount}/20`
   lost.style.display = 'none'
   finish.style.display = 'none'
    circles(amountCircles)

  colorsFlex.style.display = 'flex'
updateRound()
  timer()
}

    
    
    

playAgain.addEventListener('click',againPlay)

playAgainL.addEventListener('click',againPlay)




circles(amountCircles)

timer()



}

function hardMode(){
     modes.style.display = 'none'

 let timeNum = 4

let amountCircles = 6
let count = 0
let timers = document.querySelector('#timer')
let timerInterval = ''
let colorsFlex = document.querySelector('#colorsFlex')


let playAgain = document.querySelector('#playagainw')
let playAgainL = document.querySelector('#playagainl')
let best = document.querySelector('#bestscore')
let bestscor = Number(localStorage.getItem('BestScor'))
best.innerHTML = `Best Score : ${bestscor}`
let finish = document.querySelector('#finish')
let lost = document.querySelector('#lost')
let score = document.querySelector('#countScore')
score.innerHTML = `Score : ${count}`
function random(){
                let r = Math.ceil(Math.random()*100)
    let g = Math.ceil(Math.random()*100)
    let b = Math.ceil(Math.random()*200)

    return `rgb(${r},${g},${b})`
}
let round = document.querySelector('#rounds')

colorsFlex.style.width = '15%'
let roundCount = 0
best.innerHTML = `Best Score : ${bestscor}`
function circles (amount){
    
    let main = document.querySelector('main')
    
    
    colorsFlex.innerHTML = ''
    
    
    let colorArray = []
    
    for(let i = 0;i<amount;i++){
        let circle = document.createElement('div')
        
        circle.addEventListener('click',() => {
            
            if(circle.style.backgroundColor == main.style.backgroundColor){
                count+=5
                score.innerHTML = `Score : ${count}`
                
                
                nextRound()
                updateBestScore()
              
            }
        else{
               
                count-=7
                score.innerHTML = `Score : ${count}`
                nextRound()
                updateBestScore()
        }})

    

        circle.style.width = '100px'
        circle.style.height = '100px'
        circle.style.borderRadius = '50%'
        
        let randomColor = random()
        colorArray.push(randomColor)
        circle.style.backgroundColor = randomColor
         
         
colorsFlex.appendChild(circle)
    }   


    let guessColor = Math.floor(Math.random()*colorArray.length)

main.style.backgroundColor = colorArray[guessColor]


   
}
function nextRound (){
    // if(roundCount >= 20) {
    //     finish.style.display = 'flex'
    //     colorsFlex.style.display = 'none'
    //     clearInterval(timerInterval)
    // }
   
    roundCount++
  round.innerHTML = `Round ${roundCount}/20`
   updateRound()
  circles(amountCircles)
 
  timer()
}

function timer(time){
   time = timeNum
    clearInterval(timerInterval)
timers.innerHTML = `Timer : ${time}`

 timerInterval = setInterval(() => {
    time--
    timers.innerHTML = `Timer : ${time}`
    if(time == 0){
        clearInterval(timerInterval)
        lost.style.display = 'flex'
        colorsFlex.style.display = 'none'
    }
    if(roundCount == 20){
        clearInterval(timerInterval)
        
    }

}, 1000);



}


function updateRound (){

                    
    

                if(roundCount == 5){
                    amountCircles = 10
                    colorsFlex.style.width = '40%'
                    timeNum = 3
                     
                     
                }
                if(roundCount == 10){
                    amountCircles = 18
                    colorsFlex.style.width = '65%'
                    timeNum = 3
                }

                if(roundCount == 15){
                    amountCircles = 22
                     colorsFlex.style.width = '75%'
                     timeNum = 2
                }
                  if(roundCount == 20){
                    
                    finish.style.display = 'flex'
                    clearInterval(timerInterval)
                    colorsFlex.style.display = 'none'
                    updateBestScore()
                }
                

}

function updateBestScore(){
    if(count > bestscor){
        bestscor = count;
        localStorage.setItem('BestScor', bestscor);
    }
    best.innerHTML = `Best Score : ${bestscor}`;
}


function againPlay(){

      count = 0
  score.innerHTML = `Score : ${count}`
    timeNum = 5
    colorsFlex.style.width = '15%'
  
  amountCircles = 6
   

  roundCount = 0
  round.innerHTML = `Round ${roundCount}/20`
   lost.style.display = 'none'
   finish.style.display = 'none'
    circles(amountCircles)

  colorsFlex.style.display = 'flex'
updateRound()
  timer()
}

    
    
    

playAgain.addEventListener('click',againPlay)

playAgainL.addEventListener('click',againPlay)




circles(amountCircles)

timer()

}