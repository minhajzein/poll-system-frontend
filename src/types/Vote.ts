interface IVote {
	option: string
	count: number
}

export interface IVotes {
	[option: string]: IVote
}
