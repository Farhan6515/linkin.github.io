import React from 'react';
import Header from './components/Header';
import Body from './components/Body';
import Message from './components/Message';
import Job from './components/Job';
import { Route, Routes } from 'react-router-dom';
import Mynetwork from './Mynetwork';
import Notefication from './components/Notefication'
const App = () => {

  return (
    <div className='relative' id='f'>
      <div className='sticky top-0 z-40'>
        <Header />
      </div>

      <Routes>
        <Route path='/' element={<Body />} />
        <Route path='/message' element={<Message />} />
        <Route path='/job' element={<Job />} />
        <Route path='/mynetwork' element={<Mynetwork/>} />
        <Route path='/notifi' element={<Notefication/>} />
      </Routes>
    </div>
  );
};

export default App;
