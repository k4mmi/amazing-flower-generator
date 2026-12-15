import { useRef, useState, useEffect } from "react";
import { Helmet } from 'react-helmet-async';
import { DarkIcon, LightIcon } from "../Icons";
import { animate } from 'animejs';

import "./ThemeSwitch.scss";

export default function ThemeSwitch() {

   const defaultTheme = "dark";

   const button: any = useRef(null);
   const [theme, setTheme] = useState(defaultTheme);
   const themeRef: any = useRef(defaultTheme);
   const darkIconBox: any = useRef(defaultTheme);
   const lightIconBox: any = useRef(defaultTheme);
   const rotate: any = useRef(0);

   useEffect(() => {

      (() => {

         const storage = localStorage.getItem("theme");

         // Load back last theme
         if (storage === "dark" || storage === "light") {

            setNewTheme(String(storage));

            // Choose theme for new users: https://stackoverflow.com/a/57795495
         } else {
            console.log(2)
            const darkModeMql = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
            if (darkModeMql && darkModeMql.matches) {
               setNewTheme("dark");
            } else {
               setNewTheme("light");
            }
         }

      })();

      function clickFunction() {
         let newTheme: string;

         if (themeRef.current === "dark") {
            newTheme = "light";
         } else {
            newTheme = "dark";
         }
         
         rotate.current += 360;
         
         animate(button.current, {
            rotate: rotate.current,
            duration: 400,
            ease: "inOut"
         });

         setTimeout(()=>{
            setNewTheme(newTheme);
         }, 100)
      }
      button.current.addEventListener("click", clickFunction);

      function setNewTheme(newTheme: string) {

         setTheme(newTheme);
         themeRef.current = newTheme;
         localStorage.setItem("theme", newTheme);


         if (newTheme === "dark") {
            darkIconBox.current.style.display = "flex";
            lightIconBox.current.style.display = "none";
         } else {
            darkIconBox.current.style.display = "none";
            lightIconBox.current.style.display = "flex";
         }
      }

   }, [])

   return (
      <>
         <Helmet>
            <html data-theme={theme} />
         </Helmet>
         <button className="themeSwitch" ref={button}>
            <div className="themeSwitch__iconBox" ref={lightIconBox}>
               <LightIcon className="themeSwitch__icon" size={24} />
            </div>
            <div className="themeSwitch__iconBox" ref={darkIconBox}>
               <DarkIcon className="themeSwitch__icon" size={24} />
            </div>
         </button>
      </>
   );
}