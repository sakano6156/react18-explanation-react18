import { useSuspenseQuery } from '@tanstack/react-query'
import axios from 'axios'

type Todo = {
    userId: number,
  id: number,
  title: string,
  completed: boolean
}

const fetchTodos = async (): Promise<Todo[]> => {
    try {
        const res = await axios.get<Todo[]>('https://jsonplaceholder.typicode.com/todos')
        return res.data;
    } catch (error) {
        // AxiosError を Error に変換して throw
        if (axios.isAxiosError(error)) {
            throw new Error(`API Error: ${error.response?.status}`);
        }
        throw error;
    };
}

const TodoList = () => {
        const { data } = useSuspenseQuery<Todo[]>({queryKey: ['todos'], queryFn: fetchTodos})

  return (
    <div style={{ height: '300px', border: '2px solid gray', background: 'mistyrose', overflowY: 'scroll'}}>
        <h2>Todos</h2>
        {data?.map((todo) => (
            <p key={todo.id}>{todo.title}</p>
        ))}
    </div>
  )
}

export default TodoList