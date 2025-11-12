import { useNavigate, useParams } from 'react-router-dom'
import { useGetPollByIdQuery } from '../api/pollApi/query'
import { useState } from 'react'
import { useRegisterPollMutation } from '../api/pollApi/mutations'

type Option = {
	option: string
}

function SinglePoll() {
	const { id } = useParams()
	const { data: poll, isLoading } = useGetPollByIdQuery(id)
	const [registerPoll, { isLoading: isPollLoading }] = useRegisterPollMutation()

	const [choosed, setChoosed] = useState<Option | null>(null)
	const navigate = useNavigate()

	const handleChange = (e: any) => setChoosed({ option: e.target.value })

	const handleSubmit = async (e: any) => {
		e.preventDefault()
		const { data } = await registerPoll({ id, choosed })

		if (data.success) navigate(`/result/${id}`)
	}

	if (isLoading)
		return (
			<div className='w-full h-dvh flex items-center justify-center'>
				Loading...
			</div>
		)

	return (
		<div className='w-full h-auto flex p-2 flex-col items-center justify-center'>
			<form
				onSubmit={handleSubmit}
				className='md:w-1/3 w-full shadow shadow-black/30 rounded mt-12 p-3 flex flex-col gap-3'
			>
				<h1 className='text-2xl font-bold'>{poll?.question}</h1>
				<div className='flex flex-col transition-all duration-300 w-full py-3 px-6 rounded border border-gray-200'>
					{poll?.options.map((option: string, id: number) => (
						<div
							key={`${option}-${id}`}
							className='flex gap-2 py-2 cursor-pointer w-full hover:scale-105 transition-all duration-300 items-center'
						>
							<input
								id={option}
								onChange={handleChange}
								value={option}
								name={'choosed'}
								className='hidden'
								type='radio'
							/>
							<label
								className={`cursor-pointer w-full rounded shadow font-semibold text-gray-500 px-4 py-2 ${
									choosed?.option === option ? 'bg-amber-400' : 'bg-amber-100'
								}`}
								htmlFor={option}
							>
								{option}
							</label>
						</div>
					))}
				</div>
				<button
					className='py-2 px-3 rounded cursor-pointer bg-cyan-800 text-white'
					disabled={isPollLoading}
					type='submit'
				>
					Submit
				</button>
			</form>
		</div>
	)
}

export default SinglePoll
