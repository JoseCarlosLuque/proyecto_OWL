import { reactive } from "@odoo/owl";
import { PEDIDOS_DATA } from "../data/sales_mock_data"; // Importamos la fuente externa


export const dashboardStore = reactive({
    pedidos: PEDIDOS_DATA.pedidos, // Cargamos los pedidos desde la fuente externa  

    // --- LÓGICA DE NEGOCIO (Getters) ---
    
    get ventasConfirmadas() {
        return this.pedidos.filter(p => p.state === 'sale');
    },

    get totalVentas() {
        return this.ventasConfirmadas.length;
    },

    get facturacionTotal() {
        return this.pedidos
            .filter(p => p.state === 'sale')
            .reduce((acc, p) => acc + p.amount_total, 0);
    },

    get ticketMedio() {
        return this.totalVentas ? (this.facturacionTotal / this.totalVentas) : 0;
    },

    get ventasPorDia() {
        const agrupar = {};
        this.ventasConfirmadas.forEach(p => {
            const fecha = p.date_order.split(" ")[0];
            agrupar[fecha] = (agrupar[fecha] || 0) + p.amount_total;
        });
        return Object.fromEntries(Object.entries(agrupar).sort());
    },

    get ventasPorCliente() {
        const agrupar = {};
        this.ventasConfirmadas.forEach(p => {
            const clienteNombre = p.partner_id[1]; // Asumiendo que [1] es el nombre del cliente
            agrupar[clienteNombre] = (agrupar[clienteNombre] || 0) + p.amount_total;
        });
        // Convertimos a un array de objetos para ordenar y mostrar Top N clientes
        return Object.entries(agrupar)
            .map(([cliente, total]) => ({ cliente, total }))
            .sort((a, b) => b.total - a.total); // Ordenamos de mayor a menor
    },
    get ventasPorProducto() {
    const conteo = {};
    // Simulamos que extraemos productos de los pedidos confirmados
    // En un caso real, iterarías sobre 'order_line'
    this.ventasConfirmadas.forEach(p => {
        // Simulamos un producto basado en el ID para el ejemplo
        const producto = p.id % 2 === 0 ? "Escritorio de Madera" : "Silla Ergonómica";
        conteo[producto] = (conteo[producto] || 0) + 1;
    });

    return Object.entries(conteo)
        .map(([name, qty]) => ({ name, qty }))
        .sort((a, b) => b.qty - a.qty);
}
});