import { Component, mount, xml, whenReady, useState } from "@odoo/owl";
import './app_style.css'; // ¡No olvides importar tu CSS!

class DashboardBusiness extends Component {
    setup() {
        this.state = useState({
            ventas: 1250.50,
            pedidos: 14
        });
    }
}

DashboardBusiness.template = xml`
    <div class="container py-4">
        <header class="pb-3 mb-4 border-bottom">
            <span class="fs-4 fw-bold" style="color: var(--odoo-purple)">🦉 Odoo Business Dashboard</span>
        </header>

        <div class="row">
            <div class="col-md-4">
                <div class="card o_dashboard_card p-3 mb-3">
                    <h6 class="text-uppercase text-muted small">Total Ventas</h6>
                    <h2 class="fw-bold"><t t-esc="state.ventas"/> €</h2>
                    <div class="text-success small">↑ 12% vs mes anterior</div>
                </div>
            </div>

            <div class="col-md-4">
                <div class="card o_dashboard_card p-3 mb-3">
                    <h6 class="text-uppercase text-muted small">Pedidos Hoy</h6>
                    <h2 class="fw-bold"><t t-esc="state.pedidos"/></h2>
                    <button class="btn btn-sm btn-odoo mt-2" t-on-click="() => state.pedidos++">
                        Simular Pedido
                    </button>
                </div>
            </div>
        </div>

        <div class="row mt-4">
            <div class="col-12 text-center text-muted">
                <small>Laboratorio OWL 2 - Preparado para Odoo 18</small>
            </div>
        </div>
    </div>
`;

whenReady(() => {
    mount(DashboardBusiness, document.getElementById("app"));
});