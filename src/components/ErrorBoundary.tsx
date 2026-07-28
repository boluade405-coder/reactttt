import React from 'react'
import { NavigateFunction, useNavigate } from 'react-router-dom'

type State = {
  hasError: boolean
  error?: Error | null
}

export default class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: any) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: any) {
    // You can log the error to an external service here
    // console.error('Unhandled error:', error, info)
  }

  handleReload = () => {
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white rounded-xl shadow-lg p-6 text-center">
            <h2 className="text-lg font-semibold text-gray-800">Something went wrong</h2>
            <p className="mt-2 text-sm text-gray-600">An unexpected error occurred. You can reload the page or go back to the home screen.</p>
            <div className="mt-4 flex items-center justify-center gap-3">
              <button onClick={this.handleReload} className="px-4 py-2 rounded-md bg-[#8B1A1A] text-white font-semibold">Reload</button>
              <a href="/" className="px-4 py-2 rounded-md border border-gray-200 text-gray-700">Home</a>
            </div>
            <details className="mt-4 text-left text-xs text-gray-500">
              <summary>Error details</summary>
              <pre className="whitespace-pre-wrap">{this.state.error?.message}</pre>
            </details>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
