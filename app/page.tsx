import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  console.log(session?.user.name); // undefined = user not logged in
  return <div>Hello World</div>;
}
