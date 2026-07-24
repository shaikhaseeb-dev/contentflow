"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const competitors = [
  { id: 'c1', name: 'RivalCo', latest: 'How to scale remote teams', engagement: 420, time: '1h ago' },
  { id: 'c2', name: 'Contently', latest: 'Design systems for marketing', engagement: 210, time: '4h ago' },
];

export default function CompetitorUpdates(): JSX.Element {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Competitor Updates</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {competitors.map((c) => (
            <div key={c.id} className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-medium">{c.name}</div>
                <div className="text-sm text-muted">{c.latest}</div>
                <div className="mt-1 text-xs text-muted">{c.time}</div>
              </div>
              <div className="text-sm text-muted">{c.engagement} ✨</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
