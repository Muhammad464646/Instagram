import React from 'react'
import LanguageIcon from '@mui/icons-material/Language';
import { Menu, MenuItem, Divider } from '@mui/material'
import DarkModeIcon from '@mui/icons-material/DarkMode';

const DarkMode = () => {
    return (
        <div>
            <MenuItem><DarkModeIcon /> Переключить режим</MenuItem>
        </div>

    )
}

export default DarkMode