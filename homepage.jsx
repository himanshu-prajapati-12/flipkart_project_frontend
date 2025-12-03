import React from 'react'
import Product from './product/product'
import BannerSlider from './auto-image-scrolle/images-scrolle'
import Mobiles from './mobiles/mobiles'
import Deals from './diwali-deals/diwali-deals'
import House from './Home essentials/house'
import Offer from './divali deals2/offer'
import Best from './best deals/best-deals'
function homepage() {
  return (
    <div>
<Product/>
<BannerSlider/>
<Mobiles/>
<Deals/>
<House/>
<Offer/>
<Best/>
    </div>
  )
}

export default homepage
