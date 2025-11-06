import { useState, useEffect } from "react";

export default function TaskCreator() {
  const [task, setTask] = useState({
    id: "",
    nombre: "",
    descripcion: "",
  });
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch("http://localhost:5001/api/tasks");
        if (response.ok) {
          const data = await response.json();
          setTasks(data);
        }
      } catch (error) {
        console.error("Error fetching tasks:", error);
      }
    };
    fetchTasks();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch("http://localhost:5001/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(task),
      });
      if (response.ok) {
        const newTask = await response.json();
        setTasks((prev) => [...prev, newTask]);
        setTask({
          id: "",
          nombre: "",
          descripcion: "",
        });
      } else {
        console.error("Error creating task:", response.statusText);
      }
    } catch (error) {
      console.error("Error creating task:", error);
    }
  };

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <h1 style={styles.title}>Creador de Tareas</h1>
        <div style={styles.form}>
          <input
            type="text"
            name="id"
            placeholder="ID de la tarea"
            value={task.id}
            onChange={handleChange}
            style={styles.input}
          />
          <input
            type="text"
            name="nombre"
            placeholder="Nombre de la tarea"
            value={task.nombre}
            onChange={handleChange}
            style={styles.input}
          />
          <textarea
            name="descripcion"
            placeholder="Descripción de la tarea"
            value={task.descripcion}
            onChange={handleChange}
            style={styles.textarea}
          />
          <button onClick={handleSubmit} style={styles.button}>
            Crear Tarea
          </button>
        </div>
        <div style={styles.taskList}>
          <h2 style={styles.subtitle}>Lista de Tareas</h2>
          {tasks.length === 0 ? (
            <p style={styles.noTasks}>No hay tareas aún.</p>
          ) : (
            tasks.map((t, index) => (
              <div key={index} style={styles.taskItem}>
                <h3 style={styles.taskTitle}>{t.nombre}</h3>
                <p style={styles.taskDescription}>{t.descripcion}</p>
                <small style={styles.taskId}>ID: {t.id}</small>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  body: {
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f4f4f4",
    margin: 0,
    padding: 0,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
  },
  container: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
    width: "100%",
    maxWidth: "600px",
  },
  title: {
    textAlign: "center",
    color: "#333",
    marginBottom: "20px",
  },
  form: {
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    fontSize: "16px",
  },
  textarea: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    fontSize: "16px",
    minHeight: "80px",
  },
  button: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    fontSize: "16px",
    cursor: "pointer",
  },
  taskList: {
    marginTop: "20px",
  },
  subtitle: {
    color: "#333",
    marginBottom: "10px",
  },
  noTasks: {
    color: "#666",
    fontStyle: "italic",
  },
  taskItem: {
    backgroundColor: "#f9f9f9",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "4px",
    border: "1px solid #ddd",
  },
  taskTitle: {
    margin: "0 0 5px 0",
    color: "#333",
  },
  taskDescription: {
    margin: "0 0 5px 0",
    color: "#666",
  },
  taskId: {
    color: "#999",
    fontSize: "12px",
  },
};
