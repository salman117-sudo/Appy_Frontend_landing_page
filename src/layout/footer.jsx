// // const footerData = [
// //   {
// //     title: "Categories",
// //     links: ["User Interface", "User Experience", "Digital Media", "Lifestyle", "Programming", "Animation"],
// //   },
// //   {
// //     title: "Product",
// //     links: ["Pricing", "Overview", "Browse", "Accessibility", "Five", "Changelog"],
// //   },
// //   {
// //     title: "Solutions",
// //     links: ["Brainstorming", "Ideation", "Wireframing", "Research", "Design", "Concept"],
// //   },
// //   {
// //     title: "Resources",
// //     links: ["Help Center", "Blog", "Tutorials", "FAQs", "Community", "Events"],
// //   },
// //   {
// //     title: "Support",
// //     links: ["Contact Us", "Developers", "Documentation", "Integrations", "Reports", "Webinar"],
// //   },
// //   {
// //     title: "Company",
// //     links: ["About", "Press", "Events", "Careers", "Customers", "Partners"],
// //   },
// // ];

// // function Footer() {
// //   return (
// //     <footer className=" max-w-360 flex  justify-between mx-auto bg-white border-t border-border">

// //       {/* Top: link columns */}
// //       <div className="px-6 md:px-12 lg:px-20 py-12 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-8">
// //         {footerData.map((col) => (
// //           <div key={col.title} className="flex flex-col gap-4 items-center sm:items-start">
// //             <h3 className="font-semibold text-[15px] text-black">{col.title}</h3>
// //             {col.links.map((link) => (
// //               <p key={link} className="text-[14px] text-gray-500 hover:text-brand cursor-pointer transition-colors duration-150 text-center sm:text-left">
// //                 {link}
// //               </p>
// //             ))}
// //           </div>
// //         ))}
// //       </div>

// //       {/* Divider */}
// //       <div className="border-t border-border mx-6 md:mx-12 lg:mx-20" />

// //       {/* Bottom: logo + copyright + social icons */}
// //       <div className="px-6 md:px-12 lg:px-20 py-6 flex flex-col items-center sm:flex-row sm:justify-between gap-3">

// //         <h5 className="font-bold text-[24px] text-brand">Appy</h5>

// //         <p className="text-[14px] text-gray-500">@ 2023 All rights reserved.</p>

// //         <div className="flex items-center gap-4">
// //           <img src="homePage/footer/youtube.svg" alt="youtube" className="w-5 h-5 cursor-pointer" />
// //           <img src="homePage/footer/Vector.svg" alt="facebook" className="w-5 h-5 cursor-pointer" />
// //           <img src="homePage/footer/Twitter.svg" alt="twitter" className="w-5 h-5 cursor-pointer" />
// //           <img src="homePage/footer/instagram.svg" alt="instagram" className="w-5 h-5 cursor-pointer" />
// //           <img src="homePage/footer/link.svg" alt="linkedin" className="w-5 h-5 cursor-pointer" />
// //         </div>

// //       </div>

// //     </footer>
// //   );
// // }

// // export default Footer;

// const footerData = [
//   { title: "Categories", links: ["User Interface", "User Experience", "Digital Media", "Lifestyle", "Programming", "Animation"] },
//   { title: "Product", links: ["Pricing", "Overview", "Browse", "Accessibility", "Five", "Changelog"] },
//   { title: "Solutions", links: ["Brainstorming", "Ideation", "Wireframing", "Research", "Design", "Concept"] },
//   { title: "Resources", links: ["Help Center", "Blog", "Tutorials", "FAQs", "Community", "Events"] },
//   { title: "Support", links: ["Contact Us", "Developers", "Documentation", "Integrations", "Reports", "Webinar"] },
//   { title: "Company", links: ["About", "Press", "Events", "Careers", "Customers", "Partners"] },
// ];

// function Footer() {
//   return (
//     <footer className="max-w-360 min-w-75 mx-auto bg-white border-t border-border">

//       {/* Top: link columns */}
//       {/* <div className="px-16 md:px-12 lg:px-20 py-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-8"> */}
//         <div className="px-6 py-12 grid grid-cols-1 min-[430px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-8">
//         {footerData.map((col) => (
//           <div key={col.title} className="flex flex-col gap-3 items-start">
//             <h3 className="font-semibold text-[15px] text-black">{col.title}</h3>
//             {col.links.map((link) => (
//               <p key={link} className="text-[14px] text-gray-500 hover:text-brand cursor-pointer transition-colors duration-150">
//                 {link}
//               </p>
//             ))}
//           </div>
//         ))}
//       </div>

