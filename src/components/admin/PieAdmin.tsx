import type { ConfigTienda } from "@/lib/tienda/config";
import { enlaceWhatsApp, formatearCelular } from "@/lib/whatsapp";

/**
 * Pie del panel: nombre y datos de contacto de la empresa, leídos de la configuración
 * (los mismos que se editan en «Configuración» y se ven en el pie de la tienda). Así
 * quien administra tiene a mano a dónde llamar o escribir. No se imprime.
 */
export function PieAdmin({ config }: { config: ConfigTienda }) {
  const { empresa, whatsapp } = config;
  const datos = [
    empresa.direccion,
    empresa.horarios,
  ].filter((d): d is string => Boolean(d));

  return (
    <footer className="mt-8 border-t bg-background px-4 py-4 text-xs text-muted-foreground md:px-8 print:hidden">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span className="font-semibold text-foreground">{empresa.nombre}</span>
        {datos.map((d) => (
          <span key={d}>{d}</span>
        ))}
        {whatsapp ? (
          <a
            href={enlaceWhatsApp(whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-2 hover:text-foreground hover:underline"
          >
            WhatsApp {formatearCelular(whatsapp)}
          </a>
        ) : null}
        {empresa.correo ? (
          <a href={`mailto:${empresa.correo}`} className="break-all underline-offset-2 hover:text-foreground hover:underline">
            {empresa.correo}
          </a>
        ) : null}
      </div>
    </footer>
  );
}
