
import { ErrorBoundary } from 'react-error-boundary'
import ProductsPage from './pages/ProductsPage'
import OfflineBanner from './components/OfflineBanner'
import WidgetFallback from './components/WidgetFallback'

function App() {
  return (
    <ErrorBoundary
      FallbackComponent={WidgetFallback}
      onError={(error) => console.error(error)}
    >
      <>
        <OfflineBanner />
        <ProductsPage />
      </>
    </ErrorBoundary>
  )
}

export default App
