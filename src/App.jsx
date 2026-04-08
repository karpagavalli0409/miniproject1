import { useState } from 'react'
import ProductCard from './productcard';

function App() {
  const [Count, setCount]=useState(0)
  
  return (
    <>
      <div>
        <ProductCard title="Television" price={40000}
        inStock={true} />
        <ProductCard title="Laptop" price={50000}
        inStock={false} />
      </div>
    </>
  );
}

export default App;
