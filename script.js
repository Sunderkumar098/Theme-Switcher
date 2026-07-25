const buttons = document.querySelectorAll('.button');
const body = document.body;
const theme = document.querySelector('#selected-theme');
const randomBtn = document.querySelector('#random-btn');
const modeBtn = document.querySelector('#mode-btn');
const resetBtn = document.querySelector('#reset-btn');
buttons.forEach(function(button){

    button.addEventListener('click', function(e){

        body.style.backgroundColor = e.target.id;
        body.style.color = e.target.id ='white';
        let colorName = e.target.id.charAt(0).toUpperCase() + e.target.id.slice(1);
        theme.innerHTML = "Current Theme : " + colorName;
localStorage.setItem('color', e.target.id);
    });

});

const colors = ['grey', 'white', 'blue', 'yellow'];

randomBtn.addEventListener('click', function(){

    let random = Math.floor(Math.random() * colors.length);

    body.style.backgroundColor = colors[random];
    body.style.color = colors[random] ='black';
    let colorName = colors[random].charAt(0).toUpperCase() + colors[random].slice(1);
    theme.innerHTML = "Current Theme : " + colorName;
    localStorage.setItem('color', colors[random]);
});
let savedColor = localStorage.getItem('color');

if(savedColor){

    body.style.backgroundColor = savedColor;
let colorName = savedColor.charAt(0).toUpperCase() + savedColor.slice(1);
    theme.innerHTML = "Current Theme : " + colorName;

}

let darkMode = false;

modeBtn.addEventListener('click', function(){

    if(darkMode == false){

        body.style.backgroundColor = "black";
        body.style.color = "white";
        modeBtn.innerHTML = "☀ Light Mode";

        darkMode = true;

    }else{

        body.style.backgroundColor = "white";
        body.style.color = "black";
        modeBtn.innerHTML = "🌙 Dark Mode";

        darkMode = false;

    }

});

resetBtn.addEventListener('click', function(){

    body.style.backgroundColor = "white";
    body.style.color = "black";
    darkMode = false;
    modeBtn.innerHTML = "🌙 Dark Mode";
    theme.innerHTML = "Current Theme : Default";

    localStorage.removeItem('color');

});