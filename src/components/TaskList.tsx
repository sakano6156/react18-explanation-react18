import { useDeferredValue } from "react";
import { Task } from "./Transition";

type Props = {
    taskList: Task[];
}

const TaskList = ({taskList}: Props) => {
    // useDeferredValueを使う場合
    // state更新がconponent側で実施しない、
    // transhionをさせそいたほうがUIが高くなる、など
    // -->isPendingが使えるので親側で使えるなら親側でtransitionを使用した方が良い
  const defferdTaskList = useDeferredValue(taskList)
  return (
    <div>
        {defferdTaskList.map((task) => (
            // <div key={task.id} style={{ width: '300px', margin: 'auto', background: 'lavender', opacity: isPending ? 0.5 : 1}}>
            <div key={task.id} style={{ width: '300px', margin: 'auto', background: 'lavender'}}>
                <p>タイトル：{task.title}</p>
                <p>担当：{task.assignee}</p>
            </div>
        ))}
    </div>
  )
}

export default TaskList