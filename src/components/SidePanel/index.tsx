import Button from "../Button";
import { useEffect, useRef, useState } from "react";
import { saveAs } from "file-saver";
import Select from "../Select";
import Row from "../Row";
import Size from "../Size";
import Range from "../Range";
import ThemeSwitch from "../ThemeSwitch";
import InputField from "../InputField";
import Switch from "../Switch";
import Color from "../Color";

import "./SidePanel.scss";

export default function SidePanel({
   setCanvasSize,
   setNoiseDencity,
   setSeedValue,
   setScaleValue,
   setPosterizeValue,
   setDepthValue,
   setPlantCount,
   setPlantGenerationCount,
   setColorBg,
   setColorFlower1,
   setColorFlower2,
   setColorFlower3,
}: {
   setCanvasSize: any,
   setNoiseDencity: any,
   setSeedValue: any,
   setScaleValue: any,
   setPosterizeValue: any,
   setDepthValue: any,
   setPlantCount: any,
   setPlantGenerationCount: any,
   setColorBg: any,
   setColorFlower1: any,
   setColorFlower2: any,
   setColorFlower3: any,
}) {

   const exportButton: any = useRef(null);
   const selectFormat: any = useRef(null);
   const selectQuality: any = useRef(null);
   const selectQualityWrapper: any = useRef(null);
   const refSizeWidth: any = useRef(null);
   const refSizeHeight: any = useRef(null);
   const oldSize: any = useRef([800, 600]);
   const oldSeed: any = useRef(0);
   const refSeed: any = useRef(null);
   const noiseDensityRange: any = useRef(null);
   const scaleRange: any = useRef(null);
   const refPosterize: any = useRef(null);
   const refDepth: any = useRef(null);
   const refPlantCount: any = useRef(null);
   const refPlantGenerationCount: any = useRef(null);
   const refBgColor: any = useRef(null);
   const refFlower1: any = useRef(null);
   const refFlower2: any = useRef(null);
   const refFlower3: any = useRef(null);

   const seedDescriptionTextGood = "Have to be a number.";
   const seedDescriptionTextEvil = "I said a number!";
   const [seedDescription, setSeedDescription] = useState(seedDescriptionTextGood);

   useEffect(() => {

      // Block touchscreen zoom
      window.addEventListener('wheel', event => {
         if (event.ctrlKey) event.preventDefault();
      }, { passive: false })

      // Export
      function exportButtonFunction() {
         const canvas = document.getElementsByClassName("p5Canvas") as any;
         const date = new Date();
         const format = selectFormat.current;
         const quality = selectQuality.current;
         const formatValue = format.getAttribute('data-value');
         switch (true) {
            case formatValue === "jpg":
               // Export image as JPG
               canvas[0].toBlob((blob: any) => {
                  saveAs(blob, `amazing-flower-generator-${date.getTime()}`);
               }, "image/jpeg", Number(quality.getAttribute('data-value')) / 100);
               break;
            case formatValue === "png":
               canvas[0].toBlob((blob: any) => {
                  saveAs(blob, `amazing-flower-generator-${date.getTime()}`);
               }, "image/png");
               break;
         }
      } exportButton.current.addEventListener('click', exportButtonFunction);

      // Update size of canvas
      function sizeChange() {

         // Check width
         if (refSizeWidth.current.value === "") { refSizeWidth.current.value = "0"; }
         if ((Boolean(Number(refSizeWidth.current.value)) === false) && refSizeWidth.current.value !== "0") {
            refSizeWidth.current.value = oldSize.current[0];
            return;
         }
         // Check height
         if (refSizeHeight.current.value === "") refSizeHeight.current.value = "0";
         if (Boolean(Number(refSizeHeight.current.value)) === false && refSizeHeight.current.value !== "0") {
            refSizeHeight.current.value = oldSize.current[1];
            return;
         }

         oldSize.current = [Number(refSizeWidth.current.value), Number(refSizeHeight.current.value)]
         setCanvasSize([Number(refSizeWidth.current.value), Number(refSizeHeight.current.value)])
      }
      refSizeWidth.current.addEventListener("change", sizeChange);
      refSizeHeight.current.addEventListener("change", sizeChange);
      refSizeHeight.current.addEventListener("change", sizeChange);

      // Show/hide quality
      function selectFormatChange() {
         const format = selectFormat.current;
         const formatValue = format.getAttribute('data-value');
         if (formatValue === "jpg") {
            selectQualityWrapper.current.style.display = "flex"
         } else {
            selectQualityWrapper.current.style.display = "none"
         }
      } selectFormat.current.addEventListener("change", selectFormatChange);
      selectFormatChange();

      // Noise/grain/idk
      function noiseDesityChange() {
         setNoiseDencity(Number(noiseDensityRange.current.value));
      } noiseDensityRange.current.addEventListener("change", noiseDesityChange);
      noiseDesityChange();

      // Seed
      function setSeedChange() {
         if (refSeed.current.value === "") { refSeed.current.value = "0"; }
         if ((Boolean(Number(refSeed.current.value)) === false) && refSeed.current.value !== "0") {
            refSeed.current.value = oldSeed.current;
            setSeedDescription(seedDescriptionTextEvil); // Set a funny text.
            return;
         }
         setSeedDescription(seedDescriptionTextGood);
         oldSeed.current = Number(refSeed.current.value); // Save valid number to refSeed for backup
         setSeedValue(Number(refSeed.current.value)); // Revert funny text to normal desc.
         refSeed.current.value = Number(refSeed.current.value); // 000067 -> 67

      } refSeed.current.addEventListener("change", setSeedChange);
      oldSeed.current = Number(refSeed.current.value) // Save auto-gen. number to refSeed
      setSeedValue(Number(refSeed.current.value)); // Apply random number from "random fiel" after load

      // Scale
      function setScaleChange() {
         setScaleValue(Number(scaleRange.current.value));
      } scaleRange.current.addEventListener("change", setScaleChange);
      setScaleChange();

      // Posterization
      function setPosterizeChange() {
         let getValue: boolean;

         // Conver a string to real boolean
         if (refPosterize.current.value === "true") getValue = true;
         else getValue = false;

         setPosterizeValue(getValue);

      } refPosterize.current.addEventListener("click", setPosterizeChange);
      setPosterizeChange(); // Run on load

      // Depth
      function setDepthChange() {
         let getValue: boolean;

         // Conver a string to real boolean
         if (refDepth.current.value === "true") getValue = true;
         else getValue = false;

         setDepthValue(getValue)
      } refDepth.current.addEventListener("click", setDepthChange);
      setDepthChange(); // Run on load

      // Plant count (more/less plants)
      function setPlantCountChange() {
         setPlantCount(Number(refPlantCount.current.value));
      } refPlantCount.current.addEventListener("change", setPlantCountChange);
      setPlantCountChange();

      // Plant generation count (cooler plants)
      function setPlantGenerationCountChange() { // Why si this name so fuckin' long T-T
         setPlantGenerationCount(Number(refPlantGenerationCount.current.value));
      } refPlantGenerationCount.current.addEventListener("change", setPlantGenerationCountChange);
      setPlantGenerationCountChange();

      function colorBgFunction() {
         setColorBg(refBgColor.current.value);
      } refBgColor.current.addEventListener("change", colorBgFunction);
      colorBgFunction();

      function colorFlower1Function() {
         setColorFlower1(refFlower1.current.value);
      } refFlower1.current.addEventListener("change", colorFlower1Function);
      colorFlower1Function();

      function colorFlower2Function() {
         setColorFlower2(refFlower2.current.value);
      } refFlower2.current.addEventListener("change", colorFlower2Function);
      colorFlower2Function();

      function colorFlower3Function() {
         setColorFlower3(refFlower3.current.value);
      } refFlower3.current.addEventListener("change", colorFlower3Function);
      colorFlower3Function();


      // Clean-up
      return () => {
         exportButton.current.removeEventListener('click', exportButtonFunction);
         selectFormat.current.removeEventListener("change", selectFormatChange)
      }

   }, []);

   const r = Math.floor(Math.random() * 2);
   const template: any = [
      ["ffffff", "fea600", "3e422c", "1e1e18"],
      ["412a82", "9c90bd", "41482b", "c5dB83"],
   ];

   return (
      <div className="sidePanel">
         <header className="sidePanel__wrapper sidePanel__wrapper--topBar">
            Amazing Flower Generator
            <ThemeSwitch />
         </header>
         <div className="sidePanel__wrapper sidePanel__wrapper--settingsBar">
            <Size refWidth={refSizeWidth} refHeight={refSizeHeight} />
            <InputField name="Seed" ref={refSeed} description={seedDescription} />
            <Range name={"Number of Plants"} min={0} max={50} ref={refPlantCount} defaultValue={10} step={1} />
            <Range name={"Complexity of Plant"} min={0} max={20} ref={refPlantGenerationCount} defaultValue={10} step={1} />
            <Range name={"Grain"} min={0} max={.6} ref={noiseDensityRange} defaultValue={0} step={.1} />
            <Range name={"Scale"} min={.5} max={5} ref={scaleRange} defaultValue={1} step={.1} />
            <Switch name="Posterization" ref={refPosterize} defaultValue={false} />
            <Switch name="Depth" ref={refDepth} defaultValue={false} />
            <Color name={"Petals"} ref={refFlower2} defaultValue={template[r][0]} />
            <Color name={"Centers"} ref={refFlower3} defaultValue={template[r][1]} />
            <Color name={"Stems"} ref={refFlower1} defaultValue={template[r][2]} />
            <Color name={"Background"} ref={refBgColor} defaultValue={template[r][3]} />
         </div>
         <div className="sidePanel__wrapper sidePanel__wrapper--buttonBar">
            <Row>
               <Select options={[["jpg", "JPG"], ["png", "PNG"]]} name="Format" ref={selectFormat} />
               <div style={{ width: "100%" }} ref={selectQualityWrapper}>
                  <Select options={[["95", "High"], ["60", "Medium"], ["35", "Low"], ["0", "Potato"]]} name="Quality" ref={selectQuality} />
               </div>
            </Row>
            <Button type="primary" text="Export Canvas" ref={exportButton} />
         </div>
         <footer className="sidePanel__wrapper sidePanel__wrapper--footerBar">
            <Row>
               <span title="AI generated code is slop BTW.">
                  Made by Kamila &lt;3
               </span>
               <span>
                  <a href="/LICENSE.txt" className="sidePanel__link">License</a>
               </span>
            </Row>
         </footer>
      </div>
   );
}