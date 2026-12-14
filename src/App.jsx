import FormularioTarefa from './componentes/FormularioTarefa'
import FiltroTarefas from './componentes/FiltroTarefas'
import ListaTarefas from './componentes/ListaTarefas'

function App() {
  return (
    <main className="app">
      <h1>Lista de Tarefas</h1>
      <FormularioTarefa />
      <FiltroTarefas />
      <ListaTarefas />
    </main>
  )
}

export default App