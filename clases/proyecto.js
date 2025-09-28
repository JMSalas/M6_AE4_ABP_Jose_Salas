export class Proyecto {
    constructor(nombre, imagen = '', descripcion = ''){
        this.nombre =  nombre;
        this.descripcion = descripcion;
        this.imagen = imagen;
    }

    mostrarProyecto() {
        console.log(`Nombre Proyecto: ${this.nombre}\nDescripción: ${this.descripcion}`);
    }
}

// const nuevoProyecto = new Proyecto(
//     'Proyecto Prueba',
//     'Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt, saepe. Cum iure odit blanditiis sunt minus officia praesentium eius fuga culpa deleniti? Consequatur nulla hic animi dolor fugiat dolore ipsam.',
// )

// nuevoProyecto.mostrarProyecto();