import { StatsigProvider, useExperiment, logEvent } from '@statsig/react-bindings';
import './App.css';

// Load Statsig client key from environment variable
const STATSIG_CLIENT_KEY = process.env.REACT_APP_STATSIG_CLIENT_KEY;

// A component that uses the experiment
function CalendarBanner() {
  // useExperiment returns an object with a .get() method to retrieve parameter values
  const experiment = useExperiment('calendar_cta_banner');
  
  // Get the boolean value from the experiment (assuming it's configured as a boolean parameter)
  // If calendar_cta_banner is a feature gate, use useGateValue instead
  const showBanner = experiment.get('display_calendar_top', false);
  
  if (!showBanner) {
    return null;
  }

  logEvent('calendar_cta_banner', { showBanner });
  
  return (
    <div className="banner">
      <h2>📅 Calendar Integration Available!</h2>
      <p>Connect your calendar to never miss an important date.</p>
      <button className="cta-button">Connect Calendar</button>
    </div>
  );
}

function AppContent() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Calendar App</h1>
        <CalendarBanner />
        <div className="app-content">
          <p>Welcome to the Calendar App!</p>
        </div>
      </header>
    </div>
  );
}

// Wrap the app with StatsigProvider - it handles initialization automatically
function App() {
  return (
    <StatsigProvider 
      sdkKey={STATSIG_CLIENT_KEY}
      user={{ userID: 'user123' }} // Replace with actual user ID
      options={{
        environment: { tier: 'development' },
      }}
      loadingComponent={<div className="loading">Loading...</div>}
    >
      <AppContent />
    </StatsigProvider>
  );
}

export default App;
