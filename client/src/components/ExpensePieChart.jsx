import { useEffect, useState } from 'react'
import axios from 'axios'
import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js'
import { Pie } from 'react-chartjs-2'

ChartJS.register(ArcElement, Legend, Tooltip)

const chartOptions = {
    plugins: {
        tooltip: {
            callbacks: {
                label: (context) => `${context.label}: $${Number(context.parsed).toFixed(2)}`
            }
        }
    }
}

function ExpensePieChart({ selectedMonth, refreshKey }) {
    const [chartData, setChartData] = useState(null)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const [year, month] = selectedMonth.split('-')
        const controller = new AbortController()
        setLoading(true)
        setChartData(null)
        setError('')

        axios.get(
            `${process.env.REACT_APP_PIE_CHART_SERVICE_URL}/api/pie-chart/${Number(month)}/${year}`,
            { signal: controller.signal }
        )
            .then((response) => setChartData(response.data))
            .catch((err) => {
                if (!controller.signal.aborted) {
                    console.error('Error loading expense chart:', err)
                    setError('Unable to load the expense chart.')
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            })

        return () => controller.abort()
    }, [selectedMonth, refreshKey])

    return (
        <section className="card w-100 mb-4 p-3" aria-labelledby="expense-chart-title">
            <h2 id="expense-chart-title" className="text-center">Expenses by Category</h2>
            {loading && <p className="text-center mb-0">Loading chart...</p>}
            {!loading && error && (
                <p className="text-center mb-0" role="alert">{error}</p>
            )}
            {!loading && !error && chartData?.labels?.length > 0 && (
                <div className="mx-auto w-100" style={{ maxWidth: '420px' }}>
                    <Pie data={chartData} options={chartOptions} />
                </div>
            )}
            {!loading && !error && chartData?.labels?.length === 0 && (
                <p className="text-center mb-0">No expenses for this month.</p>
            )}
        </section>
    )
}

export default ExpensePieChart
