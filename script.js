function selector(id) {
  return document.getElementById(id)
}
//clock hands
let secondHand = selector("secHand")
let minutedHand = selector("minHand")
let hourondHand = selector("hourHand")

//clock digits
let houtText = selector("Hours")
let minuteText = selector("Minutes")
let secondText = selector("Seconds")



//UI TIME UPDATION
function updateTime() {
    let time = new Date()
 let currentHour =   time.getHours()%12
  let currentMin =  time.getMinutes()
   let currentSec =  time.getSeconds()
    console.log(currentMin, currentHour, currentSec);
    
    houtText.innerText = `${currentHour}`.padStart(2,"0")
    minuteText.innerText = `${currentMin}`.padStart(2,"0")
    secondText.innerText = `${currentSec}`.padStart(2,"0")

    let hdeg = (360/12)* currentHour - 90
    let mdeg = (360/60)* currentMin - 90
    let sdeg = (360/60)* currentSec - 90

    hourondHand.style.transform = `translateY(-50%) rotate(${hdeg}deg)`
    secondHand.style.transform = `translateY(-50%) rotate(${sdeg}deg)`
     minutedHand.style.transform = `translateY(-50%) rotate(${mdeg}deg)`
    


    console.log(secondHand);
    

}

updateTime()

setInterval(updateTime,1000)