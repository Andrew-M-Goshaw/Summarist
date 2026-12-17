import PageLayout from "../PageLayout";
import BookSkeletons from "./BookSkeletons";

export default function Loading() {
  return (
    <PageLayout>
      <div className="w-full min-w-0 py-10">
        {/* Selected Book */}
        <h1 className="mb-4 text-[22px] font-bold text-[#032b41]">
          Selected just for you
        </h1>

        <div className="mb-6 h-[188px] w-full rounded bg-gray-200 motion-safe:animate-pulse md:w-2/3 lg:w-1/2" />

        {/* Recommended Books */}
        <h2 className="mb-4 text-[22px] font-bold text-[#032b41]">
          Recommended For You
        </h2>

        <p className="mb-4 font-light text-[#394547]">
          We think you&apos;ll like these
        </p>

        <BookSkeletons label="recommended books" />

        {/* Suggested Books */}
        <h2 className="mb-4 text-[22px] font-bold text-[#032b41]">
          Suggested Books
        </h2>

        <p className="mb-4 font-light text-[#394547]">Browse those books</p>

        <BookSkeletons label="suggested books" />
      </div>
    </PageLayout>
  );
}
