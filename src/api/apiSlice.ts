import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const apiSlice = createApi({
	reducerPath: 'polls',
	baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3000' }),
	endpoints: builder => ({}),
	tagTypes: ['Polls', 'Poll'],
})

export default apiSlice
