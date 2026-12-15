import "./Row.scss";

export default function Row({ children }: { children: React.ReactNode }) {

   return (
      <div className="row">
         {children}
      </div>
   );
}