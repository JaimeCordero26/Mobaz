"use client";

import { useEffect, useRef, useState } from "react";

/* Video servido siempre desde /public (mismo origen) — sin dependencia de R2,
   que causaba video sin cargar cuando la conexión al bucket fallaba o era lenta. */
function mediaUrl(key: string): string {
  return `/${key.replace(/^\//, "")}`;
}

/* La red decide la calidad. Conexión lenta o modo ahorro → 720. */
type NavConn = {
  saveData?: boolean;
  effectiveType?: string;
  downlink?: number;
};

function getConnection(): NavConn | undefined {
  if (typeof navigator === "undefined") return undefined;
  return (navigator as unknown as { connection?: NavConn }).connection;
}

function pickLowQuality(): boolean {
  const c = getConnection();
  if (!c) return false;
  if (c.saveData) return true;
  if (c.effectiveType && /(^|\b)(slow-2g|2g|3g)\b/.test(c.effectiveType)) return true;
  if (typeof c.downlink === "number" && c.downlink > 0 && c.downlink < 2) return true;
  return false;
}

/* Solo si la conexión es demasiado mala se omite el video por completo y
   se deja únicamente la foto de fondo. Fuera de ese caso, siempre se intenta
   cargar el video (ya no depende de una red externa a R2). */
function isConnectionTooBad(): boolean {
  const c = getConnection();
  if (!c) return false;
  if (c.effectiveType && /(^|\b)(slow-2g|2g)\b/.test(c.effectiveType)) return true;
  if (typeof c.downlink === "number" && c.downlink > 0 && c.downlink < 0.5) return true;
  return false;
}

type Props = {
  /** Ruta local del video en alta calidad, dentro de /public, ej: "hero/hero-video.mp4" */
  hqKey: string;
  /** Ruta local del video 720p, dentro de /public, ej: "hero/hero-video-720.mp4" */
  sdKey: string;
  /** Imagen de fondo que carga de inmediato mientras baja el video */
  poster: string;
  className?: string;
  /** Clases de object-position (Tailwind), permite override solo en mobile via sm: */
  objectPositionClassName?: string;
};

export default function AdaptiveVideo({
  hqKey,
  sdKey,
  poster,
  className = "",
  objectPositionClassName = "object-[65%_center]",
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  /* Elegir fuente solo en cliente → evita mismatch de hidratación y
     permite leer la velocidad real de la red del visitante. */
  useEffect(() => {
    // Lectura única de la red en cliente al montar (no hay cascada de renders).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSrc(isConnectionTooBad() ? null : mediaUrl(pickLowQuality() ? sdKey : hqKey));
  }, [hqKey, sdKey]);

  /* Si el video ya estaba en caché, onLoadedData puede no dispararse:
     chequear readyState al montar la fuente. */
  useEffect(() => {
    const v = videoRef.current;
    // Video ya cacheado: onLoadedData no dispara, marcar cargado al montar la fuente.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (v && v.readyState >= 3) setLoaded(true);
  }, [src]);

  // Poster vive en /public (viaja con la app) → carga instantánea, sin R2.
  const posterUrl = poster.startsWith("http") ? poster : `/${poster.replace(/^\//, "")}`;

  return (
    <div className={`absolute inset-0 ${className}`} aria-hidden="true">
      {/* Imagen de fondo — carga instantánea, la página nunca espera al video */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={posterUrl}
          alt=""
          className={`absolute inset-0 w-full h-full object-cover ${objectPositionClassName}`}
        />

      {/* Video — arranca invisible, hace fade (shade) al terminar de cargar */}
      {src && (
        <video
          ref={videoRef}
          src={src}
          poster={posterUrl}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onLoadedData={() => setLoaded(true)}
          onCanPlay={() => setLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out ${objectPositionClassName} ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
