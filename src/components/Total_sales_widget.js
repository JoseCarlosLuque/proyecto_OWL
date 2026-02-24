import { Component, xml } from "@odoo/owl";

export class KpiVentasCount extends Component {
    static template = xml`
        <div class="card shadow-sm border-0 h-100 bg-white">
            <div class="card-body d-flex flex-column align-items-center justify-content-center p-4">
                

                <div class="text-center">
                    <h6 class="text-muted small fw-bold text-uppercase mb-1" style="letter-spacing: 0.5px;">
                        Total Ventas
                    </h6>
                    <h2 class="fw-bold mb-0 text-dark" style="font-size: 2rem;">
                        <t t-esc="env.dashboardStore.totalVentas"/>
                    </h2>
                </div>

            </div>
        </div>
    `;
}