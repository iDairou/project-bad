import { useState, useEffect } from "react";

interface Task {
	id: number;
	title: string;
	completed: boolean;
}

function TaskCounter() {
	const [tasks, setTasks] = useState<Task[]>([]);
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		setIsLoading(true);

		fetch("http://localhost:3001/tasks")
			.then((response) => response.json())
			.then((data) => {
				setTasks(data);
				setIsLoading(false);
			})
			.catch(() => {
				setIsLoading(false);
			});
	}, []);

	if (isLoading) return <div>Liczenie...</div>;

	const completedCount = tasks.filter((t) => t.completed).length;

	return (
		<div style={{ padding: "20px", border: "1px solid #ccc", margin: "10px" }}>
			<h2>Statystyki</h2>
			<p>Wszystkich tasków: {tasks.length}</p>
			<p>Ukończonych: {completedCount}</p>
			<p>Do zrobienia: {tasks.length - completedCount}</p>
		</div>
	);
}

export default TaskCounter;
