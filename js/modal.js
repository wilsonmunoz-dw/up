const botones = document.querySelectorAll('.btn-modal');
const cerrar = document.querySelectorAll('.cerrar');

botones.forEach(boton=>{
    boton.addEventListener('click',()=>{
        document
            .getElementById(boton.dataset.modal)
            .classList.add('activo');
    });
});

cerrar.forEach(boton=>{
    boton.addEventListener('click',()=>{
        boton.closest('.modal').classList.remove('activo');
    });
});

window.addEventListener('click',e=>{
    if(e.target.classList.contains('modal')){
        e.target.classList.remove('activo');
    }
});