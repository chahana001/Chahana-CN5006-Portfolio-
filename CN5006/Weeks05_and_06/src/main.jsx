import React from 'react';
import {createRoot} from 'react-dom/client';
import Welcome from './MyApp';
import Product from './Product';
createRoot(document.getElementById('react')).render(<>
  <Welcome name="Chahana"/><Product productName="Laptop" price={800}/>
</>);
