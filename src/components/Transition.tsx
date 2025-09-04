import { useState } from "react";
import Avator from "./Avator";
import TaskList from "./TaskList";

export type Task = {
    id: number;
    title: string;
    assignee: string;
}

const member = {
    a: 'A',
    b: 'B',
    c: 'C'
}

const generateDummyTasks = ():Task[] => {
    return Array(50000).fill('').map((_, index) => {
        const addedIndex = index + 1;
        return {
            id: addedIndex,
            title: `タスク${addedIndex}`,
            assignee: addedIndex % 3 === 0 ? member.a : addedIndex % 2 === 0 ? member.b : member.c
        }
    })
}

const tasks = generateDummyTasks();
// console.log(tasks)

const filteringAssignee = (assignee: string) => {
    if(assignee === '') return tasks;
    return tasks.filter((task) => task.assignee === assignee);
}

const Transition = () => {
    // const [isPending, startTransition] = useTransition()
    const [selectedAssignee, setSelectedAssignee] = useState<string>('');
    const [taskList, setTaskList] = useState<Task[]>(tasks);
    const [isShowList, setIsShowList] = useState<boolean>(false);


    const onCLickAssignee = (assignee: string) => {
        // alert(assignee)
        setSelectedAssignee(assignee)
        setTaskList(filteringAssignee(assignee))
        
        // 緊急性の高くないstate更新をstartTransitionの中に入れる
        // この場合だとタスクのフィルタリングは優先度高くないので入れる
        // startTransition(() => {
        //     setTaskList(filteringAssignee(assignee))
        // })
    }

  return (
    <div>
        <div>Transition</div>
        <div style={{ display: 'flex', justifyContent: 'center'}}>
            <Avator isSelected={selectedAssignee === member.a} onClick={onCLickAssignee}>{member.a}</Avator>
            <Avator isSelected={selectedAssignee === member.b} onClick={onCLickAssignee}>{member.b}</Avator>
            <Avator isSelected={selectedAssignee === member.c} onClick={onCLickAssignee}>{member.c}</Avator>
        </div>
        <br />
        <button onClick={() => onCLickAssignee('')}>リセット</button>
        <br />
        <br />
        <button onClick={() => setIsShowList(!isShowList)}>表示/非表示</button>
        {isShowList && <TaskList taskList={taskList} />}
  </div>
  )
}

export default Transition