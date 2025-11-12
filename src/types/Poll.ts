import type { IVotes } from './Vote'

export interface IPoll {
	_id: string
	question: string
	options: string[]
	votes: IVotes[]
}
