import { useParams } from 'react-router-dom'
import { useGetPollByIdQuery } from '../api/pollApi/query'
import { useEffect, useState } from 'react'

function Result() {
	const { id } = useParams()
	const { data: poll, isLoading } = useGetPollByIdQuery(id)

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

	if (isLoading)
		return (
			<div className='w-full h-dvh flex items-center justify-center'>
				Loading...
			</div>
		)

	return (
		<div className='w-full h-auto flex flex-col items-center justify-center'>
			<div className='md:w-1/3 w-full shadow shadow-black/30 rounded mt-12 p-3 flex flex-col gap-3'>
				<h1 className='text-2xl font-bold mb-2 text-center'>
					{poll?.question}
				</h1>

				<div className='flex flex-col w-full py-3 px-6 rounded border border-gray-200'>
					{poll?.votes.map((vote: any, index: number) => {
						const percent = animatedPercent[index] || 0
						return (
							<div key={vote._id} className='flex flex-col gap-1 py-2'>
								<div className='flex justify-between'>
									<span className='font-medium text-gray-700'>
										{vote.option}
									</span>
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
			</div>
		</div>
	)
}

export default Result
