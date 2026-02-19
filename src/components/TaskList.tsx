
import { useState, useEffect } from "react";

interface Task {
	id: number;
	title: string;
	completed: boolean;
}

function TaskList() {
	const [tasks, setTasks] = useState<Task[]>([]);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		setIsLoading(true);
		setError(null);

		fetch("http://localhost:3001/tasks")
			.then((response) => {
				if (!response.ok) throw new Error("Błąd pobierania");
				return response.json();
			})
			.then((data) => {
				setTasks(data);
				setIsLoading(false);
			})
			.catch((err) => {
				setError(err.message);
				setIsLoading(false);
			});
	}, []);

	if (isLoading) return <div>Ładowanie tasków...</div>;
	if (error) return <div>Błąd: {error}</div>;

	return (
		<div style={{ padding: "20px", border: "1px solid #ccc", margin: "10px" }}>
			<h2>Lista Tasków</h2>
			<ul>
				{tasks.map((task) => (
					<li
						key={task.id}
						style={{ textDecoration: task.completed ? "line-through" : "none" }}
					>
						{task.title}
					</li>
				))}
			</ul>
		</div>
	);
}

export default TaskList;
