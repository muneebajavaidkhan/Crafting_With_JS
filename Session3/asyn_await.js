function delay(){
   return new Promise((resolve)=>{
       setTimeout(()=>{
           console.log( "task is completed");
           resolve();
       },2000);
   })
}
async function runTask(){
    console.log("task Start");
    const res = await delay();
    console.log("task end");
}
runTask();