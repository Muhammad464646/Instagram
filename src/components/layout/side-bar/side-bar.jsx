'use client'
import React, { useState, useRef, useCallback, useEffect } from 'react'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import Profile from '@/assets/icon/layout/instagramDefaultProfile.jpg'
import {
	Menu,
	MenuItem,
	Dialog,
	DialogTitle,
	DialogContent,
	DialogActions,
	Button,
	TextField,
	Box,
	IconButton,
	Typography,
	Divider,
	styled,
	InputBase,
	Drawer,
} from '@mui/material'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import CloseIcon from '@mui/icons-material/Close'
import CloudUploadIcon from '@mui/icons-material/CloudUpload'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import debounce from "lodash.debounce";
import {
	homeIcon,
	homeIconActive,
	searchIcon,
	searchIconActive,
	compas,
	compasActive,
	video,
	videoActive,
	message,
	messageActive,
	like,
	likeActive,
	action,
	setting,
	savedIcon,
	problemIcon,
	threads,
} from '@/assets/icon/layout/svg'
import axios from 'axios'


const NavLink = ({ href, icon, activeIcon, label, isActive }) => (
  <Link
    href={href}
    className={`flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100 ${isActive(href)}`}
  >
    {isActive(href) ? activeIcon : icon}
    <p className="text-lg">{label}</p>
  </Link>
)

const ImageFilter = ({ imageSrc, selectedFilter, onFilterChange }) => {
	const filters = [
		{ name: 'original', label: 'Оригинал', value: 'none' },
		{ name: 'clarendon', label: 'Кларендон', value: 'contrast(1.2) saturate(1.2)' },
		{ name: 'gingham', label: 'Гингам', value: 'sepia(0.3) brightness(1.05)' },
		{ name: 'moon', label: 'Луна', value: 'grayscale(1) contrast(1.1) brightness(1.1)' },
		{ name: 'lark', label: 'Жаворонок', value: 'contrast(0.9) brightness(1.1) saturate(1.1)' },
		{ name: 'reyes', label: 'Рейес', value: 'sepia(0.4) contrast(0.9) brightness(1.1)' },
	]

	return (
		<Box sx={{ mt: 2 }}>
			<Typography variant='subtitle1' gutterBottom>
				Выберите фильтр:
			</Typography>
			<Box sx={{ display: 'flex', gap: 2, overflowX: 'auto', py: 2 }}>
				{filters.map(filter => (
					<Box
						key={filter.name}
						sx={{
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							cursor: 'pointer',
							p: 1,
							border: selectedFilter === filter.name ? '2px solid #1976d2' : '1px solid #ddd',
							borderRadius: 1,
							minWidth: 100,
						}}
						onClick={() => onFilterChange(filter.name)}
					>
						<Box
							sx={{
								width: 60,
								height: 60,
								borderRadius: 1,
								overflow: 'hidden',
								filter: filter.value,
								backgroundImage: `url(${imageSrc})`,
								backgroundSize: 'cover',
								backgroundPosition: 'center',
							}}
						/>
						<Typography variant='caption' sx={{ mt: 1 }}>
							{filter.label}
						</Typography>
					</Box>
				))}
			</Box>
		</Box>
	)
}

