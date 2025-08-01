import { auth } from "@/auth";
import StartUpForm from "@/components/StartUpForm";
import { redirect } from "next/navigation";

export default async function Page() {
  const session = await auth();

  if (!session) redirect("/");
  return (
    <>
      <section className="pink_container !min-h-[230px]">
        <h1 className="heading">
          Submit Your Startup, Connect With Entrepreneurs
        </h1>
      </section>
      <StartUpForm />
    </>
  );
}
