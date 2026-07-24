"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { motion as tokens } from "@/lib/design-tokens";

/**
 * Design-system showcase for the ContentFlow foundation (Phase 1–2).
 * This is intentionally not the product dashboard — that's built in
 * Phase 5 once the sidebar and app shell exist. This page exists so the
 * design tokens, primitives, and motion presets can be reviewed in
 * isolation before more surface area is built on top of them.
 */
export default function DesignSystemShowcase() {
  return (
    <main className="mx-auto max-w-shell px-8 py-16">
      <motion.div
        initial={tokens.fadeIn.initial}
        animate={tokens.fadeIn.animate}
        transition={{ duration: tokens.duration.base, ease: tokens.ease }}
        className="mb-12"
      >
        <p className="text-sm font-medium text-muted">ContentFlow</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
          Design system
        </h1>
        <p className="mt-2 max-w-xl text-sm text-muted">
          Foundation primitives — colors, radius, typography, motion —
          built in Phase 1–2. The app shell and sidebar land in Phase 3–4.
        </p>
      </motion.div>

      <motion.div
        variants={tokens.stagger(0.06)}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <motion.div variants={tokens.listItem}>
          <Card>
            <CardHeader>
              <CardTitle>Buttons</CardTitle>
              <CardDescription>Primary, secondary, and states</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              <Button variant="primary">Publish</Button>
              <Button variant="secondary">Save draft</Button>
              <Button variant="outline">Preview</Button>
              <Button variant="ghost">Cancel</Button>
              <Button variant="destructive">Delete</Button>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={tokens.listItem}>
          <Card>
            <CardHeader>
              <CardTitle>Badges</CardTitle>
              <CardDescription>Status and confidence tags</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Badge>Draft</Badge>
              <Badge variant="secondary">Scheduled</Badge>
              <Badge variant="success">Published</Badge>
              <Badge variant="warning">Needs review</Badge>
              <Badge variant="danger">Failed</Badge>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={tokens.listItem}>
          <Card>
            <CardHeader>
              <CardTitle>Loading state</CardTitle>
              <CardDescription>Shimmer skeletons</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-20 w-full" />
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </main>
  );
}
