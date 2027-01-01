/// <reference types="vite/client" />
import { useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { i18nReady } from './i18n'
import { Landing } from './landing/Landing'
import { Publications } from './landing/Publications'
import { BrowserRouter, Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { PublicationDetail } from './publications/PublicationDetail'
import { PublicationList } from './publications/PublicationList'
import { EditorialList, Login } from './editor/EditorScreens'
import './publications/publication-badges.css'

function RouteScroll() {
  const { hash, pathname } = useLocation()
  const navigation = useNavigationType()
  useLayoutEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    else if (navigation !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' })
  }, [hash, navigation, pathname])
  return null
}

const root = document.getElementById('root')
if (!root) throw new Error('Missing application root')
const app = createRoot(root)
const landing = <Landing publications={<Publications />} />
void i18nReady.then(() => app.render(<BrowserRouter><RouteScroll /><Routes>
  <Route path="/" element={landing} />
  <Route path="/index.html" element={landing} />
  <Route path="/publicaciones" element={<PublicationList />} />
  <Route path="/publicaciones/:id" element={<PublicationDetail />} />
  <Route path="/login" element={<Login />} />
  <Route path="/editor/publicaciones" element={<EditorialList />} />
</Routes></BrowserRouter>))
