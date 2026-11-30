import { Suspense } from "react";
import EmployeeProfile from "./components/employee-profile";
import RecentPosts from "./components/recent-posts";
import PostsExplorer from "./components/posts-explorer";

export default function Home() {
    return (
        <>
         <main className="min-h-screen bg-[#FAF4EA] px-5 py-8 text-[#34302D] md:px-10 lg:px-14">

            <header className="mb-14 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Employee <span className="text-[#D97757]">Explorer.</span>
                    </h1>
                    <p className="mt-1 text-sm text-[#81766D]">
                        Your workspace for employee activity
                    </p>
                </div>

                <span className="rounded-full border border-[#E8DCCB] px-5 py-2 text-xs font-medium tracking-wider">
                    OVERVIEW
                </span>
            </header>

            <section className="mb-12">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#D97757]">
                    Employee workspace
                </p>

                <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
                    Everything in{" "}
                    <span className="font-normal italic">one place.</span>
                </h2>

                <p className="mt-4 max-w-2xl leading-7 text-[#81766D]">
                    Explore employee information, discover recent activity,
                    and browse all posts in one simple workspace.
                </p>
            </section>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

                <section className="rounded-2xl border border-[#E8DCCB] bg-white p-7 shadow-sm">
                    <Suspense fallback={<p className="animate-pulse text-sm text-[#A99B8C]">Loading employee profile...</p>}>
                        <EmployeeProfile />
                    </Suspense>
                </section>

                <section className="rounded-2xl border border-[#E8DCCB] bg-white p-7 shadow-sm">
                    <Suspense fallback={<p className="animate-pulse text-sm text-[#A99B8C]">Loading recent posts...</p>}>
                        <RecentPosts />
                    </Suspense>
                </section>

            </div>

            <section className="mt-6 rounded-2xl border border-[#E8DCCB] bg-white p-7 shadow-sm">
                <PostsExplorer />
            </section>

            <footer className="mt-14 border-t border-[#E8DCCB] pt-6 text-center text-xs text-[#A99B8C]">
                Employee Explorer · Built with Next.js
            </footer>

        </main>
        </>
    );
}