function CreatePostDialog({ open, handleClose }) {
	const [step, setStep] = useState(1) // 1: создание, 2: предпросмотр
	const [selectedFile, setSelectedFile] = useState(null)
	const [imagePreview, setImagePreview] = useState(null)
	const [selectedFilter, setSelectedFilter] = useState('original')
	const [formData, setFormData] = useState({
		title: '',
		content: '',
		image: null,
	})
	const fileInputRef = useRef(null)

	const handleFileChange = event => {
		const file = event.target.files[0]
		if (file) {
			setSelectedFile(file)
			setFormData(prev => ({
				...prev,
				image: file,
			}))

			const reader = new FileReader()
			reader.onload = e => {
				setImagePreview(e.target.result)
			}
			reader.readAsDataURL(file)
		}
	}

	const handleInputChange = event => {
		const { name, value } = event.target
		setFormData(prev => ({
			...prev,
			[name]: value,
		}))
	}

	const handleNextStep = () => {
		if (formData.title && formData.content && selectedFile) {
			setStep(2)
		}
	}

	const handleBackStep = () => {
		setStep(1)
	}

	const handleSubmit = event => {
		event.preventDefault()
		console.log('Данные поста с фильтром:', {
			...formData,
			filter: selectedFilter
		})
		handleClose()
		resetForm()
	}

	const resetForm = () => {
		setFormData({
			title: '',
			content: '',
			image: null,
		})
		setSelectedFile(null)
		setImagePreview(null)
		setSelectedFilter('original')
		setStep(1)
	}

	const handleCloseDialog = () => {
		handleClose()
		resetForm()
	}

	const getFilterValue = (filterName) => {
		const filters = {
			original: 'none',
			clarendon: 'contrast(1.2) saturate(1.2)',
			gingham: 'sepia(0.3) brightness(1.05)',
			moon: 'grayscale(1) contrast(1.1) brightness(1.1)',
			lark: 'contrast(0.9) brightness(1.1) saturate(1.1)',
			reyes: 'sepia(0.4) contrast(0.9) brightness(1.1)',
		}
		return filters[filterName] || 'none'
	}

	return (
		<Dialog
			open={open}
			onClose={handleCloseDialog}
			maxWidth='md'
			fullWidth
			PaperProps={{
				sx: {
					borderRadius: 2,
					minHeight: step === 2 ? '600px' : '500px',
				},
			}}
		>
			<DialogTitle>
				<Box display='flex' alignItems='center' justifyContent='space-between'>
					{step === 2 ? (
						<IconButton onClick={handleBackStep} size='small'>
							<ArrowBackIcon />
						</IconButton>
					) : (
						<div />
					)}
					<Typography variant='h6' fontWeight='bold' sx={{ flex: 1, textAlign: 'center' }}>
						{step === 1 ? 'Создание публикации' : 'Предпросмотр'}
					</Typography>
					<IconButton onClick={handleCloseDialog} size='small'>
						<CloseIcon />
					</IconButton>
				</Box>
			</DialogTitle>

			<Divider />

			<DialogContent>
				{step === 1 ? (
					<Box component='form' id='post-form' onSubmit={handleSubmit} sx={{ mt: 2 }}>
						<Box
							sx={{
								border: '2px dashed',
								borderColor: 'grey.300',
								borderRadius: 2,
								p: 3,
								textAlign: 'center',
								mb: 3,
								cursor: 'pointer',
								'&:hover': {
									borderColor: 'primary.main',
									backgroundColor: 'grey.50',
								},
							}}
							onClick={() => fileInputRef.current?.click()}
						>
							<input
								ref={fileInputRef}
								style={{ display: 'none' }}
								type='file'
								onChange={handleFileChange}
							/>
							<CloudUploadIcon
								sx={{ fontSize: 40, color: 'grey.500', mb: 1 }}
							/>
							<Typography variant='body1' gutterBottom>
								{selectedFile
									? selectedFile.name
									: 'Перетащите фото или видео сюда'}
							</Typography>
							<Typography variant='body2' color='textSecondary'>
								или выберите файл
							</Typography>
						</Box>

						<TextField
							fullWidth
							label='Заголовок'
							name='title'
							value={formData.title}
							onChange={handleInputChange}
							margin='normal'
							variant='outlined'
							required
						/>

						<TextField
							fullWidth
							label='Содержание'
							name='content'
							value={formData.content}
							onChange={handleInputChange}
							margin='normal'
							variant='outlined'
							multiline
							rows={4}
							required
						/>
					</Box>
				) : (
					<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
						{imagePreview && (
							<>
								<Box
									sx={{
										width: '100%',
										maxWidth: '100%',
										height: 400,
										borderRadius: 2,
										overflow: 'hidden',
										mb: 3,
										filter: getFilterValue(selectedFilter),
										backgroundImage: `url(${imagePreview})`,
										backgroundSize: 'cover',
										backgroundPosition: 'center',
									}}
								/>
								<ImageFilter
									imageSrc={imagePreview}
									selectedFilter={selectedFilter}
									onFilterChange={setSelectedFilter}
								/>
								<Box sx={{ mt: 2, width: '100%' }}>
									<Typography variant='h6' gutterBottom>
										{formData.title}
									</Typography>
									<Typography variant='body1' color='textSecondary'>
										{formData.content}
									</Typography>
								</Box>
							</>
						)}
					</Box>
				)}
			</DialogContent>

			<Divider />

			<DialogActions sx={{ p: 2 }}>
				{step === 1 ? (
					<>
						<Button onClick={handleCloseDialog} color='inherit'>
							Отмена
						</Button>
						<Button
							variant='contained'
							onClick={handleNextStep}
							disabled={!formData.title || !formData.content || !selectedFile}
							sx={{
								borderRadius: 2,
								px: 3,
								py: 1,
							}}
						>
							Далее
						</Button>
					</>
				) : (
					<>
						<Button onClick={handleBackStep} color='inherit'>
							Назад
						</Button>
						<Button
							type='submit'
							form='post-form'
							variant='contained'
							sx={{
								borderRadius: 2,
								px: 3,
								py: 1,
							}}
						>
							Опубликовать
						</Button>
					</>
				)}
			</DialogActions>
		</Dialog>
	)
}

