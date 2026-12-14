import { useState } from 'react'
import { useSetRecoilState } from 'recoil'
import { tarefasAtom } from '../atoms/tarefasAtom'

function FormularioTarefa() {
  const [texto, setTexto] = useState('')
  const setTarefas = useSetRecoilState(tarefasAtom)

  const adicionar = (evento) => {
    evento.preventDefault()
    const textoLimpo = texto.trim()
    if (!textoLimpo) return

    setTarefas((antigas) => [
      ...antigas,
      { id: Date.now(), texto: textoLimpo, concluida: false },
    ])
    setTexto('')
  }

  return (
    <form onSubmit={adicionar} className="formulario">
      <input
        type="text"
        placeholder="Digite uma tarefa"
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
      />
      <button type="submit">Adicionar</button>
    </form>
  )
}

export default FormularioTarefa