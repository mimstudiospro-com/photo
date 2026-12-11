import { Component } from "react";
import type { ReactNode } from "react";

/** Last-resort guard: a render crash shows a reload prompt instead of
 * a blank page. The portfolio itself needs no account or network. */
export default class ErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }

  componentDidCatch(error: unknown): void {
    console.error("Photography page crashed:", error);
  }

  render(): ReactNode {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-950 px-5 text-center text-white">
        <div>
          <p className="text-lg font-semibold">Something went wrong loading this page.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 border border-white px-5 py-2.5 text-sm uppercase tracking-[0.15em] hover:bg-white hover:text-black"
          >
            Reload
          </button>
        </div>
      </div>
    );
  }
}
