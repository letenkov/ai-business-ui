import './atlas.css'
import { createRoot } from 'react-dom/client'
import { PackageSmoke } from './fixture'

createRoot(document.getElementById('root')!).render(<PackageSmoke initial="emerald" external="atlas" />)
