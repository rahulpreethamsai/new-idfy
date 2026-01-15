import React from 'react'
import AboutUsAwardsLayout from './awards/page'
import AboutUsCustomerLayout from './customer/page'
import AboutUsPerspectiveLayout from './perspective/page'
import FooterLayout from './footer/page'

function AboutUsFooterLayout() {
  return (
    <div>
        <AboutUsCustomerLayout/>
        <AboutUsAwardsLayout/>
        <AboutUsPerspectiveLayout/>
        <FooterLayout/>
    </div>
  )
}

export default AboutUsFooterLayout