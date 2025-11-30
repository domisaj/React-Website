import { MyNavBar } from './Nav'
import { MyHeader } from './Header'
import { MyTestimonials } from './Testimonials'
import { MyCallToAction } from './CallToAction'
import { MyGrid } from './Grid'
import { MyFeatures } from './Features'
import { Dashboard } from './ParentCharts'

const App = () => {
  return (
    <div>

      <div>
        <MyNavBar />
      </div>

      <div>
        <MyHeader />
      </div>

      <div>
        <MyFeatures />
      </div>

      <div>
        <MyTestimonials />
      </div>

      <div>
        <MyCallToAction />
      </div>

      <div>
        <MyGrid />
      </div>

      <div>
        <Dashboard />
      </div>

    </div>
  )
}

export default App
