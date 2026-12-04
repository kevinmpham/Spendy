import { useEffect, useState } from 'react'
import axios from 'axios'

function SpendingAlert({ selectedMonth, refreshKey }) {
    const [alert, setAlert] = useState(null)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const [year, month] = selectedMonth.split('-')
        const controller = new AbortController()
        setLoading(true)
        setAlert(null)
        setError('')

        axios.get(
            `${process.env.REACT_APP_SPENDING_ALERT_SERVICE_URL}/api/spending-alerts/${Number(month)}/${year}`,
            { signal: controller.signal }
        )
            .then((response) => setAlert(response.data))
            .catch((err) => {
                if (!controller.signal.aborted) {
                    console.error('Error loading spending alert:', err)
                    setError('Unable to load the spending alert.')
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            })

        return () => controller.abort()
    }, [selectedMonth, refreshKey])

    const alertVariant = alert?.message?.startsWith('Great job!')
        ? 'success'
        : alert?.message?.startsWith('Warning!')
            ? 'warning'
            : 'danger'

    return (
        <section className="w-100">
            {loading && <p className="text-center mb-0">Loading spending alert...</p>}
            {!loading && error && (
                <p className="text-center mb-0" role="alert">{error}</p>
            )}
            {!loading && !error && alert && (
                <div
                    className={`alert alert-${alertVariant} ${alertVariant === 'warning' ? 'spending-alert-warning' : ''} mb-0`}
                    role="status"
                >
                    {alert.message}
                </div>
            )}
        </section>
    )
}

export default SpendingAlert
