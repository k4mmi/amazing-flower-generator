import ColorPicker from '@rc-component/color-picker';
import { useEffect, useRef, useState } from "react";

import "./Color.scss";

export default function Color({ name = "name", defaultValue = "ff0000", ref }: { name?: string, defaultValue?: any, ref?: any }) {

   const [active, setActive] = useState(false);
   const [color, setColor] = useState(defaultValue);

   const colorButton: any = useRef(null);
   const closeButton: any = useRef(null);
   const closeButton2: any = useRef(null);
   const colorPickerRef: any = useRef(null);
   const wrapperRef: any = useRef(null);

   const listOpened = useRef(false);
   const mouseLeft = useRef(false);
   const safeColor = useRef(defaultValue);

   useEffect(() => {

      function applyTextFieldColor() {
         setColor(ref.current.value);
      }
      ref.current.addEventListener("change", applyTextFieldColor);

      function openList() {
         if (listOpened.current === false) {
            colorPickerRef.current.style.display = "flex";
            listOpened.current = true;
            setActive(ref.current.value);
         }
      } colorButton.current.addEventListener("click", openList);

      function closeList() {
         if (listOpened.current === true) {
            colorPickerRef.current.style.display = "none";
            listOpened.current = false;
            setActive(listOpened.current);
            if (colorValidator(ref.current.value)) {
               setTimeout(() => {
                  safeColor.current = ref.current.value
                  ref.current.dispatchEvent(new Event("change")); // Changed? maybe...
               }, 0)
            } else {
               ref.current.value = safeColor.current; // Not valid hex code? fuck you >:(
            }
         } else {
            if (colorValidator(ref.current.value)) {
                  safeColor.current = ref.current.value
            } else {
               ref.current.value = safeColor.current; // Not valid hex code? fuck you
            }
         }
      }
      closeButton.current.addEventListener("click", closeList);
      closeButton2.current.addEventListener("click", closeList);
      ref.current.addEventListener("change", closeList);

      function mouseLeave() {
         // Disable closeListInactivity function
         mouseLeft.current = true;
      }
      colorPickerRef.current.addEventListener("mouseleave", mouseLeave);
      colorButton.current.addEventListener("mouseleave", mouseLeave);

      function mouseEnter() {
         // Enable closeListInactivity function
         mouseLeft.current = false;
      }
      colorPickerRef.current.addEventListener("mouseenter", mouseEnter);
      colorButton.current.addEventListener("mouseenter", mouseEnter);

      function closeListInactivity() {
         if (mouseLeft.current) closeList();
         mouseLeft.current = false;
      }
      window.addEventListener("click", closeListInactivity);
      window.addEventListener("scroll", closeListInactivity);

      function colorValidator(x: string) {
         return /^([0-9A-F]{3}){1,2}$/i.test(x);
      }

      ref.current.addEventListener("focus", ref.current.select);

   }, [])

   return (
      <div className="color">
         <span className="color__name">{name}</span>
         <div className="color__wrapper" ref={wrapperRef}>
            <div className={`color__inputWrapper${active ? " color__inputWrapper--active" : " color__inputWrapper--inactive"}`}>
               <span className="color__hash">#</span>
               <input className="color__input" type="text" maxLength={6} ref={ref} defaultValue={defaultValue} />
               <div className="color__colorBox" ref={colorButton}>
                  <div className="color__color" style={{ background: `#${color}` }}></div>
               </div>
            </div>
            <div className="color__colorPicker" ref={colorPickerRef}>
               <div className="color__colorPickerBar">
                  <span className="color__pickerName">{name}</span>
                  <button className="color__pickerClose" ref={closeButton}>Done</button>
               </div>
               <ColorPicker
                  value={`#${color}`}
                  disabledAlpha
                  onChange={(color) => {
                     ref.current.value = color.toHexString().slice(1);
                     setColor(color.toHexString().slice(1))
                  }} />
               <div className="color__colorPickerFooter">
                  <button className="color__pickerClose color__pickerClose--bottom" ref={closeButton2}>Done</button>
               </div>
            </div>
         </div>
      </div>
   );
}