import {
  ArrowCounterClockwise,
  ArrowLeft,
  ArrowRight,
  ArrowsOut,
  HandSwipeLeft,
  Minus,
  Plus,
  Cube,
} from "@phosphor-icons/react";
import { createElement, useEffect, useRef, useState } from "react";
import type { Dish } from "../types/dish";
import {
  frameFromDrag,
  orbitCamera,
  scaledCamera,
  wrapFrame,
  type Camera,
} from "../lib/viewer";

type SketchfabApi = {
  start: () => void;
  stop: () => void;
  addEventListener: (name: string, callback: () => void) => void;
  getCameraLookAt: (callback: (error: unknown, camera: Camera) => void) => void;
  setCameraLookAt: (
    position: number[],
    target: number[],
    duration?: number,
  ) => void;
};
type SketchfabConstructor = new (
  version: string,
  iframe: HTMLIFrameElement,
) => {
  init: (
    uid: string,
    options: Record<string, unknown> & {
      success: (api: SketchfabApi) => void;
      error: () => void;
    },
  ) => void;
};
type ModelElement = HTMLElement & {
  cameraOrbit: string;
  fieldOfView: string;
  getCameraOrbit: () => { theta: number; phi: number; radius: number };
};
let sketchfabPromise: Promise<SketchfabConstructor> | null = null;
let modelViewerPromise: Promise<void> | null = null;
function loadSketchfab(): Promise<SketchfabConstructor> {
  const global = window as Window & { Sketchfab?: SketchfabConstructor };
  if (global.Sketchfab) return Promise.resolve(global.Sketchfab);
  if (!sketchfabPromise)
    sketchfabPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src =
        "https://static.sketchfab.com/api/sketchfab-viewer-1.12.1.js";
      script.onload = () =>
        global.Sketchfab
          ? resolve(global.Sketchfab)
          : reject(new Error("Visor no disponible"));
      script.onerror = () => {
        sketchfabPromise = null;
        script.remove();
        reject(new Error("Visor no disponible"));
      };
      document.head.append(script);
    });
  return sketchfabPromise;
}
function loadModelViewer(): Promise<void> {
  if (customElements.get("model-viewer")) return Promise.resolve();
  if (!modelViewerPromise)
    modelViewerPromise = new Promise((resolve, reject) => {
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
        reject(new Error("Visor no disponible"));
      };
      document.head.append(script);
    });
  return modelViewerPromise;
}

