const http =require("http")

const server =http.createServer((req,res)=>{
    res.end("hello WORLD this is the dashboard");

})
server.listen(4000,()=>{
    console.log("SERVER IS LISTENING")
})

