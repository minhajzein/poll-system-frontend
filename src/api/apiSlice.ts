import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const apiSlice = createApi({
	reducerPath: 'polls',
	baseQuery: fetchBaseQuery({
		baseUrl: 'https://poll-system-backend-gw0p.onrender.com',
	}),
	endpoints: () => ({}),
	tagTypes: ['Polls', 'Poll'],
})

export default apiSlice
