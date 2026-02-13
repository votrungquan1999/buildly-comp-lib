import { Card } from "src/components";

export function CardDisplay() {
  return (
    <Card hover shadow="lg">
      <Card.Header>
        <h2 className="text-2xl font-semibold text-gray-900">Card</h2>
        <p className="text-sm text-gray-600 mt-1">
          Flexible containers with header and body
        </p>
      </Card.Header>
      <Card.Body>
        <div className="space-y-4">
          <Card>
            <Card.Header>
              <h3 className="text-lg font-medium">Card with Border</h3>
            </Card.Header>
            <Card.Body>
              <p className="text-gray-700">
                A simple card component with customizable styles.
              </p>
            </Card.Body>
          </Card>
          <Card hover shadow="md">
            <Card.Body>
              <p className="text-gray-700">
                This card has hover effects and shadow elevation for a premium
                feel.
              </p>
            </Card.Body>
          </Card>
        </div>
      </Card.Body>
    </Card>
  );
}