export function DishViewer3D({ dish }: { dish: Dish }) {
  const shellRef = useRef<HTMLDivElement>(null),
    iframeRef = useRef<HTMLIFrameElement>(null),
    imageRef = useRef<HTMLImageElement>(null);
  const modelRef = useRef<ModelElement | null>(null),
    apiRef = useRef<SketchfabApi | null>(null),
    initialCamera = useRef<Camera | null>(null);
  const frameIndex = useRef(0),
    frameCounter = useRef<HTMLOutputElement>(null),
    animationFrame = useRef<number | null>(null),
    drag = useRef<{ x: number; frame: number } | null>(null);
  const [active, setActive] = useState(false),
    [ready, setReady] = useState(false),
    [modelModuleReady, setModelModuleReady] = useState(false),
    [failed, setFailed] = useState(false),
    [zoom, setZoom] = useState(1),
    [expanded, setExpanded] = useState(false);
  const frames =
    dish.frames360 && dish.frames360.length > 1 ? dish.frames360 : null;
  const isModel = Boolean(dish.modelUrl || dish.sketchfabUid),
    supports360 = isModel || Boolean(frames),
    attribution = dish.viewerAttribution;
  const reducedMotion = () =>
    matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (!active || !dish.sketchfabUid || !iframeRef.current) return;
    let cancelled = false;
    const timeout = setTimeout(() => {
      if (!cancelled) setFailed(true);
    }, 45000);
    void loadSketchfab()
      .then((Sketchfab) => {
        if (cancelled || !iframeRef.current) return;
        new Sketchfab("1.12.1", iframeRef.current).init(dish.sketchfabUid!, {
          autostart: 1,
          autospin: 0,
          camera: 0,
          ui_infos: 0,
          ui_controls: 1,
          ui_help: 0,
          ui_settings: 0,
          ui_inspector: 0,
          ui_annotations: 0,
          success(api) {
            if (cancelled) {
              api.stop();
              return;
            }
            apiRef.current = api;
            api.addEventListener("viewerready", () => {
              if (cancelled) return;
              clearTimeout(timeout);
              setReady(true);
              setFailed(false);
              api.getCameraLookAt((error, camera) => {
                if (!error && !cancelled) initialCamera.current = camera;
              });
            });
            api.start();
          },
          error() {
            if (!cancelled) {
              clearTimeout(timeout);
              setFailed(true);
            }
          },
        });
      })
      .catch(() => {
        if (!cancelled) {
          clearTimeout(timeout);
          setFailed(true);
        }
      });
    return () => {
      cancelled = true;
      clearTimeout(timeout);
      apiRef.current?.stop();
      apiRef.current = null;
    };
  }, [active, dish.sketchfabUid]);
  useEffect(() => {
    if (!active || !dish.modelUrl) return;
    let cancelled = false;
    void loadModelViewer()
      .then(() => {
        if (!cancelled) setModelModuleReady(true);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [active, dish.modelUrl]);
  useEffect(() => {
    const model = modelRef.current;
    if (!model) return;
    const onLoad = () => setReady(true),
      onError = () => setFailed(true);
    model.addEventListener("load", onLoad);
    model.addEventListener("error", onError);
    return () => {
      model.removeEventListener("load", onLoad);
      model.removeEventListener("error", onError);
    };
  }, [modelModuleReady]);
  useEffect(() => {
    if (!active || !frames) return;
    let cancelled = false;
    const images = frames.map((src) => {
      const image = new Image();
      image.src = src;
      return image;
    });
    void Promise.all(images.map((image) => image.decode()))
      .then(() => {
        if (!cancelled) setReady(true);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [active, frames]);
  useEffect(
    () => () => {
      if (animationFrame.current !== null)
        cancelAnimationFrame(animationFrame.current);
    },
    [],
  );
  useEffect(() => {
    const onFullscreenChange = () =>
      setExpanded(document.fullscreenElement === shellRef.current);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);
  useEffect(() => {
    if (!active || !dish.modelUrl || ready || failed) return;
    const timeout = setTimeout(() => setFailed(true), 45000);
    return () => clearTimeout(timeout);
  }, [active, dish.modelUrl, ready, failed]);
  useEffect(() => {
    if (!expanded || document.fullscreenElement) return;
    const dialog = shellRef.current?.closest("dialog");
    const dismissExpanded = (event: Event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
      setExpanded(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismissExpanded(event);
    };
    document.addEventListener("keydown", onKey, true);
    dialog?.addEventListener("cancel", dismissExpanded, true);
    return () => {
      document.removeEventListener("keydown", onKey, true);
      dialog?.removeEventListener("cancel", dismissExpanded, true);
    };
  }, [expanded]);

  function showFrame(index: number) {
    if (!frames) return;
    frameIndex.current = wrapFrame(index, frames.length);
    if (animationFrame.current !== null)
      cancelAnimationFrame(animationFrame.current);
    animationFrame.current = requestAnimationFrame(() => {
      if (imageRef.current) imageRef.current.src = frames[frameIndex.current];
      if (frameCounter.current)
        frameCounter.current.value = `${frameIndex.current + 1} / ${frames.length}`;
    });
  }
  function reset() {
    setZoom(1);
    showFrame(0);
    const camera = initialCamera.current;
    if (camera)
      apiRef.current?.setCameraLookAt(
        camera.position,
        camera.target,
        reducedMotion() ? 0 : 0.4,
      );
    if (modelRef.current) {
      modelRef.current.cameraOrbit = "0deg 75deg 105%";
      modelRef.current.fieldOfView = "30deg";
    }
  }
  function changeZoom(direction: number) {
    if (dish.sketchfabUid && ready && apiRef.current) {
      const api = apiRef.current;
      api.getCameraLookAt((error, camera) => {
        if (error) return;
        const next = scaledCamera(camera, direction > 0 ? 0.8 : 1.25);
        api.setCameraLookAt(
          next.position,
          next.target,
          reducedMotion() ? 0 : 0.25,
        );
      });
    } else if (dish.modelUrl && ready && modelRef.current) {
      const next = Math.min(2, Math.max(1, zoom + direction * 0.2));
      setZoom(next);
      modelRef.current.fieldOfView = `${30 / next}deg`;
    } else
      setZoom((current) =>
        Math.min(2, Math.max(1, current + direction * 0.25)),
      );
  }
  function rotate(direction: number) {
    if (!active || !ready || failed) return;
    const angle = (direction * Math.PI) / 6;
    if (dish.sketchfabUid && apiRef.current) {
      const api = apiRef.current;
      api.getCameraLookAt((error, camera) => {
        if (error) return;
        const next = orbitCamera(camera, angle);
        api.setCameraLookAt(
          next.position,
          next.target,
          reducedMotion() ? 0 : 0.3,
        );
      });
    } else if (dish.modelUrl && modelRef.current) {
      const camera = modelRef.current.getCameraOrbit();
      modelRef.current.cameraOrbit = `${camera.theta + angle}rad ${camera.phi}rad ${camera.radius}m`;
    } else if (frames) showFrame(frameIndex.current + direction);
  }
  function expand() {
    if (document.fullscreenElement) {
      void document.exitFullscreen();
      setExpanded(false);
      return;
    }
    if (!expanded && shellRef.current?.requestFullscreen) {
      void shellRef.current.requestFullscreen().catch(() => setExpanded(true));
    } else setExpanded(!expanded);
  }

  return (
    <div
      ref={shellRef}
      className={`dish-viewer${expanded ? " viewer-expanded" : ""}`}
    >
      <div className="viewer-stage">
        {active && dish.sketchfabUid && !failed ? (
          <iframe
            ref={iframeRef}
            title={`Vista 360° real de ${dish.name}`}
            className="viewer-embed real-model"
            allow="autoplay; fullscreen; xr-spatial-tracking"
            allowFullScreen
          />
        ) : active && dish.modelUrl && modelModuleReady && !failed ? (
          createElement("model-viewer", {
            ref: (element: ModelElement | null) => {
              modelRef.current = element;
            },
            src: dish.modelUrl,
            alt: `Modelo 3D de ${dish.name}`,
            "camera-controls": true,
            "camera-orbit": "0deg 75deg 105%",
            "touch-action": "pan-y",
            "shadow-intensity": "1",
            className: "real-model",
          })
        ) : (
          <div
            className={`photo-perspective${active && frames && !failed ? " viewer-frames" : ""}`}
            tabIndex={active && frames ? 0 : undefined}
            role={active && frames ? "img" : undefined}
            aria-label={
              active && frames
                ? `Fotografía 360° de ${dish.name}. Usa las flechas para girar.`
                : undefined
            }
            onKeyDown={(e) => {
              if (!active || !frames) return;
              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                e.preventDefault();
                showFrame(
                  frameIndex.current + (e.key === "ArrowRight" ? 1 : -1),
                );
              }
            }}
            onPointerDown={(e) => {
              if (!active || !frames || !ready) return;
              drag.current = { x: e.clientX, frame: frameIndex.current };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (!drag.current || !frames) return;
              showFrame(
                frameFromDrag(
                  drag.current.frame,
                  e.clientX - drag.current.x,
                  e.currentTarget.clientWidth,
                  frames.length,
                ),
              );
            }}
            onPointerUp={() => {
              drag.current = null;
            }}
            onPointerCancel={() => {
              drag.current = null;
            }}
          >
            <div
              className="viewer-photo"
              style={{ transform: `scale(${zoom})` }}
            >
              <img
                ref={imageRef}
                src={active && frames && !failed ? frames[0] : dish.image}
                alt={dish.name}
                width="1000"
                height="1000"
                draggable={false}
              />
            </div>
          </div>
        )}
        {supports360 && !active && (
          <div className="viewer-start">
            <button
              type="button"
              className="button-primary"
              onClick={() => {
                setActive(true);
                setFailed(false);
              }}
            >
              <Cube size={21} />
              Abrir vista 360°
            </button>
            <p>
              {isModel
                ? "Gira el modelo con el dedo o el cursor."
                : "Recorre las fotografías del mismo plato."}
            </p>
          </div>
        )}
        {active && !ready && !failed && (
          <div className="viewer-loading" role="status">
            <span className="viewer-loading-mark" />
            <p>Cargando vista 360°…</p>
          </div>
        )}
        {failed && (
          <div className="viewer-error" role="status">
            <p>
              No pudimos abrir la vista 360°. La fotografía sigue disponible.
            </p>
            {attribution && (
              <a
                className="text-link"
                href={attribution.url}
                target="_blank"
                rel="noreferrer"
              >
                Abrir modelo original
              </a>
            )}
          </div>
        )}
      </div>
      <div className="viewer-toolbar glass">
        <span>
          <HandSwipeLeft size={17} />
          {active && ready && !failed
            ? frames
              ? "Fotografía 360° · arrastra"
              : "Modelo 3D · arrastra para girar"
            : supports360
              ? isModel
                ? "Vista previa del modelo"
                : "Vista previa de la secuencia"
              : "Fotografía del plato"}
        </span>
        <div className="viewer-controls">
          {supports360 && (
            <>
              <button
                type="button"
                aria-label="Girar a la izquierda"
                onClick={() => rotate(-1)}
                disabled={!active || !ready || failed}
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                aria-label="Girar a la derecha"
                onClick={() => rotate(1)}
                disabled={!active || !ready || failed}
              >
                <ArrowRight size={18} />
              </button>
            </>
          )}
          <button type="button" aria-label="Restablecer vista" onClick={reset}>
            <ArrowCounterClockwise size={18} />
          </button>
          <button
            type="button"
            aria-label="Reducir visualización"
            onClick={() => changeZoom(-1)}
            disabled={active && !ready && !failed}
          >
            <Minus size={18} />
          </button>
          <button
            type="button"
            aria-label="Ampliar visualización"
            onClick={() => changeZoom(1)}
            disabled={active && !ready && !failed}
          >
            <Plus size={18} />
          </button>
          <button
            type="button"
            aria-label={expanded ? "Cerrar vista ampliada" : "Ampliar visor"}
            onClick={expand}
          >
            <ArrowsOut size={18} />
          </button>
        </div>
        {active && frames && (
          <output
            ref={frameCounter}
            className="viewer-frame-counter"
            aria-label="Ángulo"
          >
            1 / {frames.length}
          </output>
        )}
      </div>
      {attribution && (
        <p className="viewer-credit">
          {attribution.reference && (
            <span>
              Modelo 3D de referencia · no es una captura del restaurante.{" "}
            </span>
          )}
          <a href={attribution.url} target="_blank" rel="noreferrer">
            {attribution.author} · {attribution.license}
          </a>
        </p>
      )}
      {!supports360 && (
        <p className="viewer-photo-note">
          Fotografía de referencia. Vista 360° disponible solo en platos con una
          captura completa.
        </p>
      )}
    </div>
  );
}
