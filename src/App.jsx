import React, { useState } from 'react'
import ExtensionComponent from './components/modules/extensionModuleList/ExtensionComponent'


function App() {

  const [theme, setTheme] = useState(false)
  const handleTheme = ()=> {
    setTheme(!theme)
  }
  return (
    

    <div className={`w-[95%] bg-[#fff] ${theme? 'dark':''} dark:bg-zinc-900 dark:text-white h-auto  mx-auto`} >
      
      <ExtensionComponent theme={theme} handleToggleTheme={handleTheme} />
    </div>
  )
}

export default App