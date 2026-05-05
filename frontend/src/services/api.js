import axios from 'axios'

const API = axios.create({
  baseURL:         'http://localhost:5000/api',
  withCredentials: true,   // cookies bhejne ke liye
})

/* ── Auth ── */
export const loginAdmin    = (password) => API.post('/auth/login',  { password })
export const logoutAdmin   = ()          => API.post('/auth/logout')
export const checkAuth     = ()          => API.get('/auth/check')

/* ── News ── */
export const fetchAllNews  = ()          => API.get('/news')
export const createNews    = (data)      => API.post('/news', data)
export const updateNews    = (id, data)  => API.put(`/news/${id}`, data)
export const deleteNews    = (id)        => API.delete(`/news/${id}`)

/* ── Publications ── */
export const fetchAllPubs  = ()          => API.get('/publications')
export const createPub     = (data)      => API.post('/publications', data)
export const updatePub     = (id, data)  => API.put(`/publications/${id}`, data)
export const deletePub     = (id)        => API.delete(`/publications/${id}`)

/* ── Team ── */
export const fetchAllTeam  = ()          => API.get('/team')
export const createTeam    = (data)      => API.post('/team', data)
export const updateTeam    = (id, data)  => API.put(`/team/${id}`, data)
export const deleteTeam    = (id)        => API.delete(`/team/${id}`)