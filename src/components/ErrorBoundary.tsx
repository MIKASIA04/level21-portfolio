import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="l21-main" style={{ paddingTop: '64px', paddingBottom: '64px' }}>
          <div className="contact-confirmation">
            <span className="micro-label">[ RECOVERY MODE ]</span>
            <h1 className="heading-lg">SOMETHING WENT WRONG.</h1>
            <p className="body-caps">
              AN UNEXPECTED DISPLAY ERROR OCCURRED. RELOAD THE PAGE TO RESTORE THE PORTFOLIO.
            </p>
            <button
              type="button"
              className="pill-cta solid"
              onClick={() => window.location.reload()}
            >
              RELOAD PAGE →
            </button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
