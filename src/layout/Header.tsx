import { Link } from 'react-router-dom'
import CreatePoll from '../components/polls/CreatePoll'
import { useState } from 'react'

function Header() {
	const [isOpen, setIsOpen] = useState<boolean>(false)
	const handleModal = () => setIsOpen(!isOpen)

	return (
		<div className='flex p-6 shadow sticky top-0 bg-white justify-between'>
			<Link to='/' className='text-2xl italic font-bold'>
				🎉Polls
			</Link>
			<button
				onClick={handleModal}
				className='py-2 px-3 rounded cursor-pointer bg-cyan-800 text-white'
			>
				+Add Poll
			</button>
			<CreatePoll isOpen={isOpen} setIsOpen={setIsOpen} />
		</div>
	)
}

export default Header
