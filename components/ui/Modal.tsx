"use client";

import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

export function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  size = "md",
}: ModalProps) {
  const sizes = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    full: "max-w-[95vw] h-[95vh]",
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        {/* Overlay do modal estilo Notion (escuro sutil e suave) */}
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#1A1A1A]/40 backdrop-blur-[1px] transition-opacity animate-in fade-in duration-200" />
        
        {/* Container do modal */}
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <Dialog.Content
            className={`relative w-full ${sizes[size]} bg-white border border-[#E8E8E5] rounded-[8px] p-6 shadow-sm overflow-hidden flex flex-col focus:outline-none animate-in fade-in zoom-in-95 duration-200`}
          >
            {/* Cabeçalho */}
            <div className="flex items-start justify-between mb-4">
              <div className="space-y-1">
                {title && (
                  <Dialog.Title className="text-base font-semibold text-[#1A1A1A]">
                    {title}
                  </Dialog.Title>
                )}
                {description && (
                  <Dialog.Description className="text-xs text-[#6B6B6B]">
                    {description}
                  </Dialog.Description>
                )}
              </div>
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="rounded-md p-1 text-[#6B6B6B] hover:text-[#1A1A1A] hover:bg-[#F1F1EF] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2B6CB0]"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </Dialog.Close>
            </div>

            {/* Conteúdo */}
            <div className="flex-1 overflow-y-auto max-h-[80vh] text-sm text-[#1A1A1A] pr-1">
              {children}
            </div>
          </Dialog.Content>
        </div>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
