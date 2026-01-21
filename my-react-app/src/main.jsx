import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import LandingPage from './LandingPage.jsx'
import MyButton, {App} from './Class.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
<MyButton />
  </StrictMode>,
)
