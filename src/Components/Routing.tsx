import { Routes, Route } from 'react-router-dom';
import Colores from '../pages/Colores';
import Figuras from '../pages/Figuras';
import PageInicio from '../pages/PageInicio';

const Routing = () => {
  return (


    <Routes>     
        <Route path="/" element={<PageInicio />} />
      <Route path="/PageInicio" element={<PageInicio />} />
      <Route path="/Colores" element={<Colores />} />
      <Route path="/Figuras" element={<Figuras />} />
    </Routes>
    
  );
};

export default Routing;
