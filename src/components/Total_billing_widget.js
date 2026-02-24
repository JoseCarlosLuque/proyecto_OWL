import { Component, xml } from "@odoo/owl";

export class KpiFacturacion extends Component {
    static template = xml`
        <div class="card shadow-sm border-0 h-100 bg-white">
            <div class="card-body d-flex flex-column justify-content-center align-items-center text-center p-4">
                
                
                <h6 class="text-muted fw-bold small text-uppercase mb-2">Total Facturado</h6>
                <h2 class="fw-bold mb-0 text-dark" t-esc="totalFormateado"/>
                
                <div class="mt-3 py-1 px-3 bg-light rounded-pill border">
                    <span class="text-success small fw-bold">
                        <i class="fa fa-caret-up me-1"></i> +12% vs mes anterior
                    </span>
                </div>
            </div>
        </div>
    `;

    get totalFormateado() {
        const total = this.env.dashboardStore.facturacionTotal;
        return new Intl.NumberFormat('es-ES', {
            style: 'currency',
            currency: 'EUR',
            maximumFractionDigits: 0 // Quitamos decimales para que el número grande luzca más limpio
        }).format(total);
    }
}