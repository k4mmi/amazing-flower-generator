import { useEffect, useRef, useState } from "react";
import { P5Canvas } from "@p5-wrapper/react";
import Loading from "../Loading";
import Error from "../Error";
import { Sketch } from "../../Sketch";

import "./Canvas.scss";

export default function Canvas({
   canvasSize,
   noiseDencity,
   seedValue,
   scaleValue,
   posterizeValue,
   depthValue,
   plantCount,
   plantGenerationCount,
   colorBg,
   colorFlower1,
   colorFlower2,
   colorFlower3,
}: {
   canvasSize: any,
   noiseDencity: any,
   seedValue: any,
   scaleValue: any,
   posterizeValue: any,
   depthValue: any,
   plantCount: any,
   plantGenerationCount: any,
   colorBg: any,
   colorFlower1: any,
   colorFlower2: any,
   colorFlower3: any,
}) {

   const canvasWrapper: any = useRef(null);
   const canvasContainer: any = useRef(null);
   const zoomLevel: any = useRef(1);
   const canvasZoomIn: any = useRef(null);
   const canvasZoomOut: any = useRef(null);
   const canvasZoomDefault: any = useRef(null);

   const [zoomDisplay, setZoomDisplay] = useState(1);

   // Zoom
   useEffect(() => {

      canvasContainer.current.addEventListener('wheel', (event: any) => {
         let zoom: string | null | undefined;

         switch (true) {
            case event.deltaY <= 0:
               zoom = "in";
               break;
            case event.deltaY > 0:
               zoom = "out";
               break;
         }

         zoomChanger(zoom);

      });

      function zoomChanger(zoom: string | null | undefined) {

         switch (true) {
            case zoom === "in":
               if ((zoomLevel.current <= 10)) {
                  zoomLevel.current *= 1.1;
               }
               break
            case zoom === "out":
               if ((zoomLevel.current >= .05)) {
                  zoomLevel.current /= 1.1;
               }
               break
            case zoom === "reset":
               zoomLevel.current = 1;
         }

         // Update infoPanel
         setZoomDisplay(zoomLevel.current);

         // Change zoom
         canvasWrapper.current.style.zoom = zoomLevel.current;
      }
      canvasZoomOut.current.addEventListener("click", () => { zoomChanger("out") });
      canvasZoomIn.current.addEventListener("click", () => { zoomChanger("in") });
      canvasZoomDefault.current.addEventListener("click", () => { zoomChanger("reset") });

   }, []);

   return (
      <div className="canvas" ref={canvasContainer}>
         <div className="canvas__wrapper">
            <div className="canvas__zoom" ref={canvasWrapper} >
               <P5Canvas
                  sketch={Sketch}
                  canvasSize={canvasSize}
                  noiseDencity={noiseDencity}
                  seedValue={seedValue}
                  scaleValue={scaleValue}
                  posterizeValue={posterizeValue}
                  depthValue={depthValue}
                  plantCount={plantCount}
                  plantGenerationCount={plantGenerationCount}
                  colorBg={colorBg}
                  colorFlower1={colorFlower1}
                  colorFlower2={colorFlower2}
                  colorFlower3={colorFlower3}

                  // Components
                  loading={Loading}
                  error={Error}
               />
            </div>
         </div>
         <div className="canvas__zoomPanel">
            <button className="canvas__zoomButton canvas__zoomButton--out" title="Zoom out" ref={canvasZoomOut}>-</button>
            <div className="canvas__zoomSeparator"></div>
            <button className="canvas__zoomDisplay" title="Reset zoom" ref={canvasZoomDefault}>{Math.round(zoomDisplay * 100)}%</button>
            <div className="canvas__zoomSeparator"></div>
            <button className="canvas__zoomButton canvas__zoomButton--in" title="Zoom in" ref={canvasZoomIn}>+</button>
         </div>
         <div className="canvas__infoPanel">
            <span>
               Zoom {Math.round(zoomDisplay * 10) / 10}
            </span>
            <span>
               W {canvasSize[0]} / H {canvasSize[1]}
            </span>
            <span>
               Seed {seedValue}
            </span>
         </div>
      </div>
   );
}