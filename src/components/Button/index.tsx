import "./Button.scss";

export default function Button({ text, ref = null, type }: { text: string, ref?: any, type: "primary" | "secondary", }) {

   return (
      <button className={`button${type === "primary" ? " button--primary" : " button--secondary"}`} ref={ref}>
         {text}
      </button>
   );
}