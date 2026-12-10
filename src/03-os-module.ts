import * as os from "node:os";

function runOs(): void {
    console.log("Platform: ",os.platform());
    console.log("Architecture: ",os.arch());
    console.log("OS type: ", os.type());
    console.log("OS release: ", os.release());
    console.log("Home Directory: ", os.homedir());
    console.log("Temporary file Directory: ", os.tmpdir());
    console.log( "Os CPU's count: ",os.cpus().length);
    console.log("OS CPU's properties: ",os.cpus());
    console.log("OS CPU's model: ",os.cpus().at(1)?.model);// if left is true then give me model  or else give me undefined? means.
    console.log("Total Memory used: ", os.totalmem());
    console.log("Total free space available: ",os.freemem());

    
};

runOs();