// import { useState } from "react";

// const faqData = [
//   {
//     id: 1,
//     question: "Enim sodales consequat adipiscing facilisis massa venenatis, non lorem lobortis?",
//     answer: "Adipiscing ac lacus vel sed sed sed tincidunt at. Laoreet consequat donec id fermentum. Metus, tortor tellus ornare mauris, convallis quis. Tristique vulputate enim, vitae sodales nisl enim est. Ut diam volutpat, enim convallis. Pulvinar posuere gravida vitae fringilla eu tellus neque est feugiat.",
//   },
//   {
//     id: 2,
//     question: "Venenatis nulla sagittis nunc, lobortis nec sollicitudin neque, dolor?",
//     answer: "Adipiscing ac lacus vel sed sed sed tincidunt at. Laoreet consequat donec id fermentum. Metus, tortor tellus ornare mauris, convallis quis.",
//   },
//   {
//     id: 3,
//     question: "Varius ultricies molestie tellus fermentum, viverra ipsum scelerisque etiam lorem?",
//     answer: "Adipiscing ac lacus vel sed sed sed tincidunt at. Laoreet consequat donec id fermentum. Metus, tortor tellus ornare mauris, convallis quis.",
//   },
//   {
//     id: 4,
//     question: "Nulla etiam vitae, at sagittis, nibh ultrices mattis feugiat faucibus?",
//     answer: "Adipiscing ac lacus vel sed sed sed tincidunt at. Laoreet consequat donec id fermentum. Metus, tortor tellus ornare mauris, convallis quis.",
//   },
//   {
//     id: 5,
//     question: "Sagittis consectetur gravida nec turpis eros, id sit et, dictum?",
//     answer: "Adipiscing ac lacus vel sed sed sed tincidunt at. Laoreet consequat donec id fermentum. Metus, tortor tellus ornare mauris, convallis quis.",
//   },
// ];

// function Faqs() {
//   const [openId, setOpenId] = useState(null);

//   const handleToggle = (id) => {
//     setOpenId(openId === id ? null : id);
//   };

//   return (
// <div className=" max-w-384 min-w-[320px] flex  justify-between mx-auto px-4 sm:px-8 lg:px-20 pt-6 pb-8 sm:pt-8 sm:pb-12 lg:pt-10 lg:pb-20  flex-col gap-6 lg:gap-10">
  
//       {/* Heading */}
//       <div className="flex justify-center">
//         <h2 className="font-extrabold text-2xl sm:text-3xl lg:text-[56px] leading-[110%] text-center text-blue-grau">
//           Answers to your questions
//         </h2>
//       </div>

//       {/* FAQ list — full width on desktop, constrained on mobile */}
//       <div className="w-full lg:w-7xl lg:mx-auto flex flex-col border-t border-faq-border">
//         {faqData.map((faq) => (
//           <div key={faq.id} className="border-b border-faq-border">

//             <button
//               onClick={() => handleToggle(faq.id)}
//               className="w-full flex justify-between items-center py-4 lg:py-6 text-left gap-3"
//             >
//               <p className="text-sm sm:text-base lg:text-[24px] font-normal text-faq-question">
//                 {faq.question}
//               </p>
//               <img
//                 src="homePage/faqs/Vector (Stroke).svg"
//                 alt="toggle arrow"
//                 className={`w-3 h-3 sm:w-4 sm:h-4 shrink-0 transition-transform duration-300 ${
//                   openId === faq.id ? "rotate-180" : "rotate-0"
//                 }`}
//               />
//             </button>

//             {openId === faq.id && (
//               <div className="pb-4 lg:pb-6">
//                 <p className="text-blue-grau text-xs sm:text-sm lg:text-base leading-[160%]">
//                   {faq.answer}
//                 </p>
//               </div>
//             )}

//           </div>
//         ))}
//       </div>

//     </div>
//   );
// }

// export default Faqs;




import { useState } from "react";

const faqData = [
  {
    id: 1,
    question:
      "Enim sodales consequat adipiscing facilisis massa venenatis, non lorem lobortis?",
    answer:
      "Adipiscing ac lacus vel sed sed sed tincidunt at. Laoreet consequat donec id fermentum. Metus, tortor tellus ornare mauris, convallis quis. Tristique vulputate enim, vitae sodales nisl enim est. Ut diam volutpat, enim convallis. Pulvinar posuere gravida vitae fringilla eu tellus neque est feugiat.",
  },
  {
    id: 2,
    question:
      "Venenatis nulla sagittis nunc, lobortis nec sollicitudin neque, dolor?",
    answer:
      "Adipiscing ac lacus vel sed sed sed tincidunt at. Laoreet consequat donec id fermentum. Metus, tortor tellus ornare mauris, convallis quis.",
  },
  {
    id: 3,
    question:
      "Varius ultricies molestie tellus fermentum, viverra ipsum scelerisque etiam lorem?",
    answer:
      "Adipiscing ac lacus vel sed sed sed tincidunt at. Laoreet consequat donec id fermentum. Metus, tortor tellus ornare mauris, convallis quis.",
  },
  {
    id: 4,
    question:
      "Nulla etiam vitae, at sagittis, nibh ultrices mattis feugiat faucibus?",
    answer:
      "Adipiscing ac lacus vel sed sed sed tincidunt at. Laoreet consequat donec id fermentum. Metus, tortor tellus ornare mauris, convallis quis.",
  },
  {
    id: 5,
    question:
      "Sagittis consectetur gravida nec turpis eros, id sit et, dictum?",
    answer:
      "Adipiscing ac lacus vel sed sed sed tincidunt at. Laoreet consequat donec id fermentum. Metus, tortor tellus ornare mauris, convallis quis.",
  },
];

export default function Faqs() {
  const [openId, setOpenId] = useState(null);

  const handleToggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="w-full border-b border-border">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 lg:py-20">

        {/* Heading */}
        <div className="mb-12">
          <h2 className="text-center text-3xl md:text-4xl lg:text-[56px] font-extrabold leading-tight text-blue-grau">
            Answers to your questions
          </h2>
        </div>

        {/* FAQ */}
        <div className="w-full border-t border-faq-border">

          {faqData.map((faq) => (
            <div
              key={faq.id}
              className="border-b border-faq-border"
            >
              <button
                onClick={() => handleToggle(faq.id)}
                className="w-full flex items-center justify-between gap-4 py-5 lg:py-7 text-left"
              >
                <p className="flex-1 text-base md:text-lg lg:text-2xl text-faq-question">
                  {faq.question}
                </p>

                <img
                  src="homePage/faqs/Vector (Stroke).svg"
                  alt="toggle"
                  className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                    openId === faq.id ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openId === faq.id && (
                <div className="pb-6">
                  <p className="text-sm md:text-base leading-7 text-blue-grau">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}