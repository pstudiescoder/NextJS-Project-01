
import { Metadata } from "next";
import PageThree from "./component/pagethree";

export const metadata: Metadata = {
  title: "Page Three",
  description: "Page Three",
};

export default function PageThreeComponent() {
  return (
   <>
    <PageThree />
    
   </>
  );
}
