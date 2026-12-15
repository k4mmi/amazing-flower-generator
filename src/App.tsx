import SidePanel from "./components/SidePanel";
import Canvas from "./components/Canvas";
import { useState } from "react";
import { HelmetProvider } from 'react-helmet-async';

export default function App() {

   const [canvasSize, setCanvasSize] = useState([800, 600]);
   const [noiseDencity, setNoiseDencity] = useState(.25);
   const [seedValue, setSeedValue] = useState(1);
   const [scaleValue, setScaleValue] = useState(1);
   const [posterizeValue, setPosterizeValue] = useState(1);
   const [depthValue, setDepthValue] = useState(1);
   const [plantCount, setPlantCount] = useState(1);
   const [plantGenerationCount, setPlantGenerationCount] = useState(1);

   const [colorBg, setColorBg] = useState(1);
   const [colorFlower1, setColorFlower1] = useState(1);
   const [colorFlower2, setColorFlower2] = useState(1);
   const [colorFlower3, setColorFlower3] = useState(1);

   return (
      <>
         <HelmetProvider>
            <Canvas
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
            />
            <SidePanel
               setCanvasSize={setCanvasSize}
               setNoiseDencity={setNoiseDencity}
               setSeedValue={setSeedValue}
               setScaleValue={setScaleValue}
               setPosterizeValue={setPosterizeValue}
               setDepthValue={setDepthValue}
               setPlantCount={setPlantCount}
               setPlantGenerationCount={setPlantGenerationCount}
               setColorBg={setColorBg}
               setColorFlower1={setColorFlower1}
               setColorFlower2={setColorFlower2}
               setColorFlower3={setColorFlower3}
            />
         </HelmetProvider>
      </>
   )
}
