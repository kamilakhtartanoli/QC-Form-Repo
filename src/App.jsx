import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Dashboardlayout from './layout/Dashboartdlayout'
import Qcform from './pages/Qcform'
import MasterData from './forms/MasterData'
import ParameterMapping from './forms/ParameterMapping'
import QCreceipt from './forms/QCreceipt'

const App = () => {
  return<>
  <Routes>
    <Route path='/'  element={<Dashboardlayout />}>
    <Route path='/qcform' element={<Qcform />}/>
    <Route path='/masterdata' element={<MasterData />} />
    <Route path='/parametermapping' element={<ParameterMapping />}/>
    <Route path='/qcreceipt' element={<QCreceipt />} />
    <Route />
    </Route>
  </Routes>
  </>
}

export default App