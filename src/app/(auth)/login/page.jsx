'use client'
import Image from 'next/image'
import { useState } from 'react'

import googleIcon from '../../../assets/img/pages/auth/registration/google_play.png'
import instagramIcon from '../../../assets/img/pages/auth/registration/inst_logo_auth.png'
import microsoftIcon from '../../../assets/img/pages/auth/registration/microsoft.png'
import mockPhones from '../../../assets/img/pages/auth/registration/phones.png'

import { useLogin } from '@/store/pages/auth/login/loginStore'
import { useRouter } from 'next/navigation' // ✅ правильно для App Router
import axiosRequest from '@/lib/axiosRequest'
import axios from 'axios'

export default function Login() {
	const { login, loading, error } = useLogin()
	const router = useRouter()
	const [form, setForm] = useState({
		username: 'terrylucas',
		password: 'password',
	})

	const getUsers = async (name) => {
		try {
			const { data } = await axios.get(`http://37.27.29.18:8003/User/get-users?UserName=${name}&PageSize=1000`, {
				headers: {
					Authorization: `Bearer ${localStorage.getItem('access_token')}`,
				},
			})
			const find = data.data.find(i => i.userName === name.toLowerCase())
			localStorage.setItem('userID', find.id)
			return true
		} catch (error) {
			return false
		}
	}


	const handleSubmit = async e => {
		e.preventDefault()
		const res = await login(form)
		if (res.success) {
			console.log('Login success, token saved in localStorage')
			const result = await getUsers(form.username)
			if (!result) {
				console.log('Failed to fetch user ID')
				return
			}
			else {
				router.push('/')
			}
		} else {
			console.log('Login failed')
		}
	}

	return (
		<div className='min-h-screen bg-white flex items-center justify-center mx-auto'>
			<div className='w-full p-6 bg-white '>
				<div className='flex flex-col lg:flex-row gap-8 '>
					<div className='flex-1 flex items-center justify-center max-sm:hidden'>
						<div className='w-full max-w-md flex flex-col items-center'>
							<div className='relative w-full'>
								<div className='p-6 rounded-md'>
									<Image
										src={mockPhones}
										alt='phones'
										className='mx-auto max-h-[420px] object-contain'
									/>
								</div>
								<div className='mt-4 flex flex-col items-center'>
									<p className='text-sm text-gray-500 mb-2'>Get the app</p>
									<div className='flex gap-3'>
										<Image src={googleIcon} alt='Google Play' />
										<Image src={microsoftIcon} alt='Microsoft' />
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className='flex-1 flex items-center justify-center'>
						<div className='w-full max-w-sm'>
							<div className='p-8 rounded-md bg-white'>
								<div className='flex flex-col items-center'>
									<div className='flex items-center gap-3 mb-4'>
										<Image src={instagramIcon} alt='Instagram' />
									</div>

									<form className='w-full' onSubmit={handleSubmit}>
										<div className='mb-3'>
											<input
												className='w-full px-3 py-2 border rounded-md text-sm'
												placeholder='Phone number, username or email'
												value={form.username}
												onChange={e =>
													setForm({ ...form, username: e.target.value })
												}
											/>
										</div>
										<div className='mb-4 relative'>
											<input
												type='text'
												className='w-full px-3 py-2 border rounded-md text-sm'
												placeholder='Password'
												value={form.password}
												onChange={e =>
													setForm({ ...form, password: e.target.value })
												}
											/>
										</div>

										<button
											type='submit'
											disabled={loading}
											className='w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md mb-3'
										>
											{loading ? 'Logging in...' : 'Log in'}
										</button>

										{error && (
											<p className='text-red-500 text-sm mb-3'>{error}</p>
										)}

										<div className='text-center'>
											<a className='text-sm text-blue-600' href='#'>
												Forgot password?
											</a>
										</div>

										<div className='my-4 flex items-center'>
											<div className='flex-1 h-px bg-gray-200' />
											<div className='px-3 text-xs text-gray-400'>or</div>
											<div className='flex-1 h-px bg-gray-200' />
										</div>

										<button className='w-full border py-2 rounded-md flex items-center justify-center gap-2'>
											<svg
												width='16'
												height='16'
												viewBox='0 0 24 24'
												fill='none'
												xmlns='http://www.w3.org/2000/svg'
											>
												<path
													d='M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 
                        6.47715 2 12C2 16.9911 5.65685 20.9546 10.4375 
                        21.82V14.89H7.89844V12H10.4375V9.797C10.4375 
                        7.291 11.93 5.916 14.2168 5.916C15.31 5.916 
                        16.4531 6.112 16.4531 6.112V8.578H15.06C13.69 
                        8.578 13.3125 9.374 13.3125 10.201V12H16.3359L15.8711 
                        14.89H13.3125V21.82C18.0932 20.9546 21.75 16.9911 
                        21.75 12C21.75 12 22 12 22 12Z'
													fill='#1877F2'
												/>
											</svg>
											<span className='text-sm'>Log in with Facebook</span>
										</button>

										<div className='mt-4 text-center text-sm text-gray-600'>
											Don&apos;t have an account?{' '}
											<a href='#' className='text-blue-600'>
												Sign up
											</a>
										</div>
									</form>
								</div>
							</div>
							<div className='mt-6 text-center text-xs text-gray-400'>
								© 2024 Instagram from Meta
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
