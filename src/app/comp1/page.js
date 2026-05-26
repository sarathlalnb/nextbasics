import Link from "next/link";
import C1 from "./C1";
import C2 from "./C2";

const page = () => {
  return (
    <div className="grid grid-cols-2">
      <C1 />
      <C2 />
      <Link href={"/contact"}>visit Contact page</Link>
    </div>
  );
};

export default page;
