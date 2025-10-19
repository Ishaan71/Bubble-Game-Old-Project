let hitNr = 0

function makeBubble (){
    let clutter = ""
for (let i = 0 ; i <= 206 ; i++ ){

    let rn = Math.floor(Math.random()*50)
   clutter += `<div class="ball">${rn}</div>`;
}

document.querySelector(".gameBottom").innerHTML = clutter

}
let score = 0
function scoreIncrease (){
    score += 1
    document.querySelector("#score").textContent = score
}

makeBubble ()
runTimer()
getNewHit()

timer = 60
function runTimer (){
    let timerInt = setInterval (function (){
        if(timer > 0){
        timer--
        }else {
            clearInterval(timerInt)
            document.querySelector(".gameBottom").innerHTML = "<h1 class = GO >Game Over </h1>"
        }

        
        document.querySelector("#time").innerHTML = timer
    },1000
    )
}

function getNewHit (){
    hitNr = Math.floor(Math.random()*10)
    document.querySelector("#getHit").textContent = hitNr;
}
    document.querySelector(".gameBottom").addEventListener("click", function (dets){

        let clickedNum = Number(dets.target.textContent)
        if (clickedNum === hitNr)
            {
                scoreIncrease()
                getNewHit()
                makeBubble()

        }

    }

    )