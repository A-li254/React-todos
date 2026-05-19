import { useState, useEffect } from 'react'
import { Modal, Form, Input } from 'antd'
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Home() {
    const [tasks, setTasks] = useState([])
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingTask, setEditingTask] = useState(null)
    const [form] = Form.useForm()

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('tasks') || '[]')
        setTasks(saved)
    }, [])

    const saveTasks = (updated) => {
        setTasks(updated)
        localStorage.setItem('tasks', JSON.stringify(updated))
    }

    const openAddModal = () => {
        setEditingTask(null)
        form.resetFields()
        setIsModalOpen(true)
    }

    const openEditModal = (task) => {
        setEditingTask(task)
        form.setFieldsValue(task)
        setIsModalOpen(true)
    }

    const handleDelete = (id) => {
        saveTasks(tasks.filter(t => t.id !== id))
    }

    const handleOk = () => {
        form.validateFields().then(values => {
            if (editingTask) {
                saveTasks(tasks.map(t => t.id === editingTask.id ? { ...t, ...values } : t))
            } else {
                saveTasks([...tasks, { id: Date.now(), ...values }])
            }
            setIsModalOpen(false)
            form.resetFields()
        })
    }

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Navbar />

            <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-10">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">My Tasks</h1>
                    <button
                        onClick={openAddModal}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
                    >
                        <PlusOutlined /> Add Task
                    </button>
                </div>

                {tasks.length === 0 ? (
                    <div className="text-center py-20 text-gray-400">
                        <p className="text-5xl mb-4">📋</p>
                        <p className="text-lg">No tasks yet. Click <strong>Add Task</strong> to get started!</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto bg-white rounded-xl shadow">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-indigo-50 text-indigo-700 uppercase text-xs font-semibold">
                                <tr>
                                    <th className="px-6 py-4">#</th>
                                    <th className="px-6 py-4">Title</th>
                                    <th className="px-6 py-4">Location</th>
                                    <th className="px-6 py-4">Description</th>
                                    <th className="px-6 py-4 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {tasks.map((task, index) => (
                                    <tr key={task.id} className="hover:bg-gray-50 transition">
                                        <td className="px-6 py-4 text-gray-400">{index + 1}</td>
                                        <td className="px-6 py-4 font-medium text-gray-800">{task.title}</td>
                                        <td className="px-6 py-4 text-gray-600">{task.location}</td>
                                        <td className="px-6 py-4 text-gray-600 max-w-xs truncate">{task.description}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex justify-center gap-3">
                                                <button
                                                    onClick={() => openEditModal(task)}
                                                    className="text-indigo-500 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 p-2 rounded-lg transition"
                                                    title="Edit"
                                                >
                                                    <EditOutlined />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(task.id)}
                                                    className="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-2 rounded-lg transition"
                                                    title="Delete"
                                                >
                                                    <DeleteOutlined />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </main>

            {/* Add/Edit Modal */}
            <Modal
                title={editingTask ? '✏️ Edit Task' : '➕ Add New Task'}
                open={isModalOpen}
                onOk={handleOk}
                onCancel={() => setIsModalOpen(false)}
                okText={editingTask ? 'Update' : 'Add Task'}
                okButtonProps={{ className: 'bg-indigo-600' }}
            >
                <Form form={form} layout="vertical" className="mt-4">
                    <Form.Item name="title" label="Title" rules={[{ required: true, message: 'Please enter a title' }]}>
                        <Input placeholder="e.g. Buy groceries" />
                    </Form.Item>
                    <Form.Item name="location" label="Location" rules={[{ required: true, message: 'Please enter a location' }]}>
                        <Input placeholder="e.g. Downtown Market" />
                    </Form.Item>
                    <Form.Item name="description" label="Description" rules={[{ required: true, message: 'Please enter a description' }]}>
                        <Input.TextArea rows={3} placeholder="Brief description of the task..." />
                    </Form.Item>
                </Form>
            </Modal>

            <Footer />
        </div>
    )
}