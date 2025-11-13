// let promiseOne = new Promise((resolve,reject)=>{

//     setTimeout(()=>{
//         console.log("Asyn task is completed");
//         resolve();
//     },2000);


// }).then(()=>{
//     console.log("My task is completed");
// });
// console.log("End program");



let promiseEx = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        let error = false;
        if(!error){
            resolve({ username: "abcd", email: "abc@gmail.com" });
        }else{
            reject("Went something Wrong");
        }
        
    },2000)
    
}).then((user)=>{
    console.log(user);
    return user.username;
}).then((username)=>{
    console.log(username)

}).catch((error)=>{
    console.log(error);
});