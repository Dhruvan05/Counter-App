function inc() {
    let count=document.getElementById('count').innerText;
    count=parseInt(count)+1;
    document.getElementById('count').innerText=count;
}
function dec() {
    let count = document.getElementById('count').innerText;
    count = parseInt(count) - 1;
    document.getElementById('count').innerText = count;
    if(count<0){
        document.getElementById('count').innerText=0;
    }
}
function reset() {
    document.getElementById('count').innerText = 0;
}

document.getElementById('increment').addEventListener('click', inc); 
document.getElementById('decrement').addEventListener('click', dec);
document.getElementById('reset').addEventListener('click', reset);

