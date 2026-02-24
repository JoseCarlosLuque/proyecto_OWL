import { Component, xml, useEffect, useRef, onWillStart } from "@odoo/owl";

export class VentasDiaChart extends Component {
    static template = xml`
        <div class="card shadow-sm border-0 h-100 bg-white p-4">
            <div class="d-flex justify-content-between align-items-center mb-4">
                <h5 class="fw-bold text-dark mb-0">Evolución de Ventas</h5>
                <span class="badge rounded-pill bg-light text-primary px-3 border">Diario</span>
            </div>
            <div class="chart-container" style="position: relative; height: 300px;">
                <canvas t-ref="chartCanvas"></canvas>
            </div>
        </div>
    `;

    setup() {
        this.canvasRef = useRef("chartCanvas");
        this.chart = null;

        onWillStart(async () => {
            // Cargamos la librería manualmente al estilo "Standalone"
            if (!window.Chart) {
                await new Promise((resolve) => {
                    const script = document.createElement("script");
                    script.src = "https://cdn.jsdelivr.net/npm/chart.js";
                    script.onload = resolve;
                    document.head.appendChild(script);
                });
            }
        });

        useEffect(() => {
            this.renderChart();
            return () => {
                if (this.chart) this.chart.destroy();
            };
        });
    }

    renderChart() {
        if (this.chart) this.chart.destroy();

        // Extraemos los datos del Store (que ya vienen ordenados)
        const data = this.env.dashboardStore.ventasPorDia;
        const labels = Object.keys(data);
        const values = Object.values(data);

        this.chart = new Chart(this.canvasRef.el, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Ventas (€)',
                    data: values,
                    borderColor: '#714B67',
                    backgroundColor: 'rgba(113, 75, 103, 0.1)',
                    fill: true,
                    tension: 0.4,
                    borderWidth: 3,
                    pointBackgroundColor: '#714B67',
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { callback: value => value + '€' }
                    }
                }
            }
        });
    }
}