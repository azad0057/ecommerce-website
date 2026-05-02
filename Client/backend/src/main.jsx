import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'react-responsive-pagination/themes/classic-light-dark.css';



import Login from './Pages/Login'
import Dashboard from './Pages/Dashboard'
import Users from './Pages/Users'
import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './Common/Layout'
import ViewUsers from './Pages/ViewUsers'
import AddColor from './Pages/AddColou'

import ViewColour from "./Pages/ViewColour";
import ContactEnquiry from './Pages/ContactEnquiry'
import Newsletters from './Pages/Newsletters'
import Addmaterial from './pages/AddMaterial'

import ViewMaterial from "./Pages/ViewMaterial";

// Why Choose Us
import AddWhyChooseUs from "./Pages/AddWhyChooseUs";
import ViewWhyChooseUs from "./Pages/ViewWhyChooseUs";

// Category Management
import AddParentCategorys from "./Pages/AddParentCategorys";
import ViewParentCategorys from "./Pages/ViewParentCategorys";
import AddSubCategorys from "./Pages/AddSubCategorys";
import ViewSubCategorys from "./Pages/ViewSubCategorys";
import AddSubSubCategorys from "./Pages/AddSubSubCategorys";
import ViewSubSubCategorys from "./Pages/ViewSubSubCategorys";

// Product Management
import AddProduct from "./Pages/AddProduct";
import ViewProduct from "./Pages/ViewProduct";

// Orders
import Orders from "./Pages/Order";

// Sliders
import AddSliders from "./Pages/AddSliders";
import ViewSliders from "./Pages/ViewSliders";

// Country
import AddCountry from "./Pages/AddCountry";
import ViewCountry from "./Pages/ViewCountry";

// Testimonials
import AddTestimonials from "./Pages/AddTestimonials";
import ViewTestimonials from "./Pages/ViewTestimonials";

// FAQ
import AddFaq from "./Pages/AddFaq";
import ViewFaq from "./Pages/ViewFaq";
import Order from './Pages/Order'
import AdminProfile from './Pages/Profile';
import CompanyProfile from './Pages/CompanyProfile';
import MainContext from './context/MainContext';
import EditContact from './Pages/EditEnquiry';
import EditNewsletter from './Pages/EditNewsletter';



createRoot(document.getElementById('root')).render(
  <MainContext>
  <BrowserRouter>
  <Routes>
      <Route element={<Layout/>}>
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/user' element={<Users />} />
          <Route path='/viewuser' element={<ViewUsers />} />
          <Route path='/contactenquiry' element={<ContactEnquiry />} />
          <Route path="/editcontact/:id" element={<EditContact />} />

           

          <Route path='/addcolor' element={<AddColor />} />
          <Route path='/editcolor/:id?' element={<AddColor />} />

           <Route path='/profile' element={<AdminProfile/>} />
           <Route path='/companyprofile' element={<CompanyProfile/>} />

          <Route path= 'viewcolor' element={<ViewColour/> }/>
          <Route path='/newsletters' element={<Newsletters />} />
             <Route path="/editnewsletter/:id" element={<EditNewsletter />} />

          <Route path='/addmaterial' element={<Addmaterial/>} />
          <Route path='/editmaterial/:id?' element={<Addmaterial/>} />


          <Route path='/viewmaterial' element={<ViewMaterial/>} />
          <Route path='/addparentcategorys' element={<AddParentCategorys/>} />
          <Route path='/editparentcategorys/:id?' element={<AddParentCategorys/>} />
          


          <Route path='/viewparentcategorys' element={<ViewParentCategorys/>} />
          <Route path='/addsubcategorys' element={<AddSubCategorys/>} />
              <Route path='/editsubcategorys/:id?' element={<AddSubCategorys/>} />


          <Route path='/addsubsubcategorys' element={<AddSubSubCategorys/>} />
          <Route path='/editsubsubcategorys/:id?' element={<AddSubSubCategorys/>} />
          <Route path='/Viewsubcategorys' element={<ViewSubCategorys/>} />
          <Route path='/viewsubsubcategorys' element={<ViewSubSubCategorys/>} />
          <Route path='/addproduct' element={<AddProduct/>} />
          <Route path='/editproduct/:id?' element={<AddProduct/>} />
          <Route path='/viewproduct' element={<ViewProduct/>} />
          <Route path='/addwhychooseus' element={<AddWhyChooseUs/>} />
           <Route path='/editwhychooseus/:id?' element={<AddWhyChooseUs/>} />
           



          <Route path='/viewwhychooseus' element={<ViewWhyChooseUs/>} />
          <Route path='/orders' element={<Orders/>} />
          <Route path='/addsliders' element={<AddSliders/>} />
           <Route path='/editsliders/:id?' element={<AddSliders/>} />
          <Route path='/viewsliders' element={<ViewSliders/>} />

          <Route path='/addcountry' element={<AddCountry/>} />
          <Route path='/editcountry/:id?' element={<AddCountry/>} />


          <Route path='/viewcountry' element={<ViewCountry/>} />
          <Route path='/addtestimonials' element={<AddTestimonials/>} />
            <Route path='/edittestimonials/:id?' element={<AddTestimonials/>}/>
          <Route path='/viewtestimonials' element={<ViewTestimonials/>} />

          <Route path='/addFaq' element={<AddFaq/>} />
          <Route path='/editfaq/:id?' element={<AddFaq/>} />

          <Route path='/viewFaq' element={<ViewFaq/>} />
      </Route>
      <Route path='/' element={<Login />} />
  </Routes>
</BrowserRouter>
  </MainContext>
)
