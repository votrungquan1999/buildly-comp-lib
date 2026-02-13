"use client";

import { useState } from "react";
import { Badge, Card } from "src/components";

export function BadgeDisplay() {
  const [badges, setBadges] = useState(["Tag 1", "Tag 2", "Tag 3"]);

  return (
    <Card hover shadow="lg">
      <Card.Header>
        <h2 className="text-2xl font-semibold text-gray-900">Badge</h2>
        <p className="text-sm text-gray-600 mt-1">
          Color-coded tags with dismiss option
        </p>
      </Card.Header>
      <Card.Body>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Badge variant="primary">Primary</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="danger">Danger</Badge>
            <Badge variant="info">Info</Badge>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="primary" size="sm">
              Small
            </Badge>
            <Badge variant="success" size="md">
              Medium
            </Badge>
            <Badge variant="warning" size="lg">
              Large
            </Badge>
          </div>
          <div className="flex flex-wrap gap-2">
            {badges.map((badge, index) => (
              <Badge
                key={badge}
                variant="primary"
                onDismiss={() =>
                  setBadges(badges.filter((_, i) => i !== index))
                }
              >
                {badge}
              </Badge>
            ))}
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}
