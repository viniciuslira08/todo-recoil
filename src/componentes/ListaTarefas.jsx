import { useRecoilValue } from 'recoil'
import { tarefasFiltradasSelector } from '../seletores/tarefasFiltradasSelector'
import ItemTarefa from './ItemTarefa'

function ListaTarefas() {
  const tarefas = useRecoilValue(tarefasFiltradasSelector)

  if (tarefas.length === 0) {
    return <p className="vazio">Nenhuma tarefa por aqui.</p>
  }

  return (
    <ul className="lista">
      {tarefas.map((tarefa) => (
        <ItemTarefa key={tarefa.id} tarefa={tarefa} />
      ))}
    </ul>
  )
}

export default ListaTarefas