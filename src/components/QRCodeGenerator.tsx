import { useState } from 'react'
import QRCode from 'react-qr-code'

const QRCodeGenerator = () => {
  const [qrCode, setQrCode] = useState('')
  const [txtInput, setTxtInput] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  function handleGenerate(): void {
    if (txtInput.trim() === '') return

    setIsGenerating(true)
    setQrCode(txtInput)
    setTxtInput('')

    // Reset generating state (optional delay for UX)
    setTimeout(() => setIsGenerating(false), 300)
  }

  function handleKeyPress(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && txtInput.trim() !== '') {
      handleGenerate()
    }
  }

  return (
    <div className='space-y-6 max-w-md mx-auto p-4'>
      <div className='flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4'>
        <input
          placeholder='Enter text or URL'
          name='qrtext'
          value={txtInput}
          onChange={(e) => setTxtInput(e.target.value)}
          onKeyPress={handleKeyPress}
          className='rounded-md h-10 border border-gray-300 px-3 flex-grow focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
        />
        <button
          className={`px-4 py-2 rounded-md text-white font-medium transition-all ${
            txtInput.trim() === ''
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800'
          } ${isGenerating ? 'opacity-70' : ''}`}
          disabled={txtInput.trim() === '' || isGenerating}
          onClick={handleGenerate}
        >
          {isGenerating ? 'Generating...' : 'Generate QR Code'}
        </button>
      </div>

      {qrCode && (
        <div className='flex flex-col items-center space-y-4 p-4 bg-white rounded-lg shadow-md'>
          <div className='p-2 bg-white rounded border'>
            <QRCode
              id='qrtext-value'
              value={qrCode}
              size={200}
              bgColor='#ffffff'
              fgColor='#000000'
              level='H' // Error correction level: L, M, Q, H
            />
          </div>
          <div className='text-sm text-gray-600 break-all max-w-full p-2 bg-gray-50 rounded'>
            {qrCode}
          </div>
          <button
            onClick={() => navigator.clipboard.writeText(qrCode)}
            className='px-3 py-1 text-sm bg-gray-200 hover:bg-gray-300 rounded transition-colors'
          >
            Copy Text
          </button>
        </div>
      )}

      {!qrCode && (
        <div className='text-center text-gray-500 p-8 border-2 border-dashed rounded-lg'>
          Generated QR code will appear here
        </div>
      )}
    </div>
  )
}

export default QRCodeGenerator
