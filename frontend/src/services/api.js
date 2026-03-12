import axios from 'axios'

const BASE = 'http://localhost:8080'

const api = axios.create({ baseURL: BASE })

// --- Items ---
export const createItem = (params) => api.post('/items/create', null, { params })
export const getAllItems = () => api.get('/items/all')
export const getItemById = (id) => api.get(`/items/${id}`)

// --- Orders ---
export const createOrder = (params) => api.post('/order/create', null, { params })
export const getAllOrders = () => api.get('/order/all')

// --- Swap ---
export const requestSwap = (params) => api.post('/swap/request', null, { params })
export const getAllSwaps = () => api.get('/swap/all')

// --- Donation ---
export const scheduleDonation = (params) => api.post('/donation/schedule', null, { params })
export const getAllDonations = () => api.get('/donation/all')

// --- Profile ---
export const createProfile = (params) => api.post('/profile/create', null, { params })
export const getAllProfiles = () => api.get('/profile/all')
