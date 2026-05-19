import { AuthProvider } from '../context/AuthContext';
import { Toaster } from 'react-hot-toast';
import '../styles/globals.css';

export default function App({ Component, pageProps }) {
  return (
    <AuthProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1c2333',
            color: '#e6edf3',
            border: '1px solid #30363d',
            borderRadius: '10px'
          },
          success: { iconTheme: { primary: '#0ecb81', secondary: '#1c2333' } },
          error: { iconTheme: { primary: '#f6465d', secondary: '#1c2333' } }
        }}
      />
      <Component {...pageProps} />
    </AuthProvider>
  );
}
