import TaskList from "./components/TaskList";
import TaskCounter from "./components/TaskCounter";
import TaskToggle from "./components/TaskToggle";

function App() {
	return (
		<div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
			<h1>Task Manager (Zła Wersja 💩)</h1>
			<p style={{ color: "#666", marginBottom: "20px" }}>
				❌ Otwórz DevTools Network - zobaczysz wiele requestów do /tasks!
			</p>

			<TaskToggle />
			<TaskList />
			<TaskCounter />
		</div>
	);
}

export default App;
