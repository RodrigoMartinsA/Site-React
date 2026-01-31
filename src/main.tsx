import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from "./components/Header"
import Footer from './components/Footer'
import Filter from './components/Filter'
import Card from './components/Card'
import Info from './components/Info'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className="flex flex-col h-screen bg-[#F4FBFF]">
      <Header />

      <main className="flex-1 max-w-300 w-full m-auto">
        <Filter title="Busque o conteúdo que deseja assistir hoje" placeholder='Busque seu curso'/>

        <div className='bg-white rounded-md py-y mt-4'>
          <p className="text-[#00A2F7] font-bold text-center">Os cursos mais buscados</p>
          
          <div className='grid grid-cols-5 gap-2 mt-3'>
            <Card title={"Fundamentos do React.js"} duration={"9h"} imageUrl={"https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/960px-React-icon.svg.png"}/>
            <Card title={"Fundamentos do Node.js"} duration={"9h"} imageUrl={"./node.png"}/>
            <Card title={"Fundamentos do Next.js"} duration={"9h"} imageUrl={"./Next.png"}/>
            <Card title={"Fundamentos do TailwindCSS"} duration={"9h"} imageUrl={"./TailwindCSS.png"}/>
            <Card title={"Fundamentos do Vue.js"} duration={"9h"} imageUrl='https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Vue.js_Logo_2.svg/2367px-Vue.js_Logo_2.svg.png' />

          </div>
        </div>
          <div>
            <Info />
          </div>
      </main>
      <Footer />
    </div>
  </StrictMode>,
)
