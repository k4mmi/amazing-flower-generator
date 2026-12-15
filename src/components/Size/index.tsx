import { useEffect } from "react";

import "./Size.scss";

export default function Size({ refWidth, refHeight }: { refWidth: any, refHeight: any }) {

   useEffect(() => {
      refWidth.current.addEventListener("focus", refWidth.current.select);
      refHeight.current.addEventListener("focus", refHeight.current.select);
   }, []);

   return (
      <div className="size">
         <span className="size__name">Canvas Size</span>
         <div className="size__wrappers">
            <div className="size__wrapper">
               <span className="size__label">W</span>
               <input className="size__input" type="text" maxLength={4} defaultValue={800} ref={refWidth} />
            </div>
            <div className="size__wrapper">
               <span className="size__label">H</span>
               <input className="size__input" type="text" maxLength={4} defaultValue={600} ref={refHeight} />
            </div>
         </div>
      </div>
   );
}