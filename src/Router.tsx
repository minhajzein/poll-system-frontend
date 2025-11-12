import { Route, Routes } from 'react-router-dom'
import Polls from './pages/Polls'
import SinglePoll from './pages/SinglePoll'
import Layout from './layout/Layout'
import Result from './pages/Result'

function Router() {
	return (
		<Routes>
			<Route element={<Layout />}>
				<Route path='/' element={<Polls />} />
				<Route path='/:id' element={<SinglePoll />} />
				<Route path='/result/:id' element={<Result />} />
			</Route>
		</Routes>
	)
}

export default Router
