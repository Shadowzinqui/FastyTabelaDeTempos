import { Header } from "./components/Header";
import Home from "./pages/Home";
import { globalStyles } from "./styles/global";
import { CustomTheme } from "./styles/theme/CustomTheme";
import { GlobalStyles } from "@mui/material";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  return (
    <CustomTheme>
      <Header />
      <Home />
      <ToastContainer />
      <GlobalStyles styles={globalStyles} />
    </CustomTheme>
  );
}
