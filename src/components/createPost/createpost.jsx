'use client'
import React, { useState, useRef } from 'react'
import {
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
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import CloudUploadIcon from '@mui/icons-material/CloudUpload'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { addUser } from '@/store/pages/createpost/createpost'

const ImageFilter = ({ imageSrc, selectedFilter, onFilterChange }) => {
  const filters = [
    { name: 'original', label: 'Оригинал', value: 'none' },
    {
      name: 'clarendon',
      label: 'Кларендон',
      value: 'contrast(1.2) saturate(1.2)',
    },
    { name: 'gingham', label: 'Гингам', value: 'sepia(0.3) brightness(1.05)' },
    {
      name: 'moon',
      label: 'Луна',
      value: 'grayscale(1) contrast(1.1) brightness(1.1)',
    },
    {
      name: 'lark',
      label: 'Жаворонок',
      value: 'contrast(0.9) brightness(1.1) saturate(1.1)',
    },
    {
      name: 'reyes',
      label: 'Рейес',
      value: 'sepia(0.4) contrast(0.9) brightness(1.1)',
    },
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
              border:
                selectedFilter === filter.name
                  ? '2px solid #1976d2'
                  : '1px solid #ddd',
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
  const [step, setStep] = useState(1)
  const [selectedFile, setSelectedFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [selectedFilter, setSelectedFilter] = useState('original')
  const [loading, setLoading] = useState(false)

  const [inpContent, setInpContent] = useState('')
  const [inpTitle, setInpTitle] = useState('')
  const [inpImg, setInpImg] = useState('')

  const fileInputRef = useRef(null)

  const handleFileChange = event => {
    const file = event.target.files[0]
    if (file) {
      setSelectedFile(file)
      setInpImg(file.name)

      const reader = new FileReader()
      reader.onload = e => {
        setImagePreview(e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }
  const [error, setError] = useState(null);


  const handleInputChange = (event, setter) => {
    setter(event.target.value)
  }

  const handleNextStep = () => {
    if (inpTitle && inpContent && selectedFile) {
      setStep(2)
    }
  }

  const handleBackStep = () => {
    setStep(1)
  }

const addReels = async () => {
  setLoading(true);
  try {
    let formData = new FormData();
    formData.append('Images', selectedFile);
    formData.append('Content', inpContent);
    formData.append('Title', inpTitle);
    
    const result = await addUser(formData);
    console.log('Успешно создано:', result);
    
    handleCloseDialog();
    
  } catch (error) {
    console.error('Ошибка:', error);
  } finally {
    setLoading(false);
  }
}

  const handleSubmit = event => {
    event.preventDefault()
    addReels()
  }

  const resetForm = () => {
    setInpTitle('')
    setInpContent('')
    setInpImg('')
    setSelectedFile(null)
    setImagePreview(null)
    setSelectedFilter('original')
    setStep(1)
    setLoading(false)
  }

  const handleCloseDialog = () => {
    handleClose()
    resetForm()
  }

  const getFilterValue = filterName => {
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
          <Typography
            variant='h6'
            fontWeight='bold'
            sx={{ flex: 1, textAlign: 'center' }}
          >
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
          <Box
            component='form'
            id='post-form'
            onSubmit={handleSubmit}
            sx={{ mt: 2 }}
          >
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
                onChange={e => {
                  setInpImg(e.target.value)
                  handleFileChange(e)
                }}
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
              margin='normal'
              variant='outlined'
              value={inpTitle}
              onChange={e => handleInputChange(e, setInpTitle)}
              required
            />

            <TextField
              fullWidth
              label='Содержание'
              name='content'
              value={inpContent}
              onChange={e => handleInputChange(e, setInpContent)}
              margin='normal'
              variant='outlined'
              multiline
              rows={4}
              required
            />
          </Box>
        ) : (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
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
                    {inpTitle}
                  </Typography>
                  <Typography variant='body1' color='textSecondary'>
                    {inpContent}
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
              disabled={!inpTitle || !inpContent || !selectedFile}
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
              onClick={addReels}
              variant='contained'
              disabled={loading}
              sx={{
                borderRadius: 2,
                px: 3,
                py: 1,
              }}
            >
              {loading ? 'Публикация...' : 'Опубликовать'}
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  )
}

export default CreatePostDialog