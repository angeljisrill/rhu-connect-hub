export default function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="loading-container" id="loading-spinner">
      <div className="loading-spinner">
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
      </div>
      <p className="loading-text">{message}</p>
    </div>
  );
}
