
import { Metadata } from "next";
import PageTwo from "./component/pagetwo";


export const metadata: Metadata = {
  title: "Page Two",
  description: "Page Two",
};

export default function PageTwoComponent() {
  return (
   <>
    <PageTwo/>
   </>
  );
}
