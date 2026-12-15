import { useEffect, useRef, useState } from "react";

import "./Select.scss";

export default function Select({ options, name = "name", ref }: { options: any, name: string, ref: any }) {

   const [selected, setSelected] = useState(options[0][1]);
   const [selectedValue, setSelectedValue] = useState(options[0][0]);
   const [active, setActive] = useState(false);

   const listRef: any = useRef(null);
   const wrapperRef: any = useRef(null);
   const selectedRef: any = useRef(null);

   const listOpened = useRef(false);
   const mouseLeft = useRef(false);

   useEffect(() => {
      function openList() {
         if (listOpened.current === false) {
            listRef.current.style.display = "flex";
            listOpened.current = true;
            setActive(listOpened.current);
         }
      } selectedRef.current.addEventListener("click", openList);

      function closeList() {
         if (listOpened.current === true) {
            listRef.current.style.display = "none";
            listOpened.current = false;
            setActive(listOpened.current);
         }
      } listRef.current.addEventListener("click", closeList);

      function mouseLeave() {
         // Disable closeListInactivity function
         mouseLeft.current = true;
      } wrapperRef.current.addEventListener("mouseleave", mouseLeave);

      function mouseEnter() {
         // Enable closeListInactivity function
         mouseLeft.current = false;
      } wrapperRef.current.addEventListener("mouseenter", mouseEnter);

      function closeListInactivity() {
         if (mouseLeft.current) closeList(); // You are dead Mr. Drop-down xd
      } window.addEventListener("click", closeListInactivity);

   }, [])

   return (
      <div className="select" data-value={selectedValue} ref={ref}>
         <div className="select__name">
            {name}
         </div>
         <div className="select__wrapper" ref={wrapperRef}>
            <button className={`select__selected${active ? " select__selected--active" : " select__selected--inactive"}`} ref={selectedRef}>
               {selected}
            </button>
            <div className="select__list" ref={listRef}>
               {
                  options.map((data: any, id: any) => {
                     return (
                        <button className="select__item" key={id} onClick={
                           () => {
                              setSelected(data[1]);
                              setSelectedValue(data[0]);
                              // I know this solution sucks but this 
                              // project isn's about perfect UI components.
                              setTimeout(() => {
                                 ref.current.dispatchEvent(new Event("change"));
                              }, 0)
                              // Actually fuck "change" event listener  
                              // bc it doesn't work on all elems >:( 
                           }
                        }>
                           {data[1]}
                        </button>
                     );
                  })
               }
            </div>
         </div>
      </div>
   );
}