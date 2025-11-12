import { useGetAllPollsQuery } from '../api/pollApi/query'
import PollCard from '../components/polls/PollCard'
import type { IPoll } from '../types/Poll'

function Polls() {
	const { data: polls, isLoading } = useGetAllPollsQuery({})
	if (isLoading)
		return (
			<div className='w-full h-dvh flex items-center justify-center'>
				Loading...
			</div>
		)

	if (polls.length <= 0) {
		return (
			<div className='w-full h-dvh flex items-center justify-center'>
				No Polls
			</div>
		)
	}

	return (
		<div className='grid grid-cols-1 md:grid-cols-2 w-full p-4 gap-4'>
			{polls.map((poll: IPoll) => (
				<PollCard key={poll._id} poll={poll} />
			))}
		</div>
	)
}

export default Polls
