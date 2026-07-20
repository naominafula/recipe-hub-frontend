import MainLayout from "../layouts/MainLayout";

export default function NotFound() {
  return (
    <MainLayout>
      <h1 className="text-4xl font-bold text-red-600">
        404 - Page Not Found
      </h1>
    </MainLayout>
  );
}