import "../styles/globals.css";
import { AppProvider } from "../contexts/AppContext";
import LoginModal from "../components/LoginModal";

export default function App({ Component, pageProps }) {
  return (
    <AppProvider>
      <Component {...pageProps} />
      <LoginModal />
    </AppProvider>
  );
}
