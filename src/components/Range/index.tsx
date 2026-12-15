import { useEffect, useState } from "react";

import "./Range.scss";

export default function Range({ name = "Name", min, max, step = .01, ref, defaultValue }: { name?: string, min: number, max: number, step?: number, defaultValue: number, ref: any }) {

   const [value, setValue] = useState(null);

   useEffect(() => {

      function update() {

         // Webkit/Chromium progress slider
         const min = ref.current.min === '' ? 0 : +ref.current.min;
         const max = ref.current.max === '' ? 100 : +ref.current.max;
         ref.current.style.setProperty('--range-progress', (ref.current.value - min) / (max - min));


         setValue(ref.current.value);
      }
      ref.current.addEventListener('input', update);
      update();



   }, [])

   return (
      <div className="range">
         <div className="range__text">
            <div className="range__name">
               {name}
            </div>
            <div className="range__value">
               {value}
            </div>
         </div>
         <div className="range__wrapper">
            <input className="range__input" type="range" ref={ref} min={min} max={max} defaultValue={defaultValue} step={step} />
         </div>
      </div>
   );
}