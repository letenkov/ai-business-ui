import { createRoot } from 'react-dom/client'
import { PackageSmoke } from './fixture'

createRoot(document.getElementById('root')!).render(<PackageSmoke initial="decision-indigo" />)
