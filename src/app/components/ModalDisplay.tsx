"use client";

import { useState } from "react";
import { Button, Card, Modal } from "src/components";

export function ModalDisplay() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <Card hover shadow="lg">
      <Card.Header>
        <h2 className="text-2xl font-semibold text-gray-900">Modal</h2>
        <p className="text-sm text-gray-600 mt-1">
          Accessible dialogs with animations
        </p>
      </Card.Header>
      <Card.Body>
        <Button variant="primary" onClick={() => setModalOpen(true)}>
          Open Modal
        </Button>
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Welcome to Buildly!"
          size="md"
        >
          <div className="space-y-4">
            <p className="text-gray-700">
              This is a beautiful modal component with smooth animations,
              backdrop blur, and full keyboard support. Try pressing ESC to
              close!
            </p>
            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setModalOpen(false)}>
                Confirm
              </Button>
            </div>
          </div>
        </Modal>
      </Card.Body>
    </Card>
  );
}
