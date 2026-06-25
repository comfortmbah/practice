
import About from "./pages/About"

import Home from "./pages/Home"
import Products from "./pages/Products"
import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider, Router } from "react-router-dom"
import RootLayout from "./Layout/RootLayout"
import ContactLayout from "./Layout/ContactLayout"
import ContactInfo from "./components/ContactInfo"
import ContactForm from "./components/ContactForm"
import NotFound from "./components/NotFound"
import JobsLayout from "./Layout/JobsLayout"
import Jobs, { jobsLoader } from "./pages/Jobs"
import JobsDetails, { jobsDetailsLoader } from "./components/JobsDetails"
import Error from "./components/Error"



const App = () => {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path='products' element={<Products />} />
        <Route path='about' element={<About />} />
        <Route path='contacts' element={<ContactLayout />}>
          <Route path="info" element={<ContactInfo />} />
          <Route path="form" element={<ContactForm />} />
        </Route> 
        <Route path="jobs" element={<JobsLayout />} errorElement={<Error />}>
          <Route index element={<Jobs />} loader={jobsLoader}/>
          <Route path=":id" element={<JobsDetails />} loader={jobsDetailsLoader}/>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    )
  )
  return (
    <RouterProvider router={router}/>
  )
}

export default App   



