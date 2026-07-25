import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ThemeProvider } from './context/ThemeContext'
import { FavoritesProvider } from './context/FavoritesContext'
import { RecentlyViewedProvider } from './context/RecentlyViewedContext'
import { CompareProvider } from './context/CompareContext'
import './styles/variables.css'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <RecentlyViewedProvider>
        <FavoritesProvider>
          <CompareProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </CompareProvider>
        </FavoritesProvider>
      </RecentlyViewedProvider>
    </ThemeProvider>
  </React.StrictMode>
)
