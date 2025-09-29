
x = Math.random(); 
x = x*6; 
x = Math.floor(x);
y = Math.random(); 
y = y*6; 
y = Math.floor(y);
var images = [];
images.push("dice1.png","dice2.png","dice3.png",
"dice4.png","dice5.png","dice6.png");
if(x>y){
    document.querySelector("h1").innerHTML=" 🚩 Player 1 Win!";
}
else if(x<y){
    document.querySelector("h1").innerHTML="Player 2 Win! 🚩";
}
else{
    document.querySelector("h1").innerHTML="Draw!";
}
document.querySelector(".img1").setAttribute("src",images[x]);
document.querySelector(".img2").setAttribute("src",images[y]); 