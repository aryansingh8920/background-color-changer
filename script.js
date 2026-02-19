const button = document.getElementById("changeBtn");
const colorCodeText = document.getElementById("colorCode");

button.addEventListener("click",changeColor);

function changeColor() {
    const randomColor = generateColor();
    document.body.style.backgroundColor = randomColor;
    colorCodeText.innerText = randomColor;
}
function generateColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";

    for(let i=0; i<6; i++){
        const randomIndex = Math.floor(Math.random()*16);
        color +=letters[randomIndex];
    }
    return color;
}