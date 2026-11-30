
import { useState } from 'react'
import { ErrorBoundary } from 'react-error-boundary'

import ProductsPage from './pages/ProductsPage'
import LoadMorePage from './pages/LoadMorePage'
import InfiniteScrollPage from './pages/InfiniteScrollPage'

import OfflineBanner from './components/OfflineBanner'
import WidgetFallback from './components/WidgetFallback'

function App() {
  const [activeView, setActiveView] = useState('numbered')

  const tabs = [
    { id: 'numbered', label: 'Numbered Pagination' },
    { id: 'load-more', label: 'Load More' },
    { id: 'infinite', label: 'Infinite Scroll' },
  ]

  return (
    <ErrorBoundary
      FallbackComponent={WidgetFallback}
      onError={(error) => console.error(error)}
    >
      <>
        <OfflineBanner />

        <div className="mx-auto max-w-7xl px-6 pt-8">
          <nav
            aria-label="Product browsing options"
            className="mb-8 flex flex-wrap gap-3 border-b border-gray-200 pb-4"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveView(tab.id)}
                aria-current={
                  activeView === tab.id
                    ? 'page'
                    : undefined
                }
                className={`rounded-lg px-4 py-3 text-sm font-medium transition ${activeView === tab.id
                    ? 'bg-green-700 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {activeView === 'numbered' && <ProductsPage />}

        {activeView === 'load-more' && (
          <main className="mx-auto max-w-7xl px-6 py-10">
            <LoadMorePage />
          </main>
        )}

        {activeView === 'infinite' && (
          <main className="mx-auto max-w-7xl px-6 py-10">
            <InfiniteScrollPage />
          </main>
        )}
      </>
    </ErrorBoundary>
  )
}

export default App
