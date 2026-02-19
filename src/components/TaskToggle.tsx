import { useState, useEffect } from "react";

interface Task {
	id: number;
	title: string;
	completed: boolean;
}

function TaskToggle() {
	const [tasks, setTasks] = useState<Task[]>([]);
	const [isLoading, setIsLoading] = useState(false);
	const [updatingId, setUpdatingId] = useState<number | null>(null);

	const fetchTasks = () => {
		setIsLoading(true);
		fetch("http://localhost:3001/tasks")
			.then((response) => response.json())
			.then((data) => {
				setTasks(data);
				setIsLoading(false);
			})
			.catch(() => setIsLoading(false));
	};

	useEffect(() => {
		fetchTasks();
	}, []);

	const handleToggle = async (task: Task) => {
		setUpdatingId(task.id);

		try {
			const response = await fetch(`http://localhost:3001/tasks/${task.id}`, {
				method: "PATCH",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					completed: !task.completed,
				}),
			});

			if (response.ok) {
				fetchTasks();
			}
		} catch (error) {
			alert(`${error}`);
		} finally {
			setUpdatingId(null);
		}
	};

	if (isLoading) return <div>Ładowanie...</div>;

	return (
		<div style={{ padding: "20px", border: "1px solid #ccc", margin: "10px" }}>
			<h2>Oznacz jako ukończone</h2>
			<ul style={{ listStyle: "none", padding: 0 }}>
				{tasks.map((task) => (
					<li key={task.id} style={{ marginBottom: "8px" }}>
						<label
							style={{
								display: "flex",
								alignItems: "center",
								cursor: "pointer",
							}}
						>
							<input
								type="checkbox"
								checked={task.completed}
								onChange={() => handleToggle(task)}
								disabled={updatingId === task.id}
								style={{ marginRight: "8px" }}
							/>
							<span
								style={{
									textDecoration: task.completed ? "line-through" : "none",
								}}
							>
								{task.title}
							</span>
							{updatingId === task.id && (
								<span style={{ marginLeft: "8px" }}>⏳</span>
							)}
						</label>
					</li>
				))}
			</ul>
		</div>
	);
}

export default TaskToggle;
