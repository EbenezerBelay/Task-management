import {
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  ClipboardList,
  Pencil,
  Plus,
  RefreshCcw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import React from "react";
import { useEffect, useMemo, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001/api/tasks";
const emptyForm = { title: "", description: "", dueDate: "", status: "Pending" };

const ui = {
  shell:
    "min-h-screen bg-[#f5f7f8] text-[#1d252c] [background-image:linear-gradient(180deg,#eef8f6_0,#f5f7f8_360px)]",
  workspace: "mx-auto flex w-full max-w-[1240px] flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8",
  topbar: "flex flex-col gap-5 border-b border-[#dfe7ea] pb-6 lg:flex-row lg:items-end lg:justify-between",
  brand: "flex items-center gap-3",
  brandIcon:
    "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#0f766e] text-white shadow-sm",
  eyebrow: "text-xs font-extrabold uppercase tracking-[0.14em] text-[#677982]",
  title: "mt-1 text-3xl font-black leading-tight text-[#152027] sm:text-4xl",
  subtitle: "mt-2 max-w-2xl text-sm leading-6 text-[#5c6c75] sm:text-base",
  stats: "grid grid-cols-2 gap-3 sm:grid-cols-4 lg:min-w-[520px]",
  stat:
    "rounded-lg border border-[#dce5e8] bg-white px-4 py-3 shadow-sm",
  statLabel: "flex items-center gap-2 text-xs font-bold uppercase text-[#697b84]",
  statValue: "mt-2 text-2xl font-black text-[#172229]",
  grid: "grid items-start gap-6 lg:grid-cols-[360px_minmax(0,1fr)]",
  card: "rounded-lg border border-[#dce5e8] bg-white shadow-sm",
  form: "grid gap-4 p-5 sm:p-6",
  formHeading: "flex items-start justify-between gap-4",
  heading: "text-xl font-black text-[#172229]",
  helpText: "mt-1 text-sm leading-6 text-[#657680]",
  label: "grid gap-2 text-sm font-extrabold text-[#3f515b]",
  input:
    "h-12 w-full rounded-md border border-[#cfdbe0] bg-white px-3 text-[#172229] outline-none transition placeholder:text-[#93a1a8] focus:border-[#0f766e] focus:ring-4 focus:ring-[#0f766e]/15",
  textarea:
    "min-h-32 w-full resize-y rounded-md border border-[#cfdbe0] bg-white px-3 py-3 text-[#172229] outline-none transition placeholder:text-[#93a1a8] focus:border-[#0f766e] focus:ring-4 focus:ring-[#0f766e]/15",
  primary:
    "inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#0f766e] px-4 font-extrabold text-white shadow-sm transition hover:bg-[#0b5f59] focus:outline-none focus:ring-4 focus:ring-[#0f766e]/20",
  panel: "overflow-hidden rounded-lg border border-[#d9e2e6] bg-white/90 shadow-[0_16px_40px_rgba(23,32,42,0.08)]",
  search:
    "grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 border-b border-[#dce5e8] bg-white p-4 sm:grid-cols-[auto_minmax(0,1fr)_auto_auto] sm:p-5",
  searchButton:
    "inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#172229] px-5 font-extrabold text-white transition hover:bg-[#2b3942]",
  icon:
    "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#cfdbe0] bg-white text-[#4d606a] transition hover:border-[#0f766e] hover:bg-[#edf8f6] hover:text-[#0f766e] focus:outline-none focus:ring-4 focus:ring-[#0f766e]/15",
  danger:
    "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#cfdbe0] bg-white text-[#4d606a] transition hover:border-[#c2410c] hover:bg-[#fff3ed] hover:text-[#c2410c] focus:outline-none focus:ring-4 focus:ring-[#c2410c]/15",
  message: "m-4 rounded-md border border-[#f0d49f] bg-[#fff8ea] px-4 py-3 text-sm font-bold text-[#79580d]",
  tableWrap: "overflow-x-auto",
  table: "w-full min-w-[760px] border-collapse",
  th: "border-b border-[#e5ecef] bg-[#f8fafb] px-5 py-4 text-left text-xs font-black uppercase tracking-[0.08em] text-[#60707c]",
  td: "border-b border-[#e5ecef] px-5 py-4 text-left align-top text-sm leading-6 text-[#53656f]",
  taskTitle:
    "border-b border-[#e5ecef] px-5 py-4 align-top text-sm font-black leading-6 text-[#172229]",
  status:
    "inline-flex min-w-28 items-center justify-center rounded-full border border-[#f0d49f] bg-[#fff8ea] px-3 py-2 text-xs font-black uppercase text-[#79580d]",
  statusDone:
    "inline-flex min-w-28 items-center justify-center rounded-full border border-[#b9dbc6] bg-[#edf9f1] px-3 py-2 text-xs font-black uppercase text-[#21723f]",
  rowFlex: "flex items-center gap-2 text-[#53656f]",
  actions: "flex items-center gap-2",
  empty: "border-b border-[#e5ecef] p-10 text-center text-sm font-bold text-[#60707c]",
};

function formatDate(date) {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}

function isOverdue(task) {
  return task.status !== "Completed" && new Date(task.dueDate) < new Date().setHours(0, 0, 0, 0);
}

function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const completedCount = useMemo(
    () => tasks.filter((task) => task.status === "Completed").length,
    [tasks]
  );
  const pendingCount = useMemo(
    () => tasks.filter((task) => task.status !== "Completed").length,
    [tasks]
  );
  const overdueCount = useMemo(() => tasks.filter(isOverdue).length, [tasks]);

  async function fetchTasks(searchTerm = search) {
    setIsLoading(true);
    setMessage("");

    try {
      const endpoint = searchTerm
        ? `${API_URL}?search=${encodeURIComponent(searchTerm)}`
        : API_URL;
      const response = await fetch(endpoint);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load tasks");
      }

      setTasks(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchTasks("");
  }, []);

  function handleInputChange(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingTaskId(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    const method = editingTaskId ? "PUT" : "POST";
    const endpoint = editingTaskId ? `${API_URL}/${editingTaskId}` : API_URL;

    try {
      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save task");
      }

      resetForm();
      fetchTasks();
      setMessage(editingTaskId ? "Task updated successfully." : "Task added successfully.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  function startEdit(task) {
    setEditingTaskId(task._id);
    setForm({
      title: task.title,
      description: task.description,
      dueDate: task.dueDate.slice(0, 10),
      status: task.status,
    });
  }

  async function updateStatus(task) {
    const nextStatus = task.status === "Completed" ? "Pending" : "Completed";
    await saveTask(task._id, {
      title: task.title,
      description: task.description,
      dueDate: task.dueDate,
      status: nextStatus,
    });
  }

  async function saveTask(taskId, taskData) {
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/${taskId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(taskData),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update task");
      }

      fetchTasks();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function deleteTask(taskId) {
    const shouldDelete = window.confirm("Delete this task?");
    if (!shouldDelete) return;

    setMessage("");

    try {
      const response = await fetch(`${API_URL}/${taskId}`, { method: "DELETE" });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete task");
      }

      fetchTasks();
      setMessage("Task deleted successfully.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  function handleSearch(event) {
    event.preventDefault();
    fetchTasks(search);
  }

  return (
    <main className={ui.shell}>
      <section className={ui.workspace}>
        <div className={ui.topbar}>
          <div className={ui.brand}>
            <div className={ui.brandIcon}>
              <ClipboardList size={25} />
            </div>
            <div>
              <p className={ui.eyebrow}>Task Management</p>
              <h1 className={ui.title}>Workspace Tasks</h1>
              <p className={ui.subtitle}>
                Add, track, search, and complete your assignment tasks from one focused dashboard.
              </p>
            </div>
          </div>
          <div className={ui.stats} aria-label="Task summary">
            <div className={ui.stat}>
              <span className={ui.statLabel}>
                <ClipboardList size={15} /> Total
              </span>
              <strong className={ui.statValue}>{tasks.length}</strong>
            </div>
            <div className={ui.stat}>
              <span className={ui.statLabel}>
                <Clock3 size={15} /> Pending
              </span>
              <strong className={ui.statValue}>{pendingCount}</strong>
            </div>
            <div className={ui.stat}>
              <span className={ui.statLabel}>
                <CheckCircle2 size={15} /> Done
              </span>
              <strong className={ui.statValue}>{completedCount}</strong>
            </div>
            <div className={ui.stat}>
              <span className={ui.statLabel}>
                <CalendarDays size={15} /> Overdue
              </span>
              <strong className={ui.statValue}>{overdueCount}</strong>
            </div>
          </div>
        </div>

        <div className={ui.grid}>
          <form className={`${ui.card} ${ui.form}`} onSubmit={handleSubmit}>
            <div className={ui.formHeading}>
              <div>
                <h2 className={ui.heading}>{editingTaskId ? "Edit Task" : "Create Task"}</h2>
                <p className={ui.helpText}>
                  {editingTaskId ? "Update the details and save changes." : "Capture the work and due date clearly."}
                </p>
              </div>
              {editingTaskId && (
                <button className={ui.icon} type="button" onClick={resetForm} title="Cancel edit">
                  <X size={18} />
                </button>
              )}
            </div>

            <label className={ui.label}>
              Task Title
              <input
                className={ui.input}
                name="title"
                value={form.title}
                onChange={handleInputChange}
                placeholder="Prepare project report"
                required
              />
            </label>

            <label className={ui.label}>
              Description
              <textarea
                className={ui.textarea}
                name="description"
                value={form.description}
                onChange={handleInputChange}
                placeholder="Write the final documentation and submit it"
                required
              />
            </label>

            <label className={ui.label}>
              Due Date
              <input className={ui.input} name="dueDate" type="date" value={form.dueDate} onChange={handleInputChange} required />
            </label>

            {editingTaskId && (
              <label className={ui.label}>
                Status
                <select className={ui.input} name="status" value={form.status} onChange={handleInputChange}>
                  <option>Pending</option>
                  <option>Completed</option>
                </select>
              </label>
            )}

            <button className={ui.primary} type="submit">
              {editingTaskId ? <Check size={18} /> : <Plus size={18} />}
              {editingTaskId ? "Update Task" : "Create Task"}
            </button>
          </form>

          <section className={ui.panel}>
            <form className={ui.search} onSubmit={handleSearch}>
              <Search size={18} />
              <input
                className={ui.input}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by task title"
                aria-label="Search by task title"
              />
              <button className={ui.searchButton} type="submit">
                Search
              </button>
              <button
                className={ui.icon}
                type="button"
                onClick={() => {
                  setSearch("");
                  fetchTasks("");
                }}
                title="Reset search"
              >
                <RefreshCcw size={17} />
              </button>
            </form>

            {message && <p className={ui.message}>{message}</p>}

            <div className={ui.tableWrap}>
              <table className={ui.table}>
                <thead>
                  <tr>
                    <th className={ui.th}>Title</th>
                    <th className={ui.th}>Description</th>
                    <th className={ui.th}>Status</th>
                    <th className={ui.th}>Due Date</th>
                    <th className={ui.th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <tr>
                      <td colSpan="5" className={ui.empty}>Loading tasks...</td>
                    </tr>
                  ) : tasks.length === 0 ? (
                    <tr>
                      <td colSpan="5" className={ui.empty}>No tasks found.</td>
                    </tr>
                  ) : (
                    tasks.map((task) => (
                      <tr key={task._id}>
                        <td className={ui.taskTitle}>
                          {task.title}
                          {isOverdue(task) && (
                            <span className="mt-2 block w-fit rounded-full bg-[#fff3ed] px-2 py-1 text-xs font-black uppercase text-[#c2410c]">
                              Overdue
                            </span>
                          )}
                        </td>
                        <td className={ui.td}>{task.description}</td>
                        <td className={ui.td}>
                          <button
                            className={task.status === "Completed" ? ui.statusDone : ui.status}
                            type="button"
                            onClick={() => updateStatus(task)}
                          >
                            {task.status}
                          </button>
                        </td>
                        <td className={ui.td}>
                          <span className={ui.rowFlex}>
                            <CalendarDays size={16} />
                            {formatDate(task.dueDate)}
                          </span>
                        </td>
                        <td className={ui.td}>
                          <div className={ui.actions}>
                            <button className={ui.icon} type="button" onClick={() => startEdit(task)} title="Edit task">
                              <Pencil size={17} />
                            </button>
                            <button className={ui.danger} type="button" onClick={() => deleteTask(task._id)} title="Delete task">
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

export default App;
