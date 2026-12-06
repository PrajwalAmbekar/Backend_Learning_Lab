import { fail } from "node:assert";
import { log } from "node:console";
import process from "node:process"


const nodeEnv = process.env.NODE_ENV ?? "development"

const command = process.argv[2] ?? "start";

const shouldFail = process.argv.includes("--fail");
const shouldCrash = process.argv.includes("--crash");




function runApp(): void {
    console.log({ command });

    if (shouldFail) {
        console.error(`Manual error is triggered for --fail flag`);
        process.exit(1);
    }
    if (shouldCrash) {
        console.error(`Manual error is triggered for --crash flag`);
        process.exit(1);
    }
}

runApp();


process.on("exit", (code) => {
    console.log(`The code executed with exit code ${code}`)
});