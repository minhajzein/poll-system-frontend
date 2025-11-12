import { Outlet } from 'react-router-dom'
import Header from './Header'

function Layout() {
	return (
		<div className='flex flex-col'>
			<Header />
			<Outlet />
		</div>
	)
}

export default Layout
