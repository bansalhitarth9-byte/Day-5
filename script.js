function startJourney() {

const card = document.getElementById("card");

card.innerHTML = `
<h2 id="message"></h2>
`;

const lines = [
"Hey... 💜",
"Before you continue...",
"I made something specially for you... ✨",
"Because today isn't just another day...",
"It's YOUR day. 🎂"
];

let current = 0;

function showLine() {

if(current >= lines.length){
showGift();
return;
}

typeWriter(
document.getElementById("message"),
lines[current],
45,
()=>{

setTimeout(()=>{
current++;
showLine();
},1500);

}
);

}

showLine();

}

function showGift(){

document.getElementById("card").innerHTML = `

<h1>🎁</h1>

<p class="subtitle">

Tap the gift carefully...

A little surprise is waiting for you. 💜

</p>

<button onclick="openGift()">

Open Gift 🎁

</button>

`;

}

function openGift(){

document.getElementById("card").innerHTML = `

<h1>💌 Happy Birthday</h1>

<div id="letter" class="subtitle"></div>

`;

const msg = `Happy Birthday! 💜

Aaj ka din sirf tumhara hai.

Main bas itna kehna chahta/chahti hoon...

Thank you meri life ka itna important part banne ke liye.

Tumhari smile hamesha aise hi rahe. 😊

Jo bhi sapne tum dekhte/dekhti ho,
woh sab pure ho.

Aur hamesha waise hi amazing rehna jaise tum ho.

Enjoy your special day! 🎂✨`;

typeWriter(document.getElementById("letter"), msg, 35, () => {

document.getElementById("card").innerHTML += `

<br><br>

<button onclick="makeWish()">

✨ Make a Wish

</button>

`;

});

}

function makeWish(){

document.getElementById("card").innerHTML = `

<h1>🌠</h1>

<h2 style="color:#d8b4fe;">
Close your eyes...
</h2>

<p class="subtitle">

Take a deep breath...

Make a wish...

Aur dil se wish maango... 💜

Mujhe umeed hai tumhari har wish poori ho.

</p>

<br>

<button onclick="finalScreen()">

Continue ✨

</button>

`;

}

function finalScreen(){

document.getElementById("card").innerHTML = `

<h1>🎂 HAPPY BIRTHDAY 🎂</h1>

<p class="subtitle">

Aaj ka din sirf tumhare liye hai. 💜

Hamesha haste rehna,

khush rehna,

aur waise hi amazing rehna jaise tum ho.

Thank you meri life ka itna important part banne ke liye.

✨ Happy Birthday Once Again! ✨

💜

</p>

`;

}

function typeWriter(element,text,speed,callback){

element.innerHTML="";

let i=0;

function type(){

if(i<text.length){

element.innerHTML+=text.charAt(i);

i++;

setTimeout(type,speed);

}else{

if(callback) callback();

}

}

type();

}