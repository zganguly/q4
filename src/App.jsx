import { useState } from 'react'
import UserForm from './UserForm'
import ProductForm from './ProductForm'
import AppHeader from './components/AppHeader'
import './App.css'

function App() {
  const [activeForm, setActiveForm] = useState('user')

  return (
    <div className="app">
      <AppHeader />
      <div className="form-switcher">
        <button
          className={`switch-button ${activeForm === 'user' ? 'active' : ''}`}
          onClick={() => setActiveForm('user')}
        >
          User Form
        </button>
        <button
          className={`switch-button ${activeForm === 'product' ? 'active' : ''}`}
          onClick={() => setActiveForm('product')}
        >
          Product Form
        </button>
      </div>
      {activeForm === 'user' ? <UserForm /> : <ProductForm />}
    </div>
  )
}

export default App
