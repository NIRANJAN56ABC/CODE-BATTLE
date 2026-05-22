import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || "Unknown error" };
  }

  componentDidCatch(error, info) {
    console.error("ErrorBoundary:", error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, message: "" });
    this.props.onReset?.();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: "100vh", background: "#09090b",
          display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
        }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, textAlign: "center", maxWidth: 360 }}>
            <span style={{ fontSize: 32 }}>⚠</span>
            <h2 style={{ fontSize: 16, fontWeight: 700, fontFamily: "var(--font-display)", color: "#fafafa" }}>Something went wrong</h2>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#f87171", background: "rgba(248,113,113,0.06)", border: "1px solid rgba(248,113,113,0.18)", borderRadius: 10, padding: "10px 14px", lineHeight: 1.6, width: "100%" }}>
              {this.state.message}
            </p>
            <button onClick={this.handleReset} className="cb-btn-primary" style={{ width: "auto", padding: "9px 24px" }}>
              Return to lobby
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
