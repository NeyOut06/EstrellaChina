import { ArrowsOut, Minus, Plus } from "@phosphor-icons/react";
import { createElement, useEffect, useRef, useState } from "react";
import type { Dish } from "../types/dish";

let modelViewerPromise: Promise<void> | null = null;
function loadModelViewer() {
  if (customElements.get("model-viewer")) return Promise.resolve();
  if (!modelViewerPromise)
    modelViewerPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.type = "module";
      script.src =
        "https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js";
      script.onload = () => {
        void customElements.whenDefined("model-viewer").then(() => resolve());
      };
      script.onerror = () => {
        modelViewerPromise = null;
        script.remove();
        reject(new Error("No se pudo cargar el visor"));
      };
      document.head.append(script);
    });
  return modelViewerPromise;
}

export function DishViewer3D({ dish }: { dish: Dish }) {
  const photoRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(false);
  const [modelReady, setModelReady] = useState(false);
  const [modelFailed, setModelFailed] = useState(false);
  const modelRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    let active = true;
    if (dish.modelUrl)
      void loadModelViewer()
        .then(() => {
          if (active) setModelReady(true);
        })
        .catch(() => {
          if (active) setModelFailed(true);
        });
    return () => {
      active = false;
    };
  }, [dish.modelUrl]);
  useEffect(() => {
    const model = modelRef.current;
    const onError = () => setModelFailed(true);
    model?.addEventListener("error", onError);
    return () => model?.removeEventListener("error", onError);
  }, [modelReady]);
  function resetTilt() {
    if (photoRef.current) {
      photoRef.current.style.setProperty("--tilt-x", "0deg");
      photoRef.current.style.setProperty("--tilt-y", "0deg");
    }
  }
  return (
    <div className="dish-viewer">
      {dish.modelUrl && modelReady && !modelFailed ? (
        createElement("model-viewer", {
          ref: (el: HTMLElement | null) => {
            modelRef.current = el;
          },
          src: dish.modelUrl,
          poster: dish.image,
          alt: `Modelo 3D de ${dish.name}`,
          "camera-controls": true,
          "touch-action": "pan-y",
          "shadow-intensity": "1",
          className: "real-model",
        })
      ) : (
        <div
          className="photo-perspective"
          onPointerMove={(e) => {
            if (
              e.pointerType !== "mouse" ||
              matchMedia("(prefers-reduced-motion: reduce)").matches
            )
              return;
            const rect = e.currentTarget.getBoundingClientRect();
            photoRef.current?.style.setProperty(
              "--tilt-x",
              `${-((e.clientY - rect.top) / rect.height - 0.5) * 7}deg`,
            );
            photoRef.current?.style.setProperty(
              "--tilt-y",
              `${((e.clientX - rect.left) / rect.width - 0.5) * 7}deg`,
            );
          }}
          onPointerLeave={resetTilt}
        >
          <div
            ref={photoRef}
            className={`viewer-photo${zoom ? " zoomed" : ""}`}
          >
            <img
              src={dish.image}
              alt={`Vista ampliada de ${dish.name}`}
              width="1000"
              height="1000"
            />
          </div>
        </div>
      )}
      <div className="viewer-toolbar glass">
        <span>
          <ArrowsOut size={16} />
          {dish.modelUrl && modelReady && !modelFailed
            ? "Modelo 3D · arrastra para girar"
            : "Fotografía interactiva"}
        </span>
        {!(dish.modelUrl && modelReady && !modelFailed) && (
          <button
            aria-label={zoom ? "Reducir fotografía" : "Ampliar fotografía"}
            aria-pressed={zoom}
            onClick={() => setZoom(!zoom)}
          >
            {zoom ? <Minus size={17} /> : <Plus size={17} />}{" "}
            {zoom ? "1×" : "1.4×"}
          </button>
        )}
      </div>
      {modelFailed && (
        <p className="viewer-notice">
          El modelo no está disponible. Puedes explorar la fotografía.
        </p>
      )}
    </div>
  );
}
