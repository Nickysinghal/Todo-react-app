import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AllTaskContext from './Context/AllTaskContext.jsx'
import {BrowserRouter} from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AllTaskContext>
      <App />
    </AllTaskContext>
  </BrowserRouter>
  


)
