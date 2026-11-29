import React from 'react'

type Props = {
  children: React.ReactNode
}

type State = {
  hasError: boolean
  message?: string
}

export default class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(error: unknown): State {
    const message = error instanceof Error ? error.message : 'Unexpected error'
    return { hasError: true, message }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[40vh] flex items-center justify-center px-6 text-textMuted">
          <div className="max-w-2xl text-center">
            <div className="text-warmIvory text-lg font-sans mb-2">Something went wrong.</div>
            <div className="text-sm text-textMuted">{this.state.message ?? 'Please try again.'}</div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

