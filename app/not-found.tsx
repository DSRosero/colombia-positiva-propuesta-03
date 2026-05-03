import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
      <span className="font-heading font-300 text-8xl text-borde leading-none mb-4">404</span>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 border-t border-borde" />
        <span className="w-1.5 h-1.5 rounded-full bg-dorado block" />
        <div className="w-8 border-t border-borde" />
      </div>
      <h1 className="font-heading font-500 text-2xl text-carbon mb-3">
        Página no encontrada
      </h1>
      <p className="font-sans font-300 text-humo text-sm max-w-xs leading-relaxed mb-8">
        Lo sentimos, esta página no existe. Pero hay muchas historias positivas esperándote en la portada.
      </p>
      <Link
        href="/"
        className="font-sans font-700 text-xs tracking-widest uppercase text-carbon border-b border-carbon pb-0.5 hover:text-dorado hover:border-dorado transition-colors"
      >
        Volver a la portada →
      </Link>
    </div>
  );
}
