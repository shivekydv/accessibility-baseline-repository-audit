import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

function App() {
  const [trackingId, setTrackingId] = React.useState('');
  const [message, setMessage] = React.useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!trackingId.trim()) {
      setMessage('Enter a shipment or consignment number.');
      return;
    }
    setMessage('Demo only: connect this form to an approved shipment-status API.');
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <header className="site-header">
        <p className="eyebrow">Accessible service starter</p>
        <h1>Shipment lookup</h1>
        <p>A small, keyboard-friendly demonstration of a public-service task.</p>
      </header>
      <main id="main" tabIndex="-1">
        <section aria-labelledby="lookup-heading">
          <h2 id="lookup-heading">Track a shipment</h2>
          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="tracking-id">Shipment or consignment number</label>
            <input
              id="tracking-id"
              name="trackingId"
              value={trackingId}
              onChange={(event) => setTrackingId(event.target.value)}
              autoComplete="off"
              aria-describedby="tracking-help"
            />
            <p id="tracking-help" className="help">Enter the number shown on your receipt.</p>
            <button type="submit">Check status</button>
          </form>
          <p role="status" aria-live="polite" className="status">{message}</p>
        </section>
      </main>
      <footer><p>Portfolio demonstration — not an official India Post service.</p></footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
