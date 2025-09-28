// EMS 6
import express from "express";
import { engine } from "express-handlebars";
import path from "path";
import { fileURLToPath } from "url";
import { Persona } from "./clases/persona.js";
import { Proyecto } from "./clases/proyecto.js";

// Recrear __dirname para ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 8080;

// Configuración del motor de vistas Handlebars
app.engine(
  ".hbs",
  engine({
    defaultLayout: "main", // El layout principal por defecto (ej. views/layouts/main.handlebars)
    layoutsDir: path.join(__dirname, "views/layouts"), // Directorio de los layouts
    partialsDir: path.join(__dirname, "views/partials"), // Directorio de los partials
    extname: ".hbs", // La extensión de los archivos de plantilla
    // Helpers
    helpers: {
      actualYear() {
        const actualDate = new Date();
        return actualDate.getFullYear();
      }
    }
  })
);

// Motor Vistas
app.set("view engine", ".hbs"); // Establece handlebars como el motor de vistas
app.set("views", path.join(__dirname, "views")); // Establece el directorio raíz de las vistas

// Contenido Estático
app.use(express.static("public"));

// Datos
const descripcion =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt, saepe. Cum iure odit blanditiis sunt minus officia praesentium eius fuga culpa deleniti? Consequatur nulla hic animi dolor fugiat dolore ipsam.";

const proyectos = [
  new Proyecto("LibroBazaar", "librobazar2.png", descripcion),
  new Proyecto("OnlyFlans", "onlyflans2.png", descripcion),
  new Proyecto("Rentopia", "rentopia2.png", descripcion),
];

const perfil = new Persona(
  "José",
  "Salas",
  descripcion,
  proyectos,
  "profile.png"
);

// Rutas
app.get("/", (req, res) => {
  res.render("home", { title: "Perfil", persona: perfil });
});

app.get("/about", (req, res) => {
  res.render("about", { title: "About" });
});

app.get("/projects", (req, res) => {
  res.render("projects", { title : "Projects", proyectos : proyectos });
});

app.all("/{*ruta}", (req, res) => {
  const ruta = `http://localhost:${port}/${req.params.ruta}`;
  res.render("error", {title: 'Error 404', ruta : ruta});
});
// Puerto
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
