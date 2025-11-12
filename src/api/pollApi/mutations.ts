import apiSlice from '../apiSlice'

const pollsMutations = apiSlice.injectEndpoints({
	endpoints: builder => ({
		createPoll: builder.mutation({
			query: poll => ({
				url: '/api/polls',
				method: 'POST',
				body: poll,
			}),
			invalidatesTags: ['Polls'],
		}),
		registerPoll: builder.mutation({
			query: poll => ({
				url: `/api/polls/${poll.id}/register`,
				method: 'PATCH',
				body: poll.choosed,
			}),
			invalidatesTags: ['Polls', 'Poll'],
		}),
		removePoll: builder.mutation({
			query: id => ({
				url: `/api/polls/${id}`,
				method: 'PATCH',
			}),
			invalidatesTags: ['Polls', 'Poll'],
		}),
	}),
})

export const {
	useCreatePollMutation,
	useRegisterPollMutation,
	useRemovePollMutation,
} = pollsMutations
