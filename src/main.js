import { mount, whenReady } from "@odoo/owl";
import { DashboardBusiness } from "./components/Dashboard.js"; // Tu componente principal

// Función para arrancar la aplicación
async function setup() {
    // Esperamos a que el DOM esté cargado
    await whenReady();
    
    // Montamos el componente Dashboard en el cuerpo del documento (o un ID específico)
    mount(DashboardBusiness, document.body, {
        dev: true, // Activa el modo debug de Owl
        name: "DashboardApp" // Nombre de la aplicación para debug
    });
}

setup();