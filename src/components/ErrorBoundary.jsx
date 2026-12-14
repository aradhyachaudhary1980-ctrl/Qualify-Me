import React, { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Application Error:', error);
    console.error('Error Details:', errorInfo);
  }

  handleRetry = () => {
    this.setState({
      hasError: false
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '70vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '20px'
        }}>

          <h2>Oops! Something went wrong.</h2>

          <p>
            We encountered an unexpected error.
            Please try again.
          </p>

          <button
            onClick={this.handleRetry}
            className="btn btn-primary"
          >
            Try Again
          </button>

        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;