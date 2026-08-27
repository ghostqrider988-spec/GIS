let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let mountains3 = document.getElementById('mountains3');
let mountains4 = document.getElementById('mountains4');
let river = document.getElementById('river');
let boat = document.getElementById('boat');
let mountains7 = document.getElementById('mountains7');
let geo = document.querySelector('.geo');
window.onscroll = function(){
    let value = scrollY;
    stars.style.right = value + 'px';
    moon.style.top = value * 4 + 'px';
    mountains3.style.top = value * 2 + 'px';
    mountains4.style.top = value * 1.5 + 'px';
    river.style.top = value + 'px';
    boat.style.top = value + 'px';
    boat.style.left = value * 3 + 'px';
    geo.style.fontSize = value + 'px';
     if (scrollY >= 67) {
       geo.style.fontSize = 67 + 'px'; 
       geo.style.position = 67 + 'px';
       if (scrollY >= 478) {
        geo.style.display = 'none';
       }else{
        geo.style.display = 'block';
       }
       if (scrollY >= 127) {
        document.querySelector('.main').style.background = 'linear-gradient(#376283, #10001f);'
       }else{
        document.querySelector('.main').style.background = 'linear-gradient(#200016, #10001f)'
       }
     }
}
