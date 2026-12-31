import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { DocsPage } from './pages/DocsPage'
import { DownloadPage } from './pages/DownloadPage'
import { KnownIssuesPage } from './pages/KnownIssuesPage'
import { ProductPage } from './pages/ProductPage'
import { SupportPage } from './pages/SupportPage'
import { WikiPage } from './pages/WikiPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<ProductPage />} />
        <Route path="product" element={<Navigate to="/" replace />} />
        <Route path="docs" element={<DocsPage />} />
        <Route path="docs/:chapterId" element={<DocsPage />} />
        <Route path="wiki" element={<WikiPage />} />
        <Route path="wiki/:articleId" element={<WikiPage />} />
        <Route path="support" element={<SupportPage />} />
        <Route path="known-issues" element={<KnownIssuesPage />} />
        <Route path="dl" element={<DownloadPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
