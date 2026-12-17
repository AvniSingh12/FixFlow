
import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'http://localhost:5000/api/tasks'

const initialForm = {
  title: '',
  description: '',
  status: 'Pending',
  priority: 'Medium',
  category: 'Development',
}

async function readApiResponse(response, fallbackMessage) {
  const responseText = await response.text()
  let result

  if (responseText) {
    try {
      result = JSON.parse(responseText)
    } catch {
      if (response.ok) {
        throw new Error(fallbackMessage)
      }
    }
  }

  if (!response.ok || !result?.success) {
    const message = result?.message
    throw new Error(
      message ||
        (response.ok
          ? fallbackMessage
          : `${fallbackMessage} (HTTP ${response.status})`)
    )
  }

  return result
}

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [editingTaskId, setEditingTaskId] = useState(null)
  const [form, setForm] = useState(initialForm)

  const [activeView, setActiveView] = useState('Overview')
  const [profileOpen, setProfileOpen] = useState(false)
  const [compactView, setCompactView] = useState(false)

  async function fetchTasks() {
    try {
      setError('')
      const response = await fetch(API_URL)
      const result = await readApiResponse(response, 'Could not load tasks')

      setTasks(result.data || [])
    } catch (err) {
      setError(err.message || 'Unable to connect to the server')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  function navigate(view) {
    setActiveView(view)
    setProfileOpen(false)
    setShowForm(false)
    setError('')
  }

  function openCreateForm() {
    setEditingTaskId(null)
    setForm(initialForm)
    setShowForm(true)
    setError('')
  }

  function openEditForm(task) {
    setEditingTaskId(task._id)
    setForm({
      title: task.title || '',
      description: task.description || '',
      status: task.status || 'Pending',
      priority: task.priority || 'Medium',
      category: task.category || 'Development',
    })
    setShowForm(true)
    setError('')
  }

  async function saveTask(event) {
    event.preventDefault()

    try {
      setError('')
      const isEditing = Boolean(editingTaskId)

      const response = await fetch(
        isEditing ? `${API_URL}/${editingTaskId}` : API_URL,
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        }
      )

      const result = await readApiResponse(response, 'Could not save task')

      if (isEditing) {
        setTasks(current =>
          current.map(task =>
            task._id === editingTaskId ? result.data : task
          )
        )
      } else {
        setTasks(current => [result.data, ...current])
      }

      setForm(initialForm)
      setEditingTaskId(null)
      setShowForm(false)
    } catch (err) {
      setError(err.message || 'Could not save task')
    }
  }

  async function updateStatus(task, status) {
    try {
      setError('')

      const response = await fetch(`${API_URL}/${task._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })

      const result = await readApiResponse(response, 'Could not update task')

      setTasks(current =>
        current.map(item =>
          item._id === task._id ? result.data : item
        )
      )
    } catch (err) {
      setError(err.message || 'Could not update task')
    }
  }

  async function deleteTask(id) {
    if (!window.confirm('Are you sure you want to delete this task?')) return

    try {
      setError('')

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      })

      await readApiResponse(response, 'Could not delete task')

      setTasks(current => current.filter(task => task._id !== id))
    } catch (err) {
      setError(err.message || 'Could not delete task')
    }
  }

  function cancelForm() {
    setShowForm(false)
    setEditingTaskId(null)
    setForm(initialForm)
    setError('')
  }

  const filteredTasks = tasks.filter(task => {
    const matchesFilter = filter === 'All' || task.status === filter
    const matchesSearch =
      `${task.title} ${task.description} ${task.category}`
        .toLowerCase()
        .includes(search.toLowerCase())

    return matchesFilter && matchesSearch
  })

  const completed = tasks.filter(task => task.status === 'Completed').length
  const inProgress = tasks.filter(task => task.status === 'In Progress').length
  const pending = tasks.filter(task => task.status === 'Pending').length

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">F</span>
          <span>FixFlow</span>
        </div>

        <p className="nav-label">WORKSPACE</p>

        <button
          className={`nav-item ${activeView === 'Overview' ? 'active' : ''}`}
          onClick={() => navigate('Overview')}
        >
          ▦ &nbsp; Overview
        </button>

        <button
          className={`nav-item ${activeView === 'My Tasks' ? 'active' : ''}`}
          onClick={() => navigate('My Tasks')}
        >
          ✓ &nbsp; My Tasks
        </button>

        <div className="sidebar-bottom">
          <button
            className="profile-trigger"
            onClick={() => setProfileOpen(!profileOpen)}
            aria-expanded={profileOpen}
          >
            <span className="profile-avatar">A</span>
            <span className="profile-details">
              <strong>Avni Singh</strong>
              <small>Workspace Admin</small>
            </span>
            <span className="profile-arrow">⌄</span>
          </button>

          {profileOpen && (
            <div className="profile-menu">
              <button onClick={() => navigate('Profile')}>
                My Profile
              </button>
              <button onClick={() => navigate('Settings')}>
                Settings
              </button>
            </div>
          )}
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <span>Workspace / {activeView}</span>
          <span className="online">
            <i /> System operational
          </span>
        </header>

        <section className="content">
          {error && <div className="error-message">{error}</div>}

          {activeView === 'Overview' && (
            <>
              <div className="welcome">
                <div>
                  <p className="eyebrow">YOUR WORKSPACE</p>
                  <h1>Good to see you, Avni!</h1>
                  <p className="subheading">
                    Here's what's happening with your tasks today.
                  </p>
                </div>

                <button className="primary-btn" onClick={openCreateForm}>
                  + Create task
                </button>
              </div>

              <section className="stats">
                <article className="stat-card">
                  <span>Total tasks</span>
                  <strong>{tasks.length}</strong>
                  <small>Across your workspace</small>
                </article>
                <article className="stat-card">
                  <span>Pending</span>
                  <strong>{pending}</strong>
                  <small>Waiting to be started</small>
                </article>
                <article className="stat-card">
                  <span>In progress</span>
                  <strong>{inProgress}</strong>
                  <small>Currently being worked on</small>
                </article>
                <article className="stat-card">
                  <span>Completed</span>
                  <strong>{completed}</strong>
                  <small>Successfully finished</small>
                </article>
              </section>

              {showForm && renderTaskForm()}
              {renderTaskSection()}
            </>
          )}

          {activeView === 'My Tasks' && (
            <>
              <div className="welcome">
                <div>
                  <p className="eyebrow">TASK MANAGEMENT</p>
                  <h1>My Tasks</h1>
                  <p className="subheading">
                    Create, update and manage your tasks.
                  </p>
                </div>

                <button className="primary-btn" onClick={openCreateForm}>
                  + Create task
                </button>
              </div>

              {showForm && renderTaskForm()}
              {renderTaskSection()}
            </>
          )}

          {activeView === 'Profile' && (
            <section className="settings-panel">
              <p className="eyebrow">ACCOUNT</p>
              <h1>My Profile</h1>
              <p className="subheading">
                Your FixFlow workspace information.
              </p>

              <div className="profile-card">
                <div className="large-avatar">A</div>
                <div>
                  <h2>Avni Singh</h2>
                  <p>Workspace Admin</p>
                </div>
              </div>

              <div className="profile-information">
                <div>
                  <span>Full name</span>
                  <strong>Avni Singh</strong>
                </div>
                <div>
                  <span>Workspace role</span>
                  <strong>Administrator</strong>
                </div>
                <div>
                  <span>Application</span>
                  <strong>FixFlow</strong>
                </div>
              </div>

              <p className="info-note">
                Profile information is currently displayed locally.
                Account editing and authentication are not configured.
              </p>
            </section>
          )}

          {activeView === 'Settings' && (
            <section className="settings-panel">
              <p className="eyebrow">PREFERENCES</p>
              <h1>Settings</h1>
              <p className="subheading">
                Customize how your workspace displays tasks.
              </p>

              <div className="setting-option">
                <div>
                  <strong>Compact task view</strong>
                  <p>Reduce spacing between task cards.</p>
                </div>

                <label className="switch">
                  <input
                    type="checkbox"
                    checked={compactView}
                    onChange={e => setCompactView(e.target.checked)}
                  />
                  <span className="switch-slider" />
                </label>
              </div>

              <p className="info-note">
                These preferences apply to this browser session.
                Login, account security and notification settings
                have not been implemented.
              </p>
            </section>
          )}
        </section>
      </main>
    </div>
  )

  function renderTaskForm() {
    return (
      <form className="task-form" onSubmit={saveTask}>
        <h2>{editingTaskId ? 'Edit task' : 'Create a new task'}</h2>

        <input
          required
          maxLength={100}
          placeholder="Task title"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
        />

        <textarea
          placeholder="Description"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
        />

        <div className="form-row">
          <select
            value={form.status}
            onChange={e => setForm({ ...form, status: e.target.value })}
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>

          <select
            value={form.priority}
            onChange={e => setForm({ ...form, priority: e.target.value })}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <input
            placeholder="Category"
            value={form.category}
            onChange={e => setForm({ ...form, category: e.target.value })}
          />
        </div>

        <button className="primary-btn" type="submit">
          {editingTaskId ? 'Save changes' : 'Save task'}
        </button>

        <button className="cancel-btn" type="button" onClick={cancelForm}>
          Cancel
        </button>
      </form>
    )
  }

  function renderTaskSection() {
    return (
      <section className="tasks-section">
        <div className="section-heading">
          <div>
            <h2>{activeView === 'My Tasks' ? 'All my tasks' : 'Task overview'}</h2>
            <p>Manage and track your team's work.</p>
          </div>
        </div>

        <div className="toolbar">
          <input
            className="search"
            placeholder="Search tasks..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option>All</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>

        {loading ? (
          <p className="empty-state">Loading tasks...</p>
        ) : filteredTasks.length === 0 ? (
          <p className="empty-state">
            No tasks found. Create your first task!
          </p>
        ) : (
          <div className={`task-list ${compactView ? 'compact' : ''}`}>
            {filteredTasks.map(task => (
              <article className="task-card" key={task._id}>
                <div className="task-info">
                  <h3>{task.title}</h3>
                  <p>{task.description || 'No description provided'}</p>
                  <small>{task.category}</small>
                </div>

                <span className={`priority ${task.priority.toLowerCase()}`}>
                  {task.priority}
                </span>

                <select
                  className="status-select"
                  value={task.status}
                  onChange={e => updateStatus(task, e.target.value)}
                >
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>

                <button
                  className="edit-btn"
                  onClick={() => openEditForm(task)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task._id)}
                >
                  Delete
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    )
  }
}

export default App
