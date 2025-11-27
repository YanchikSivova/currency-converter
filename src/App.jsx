import CurrencyConverter from './components/CurrencyConverter'
import './App.css'

function App() {

  return (
    <div className='App'>
      <h1 className='App-header'>Конвертер Валют</h1>
      <CurrencyConverter />
      <p className='App-ending'>*Используются фиктивные значения</p>
    </div>
  )
}

export default App
