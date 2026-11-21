import { ArrowRight, Check, MapPin, X } from "@phosphor-icons/react";
import { useLayoutEffect, useRef } from "react";
import { branchList, type BranchId } from "../data/branches";
import { useDialogMotion } from "../hooks/useDialogMotion";
import "./BranchDialog.css";

export function BranchDialog({ open, activeId, onSelect, onCancel, onClosed }: {
  open: boolean;
  activeId?: BranchId;
  onSelect: (id: BranchId) => void;
  onCancel: () => void;
  onClosed: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const { requestClose, phase } = useDialogMotion(dialog, open, onCancel);

  useLayoutEffect(() => {
    if (open) title.current?.focus({ preventScroll: true });
  }, [open]);

  return (
    <dialog
      ref={dialog}
      className="branch-dialog"
      aria-modal="true"
      aria-labelledby="branch-title"
      aria-describedby="branch-description"
      onCancel={(event) => {
        event.preventDefault();
        if (activeId) requestClose();
      }}
      onClose={() => {
        if (!dialog.current?.open && activeId) onClosed();
      }}
    >
      {activeId && (
        <button type="button" className="branch-close" aria-label="Cancelar cambio de sede" onClick={requestClose}>
          <X size={20} aria-hidden="true" />
        </button>
      )}
      <img className="branch-logo" src="/images/logo-oficial-crop.webp" alt="Chifa Estrella China" width="112" height="77" />
      <h2 ref={title} id="branch-title" tabIndex={-1}>Elige tu sede.</h2>
      <p id="branch-description">Selecciona el local donde deseas realizar tu pedido.</p>
      <ul className="branch-options" aria-label="Locales">
        {branchList.map((branch) => (
          <li key={branch.id}>
            <button
              type="button"
              className="branch-option"
              aria-pressed={branch.id === activeId}
              aria-disabled={phase === "closing" || undefined}
              onClick={() => { if (phase !== "closing") onSelect(branch.id); }}
            >
              <span className="branch-option-icon"><MapPin size={21} aria-hidden="true" /></span>
              <span className="branch-option-label"><strong>{branch.name}</strong><small>Delivery y recojo</small></span>
              {branch.id === activeId ? <Check size={19} aria-hidden="true" /> : <ArrowRight size={19} aria-hidden="true" />}
            </button>
          </li>
        ))}
      </ul>
      <p className="branch-hint">Podrás cambiar de sede cuando lo desees.</p>
      {!activeId && (
        <nav className="branch-legal" aria-label="Información legal">
          <a href="/politica-de-privacidad">Privacidad</a>
          <a href="/terminos-y-condiciones">Términos</a>
          <a href="/libro-de-reclamaciones">Libro de Reclamaciones</a>
        </nav>
      )}
    </dialog>
  );
}
