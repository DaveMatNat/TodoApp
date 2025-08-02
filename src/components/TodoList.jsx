import TodoCard from "./TodoCard";

function TodoList({ todos, listView, handleDeleteTodo, handleCompleteTodo }) {

    const tab = listView
    const filterTodosList = tab === 'All' ?
        todos :
        tab === 'Completed' ?
            todos.filter(val => val.complete) :
            todos.filter(val => !val.complete)
    return (
        <>
            {filterTodosList.map((todo, filterIndex) => {
                // Find the actual index in the main todos array
                const actualTodoIndex = todos.indexOf(todo);
                return (
                    <TodoCard 
                        key={actualTodoIndex} 
                        todo={todo} 
                        todoIndex={actualTodoIndex} 
                        handleDeleteTodo={handleDeleteTodo} 
                        handleCompleteTodo={handleCompleteTodo} 
                    />
                )
            })}
        </>
    )
}

export default TodoList;