import './App.css'
import QRCodeGenerator from './components/QRCodeGenerator'

function App() {
  return (
    <div className='flex justify-center items-center h-screen flex-col'>
      <div className='text-2xl font-bold bg-amber-50 mb-4'>QRCode generator</div>
      <QRCodeGenerator />
    </div>
  )
}

export default App
