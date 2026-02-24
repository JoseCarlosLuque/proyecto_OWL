import { Component, xml, useEffect, useRef, onWillStart } from "@odoo/owl";

export class TopProductsChart extends Component {
    static template = xml`
        <div class="card shadow-sm border-0 h-100 bg-white p-4">
            <div class="d-flex justify-content-between align-items-center mb-4">
                <h5 class="fw-bold text-dark mb-0">Top Productos</h5>
                <i class="fa fa-trophy text-warning"></i>
            </div>
            <div class="chart-container" style="position: relative; height: 300px;">
                <canvas t-ref="productChartCanvas"></canvas>
            </div>
        </div>
    `;

    setup() {
        this.canvasRef = useRef("productChartCanvas");
        this.chart = null;

        onWillStart(async () => {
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
            return () => { if (this.chart) this.chart.destroy(); };
        });
    }

    renderChart() {
        if (this.chart) this.chart.destroy();

        const data = this.env.dashboardStore.ventasPorProducto || [];
        
        this.chart = new Chart(this.canvasRef.el, {
            type: 'bar',
            data: {
                labels: data.map(d => d.name),
                datasets: [{
                    label: 'Unidades vendidas',
                    data: data.map(d => d.qty),
                    backgroundColor: '#00A09D', // El otro color corporativo de Odoo (Teal)
                    borderRadius: 5,
                }]
            },
            options: {
                indexAxis: 'y', // AQUÍ está el truco de las barras horizontales
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { beginAtZero: true, grid: { display: false } },
                    y: { grid: { display: false } }
                }
            }
        });
    }
}