let btn =document.querySelector('button');
let p = document.querySelector('p');


function font_size(){
if (p.style.fontSize==='16px') {
    p.style.fontSize='50px'
}else{
    p.style.fontSize='16px';
}
    

}

btn.addEventListener("click", font_size);



// task 1 

let BTN = document.getElementById('btn_2');
let items = document.querySelectorAll('.item');
let user = true;

function backgroundChange() {
    if (user === true) {
        for (let i = 0; i < items.length; i++) {
            items[i].style.background = 'red';
        }
        user = false;
    } else {
        for (let i = 0; i < items.length; i++) {
            items[i].style.background = 'white';
        }
        user = true;
    }
}

BTN.addEventListener('click', backgroundChange);


// end task 2 

let button=document.querySelector('.hide_and_over');
let p2=document.querySelector('.my_p');

function hide_and_over() {
    if (p2.style.display === 'none') {
        p2.style.display = 'block';
    } else {
        p2.style.display = 'none';
    }
}


button.addEventListener("click",hide_and_over);
 
// task 4 

