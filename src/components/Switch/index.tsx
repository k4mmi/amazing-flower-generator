import { useEffect, useRef, useState } from "react";
import { animate } from 'animejs';
import "./Switch.scss";

export default function Switch({ defaultValue = false, ref, name = "Name" }: { defaultValue?: boolean, ref: any, name?: string }) {

   const handleRef: any = useRef(null);

   const [valueAttribute, setValueAttribute] = useState(defaultValue);
   const [handleVariant, setHandleVariant] = useState(defaultValue);

   const value: any = useRef(defaultValue);

   useEffect(() => {

      function switchFunction() {

         if (value.current === false) {
            animate(handleRef.current, {
               x: ["0%", "100%"],
               scale: ["1, 1", "1.2, .9", "1, 1"],
               duration: 200,
               ease: "inOut"
            });
            value.current = true;
            setHandleVariant(value.current);
            setValueAttribute(value.current);
         } else {
            animate(handleRef.current, {
               x: ["100%", "0%"],
               scale: ["1, 1", "1.2, .9", "1, 1"],
               duration: 200,
               ease: "inOut"
            });
            value.current = false;
            setHandleVariant(value.current);
            setValueAttribute(value.current);
         }

      } ref.current.addEventListener("click", switchFunction)

   }, [])

   return (
      <div className="switch">
         <span className="switch__name">
            {name}
         </span>
         <button className="switch__switch" ref={ref} value={String(valueAttribute)}>
            <div className={`switch__handle switch__handle--${handleVariant}`} ref={handleRef} style={{ transform: `translateX(${defaultValue ? "100%" : "0%"})` }}></div>
         </button>
      </div>
   );
}