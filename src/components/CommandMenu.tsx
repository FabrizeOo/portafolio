'use client';
// Paleta de comandos (⌘K / Ctrl+K) con cmdk: navegar, contactar, copiar el correo, descargar el CV.
import { Command } from 'cmdk';
import { ArrowRight, Copy, FileDown, Mail } from 'lucide-react';
import { toast } from 'sonner';
import { contact, nav, projects, whatsappHref } from '@/content';
import { scrollToTarget } from '@/lib/scroll';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './icons';

type Props = { open: boolean; onOpenChange: (o: boolean) => void };

const item =
  'flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm text-paper-dim data-[selected=true]:bg-paper/[0.06] data-[selected=true]:text-paper';
const group = 'cmdk-group';

export default function CommandMenu({ open, onOpenChange }: Props) {
  const run = (fn: () => void) => {
    onOpenChange(false);
    // Dejar que el diálogo cierre antes de mover el scroll.
    requestAnimationFrame(fn);
  };
  const openUrl = (url: string) => window.open(url, '_blank', 'noopener,noreferrer');
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      toast.success('Correo copiado', { description: contact.email });
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <Command.Dialog
      open={open}
      onOpenChange={onOpenChange}
      label="Paleta de comandos"
      loop
      overlayClassName="fixed inset-0 z-[60] bg-ink/70 backdrop-blur-sm"
      contentClassName="fixed left-1/2 top-[14vh] z-[61] w-[min(640px,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-[22px] border border-line bg-ink-2 shadow-2xl"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <span className="hud text-accent" aria-hidden="true">
          &gt;
        </span>
        <Command.Input
          placeholder="¿A dónde quieres ir?"
          className="h-14 w-full bg-transparent text-base text-paper outline-none placeholder:text-paper-faint"
        />
        <kbd className="hud rounded border border-line px-1.5 py-0.5 text-paper-faint">esc</kbd>
      </div>
      <Command.List className="max-h-[min(60vh,420px)] overflow-y-auto overscroll-contain p-2">
        <Command.Empty className="px-3 py-6 text-sm text-paper-faint">Sin resultados.</Command.Empty>

        <Command.Group heading="Contacto" className={group}>
          <Command.Item className={item} onSelect={() => run(() => openUrl(whatsappHref))}>
            <WhatsappIcon className="size-4" /> Escribir por WhatsApp
            <span className="hud ml-auto text-paper-faint">{contact.whatsappDisplay}</span>
          </Command.Item>
          <Command.Item className={item} onSelect={() => run(() => openUrl(contact.linkedin))}>
            <LinkedinIcon className="size-4" /> Abrir LinkedIn
          </Command.Item>
          <Command.Item className={item} onSelect={() => run(() => openUrl(contact.github))}>
            <GithubIcon className="size-4" /> Ver GitHub
          </Command.Item>
          <Command.Item className={item} value="copiar correo email" onSelect={() => run(copyEmail)}>
            <Copy className="size-4" aria-hidden="true" /> Copiar correo
          </Command.Item>
          <Command.Item className={item} value="enviar correo mail" onSelect={() => run(() => (window.location.href = `mailto:${contact.email}`))}>
            <Mail className="size-4" aria-hidden="true" /> Enviar un correo
          </Command.Item>
          <Command.Item className={item} value="descargar cv curriculum pdf" onSelect={() => run(() => openUrl(contact.cv))}>
            <FileDown className="size-4" aria-hidden="true" /> Descargar CV (PDF)
          </Command.Item>
        </Command.Group>

        <Command.Group heading="Secciones" className={group}>
          {[{ id: 'top', label: 'Inicio' }, { id: 'sobre-mi', label: 'Sobre mí' }, ...nav, { id: 'formacion', label: 'Formación' }].map(
            (n) => (
              <Command.Item key={n.id} className={item} value={`ir a ${n.label}`} onSelect={() => run(() => scrollToTarget(`#${n.id}`))}>
                <ArrowRight className="size-4" aria-hidden="true" /> {n.label}
              </Command.Item>
            ),
          )}
        </Command.Group>

        <Command.Group heading="Demos en vivo" className={group}>
          {projects
            .filter((p) => p.live)
            .map((p) => (
              <Command.Item key={p.slug} className={item} value={`demo ${p.title} ${p.kind}`} onSelect={() => run(() => openUrl(p.live!))}>
                <ArrowRight className="size-4 -rotate-45" aria-hidden="true" /> {p.title}
                <span className="ml-auto truncate pl-3 text-xs text-paper-faint">{p.kind}</span>
              </Command.Item>
            ))}
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
