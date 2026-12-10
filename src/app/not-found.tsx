import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="bg-[#F8F5EF] min-h-[75vh] flex items-center justify-center px-4 py-20">
      <div className="max-w-lg text-center space-y-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97706]">
          404 · Page Not Found
        </p>
        <h1 className="font-serif text-5xl font-semibold text-[#171411]">
          This Page Could Not Be Located
        </h1>
        <p className="text-sm sm:text-base text-[#77716A] leading-relaxed">
          The page you requested may have been moved or does not exist. Return to our main
          storefront or browse our fine jewellery catalog.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button to="/" variant="primary">
            Return Home
          </Button>
          <Button to="/shop" variant="outline">
            Shop All Jewellery
          </Button>
        </div>
      </div>
    </div>
  );
}
