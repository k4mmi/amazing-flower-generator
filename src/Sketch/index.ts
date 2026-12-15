let canvasWidth = 800;
let canvasHeight = 600;
let noiseDencity = 0;
let seedValue = 0;
let sizeMultiply = 0;
let plantCount = 10;
let plantGenerationCount = 2;
let posterizeValue = false;
let depthValue = false;
let colorBg = "f00"
let colorFlower1 = "f00"
let colorFlower2 = "f00"
let colorFlower3 = "f00"

export function Sketch(p5: any) {

   // Props
   p5.updateWithProps = (props: any) => {

      canvasWidth = props.canvasSize[0];
      canvasHeight = props.canvasSize[1];
      noiseDencity = props.noiseDencity;
      seedValue = props.seedValue;
      sizeMultiply = props.scaleValue;
      posterizeValue = props.posterizeValue;
      depthValue = props.depthValue;
      plantCount = props.plantCount;
      plantGenerationCount = props.plantGenerationCount;

      colorBg = props.colorBg;
      colorFlower1 = props.colorFlower1;
      colorFlower2 = props.colorFlower2;
      colorFlower3 = props.colorFlower3;

      p5.resizeCanvas(canvasWidth, canvasHeight);
   };

   // Canvas settings
   p5.setup = () => {
      p5.createCanvas(canvasWidth, canvasHeight, p5.P2D); // P2D|WEBGL|P2DP3
      p5.smooth();
      p5.pixelDensity(1); // Default is 2 (or at least I think)
      p5.angleMode(p5.DEGREES);
      p5.describe('Cool generative art :)');
   };

   // Real thing!!
   p5.draw = () => {

      p5.randomSeed(seedValue);
      p5.push();
      p5.background(`#${colorBg}`);
      p5.pop();

      // Oragic stuff generator :D
      for (let q = 0; q < plantCount; q++) {
         plantBlock(p5);
      }

      if (!(noiseDencity === 0)) {
         for (let i = 0; i < p5.width; i++) {
            for (let j = 0; j < p5.height; j++) {
               let r = p5.random(noiseDencity)
               p5.push();
               p5.noStroke()
               p5.rectMode(p5.CORNER);
               p5.blendMode(p5.SCREEN);
               p5.fill( // Generate random color with random transparency
                  r * 255 * p5.random(0, 1),
                  r * 255 * p5.random(0, 1),
                  r * 255 * p5.random(0, 1),
                  noiseDencity * 255
               );
               p5.rect(i, j, 1);
               p5.blendMode(p5.HARD_LIGHT);
               p5.rect(i, j, 1);
               p5.pop();
            }
         }
      }

      if (posterizeValue) p5.filter(p5.POSTERIZE, 8, true); // true = WebGL, the P2D cause weird non-proportional deformation

      p5.noLoop();

   };
};

function plantBlock(p5: any) {

   const randomStart = p5.random(0, 1);

   // Plant start position
   const originX: number = p5.width * randomStart * p5.random(0.9, 1.1);
   const originY: number = p5.height;

   const angle = () => { return p5.random(-50, 50); }
   const length: number = p5.random(20, 30) * sizeMultiply;

   function endX(endXLength: number, endXAngle: number) {
      return endXLength * Math.sin(endXAngle * (Math.PI / 180));
   }

   function endY(endYLength: number, endXAngle: number) {
      return Math.sqrt(Math.pow(endYLength, 2) - Math.pow(endX(endYLength, endXAngle), 2));
   }

   function newEndX(endXLength: number, endXAngle: number, oldX: number = 0): number {
      if (oldX) return endX(endXLength, endXAngle) + originX + (oldX - originX);
      else return endX(endXLength, endXAngle) + originX;
   }

   function newEndY(endYLength: number, endXAngle: number, oldY: number = 0) {
      if (oldY) return p5.height - endY(endYLength, endXAngle) + (oldY - p5.height);
      else return p5.height - endY(endYLength, endXAngle);
   }

   p5.push();

   p5.noStroke();
   p5.stroke(`#${colorFlower1}`);
   p5.strokeWeight(3 * sizeMultiply);

   (() => {

      const getAngle = angle();
      const x1 = originX;
      const y1 = originY;
      const x2 = newEndX(length, getAngle);
      const y2 = newEndY(length, getAngle);

      // Depth
      if (depthValue) {
         // is the color hex code  #xxx or #xxxxxx
         if (colorBg.length === 6) { // #xxxxxx
            p5.background(`#${colorBg}11`);
         } else if (colorBg.length === 3) { // #xxx
            p5.background(`#${colorBg}1`);
         }
         p5.filter(p5.BLUR, 1, false); // WebGL on Firefox (Android) is super broken, P2D is ok
      }

      // First line (let's call it root)
      p5.line(x1, y1, x2, y2);

      let forkNum: number = plantGenerationCount;

      function fork(cycle: number, x2: number, y2: number, oldAngle: number) {
         forkNum++;
         for (let i = 0; i < 2; i++) {

            const oldX = newEndX(oldAngle, getAngle, x2);
            const oldY = newEndY(oldAngle, getAngle, y2);

            const newAngle = () => { return angle() + oldAngle; }
            const newX = newEndX(length, newAngle(), oldX);
            const newY = newEndY(length, newAngle(), oldY);

            p5.line(x2, y2, newX, newY);

            if (cycle && Math.floor(p5.random(0, 2.5))) {
               fork(cycle - 1, newX, newY, getAngle);
            } else {
               p5.push();

               const randomScale = p5.random(1, 1.5); // Scale flowers more random! :)

               p5.strokeWeight(10 * sizeMultiply * randomScale);
               p5.stroke(`#${colorFlower2}`)
               p5.point(newX - 8 * sizeMultiply * randomScale, newY);
               p5.point(newX - 4 * sizeMultiply * randomScale, newY - 7 * sizeMultiply * randomScale);
               p5.point(newX + 4 * sizeMultiply * randomScale, newY - 7 * sizeMultiply * randomScale);
               p5.point(newX + 8 * sizeMultiply * randomScale, newY);
               p5.point(newX - 4 * sizeMultiply * randomScale, newY + 7 * sizeMultiply * randomScale);
               p5.point(newX + 4 * sizeMultiply * randomScale, newY + 7 * sizeMultiply * randomScale);

               p5.strokeWeight(8 * sizeMultiply * randomScale);
               p5.stroke(`#${colorFlower3}`);
               p5.point(newX, newY);

               p5.pop();
            }
         }
      }
      fork(forkNum, x2, y2, getAngle);
   })()

   p5.pop();
}