function getRandomHexColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for(let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}
bg = getRandomHexColor();
color_ = getRandomHexColor();
let sachin = getRandomHexColor();
let bittu = getRandomHexColor();
let pallavi = getRandomHexColor();
let priti = getRandomHexColor();
console.log(color_)
// console.log(getRandomHexColor()); // Example output: #3E2F1B
// document.getElementsByClassName("container")[0].style.BackgroundColor = color_;
document.getElementsByClassName("box")[0].style.backgroundColor = color_;
// console.log(document.getElementsByClassName("box")[0].style.color = color_)

console.log(document.getElementsByClassName("container")[0].style.backgroundColor = bg);

document.getElementsByClassName("box")[1].style.backgroundColor = sachin;
document.getElementsByClassName("box")[2].style.backgroundColor = bittu;
document.getElementsByClassName("box")[3].style.backgroundColor = pallavi;
document.getElementsByClassName("box")[4].style.backgroundColor = priti;