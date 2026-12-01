"use client";

import { AlertTriangle, Loader2, Trash2 } from "lucide-react";
import { useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import type { ManagedUser } from "@/data/users";

type DeleteUsersDialogProps = {
  open: boolean;
  users: ManagedUser[];
  onClose: () => void;
  onConfirm: () => Promise<void>;
};

export function DeleteUsersDialog({ open, users, onClose, onConfirm }: DeleteUsersDialogProps) {
  const [deleting, setDeleting] = useState(false);
  const count = users.length;
  const shown = users.slice(0, 3);

  return (
    <Modal
      open={open}
      onClose={onClose}
      busy={deleting}
      size="sm"
      title={count === 1 ? "Delete user?" : `Delete ${count} users?`}
      description="This removes their access to Glowdesk. This can't be undone."
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={deleting}>
            Cancel
          </Button>
          <Button
            variant="danger"
            disabled={deleting}
            onClick={async () => {
              setDeleting(true);
              await onConfirm();
              setDeleting(false);
            }}
          >
            {deleting ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
            {deleting ? "Deleting…" : count === 1 ? "Delete user" : `Delete ${count} users`}
          </Button>
        </>
      }
    >
      <div className="flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50/60 p-4">
        <AlertTriangle className="mt-0.5 size-5 shrink-0 text-red-600" />
        <ul className="min-w-0 flex-1 space-y-2.5">
          {shown.map((u) => (
            <li key={u.id} className="flex items-center gap-3">
              <Avatar name={u.name} size="sm" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-plum-900">{u.name}</p>
                <p className="truncate text-xs text-plum-500">{u.email}</p>
              </div>
            </li>
          ))}
          {count > shown.length && <li className="text-sm text-plum-600">and {count - shown.length} more</li>}
        </ul>
      </div>
    </Modal>
  );
}
