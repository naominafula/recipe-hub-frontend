import MainLayout from "../layouts/MainLayout";

export default function Home() {
  return (
    <MainLayout>
      <h1 className="text-4xl font-bold">
        Welcome to Recipe Hub
      </h1>

      <p className="mt-4">
        Discover and share delicious recipes.
      </p>
    </MainLayout>
  );
}