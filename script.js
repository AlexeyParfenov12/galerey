let sectionGalerey = document.querySelector('.section-galerey');

let arrayImage = [];
let s = '';
let image = 0;


for (let i=1; i<=20; i++){
    arrayImage[i] = []
    for (let y=1; y<=20; y++){
         if(image<6){
            image++;
        }else{
            image = 1
        }
        arrayImage[i][y] = `img/image${image}.jpg`; 
    }
}
    
image = 0;

for (let i=1; i<=20; i++){
    for (let y=1; y<=20; y++){
        if(image<400){
            image++;
        }else{
            continue;
        }
        s += `<img class='images' style='grid-column: ${y}; grid-row: ${i}' src='${arrayImage[i][y]}'>`
        sectionGalerey.innerHTML = s;
    }

}

let startX;
let startY;
let scrollLeft;
let scrollTop;
let isDown;


window.addEventListener('load', () => {
        sectionGalerey.scrollLeft = Math.max(0, (sectionGalerey.scrollWidth - sectionGalerey.clientWidth) / 2);
        sectionGalerey.scrollTop  = Math.max(0, (sectionGalerey.scrollHeight - sectionGalerey.clientHeight) / 2);
});

// // запретить нативное перетаскивание картинок
// document.addEventListener('dragstart', (e) => e.preventDefault());

// // ПЕРЕТАСКИВАНИЕ (левая кнопка) — прокрутка движется в противоположную сторону движения мыши
// sectionGalerey.addEventListener('mousedown', (e) => {
//         if (e.button !== 0) return; // только левая кнопка
//         isDown = true;
//         startX = e.pageX - sectionGalerey.offsetLeft;
//         startY = e.pageY - sectionGalerey.offsetTop;
//         scrollLeft = sectionGalerey.scrollLeft;
//         scrollTop = sectionGalerey.scrollTop;
//         sectionGalerey.style.cursor = 'grabbing';
//         e.preventDefault();
// });

// sectionGalerey.addEventListener('mouseleave', () => {
//     isDown = false;
//     sectionGalerey.style.cursor = 'grab';
// });

// sectionGalerey.addEventListener('mouseup', () => {
//     isDown = false;
//     sectionGalerey.style.cursor = 'grab';
// });

// sectionGalerey.addEventListener('mousemove', (e) => {
//         if (!isDown) return;
//         const x = e.pageX - sectionGalerey.offsetLeft;
//         const y = e.pageY - sectionGalerey.offsetTop;
//         const walkX = x - startX; // положительное при движении вправо
//         const walkY = y - startY; // положительное при движении вниз
//         // инвертируем направление: движение мыши вправо -> прокрутка влево
//         sectionGalerey.scrollLeft = scrollLeft - walkX;
//         sectionGalerey.scrollTop  = scrollTop  - walkY;
// });

sectionGalerey.addEventListener('mousedown', (event) =>{
    sectionGalerey.addEventListener('mousemove', (e) => {
    // sectionGalerey.scrollLeft = sectionGalerey.scrollLeft ;
    console.log(e.clientX)
})
})






