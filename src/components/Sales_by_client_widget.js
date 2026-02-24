import { Component, xml, useEffect, useRef, onWillStart } from "@odoo/owl";

export class SalesByClientChart extends Component {
    static template = xml`
        <div class="card shadow-sm border-0 h-100 bg-white p-4">
            <div class="d-flex justify-content-between align-items-center mb-4">
                <h5 class="fw-bold text-dark mb-0">Ventas por Cliente</h5>
                <span class="badge rounded-pill bg-light text-secondary px-3 border">Top 5</span>
            </div>
            <div class="chart-container" style="position: relative; height: 300px;">
                <canvas t-ref="clientChartCanvas"></canvas>
            </div>
        </div>
    `;

    setup() {
        this.canvasRef = useRef("clientChartCanvas");
        this.chart = null;

        onWillStart(async () => {
            // Cargar Chart.js si no está disponible (para entornos standalone)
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

        const clientesData = this.env.dashboardStore.ventasPorCliente;
        // Tomamos solo los 5 clientes principales y agrupamos el resto en "Otros"
        const top5 = clientesData.slice(0, 5);
        const otrosTotal = clientesData.slice(5).reduce((sum, c) => sum + c.total, 0);

        const labels = top5.map(c => c.cliente);
        const values = top5.map(c => c.total);
        const backgroundColors = [
            '#714B67', // Odoo Primary
            '#28a745', // Success
            '#007bff', // Info
            '#ffc107', // Warning
            '#dc3545', // Danger
            '#6c757d'  // Secondary (para "Otros")
        ];

        if (otrosTotal > 0) {
            labels.push('Otros');
            values.push(otrosTotal);
        }

        this.chart = new Chart(this.canvasRef.el, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: values,
                    backgroundColor: backgroundColors,
                    hoverOffset: 4, // Efecto al pasar el ratón
                    borderWidth: 1,
                    borderColor: '#ffffff' // Borde blanco entre secciones
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right', // Leyenda a la derecha
                        align: 'center',
                        labels: {
                            font: { size: 12 },
                            boxWidth: 20
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                if (label) {
                                    return label + ': ' + new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(context.raw);
                                }
                                return '';
                            }
                        }
                    }
                }
            }
        });
    }
}