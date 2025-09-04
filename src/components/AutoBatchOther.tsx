import { useState } from 'react'

type Todo = {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}

const AutoBatchOther = () => {
    console.log('AutoBatchOther')

    // React17では下記の変数の更新で３つのレンダリングが走るが、
    // React18では1つのレンダリングにまとめられる
    const [todos, setTodos] = useState<Todo[] |null>(null);
    const [isFinishiApi, setIsFinihiApi] = useState<boolean>(false);
    const [state3, setState3] = useState<string>('');

    const onClickExcuteApi = () => {
        fetch('https://jsonplaceholder.typicode.com/todos')
        .then((res) => res.json())
        .then((data) => {
            setTodos(data);
            setIsFinihiApi(true);
            setState3('updated');
        })
    }


  return (
    <div>
        <div>AutoBatchOther</div>
        <button onClick={onClickExcuteApi}>実行</button>
        <p>isFinishiApi: {isFinishiApi ? 'true' : 'false'}</p>
        <p>state3: {state3}</p>
        {todos?.map((todo) => 
            <p key={todo.id}>{todo.title}</p>
        )}
       
    </div>
  )
}

export default AutoBatchOther