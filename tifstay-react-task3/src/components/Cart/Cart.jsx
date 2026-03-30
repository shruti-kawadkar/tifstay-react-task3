import React, { useState } from 'react'
import styles from './Cart.module.css'

const Cart = ({cartItems, setCartItems}) => {
 const [isSubscribed, setIsSubscribed] = useState(false)
  function increaseQty(id){
   setCartItems(prev=>prev.map(item=>item.planId===id?{...item, quantity:item.quantity+1}:item))
  }
  function decreaseQty(id){
      setCartItems(prev=>prev.map(item=>item.planId===id?{...item, quantity:item.quantity-1}:item).filter(item=>item.quantity>0))
  }
  function removeItem(id){
    setCartItems(prev=>prev.filter(item=>item.planId!==id))
  }
const totalDays=cartItems.reduce((sum,item)=>{
    return sum+item.quantity;
  },0);
  const baseCost=cartItems.reduce((sum,item)=>{
    return sum+item.pricePerDay*item.quantity;
  },0);

  const gst=baseCost*0.05;

  const grandTotal=baseCost+gst;
  

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Cart</h2>
      {
        cartItems.length===0?(
          <p style={{color:'white'}}>Cart is Empty</p>
      
        ):(
          cartItems.map(item=>(
            <div key={item.planId} className={styles.item}>
              <h4>{item.provider}</h4>
              <p>{item.planName}</p>
              <p>Rs{item.pricePerDay}/day</p>
           <button className={styles.qtyBtn} onClick={()=>decreaseQty(item.planId)}>-</button>
           <span>{item.quantity}</span>
           <button className={styles.qtyBtn} onClick={()=>increaseQty(item.planId)}>-</button>
           <br/> <br/>
            <button className={styles.removeBtn} onClick={()=>removeItem(item.planId)}>Remove</button>
            </div>
          ))
        )
      }
      <br/><div className={styles.summary}>
      <h3>Summary</h3>
      <p>Total Days: {totalDays}</p>
       <p>BaseCost: Rs{baseCost}</p>
       <p>GST (5%): Rs{gst.toFixed(2)}</p>
       <h3>Grand Total: Rs{grandTotal.toFixed(2)}</h3>
       <button disabled={cartItems.length===0} onClick={()=>setIsSubscribed(true)}>Subscribe Now</button>
       {
        isSubscribed && <p className={styles.success}>Subscription Confirmed</p>
       }
       </div>
    </div>
  )
}

export default Cart