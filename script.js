const slider = document.querySelector(".slider")
const after = document.querySelector(".after")

if(slider){

slider.addEventListener("input", () => {

after.style.clipPath = `inset(0 ${100 - slider.value}% 0 0)`

})

}