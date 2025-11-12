import { Link } from 'react-router-dom'
import type { IPoll } from '../../types/Poll'
import { useEffect, useState } from 'react'

function PollCard({ poll }: { poll: IPoll }) {
	const [percentages, setPercentages] = useState<number[]>([])
	const [animatedPercent, setAnimatedPercent] = useState<number[]>([])

	useEffect(() => {
		if (poll?.votes?.length) {
			const totalVotes = poll.votes.reduce(
				(sum: number, v: any) => sum + v.count,
				0
			)
			const percents = poll.votes.map((v: any) =>
				totalVotes > 0 ? Math.round((v.count / totalVotes) * 100) : 0
			)
			setPercentages(percents)
		}
	}, [poll])

	useEffect(() => {
		if (percentages.length) {
			let start = Array(percentages.length).fill(0)
			const interval = setInterval(() => {
				start = start.map((v, i) =>
					v < percentages[i] ? v + 1 : percentages[i]
				)
				setAnimatedPercent([...start])
				if (start.every((v, i) => v >= percentages[i])) clearInterval(interval)
			}, 20)
			return () => clearInterval(interval)
		}
	}, [percentages])

	return (
		<div className='flex flex-col hover:bg-black transition-all duration-300 hover:text-white items-center-safe shadow shadow-black/30 bg-gray-100 rounded py-2 px-4 gap-2 w-full'>
			<div className='flex justify-between w-full'>
				<h2 className='font-semibold text-xl truncate'>{poll.question}</h2>
				<Link
					to={`/${poll._id}`}
					className='py-2 px-3 whitespace-nowrap w-fit rounded bg-cyan-300 capitalize'
				>
					vote here
				</Link>
			</div>
			{poll.votes.length <= 0 && <span>No votes yet</span>}
			{poll.votes.length > 0 &&
				poll?.votes.map((vote: any, index: number) => {
					const percent = animatedPercent[index] || 0
					return (
						<div key={vote._id} className='flex flex-col w-full gap-1 py-2'>
							<div className='flex justify-between'>
								<span className='font-medium text-gray-700'>{vote.option}</span>
								<span className='text-sm font-semibold text-gray-600'>
									{percent}%
								</span>
							</div>

							<div className='w-full bg-gray-200 rounded-full h-3 overflow-hidden'>
								<div
									className='bg-amber-400 h-3 rounded-full transition-all duration-1000 ease-out'
									style={{
										width: `${percent}%`,
									}}
								></div>
							</div>
						</div>
					)
				})}
		</div>
	)
}

export default PollCard
