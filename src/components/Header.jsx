function Header({ todos }) {

    const isTasksPlural = todos.length !== 1;
    const filterTodo = todos.filter(todo => !todo.complete)
    return (
        <header>
            <h1 className="text-gradient">You have <span>{filterTodo.length}</span> Open {isTasksPlural ? "Tasks" : "Task"}</h1>
        </header>
    )
}

export default Header;