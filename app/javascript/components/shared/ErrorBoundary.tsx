'use client';

import React from 'react';

interface Props {
  children: React.ReactNode;
  sectionName?: string;
}

interface State {
  hasError: boolean;
}

export default class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error(`Error rendering ${this.props.sectionName || 'section'}`, error);
  }

  handleRetry = () => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      const sectionName = this.props.sectionName || 'section';

      return (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800" role="alert">
          <p className="font-semibold">Something went wrong loading {sectionName}.</p>
          <p className="mt-1 text-rose-700">Refresh the page to try again.</p>
          <button
            type="button"
            onClick={this.handleRetry}
            className="mt-3 inline-flex items-center rounded-lg bg-rose-600 px-3 py-1.5 font-medium text-white transition hover:bg-rose-700"
          >
            Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
