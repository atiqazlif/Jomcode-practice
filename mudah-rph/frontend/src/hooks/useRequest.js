import { useRef, useState } from 'react';

// Kawal loading (busy), mesej berjaya, dan elak submit berganda.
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
      setError(failure.message || 'Permintaan gagal');
      return null;
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  return { busy, error, message, run, setError };
}
