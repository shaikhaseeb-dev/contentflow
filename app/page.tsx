"use client";

import { motion } from "framer-motion";
import Sidebar from "@/components/dashboard/Sidebar";
import TopNav from "@/components/dashboard/TopNav";
import KpiCard from "@/components/dashboard/KpiCard";
import AiDailyBrief from "@/components/dashboard/AiDailyBrief";
import QuickActions from "@/components/dashboard/QuickActions";
import AnalyticsPreview from "@/components/dashboard/AnalyticsPreview";
import RecentDrafts from "@/components/dashboard/RecentDrafts";
import UpcomingPosts from "@/components/dashboard/UpcomingPosts";
import TrendingTopics from "@/components/dashboard/TrendingTopics";
import CompetitorUpdates from "@/components/dashboard/CompetitorUpdates";
import { motion as tokens } from "@/lib/design-tokens";

export default function DashboardPage(): JSX.Element {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="flex">
        <Sidebar />
        <div className="flex-1">
          <TopNav title="Dashboard" />

          <motion.div
            initial={tokens.fadeIn.initial}
            animate={tokens.fadeIn.animate}
            transition={{ duration: tokens.duration.base, ease: tokens.ease }}
            className="mx-auto max-w-[1600px] px-6 py-8 lg:py-12"
          >
            <header className="mb-8">
              <h1 className="text-3xl font-semibold tracking-tight">Good afternoon — here's your dashboard</h1>
              <p className="mt-2 text-sm text-muted">Overview of recent activity and suggestions from the AI brief.</p>
            </header>

            <section className="grid grid-cols-1 gap-6 md:grid-cols-4 mb-6">
              <KpiCard title="Posts Published" value={128} delta={8} />
              <KpiCard title="Drafts" value={24} delta={-2} />
              <KpiCard title="Engagement Rate" value={4.6} suffix="%" delta={0.4} isDecimal />
              <KpiCard title="Followers" value={14230} delta={120} />
            </section>

            <section className="grid grid-cols-1 gap-6 lg:grid-cols-3 mb-6">
              <div className="lg:col-span-2 space-y-6">
                <AiDailyBrief />
                <AnalyticsPreview />
              </div>

              <div className="space-y-6">
                <QuickActions />
                <UpcomingPosts />
                <TrendingTopics />
              </div>
            </section>

            <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <RecentDrafts />
              </div>
              <CompetitorUpdates />
            </section>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
