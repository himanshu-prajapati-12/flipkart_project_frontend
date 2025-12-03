import React from "react";

function Footer() {
  return (
    <>   
    <div className="bg-black">
     <div className="flex justify-around items-start bg-black p-8 text-gray-700">
      
      {/* Column 1 */}
      <div className="space-y-1">
        <p className="font-bold text-gray-500 text-[10px]">ABOUT</p>
        <span className="text-[8px] font-bold text-white space-y-0.5 whitespace-nowrap">
        <p>Contact us</p>
        <p>About us</p>
        <p>Careers</p>
        <p>Flipkart Stories</p>
        <p>Press</p>
        <p>Corporate Information</p>
        </span>
      </div>

      {/* Column 2 */}
      <div className="space-y-1">
        <p className="font-bold text-gray-500 text-[10px]">GROUP COMPANIES</p>
        <span className="text-[8px] font-bold text-white space-y-0.5 whitespace-nowrap">
        <p>Myntra</p>
        <p>Cleartrip</p>
        <p>Shopsy</p>
        </span>
      </div>

      {/* Column 3 */}
      <div className="space-y-1">
        <p className="font-bold text-gray-500 text-[10px]">HELP</p>
               <span className="text-[8px] font-bold text-white space-y-0.5 whitespace-nowrap">
        <p>Payments</p>
        <p>Shipping</p>
        <p>Cancellation & Return</p>
        <p>FAQ</p>
        </span>
      </div>

      {/* Column 4 */}
      <div className="space-y-1">
        <p className="font-bold text-gray-500 text-[10px]">CONSUMER POLICY</p>
              <span className="text-[8px] font-bold text-white space-y-0.5 whitespace-nowrap">


        <p>Cancellation & Return</p>
        <p>Terms Of Use</p>
        <p>Security</p>
        <p>Privacy</p>
        <p>Sitemap</p>
        <p>Grievance Redressal</p>
        <p>ERP Compliance</p>
        </span>
      </div>

      {/* Vertical Line */}
      <div className="w-px h-40 bg-gray-400 mx-5"></div>

      {/* Column 5 */}
      <div className="space-y-1">
        <p className="font-bold text-gray-500 text-[10px]">Mail Us</p>
               <span className="text-[8px] font-bold text-white space-y-0.5 whitespace-nowrap">

        <p>Flipkart Internet Private Limited,</p>
        <p>Buildings Alyssa, Begonia &</p>
        <p>Clove Embassy Tech Village,</p>
        <p>Outer Ring Road, Devarabeesanahalli Village,</p>
        <p>Bengaluru, 560103,</p>
        <p>Karnataka, India</p>
        </span>

        <p className="font-bold text-gray-500 text-[10px] pt-3">Social</p>
        <div className="flex gap-3 pt-1">
          <img
            src="https://i.pinimg.com/1200x/db/0a/17/db0a17e6d99e2c62221adce19ef323e7.jpg"
            alt="facbook"
            className="w-4 hover:scale-110 transition"
          />

          <img src="https://i.pinimg.com/1200x/15/f3/2c/15f32ced296c46a9641ad3d605647ccb.jpg" alt="twitter x"
            className="w-4 hover:scale-110 transition"/>

            <img src="https://i.pinimg.com/736x/b2/04/a7/b204a740980c4d025e792de039c87fdb.jpg" alt="youtube" className="w-4 hover:scale-110 transition"/>

              <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/InstagramLogo-43f906.svg" alt="Instagram"
            className="w-4 hover:scale-110 transition"/>
        </div>
      </div>
      {/* Column 6 */}
<div className="space-y-1">
  <p className="font-bold text-gray-500 text-[10px]">Registered Office Address:</p>
               <span className="text-[8px] font-bold text-white space-y-0.5 whitespace-nowrap">

  <p>Flipkart Internet Private Limited,</p>
  <p>Buildings Alyssa, Begonia &</p>
  <p>Clove Embassy Teach Village,</p>
  <p>Outer Ring Road,Devarabeesanahalli Village,</p>
  <p>Bengaluru,560103,</p>
  <p>Karnataka, India</p>
  <p>CIN: U1109KA2012PTC066107</p>
  <p>Telephone: <span>044-45614700</span>/ <span>044-67415800</span></p>
  </span>
</div>

    </div>
<hr className="text-gray-400"/>

<div className="flex gap-15 justify-center p-4">
    <div className="flex gap-10 text-white">
<span className="space-x-1">
  <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/sell-image-9de8ef.svg" alt="image" className="inline-block w-3"/>
  <p className="inline-block text-[10px]">Become a Seller</p>
</span>

<span className="space-x-1">
  <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/advertise-image-866c0b.svg" alt="image" className="inline-block w-3"/>
  <p className="inline-block text-[10px]">Advertise</p>
</span>

<span className="space-x-1">
  <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/gift-cards-image-d7ff24.svg" alt="image" className="inline-block w-3"/>
  <p className="inline-block text-[10px]">Gift Cards</p>
</span>

<span className="space-x-1">
  <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/help-centre-image-c4ace8.svg" alt="image" className="inline-block w-3"/>
  <p className="inline-block text-[10px]">Help Center</p>
</span>
<p className="inline-block text-[10px] pt-2">© 2007-2025 Flipcart.com</p>
    </div>
    <div className="inline-block pt-2">
      <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/payment-method-c454fb.svg" alt="image" className=" w-80"/>
    </div>
    </div>
    </div>
    </>
  );
}

export default Footer;
