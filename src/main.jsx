import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import './index.css'
import { BrowserRouter } from "react-router";
import {Home} from './Home.jsx'
import Usercontext from "./context/Usercontext";
import { Provider } from "react-redux";
import store from "./redux/store";
import {ToastContainer} from "react-toastify"


createRoot(document.getElementById("root")).render(
  // <StrictMode>
  //   <BrowserRouter>
  <Usercontext >
    <Provider store={store}>
      <Home/>
      <ToastContainer/>
    </Provider>
   </Usercontext>
  //   </BrowserRouter>
  // </StrictMode>, 
);
