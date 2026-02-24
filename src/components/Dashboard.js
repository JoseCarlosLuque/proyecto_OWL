import { Component, xml, useState, useChildSubEnv } from "@odoo/owl";
import '../styles/dashboard.css'; 
import { dashboardStore } from "../core/dashboard_store";
import { KpiVentasCount } from "../components/Total_sales_widget"; // Importamos el widget
import { KpiFacturacion } from "../components/Total_billing_widget"; // Importamos el widget de facturación
import { KpiTicketMedio } from "./Average_ticket_widget";
import { VentasDiaChart } from "./Daily_sales_widget";
import { SalesByClientChart } from "./Sales_by_client_widget";
import { TopProductsChart } from "./Top_products_widget";

export class DashboardBusiness extends Component {

    // Declaramos los compoentes hijos que vamos a usar en la plantilla
    static components = { KpiVentasCount, KpiFacturacion, KpiTicketMedio, VentasDiaChart, SalesByClientChart, TopProductsChart };

    setup() {
        this.state = useState(dashboardStore);
        useChildSubEnv({ dashboardStore: this.state });
    }
}

DashboardBusiness.template = xml`

    <div class="container py-4">
        <header class="pb-3 mb-4 border-bottom">
            <span class="fs-4 fw-bold" style="color: var(--odoo-purple)">🦉 Odoo Business Dashboard</span>
        </header>
        <div class="row g-3 mb-4">
            <div class="col-md-4">
                <KpiVentasCount/>
            </div>
            <div class="col-md-4">
                <KpiFacturacion/>
            </div>
            <div class="col-md-4">
                <KpiTicketMedio/>
            </div>
        </div>

        <div class="row g-3 mb-4">
            <div class="col-md-4">
                <VentasDiaChart/>
            </div>
            <div class="col-md-4">
                <SalesByClientChart/>
            </div>
            <div class="col-md-4">
                <TopProductsChart/>
            </div>
        </div>


        <div class="row mt-4">
            <div class="col-12 text-center text-muted">
                <small>Laboratorio OWL 2 - Preparado para Odoo 18</small>
            </div>
        </div>
    </div>
`;
