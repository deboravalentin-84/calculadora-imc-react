import { useState } from 'react'
import './App.css'

function App() {
  const [peso, setPeso] = useState('')
  const [altura, setAltura] = useState('')

  const calcularIMC = () => {
    if (!peso || !altura) return ''

    const imc = peso / (altura * altura)
    return imc.toFixed(2)
  }

  const classificarIMC = (imc) => {
    if (imc < 18.5) return 'Abaixo do peso'
    if (imc < 25) return 'Peso normal'
    if (imc < 30) return 'Sobrepeso'
    if (imc < 35) return 'Obesidade grau 1'
    if (imc < 40) return 'Obesidade grau 2'
    return 'Obesidade grau 3'
  }

  const imc = calcularIMC()

  return (
    <div className="container">
      <h1>Calculadora de IMC</h1>

      <input
        type="number"
        placeholder="Digite seu peso"
        value={peso}
        onChange={(e) => setPeso(e.target.value)}
      />

      <input
        type="number"
        placeholder="Digite sua altura"
        value={altura}
        onChange={(e) => setAltura(e.target.value)}
      />

      {imc && (
        <div className="resultado">
          <h2>IMC: {imc}</h2>
          <p>{classificarIMC(imc)}</p>
        </div>
      )}
    </div>
  )
}

export default App