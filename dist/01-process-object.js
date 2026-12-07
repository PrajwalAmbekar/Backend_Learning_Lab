"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_process_1 = __importDefault(require("node:process"));
const nodeEnv = node_process_1.default.env.NODE_ENV ?? "development";
const command = node_process_1.default.argv[2] ?? "start";
const shouldFail = node_process_1.default.argv.includes("--fail");
const shouldCrash = node_process_1.default.argv.includes("--crash");
function runApp() {
    console.log({ command });
    if (shouldFail) {
        console.error(`Manual error is triggered for --fail flag`);
        node_process_1.default.exit(1);
    }
    if (shouldCrash) {
        console.error(`Manual error is triggered for --crash flag`);
        node_process_1.default.exit(1);
    }
}
runApp();
node_process_1.default.on("exit", (code) => {
    console.log(`The code executed with exit code ${code}`);
});
//# sourceMappingURL=01-process-object.js.map