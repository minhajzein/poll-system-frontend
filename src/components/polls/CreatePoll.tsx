import { Modal } from 'antd'
import { useFormik } from 'formik'
import { FaRegTrashAlt } from 'react-icons/fa'
import * as Yup from 'yup'
import { useCreatePollMutation } from '../../api/pollApi/mutations'

interface PollFormValues {
	question: string
	options: string[]
}

function CreatePoll({ isOpen, setIsOpen }: any) {
	const [createPoll, { isLoading }] = useCreatePollMutation()
	const handleCancel = () => {
		setIsOpen(false)
	}

	const handleDeleteOption = (index: number) => {
		const updated = formik.values.options.filter((_, i) => i !== index)
		formik.setFieldValue('options', updated)
	}

	const formik = useFormik<PollFormValues>({
		initialValues: { question: '', options: ['', ''] },
		validationSchema: Yup.object({
			question: Yup.string()
				.trim()
				.required('Question is required')
				.min(5, 'Question must be at least 5 characters long'),

			options: Yup.array()
				.of(Yup.string().trim().required('Option cannot be empty'))
				.min(2, 'At least two options are required')
				.test('unique', 'Options must be unique', options => {
					if (!options) return true
					const validOptions = options.filter(
						opt => typeof opt === 'string' && opt.trim() !== ''
					)
					const lowercased = validOptions.map(opt => opt.toLowerCase())
					return new Set(lowercased).size === lowercased.length
				}),
		}),
		onSubmit: async values => {
			try {
				const { data } = await createPoll(values)
				if (data.success) {
					setIsOpen(false)
					formik.resetForm()
				}
			} catch (error) {
				console.log(error)
			}
		},
	})

	return (
		<Modal
			title='Create Poll'
			closable={{ 'aria-label': 'Custom Close Button' }}
			open={isOpen}
			footer={null}
			onCancel={handleCancel}
		>
			<form onSubmit={formik.handleSubmit} className='flex flex-col gap-3'>
				<div className='flex flex-col'>
					<label htmlFor='question'>Question</label>
					<input
						type='text'
						name='question'
						value={formik.values.question}
						className='border p-2 rounded'
						onChange={formik.handleChange}
						onBlur={formik.handleBlur}
					/>
					{formik.touched.question && formik.errors.question && (
						<div className='text-red-500 text-sm'>{formik.errors.question}</div>
					)}
				</div>
				{formik.values.options.map((_, index) => (
					<div key={index} className='flex flex-col gap-2'>
						<label htmlFor={`options[${index}]`}>Option {index + 1}</label>
						<div className='flex gap-2 w-full justify-between'>
							<input
								type='text'
								name={`options[${index}]`}
								value={formik.values.options[index]}
								onChange={formik.handleChange}
								onBlur={formik.handleBlur}
								className='border p-2 w-full rounded'
								placeholder={`Option ${index + 1}`}
							/>
							<button
								type='button'
								onClick={() => handleDeleteOption(index)}
								className='p-4 cursor-pointer bg-red-500 text-white rounded'
							>
								<FaRegTrashAlt />
							</button>
						</div>

						{(formik.touched.options as boolean[] | undefined)?.[index] &&
							(formik.errors.options as string[] | undefined)?.[index] && (
								<div className='text-red-500 text-sm'>
									{(formik.errors.options as string[])[index]}
								</div>
							)}
					</div>
				))}
				<button
					type='button'
					onClick={() =>
						formik.setFieldValue('options', [...formik.values.options, ''])
					}
					className='border cursor-pointer rounded py-2 px-3'
				>
					Add Option
				</button>
				<button
					type='submit'
					disabled={isLoading}
					className='w-full rounded py-2 px-3 bg-gray-600 text-wite'
				>
					{isLoading ? 'Creating...' : 'Create Poll'}
				</button>
			</form>
		</Modal>
	)
}

export default CreatePoll
