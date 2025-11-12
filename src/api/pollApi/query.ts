import apiSlice from '../apiSlice'

const pollQuery = apiSlice.injectEndpoints({
	endpoints: builder => ({
		getAllPolls: builder.query({
			query: () => '/api/polls',
			providesTags: ['Polls'],
		}),
		getPollById: builder.query({
			query: id => `/api/polls/${id}`,
			providesTags: ['Poll'],
		}),
	}),
})

export const { useGetAllPollsQuery, useGetPollByIdQuery } = pollQuery
