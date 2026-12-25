import { useRef, useState } from 'react';

export function useRequest() {
  const inFlight = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  async function run(task, successMessage = '') {
    if (inFlight.current) return null;
    inFlight.current = true;
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const result = await task();
      if (successMessage && result !== false) {
        setMessage(successMessage);
      }
      return result;
    } catch (failure) {
      setError(failure.message || 'Request failed');
      return null;
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  return { busy, error, message, run };
}
