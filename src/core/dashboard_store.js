import { reactive } from "@odoo/owl";
import { PEDIDOS_DATA } from "../data/sales_mock_data"; // Importamos la fuente externa

export const dashboardStore = reactive({
    pedidos: PEDIDOS_DATA,

    // --- LÓGICA DE NEGOCIO (Getters) ---
    
    get ventasConfirmadas() {
        return this.pedidos.filter(p => p.state === 'sale');
    },

    get facturacionTotal() {
        return this.ventasConfirmadas.reduce((acc, p) => acc + p.amount_total, 0);
    },

    get ticketMedio() {
        return this.ventasConfirmadas.length ? (this.facturacionTotal / this.ventasConfirmadas.length) : 0;
    },

    get ventasPorDia() {
        const agrupar = {};
        this.ventasConfirmadas.forEach(p => {
            const fecha = p.date_order.split(" ")[0];
            agrupar[fecha] = (agrupar[fecha] || 0) + p.amount_total;
        });
        // Devolvemos ordenado por fecha para que el gráfico no salga caótico
        return Object.fromEntries(Object.entries(agrupar).sort());
    }
});