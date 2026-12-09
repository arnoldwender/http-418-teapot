import { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black text-[#ff9900] font-mono flex items-center justify-center p-6 text-center">
          <div className="border border-[#ff9900] p-6 max-w-md">
            <h1 className="text-lg font-bold mb-2">HTTP 500 — Kettle Overflow</h1>
            <p className="text-sm mb-4">Unexpected ceramic failure in your local browser session.</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="border border-[#ff9900] px-4 py-2 text-sm text-[#ff9900] hover:bg-[#ff9900] hover:text-black cursor-pointer"
            >
              RESET TEAPOT
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
