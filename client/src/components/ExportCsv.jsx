import { useState } from 'react'
import axios from 'axios'

function ExportCsv() {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    async function handleExport() {
        setLoading(true)
        setError('')

        try {
            const response = await axios.get(
                `${process.env.REACT_APP_CSV_SERVICE_URL}/api/csv-export`,
                { responseType: 'blob' }
            )

            const downloadUrl = window.URL.createObjectURL(response.data)
            const link = document.createElement('a')
            link.href = downloadUrl
            link.download = 'expenses.csv'
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
            window.URL.revokeObjectURL(downloadUrl)
        } catch (err) {
            console.error('Error exporting CSV:', err)
            setError('Unable to export expenses.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="mb-3 d-flex flex-column align-items-center gap-2">
            <button
                type="button"
                className="btn btn-primary"
                onClick={handleExport}
                disabled={loading}
            >
                {loading ? 'Exporting...' : 'Export CSV'}
            </button>
            {error && <p className="text-danger mb-0" role="alert">{error}</p>}
        </div>
    )
}

export default ExportCsv
