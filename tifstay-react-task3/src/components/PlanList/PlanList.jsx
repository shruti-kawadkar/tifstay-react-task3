import React from 'react'
import styles from './PlanList.module.css'

const PlanList = ({selectedPlanType, setSelectedPlanType, cartItems, setCartItems}) => {
  const plans=[
    {
      id:1,
      provider:"Shree Annapurna",
      name:"Veg Thali",
      pricing:{
        daily:70,
        weekly:65,
        monthly:60
      }

    },
    {
      id:2,
      provider:"Pandey Ji's Tiffin",
      name:"Full Meals",
      pricing:{
        daily:80,
        weekly:72,
        monthly:65
      }

    },
    {
      id:3,
      provider:"Quick Bites",
      name:"Light Meals",
      pricing:{
        daily:55,
        weekly:50,
        monthly:45
      }

    }

  ];
  function addtocart(plan)
  {
    setCartItems(prev=>{
      const exists=prev.find(item=>item.planid===plan.id);
      if(exists) return prev;
      return[
        ...prev,
        {
          planId:plan.id,
          planName:plan.name,
          provider:plan.provider,
          pricePerDay:plan.pricing[selectedPlanType],
          planType:selectedPlanType,
          quantity:1
        }
      ]
    })
  }
  
  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Plans ({selectedPlanType})</h2>
      <div className={styles.filterButtons}>
      <button onClick={()=>setSelectedPlanType("daily")}>Daily</button>
       <button onClick={()=>setSelectedPlanType("weekly")}>Weekly</button>
        <button onClick={()=>setSelectedPlanType("monthly")}>Monthly</button>
    </div>
    {plans.map(plan=>{const isAdded=cartItems.find(item => item.planId===plan.id);
    return(
      <div key={plan.id} className={styles.card}>
<h3>{plan.provider}</h3>
<p>{plan.name}</p>
<p>{plan.pricing[selectedPlanType]}/day</p>

<button onClick={()=>addtocart(plan)}>{isAdded?"Added":"Add to Cart"}</button>
      </div>
    );
})}
    </div>
  )
}

export default PlanList