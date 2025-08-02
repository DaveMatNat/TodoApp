function Tabs({ todos, listView, setListView }) {
    const tabs = ['All', 'Open', 'Completed']

    return (
        <>
            <nav className="tab-container">
                {tabs.map((tab, tabIndex) => {
                    const numOfTasks = tab == 'All' ?
                        todos.length :
                        tab === 'Open' ?
                            todos.filter(val => !val.complete).length :
                            todos.filter(val => val.complete).length
                    return (
                        <button key={tabIndex} className={"tab-button " + (tab === listView ? 'tab-selected' : '')}
                            onClick={() => setListView(tab)}>
                            <h4>{tab} <span>({numOfTasks})</span></h4>
                        </button>)
                })}
                <hr />
            </nav>
        </>
    )
}

export default Tabs;