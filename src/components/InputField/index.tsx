import { useEffect, useRef } from "react";

import "./InputField.scss";

export default function InputField({ ref, name = "Name", description }: { ref: any, name: string, description?: string }) {

   const button: any = useRef(null)

   useEffect(() => {

      function newRandom() {
         ref.current.value = randomNumber();
         setTimeout(() => {
            ref.current.dispatchEvent(new Event("change")); // fake change hahahah
         }, 1)
      } button.current.addEventListener("click", newRandom)

      ref.current.addEventListener("focus", ref.current.select);
   }, []);

   const randomNumber = () => {
      return String(Math.floor(Math.random() * 1000000000000000)); // "0" * 15
   }

   return (
      <div className="inputField">
         <span className="inputField__name">{name}</span>
         <div className="inputField__wrapper">
            <input className="inputField__input" type="text" maxLength={15} defaultValue={randomNumber()} ref={ref} />
            <button className="inputField__button" ref={button}>
               Random
            </button>
         </div>
         {description && <span className="inputField__description">{description}</span>}
      </div>
   );
}