import { useSetRecoilState } from 'recoil'
import { tarefasAtom } from '../atoms/tarefasAtom'

function ItemTarefa({ tarefa }) {
  const setTarefas = useSetRecoilState(tarefasAtom)

  const alternarConclusao = () => {
    setTarefas((antigas) =>
      antigas.map((item) =>
        item.id === tarefa.id ? { ...item, concluida: !item.concluida } : item
      )
    )
  }

  const remover = () => {
    setTarefas((antigas) => antigas.filter((item) => item.id !== tarefa.id))
  }

  return (
    <li className={tarefa.concluida ? 'item concluida' : 'item'}>
      <label>
        <input
          type="checkbox"
          checked={tarefa.concluida}
          onChange={alternarConclusao}
        />
        <span>{tarefa.texto}</span>
      </label>
      <button onClick={remover}>Remover</button>
    </li>
  )
}

export default ItemTarefa