//       {/* Divider */}
//       <div className="border-t border-border mx-6 md:mx-12 lg:mx-20" />

//       {/* Bottom: logo + copyright + social icons */}
//       <div className="px-6 md:px-12 lg:px-20 py-6 flex flex-col items-center sm:flex-row sm:justify-between gap-3">
//         <h5 className="font-bold text-[24px] text-brand">Appy</h5>
//         <p className="text-[14px] text-gray-500">@ 2023 All rights reserved.</p>
//         <div className="flex items-center gap-4">
//           <img src="homePage/footer/youtube.svg" alt="youtube" className="w-5 h-5 cursor-pointer" />
//           <img src="homePage/footer/Vector.svg" alt="facebook" className="w-5 h-5 cursor-pointer" />
//           <img src="homePage/footer/Twitter.svg" alt="twitter" className="w-5 h-5 cursor-pointer" />
//           <img src="homePage/footer/instagram.svg" alt="instagram" className="w-5 h-5 cursor-pointer" />
//           <img src="homePage/footer/link.svg" alt="linkedin" className="w-5 h-5 cursor-pointer" />
//         </div>
//       </div>

//     </footer>
//   );
// }

// export default Footer;


const footerData = [
  {
    title: "Categories",
    links: [
      "User Interface",
      "User Experience",
      "Digital Media",
      "Lifestyle",
      "Programming",
      "Animation",
    ],
  },
  {
    title: "Product",
    links: [
      "Pricing",
      "Overview",
      "Browse",
      "Accessibility",
      "Five",
      "Changelog",
    ],
  },
  {
    title: "Solutions",
    links: [
      "Brainstorming",
      "Ideation",
      "Wireframing",
      "Research",
      "Design",
      "Concept",
    ],
  },
  {
    title: "Resources",
    links: [
      "Help Center",
      "Blog",
      "Tutorials",
      "FAQs",
      "Community",
      "Events",
    ],
  },
  {
    title: "Support",
    links: [
      "Contact Us",
      "Developers",
      "Documentation",
      "Integrations",
      "Reports",
      "Webinar",
    ],
  },
  {
    title: "Company",
    links: [
      "About",
      "Press",
      "Events",
      "Careers",
      "Customers",
      "Partners",
    ],
  },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-border bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Top */}
        <div className="px-6 md:px-10 lg:px-16 py-12 grid grid-cols-1 min-[430px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-10 gap-x-8">

          {footerData.map((col) => (
            <div
              key={col.title}
              className="flex flex-col gap-3 items-center min-[430px]:items-start"
            >
              <h3 className="font-semibold text-[15px] text-black text-center min-[430px]:text-left">
                {col.title}
              </h3>

              {col.links.map((link) => (
                <p
                  key={link}
                  className="text-[14px] text-gray-500 hover:text-brand cursor-pointer transition-colors text-center min-[430px]:text-left"
                >
                  {link}
                </p>
              ))}
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-border mx-6 md:mx-10 lg:mx-16"></div>

        {/* Bottom */}
        <div className="px-6 md:px-10 lg:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-6">

          <h5 className="font-bold text-2xl text-brand">
            Appy
          </h5>

          <p className="text-sm text-gray-500 text-center">
            © 2023 All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <img
              src="homePage/footer/youtube.svg"
              alt="YouTube"
              className="w-5 h-5 cursor-pointer"
            />
            <img
              src="homePage/footer/Vector.svg"
              alt="Facebook"
              className="w-5 h-5 cursor-pointer"
            />
            <img
              src="homePage/footer/Twitter.svg"
              alt="Twitter"
              className="w-5 h-5 cursor-pointer"
            />
            <img
              src="homePage/footer/instagram.svg"
              alt="Instagram"
              className="w-5 h-5 cursor-pointer"
            />
            <img
              src="homePage/footer/link.svg"
              alt="LinkedIn"
              className="w-5 h-5 cursor-pointer"
            />
          </div>

        </div>

      </div>
    </footer>
  );
}