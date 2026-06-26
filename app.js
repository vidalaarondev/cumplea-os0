const campo = document.getElementById("campo");


const cantidadPasto =
window.innerWidth < 768 ? 700 : 1500;

for(let i=0;i<cantidadPasto;i++){

    const hoja = document.createElement("div");
    hoja.classList.add("pasto");

    hoja.style.height =
    (25 + Math.random()*80) + "px";

    hoja.style.animationDuration =
    (1 + Math.random()*2) + "s";

    campo.appendChild(hoja);
}


for(let i=0;i<30;i++){

    const flor = document.createElement("div");
    flor.classList.add("flor");

    flor.style.left =
    Math.random()*100 + "%";

    const centro =
    document.createElement("div");
    centro.classList.add("centro");

    flor.appendChild(centro);

    for(let j=0;j<6;j++){

        const petalo =
        document.createElement("div");

        petalo.classList.add("petalo");

        const angulo = j * 60;

        petalo.style.left =
        6 + Math.cos(angulo*Math.PI/180)*8 + "px";

        petalo.style.top =
        6 + Math.sin(angulo*Math.PI/180)*8 + "px";

        flor.appendChild(petalo);
    }

    campo.appendChild(flor);
}