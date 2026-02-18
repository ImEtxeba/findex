"use client";

import { useModal } from "@/components/providers/ModalProvider";
import { Modal } from "@/components/ui/Modal";
import { EarlyAccessForm } from "@/components/forms/EarlyAccessForm";

export function EarlyAccessModal() {
  const { isOpen, closeModal } = useModal();

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title="Solicitar acceso anticipado"
    >
      <p className="text-sm text-slate-600 mb-6">
        Déjanos tus datos y te contactaremos cuando lancemos la plataforma.
      </p>
      <EarlyAccessForm />
    </Modal>
  );
}
