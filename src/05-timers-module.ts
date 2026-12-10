
import { clearTimeout } from "node:timers";
import {setTimeout as sleep} from "node:timers/promises"

console.log("Timers example: ")

function setTimeOutExample(): void{
    setTimeout(()=>{
        console.log("1. This log will run after 2 seconds")
    },3000);
}

function clearSetTimeOUtExample(): void{
    const timerId = setTimeout(()=>{
        console.log("This timerId never runs")
    });
    clearTimeout(timerId);
    console.log("2. The log runs after clearning timerId: ")
}

function setTimeIntervalExample(): void{
    var count = 0;
    const setTimeInterval = setInterval(() => {
        count++;
        console.log(`the count value is ${count}`)
        if(count  ===  4){
            clearInterval(setTimeInterval);
            console.log("3. This log runs after clearning time interval: ")
        }
    }, 1500);
}

function setImmediateExample(): void{
    setImmediate(()=>{
        console.log("4. This log will run after synchronous code ran: ")
    })
}


async function runPromiseTimer(): Promise<void>{ 
    console.log("5. Waiting for promised based timers to run: ")
    await sleep(5000);

    console.log("6. Promise based tiemr finishes after 5 secs")
}
function runTimers():void{
    setTimeOutExample();
    clearSetTimeOUtExample();
    setTimeIntervalExample();
    setImmediateExample();
}

runTimers();
runPromiseTimer().catch((err)=>{
    console.error("7. the error raised due to promise based timers");
})