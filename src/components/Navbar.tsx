import { Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { clinicConfig } from '../config/clinicConfig';
import { getPhoneHref, whatsappMessages } from '../utils/contact';
import { Logo } from './Logo';
import { WhatsAppButton } from './WhatsAppButton';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);

    return () => document.removeEventListener('keydown', handleEscape);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-surface/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
        <Logo />

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-8 lg:flex"
        >
          {clinicConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-[13px] font-semibold text-body transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-brand after:transition-all after:duration-200 hover:text-ink hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <WhatsAppButton
            message={whatsappMessages.appointment}
            size="sm"
            className="min-h-11 px-5"
            ariaLabel={`${clinicConfig.navCta} por WhatsApp`}
          >
            {clinicConfig.navCta}
          </WhatsAppButton>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-canvas lg:hidden"
        >
          {menuOpen ? (
            <X className="size-5" strokeWidth={1.8} aria-hidden="true" />
          ) : (
            <Menu className="size-5" strokeWidth={1.8} aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-line bg-surface px-4 pb-6 pt-3 lg:hidden"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col">
            {clinicConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-line/70 py-3.5 text-[15px] font-semibold text-body transition-colors hover:text-brand-dark"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <WhatsAppButton
              message={whatsappMessages.appointment}
              className="w-full"
              ariaLabel={`${clinicConfig.navCta} por WhatsApp`}
            >
              {clinicConfig.navCta}
            </WhatsAppButton>

            <a
              href={getPhoneHref()}
              className="inline-flex items-center justify-center gap-2 py-1 text-[13px] font-semibold text-muted transition-colors hover:text-ink"
            >
              <Phone className="size-4" strokeWidth={1.8} aria-hidden="true" />
              {clinicConfig.phoneDisplay}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
