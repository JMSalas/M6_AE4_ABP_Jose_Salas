// import { Proyecto } from "./proyecto.js";

export class Persona {
    constructor(nombre, apellido, descripcion='', proyectos=[], imagen=''){
        this.nombre = nombre;
        this.apellido = apellido;
        this.descripcion = descripcion;
        this.imagen = imagen;
        this.proyectos = proyectos;
    }

    mostrarPersona() {
        console.log(`Nombre completo: ${this.nombre} ${this.apellido}\nDescripcion:${this.descripcion}\nProyectos:`);
        this.proyectos.forEach((proyecto) => {
            console.log(proyecto.nombre);
        });
    }
}

// const proyectos = [
//     new Proyecto('Proyecto 1'),
//     new Proyecto('Proyecto 2'),
//     new Proyecto('Proyecto 3'),
// ];

// const nuevaPersona = new Persona('Juan', 'Perez', proyectos,'profile.png');
// nuevaPersona.mostrarPersona();