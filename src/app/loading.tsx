import Spinner from '@/components/ui/Spinner';

export default function LoadingPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-4xl items-center justify-center px-4 py-10">
      <Spinner />
    </div>
  );
}
