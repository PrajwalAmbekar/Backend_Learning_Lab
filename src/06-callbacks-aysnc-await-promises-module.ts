import { error } from "node:console";

type User = {
    id: number,
    name: string,
    role: "user" | "super-admin",
}

const users: User[] = [
    {
        id: 1,
        name: "Prajwal",
        role: "super-admin"
    },
    {
        id: 2,
        name: "Amruta",
        role: "user"
    }
]
function findUserWithCallback(
    userId: number, 
    callback: (error: Error | null, user?: User) => void): void {
        setTimeout(()=>{
            const user = users.find(currentUser => currentUser.id === userId);
            if(!user){
                callback(new Error(`user with userId ${userId} was not found`));
                return;
            }
            callback(null, user)

        },500)
}


findUserWithCallback(8,(error,user) =>{
        if(error){
            console.log("Callback error", error.message);
            return;
        }
        console.log("User propeties: ",user?.id ,user?.name ,user?.role)
})

function findUserWithPomises(userId : number): Promise<User> {
    return new Promise((resolve,reject) =>{
        setTimeout(()=>{
            const user = users.find(currentUser => currentUser.id === userId);

            if(!user){
                reject(new Error(`user with userId ${userId} was not found`));
                return;
            }

            resolve(user);
        },500)
    });
};

findUserWithPomises(4).then((user)=>{
    console.log("User Properties: ",user.id ,user.name, user.role);
}).catch((error)=>{
    console.log("Promise error",error.message);

})

async function finduserWithAsyncAwait(userId: number): Promise<void> {
    try {
          const user = await findUserWithPomises(userId);
          console.log("Async/await response: ", user.id,user.name,user.role)
    } catch (error) {
        const message = error instanceof Error ? error.message : "unknown-error";
        console.log("Async/await error: ",message);
        
    }

}

finduserWithAsyncAwait(3);