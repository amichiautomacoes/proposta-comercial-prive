"use client";

import { useId, useRef } from "react";

export function PlanServices({ name, services }: { name: string; services: readonly string[] }) {
  const dialogId = useId();
  const titleId = `${dialogId}-title`;
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        className="services-trigger"
        type="button"
        aria-haspopup="dialog"
        aria-controls={dialogId}
        onClick={() => dialog.current?.showModal()}
      >
        <span aria-hidden="true">+</span> Ver serviços<span className="sr-only"> de {name}</span>
      </button>
      <dialog
        className="services-dialog"
        id={dialogId}
        ref={dialog}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="services-content">
          <header className="services-heading">
            <h4 id={titleId}>{name}</h4>
            <button type="button" className="services-close" aria-label="Fechar serviços" onClick={() => dialog.current?.close()}>
              <span aria-hidden="true">×</span>
            </button>
          </header>
          <ul className="services-list">
            {services.map((service) => <li key={service}>{service}</li>)}
          </ul>
        </div>
      </dialog>
    </>
  );
}
