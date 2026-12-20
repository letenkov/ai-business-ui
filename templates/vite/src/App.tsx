import { useState } from 'react'
import { AppShell, Brand, Button, PageHeader, Panel } from '@letenkov/ai-business-ui'
import { Records } from './screens/Records'
import { themes } from './theme/config'

const menu = [{id:'records', label:'Реестр'},{id:'about', label:'О проекте'}] as const

export function App() {
  const [page, navigate] = useState<typeof menu[number]['id']>('records')
  const [theme, setTheme] = useState(0)
  return <div className="abu-theme" data-theme={themes[theme]}>
    <AppShell brand={<Brand name="Workspace"/>} navigation={menu} activeId={page} onNavigate={navigate}>
      <PageHeader title={menu.find(item => item.id===page)!.label}
        actions={<Button onClick={() => setTheme(1-theme)}>Сменить тему</Button>}/>
      {page==='records' ? <Records/> : <Panel>Демонстрационное приложение</Panel>}
    </AppShell>
  </div>
}
