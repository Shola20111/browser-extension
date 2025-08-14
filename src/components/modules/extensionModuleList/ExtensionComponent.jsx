import React from 'react'
import { useState } from 'react'
import HeaderComponent from '../../common/HeaderComponent'
import ExtensionListTop from './ExtensionListTop'
import ExtensionListCard from './ExtensionListCard'

const ExtensionComponent = ({ theme, handleToggleTheme }) => {
  const [currentBtn, setCurrentBtn] = useState('All')
  
  
  return (
    <div className= {`pt-5 ml-10 mr-10  w-{95%}`}>
      
       <HeaderComponent theme={theme} handleToggleTheme={handleToggleTheme} />
       <ExtensionListTop currentBtn={currentBtn} setCurrentBtn={setCurrentBtn} theme={theme} />
       <ExtensionListCard currentBtn={currentBtn} theme={theme} />
    </div>
  )
}

export default ExtensionComponent
