"use client";

import { useState } from "react";
import { Button, Card } from "src/components";

export function ButtonDisplay() {
  const [loading, setLoading] = useState(false);

  const handleLoadingDemo = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <Card hover shadow="lg">
      <Card.Header>
        <h2 className="text-2xl font-semibold text-gray-900">Button</h2>
        <p className="text-sm text-gray-600 mt-1">
          Multiple variants, sizes, and loading states
        </p>
      </Card.Header>
      <Card.Body>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary" size="sm">
              Small
            </Button>
            <Button variant="primary" size="md">
              Medium
            </Button>
            <Button variant="primary" size="lg">
              Large
            </Button>
          </div>
          <div className="flex gap-3">
            <Button
              variant="primary"
              loading={loading}
              onClick={handleLoadingDemo}
            >
              {loading ? "Loading..." : "Click for Loading"}
            </Button>
            <Button variant="outline" disabled>
              Disabled
            </Button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}
