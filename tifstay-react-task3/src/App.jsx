import React, { useState } from 'react'
import Cart from './components/Cart/Cart'
import PlanList from './components/PlanList/PlanList'





const App = () => {
  const [selectedPlanType, setSelectedPlanType] = useState("daily")
  const [cartItems, setCartItems] = useState([])
  return (
    <div className='container'>
      <div className='left'>
      <PlanList 
      selectedPlanType={selectedPlanType}
      setSelectedPlanType={setSelectedPlanType} 

      cartItems={cartItems}
      setCartItems={setCartItems}
      />
      </div>
      <div className='right'>
    <Cart cartItems={cartItems} 
    setCartItems={setCartItems}/>
    </div>

    </div>
  )
}

export default App