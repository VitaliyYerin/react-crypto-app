import AppLayout from './components/layout/AppLayout'
import {CryptoContextProvider} from './context/crypto-context'

function App() {
  
  return (
    <CryptoContextProvider>
      <AppLayout/>
    </CryptoContextProvider>
  )
}

export default App

// поработать с таблицей(добавить транзакции), разобраться с api, делать запрос на сервер
