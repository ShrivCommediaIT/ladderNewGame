


// import PlanHeading from '@/components/pages/payment/PlanHeading'
import PaymentHeading from '@/components/pages/payment/PaymentHeading'
import PlanHeading from '@/components/pages/payment/PlanHeading'
import SubscriptionPlan from '@/components/pages/payment/SubscriptionPlan'
import React from 'react'

const PaymentPageRouter = () => {
  return (
    <div>
        <main className='bg-gradient-to-br from-purple-300 via-pink-200 to-indigo-400 '>
         <PaymentHeading />
         <SubscriptionPlan />
        </main>
        

    </div>
  )
}

export default PaymentPageRouter