
import { Metadata } from "next";
import FristPage from "./component/fristpage";


export const metadata: Metadata = {
  title: "Frist Page",
  description: "Frist Page",
};

export default function PageOneComponent() {
  return (
   <>
    <FristPage/>
   </>
  );
}
