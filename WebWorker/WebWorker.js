onmessage = function(e){
    var result = 0;

    for(var i = 0;i<1000;i++){
        result += i;
    }
    
    postMessage(result);
}