export default function SideBar({ children }) {
  const pathname = usePathname()
  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)
  const { t } = useTranslation()
  const [data, setData] = useState([])

  const GetProfil = async () => {
    try {
      const { data } = await axios.get("http://37.27.29.18:8003/UserProfile/get-my-profile", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`
        }
      })
      setData(data.data)
    } catch (error) {

    }
  }

  useEffect(() => {
    GetProfil()
  }, [])

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const isActive = (path) => pathname === path ? 'font-bold' : 'font-normal'

	threads,
} from '@/assets/icon/layout/svg'
import { SearchIcon } from 'lucide-react'
import { useUserStore } from '@/hook/GetUser'
import { useRouter } from 'next/router'

const NavLink = ({ href, icon, activeIcon, label, isActive }) => (
	<Link
		href={href}
		className={`flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100 ${isActive(
			href
		)}`}
	>
		{isActive(href) ? activeIcon : icon}
		<p className='text-lg'>{label}</p>
	</Link>
)

export default function SideBar({ children }) {
	const pathname = usePathname();
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const { t } = useTranslation();


	const [open1, setOpen] = useState(false);
	const [query, setQuery] = useState("")
	const [showDropdown, setShowDropdown] = useState(false)

	const toggleDrawer = (newOpen) => () => {
		setOpen(newOpen);
	};

	const debouncedSearch = useCallback(
		debounce((value) => searchUsers(value), 400),
		[]
	)

	useEffect(() => {
		debouncedSearch(query)
		return () => debouncedSearch.cancel()
	}, [query])

	const { users, loading, searchUsers, AddSearchHystory } = useUserStore()
	console.log('users', users);

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null)
	}

	const handleDialogOpen = () => {
		setDialogOpen(true)
	}

	const handleDialogClose = () => {
		setDialogOpen(false)
	}

	const isActive = path => (pathname === path ? 'font-bold' : 'font-normal')


	return (
		<div>

			<Drawer open={open1} onClose={toggleDrawer(false)}>
				{DrawerList}
			</Drawer>
			<section className='w-[320px] h-[100%] fixed border-r-2 border-gray-300'>
				<div className='sideBar h-full pb-[100px]'>
					<div className='m-auto pt-[20px] ml-[20px] flex pb-[10px] mt-[20px]'>
						{homeIcon}
					</div>

					<div className='flex flex-col justify-between h-full'>
						<div className='flex flex-col gap-2 mt-4'>
							<NavLink
								href='/'
								icon={homeIcon}
								activeIcon={homeIconActive}
								label={t('layout.home')}
								isActive={isActive}
							/>
							<button
								onClick={toggleDrawer(true)}
								className="flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100 text-left"
							>
								{searchIcon}
								<p className="text-lg">{t('layout.search')}</p>
							</button>

							<NavLink
								href='/explore'
								icon={compas}
								activeIcon={compasActive}
								label={t('layout.explore')}
								isActive={isActive}
							/>
							<NavLink
								href='/reels'
								icon={video}
								activeIcon={videoActive}
								label={t('layout.reels')}
								isActive={isActive}
							/>
							<NavLink
								href='/chats'
								icon={message}
								activeIcon={messageActive}
								label={t('layout.message')}
								isActive={isActive}
							/>
							<NavLink
								href='/notification'
								icon={like}
								activeIcon={likeActive}
								label={t('layout.notification')}
								isActive={isActive}
							/>

							<button
								className='flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100 cursor-pointer'
								onClick={handleDialogOpen}
							>
								{action}
								<p className='text-lg'>{t('layout.create')}</p>
							</button>

              {localStorage.getItem("access_token") ?
                <NavLink href="/profile" icon={<Image className={`${pathname === '/profile' ? 'border-2 border-black rounded-full' : ''} h-10 w-10`} src={data?.image ? "http://37.27.29.18:8003/images/" + data?.image : Profile} alt="Profile" />} label={t('layout.profile')} isActive={isActive} /> :
                <NavLink href="/login" icon={<Image className={`${pathname === '/profile' ? 'border-2 border-black rounded-full' : ''} h-10 w-10`} src={Profile} alt="Profile" />} label={t('layout.profile')} isActive={isActive} />}
            </div>

            <div className="flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100">
              {threads}
              <p className="text-lg">{data?.userName}</p>
            </div>

						<div className='flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100'>

							<NavLink
								href='/profile'
								icon={
									<Image
										className={`${pathname === '/profile'
											? 'border-2 border-black rounded-full'
											: ''
											} h-10 w-10`}
										src={Profile}
										alt='Profile'
									/>
								}
								label={t('layout.profile')}
								isActive={isActive}
							/>
						</div>

						<div className='flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100'>
							{threads}
							<p className='text-lg'>{t('layout.threads')}</p>
						</div>

						<div className='flex items-center gap-4 w-[90%] m-auto rounded-md h-[52px] px-4 hover:bg-gray-100'>

							<button onClick={handleClick} className='flex gap-5'>
								{setting}
								<p className='text-lg'>{t('layout.more')}</p>
							</button>
							<Menu
								anchorEl={anchorEl}
								open={open}
								onClose={handleClose}
								anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
								transformOrigin={{ vertical: 'top', horizontal: 'center' }}
							>
								<MenuItem onClick={handleClose}>Настройки</MenuItem>
								<MenuItem onClick={handleClose}>Сохраненное</MenuItem>
								<MenuItem onClick={handleClose}>Сменить аккаунт</MenuItem>
								<Divider />
								<MenuItem onClick={handleClose}>Выйти</MenuItem>
							</Menu>
						</div>
					</div>
				</div>
			</section>



			<div className='ml-[320px]'>{children}</div>
		</div>
	)
}