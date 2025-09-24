import axios from 'axios'


const api = axios.create({ baseURL: '/api' })


export const getQuestions = () => api.get('/questions').then(r => r.data)
export const createQuestion = (payload) => api.post('/questions', payload).then(r => r.data)
export const deleteQuestion = (id) => api.delete(`/questions/${id}`)