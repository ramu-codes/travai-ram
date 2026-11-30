/** File: src/components/ui/ErrorBoundary.jsx — Last-resort render error screen for the React tree. */
import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error, details) { console.error('TravAI render error', error, details); }
  render() {
    if (this.state.failed) return <main className="fatal-error"><h1>TravAI needs a refresh</h1><p>An unexpected display error occurred. Your saved account data was not changed.</p><button onClick={() => location.reload()}>Reload TravAI</button></main>;
    return this.props.children;
  }
}
