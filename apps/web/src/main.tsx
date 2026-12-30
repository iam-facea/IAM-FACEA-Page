/// <reference types="vite/client" />
import { createRoot } from 'react-dom/client'
import { i18nReady } from './i18n'
import { Landing } from './landing/Landing'
import { Publications } from './landing/Publications'
const root = document.getElementById('root')
if (!root) throw new Error('Missing application root')
const app = createRoot(root)
void i18nReady.then(() => app.render(<Landing publications={<Publications />} />))
