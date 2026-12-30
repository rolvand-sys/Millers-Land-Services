import { useState } from 'react';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCallModal } from '../context/CallContext';
import { useCms } from '../context/CmsContext';
import { resolveAssetUrl } from '../utils/assetUrl';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onOpenContractorTool: () => void;
  onOpenOwnerDashboard: () => void;
  onNavigateAdmin: () => void;
}

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=7901+4th+St+N+Suite+300+St+Petersburg+FL+33702';
const GOOGLE_BUSINESS_URL = 'https://share.google/vHWMXV1y2dSLpc1kQ';
const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61578610290635';
const INSTAGRAM_URL = 'https://www.instagram.com/millerlandservices/';
const STREET_ADDRESS = '7901 4th Street North, Suite 300';
const CITY_ZIP = 'St. Petersburg, FL 33702';
const SERVICE_BASE_TAG = 'Greater Tampa Bay Area · Pinellas & Hillsborough Counties';

export function Footer({
  onOpenContractorTool,
  onOpenOwnerDashboard,
  onNavigateAdmin,
}: FooterProps) {
  const { language, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const biz = cms.business;
  const hasPhone = Boolean(biz.phone && biz.phone.trim().length > 0);
  const heroCopy = cms.sections.hero;
  const footerCopy = cms.sections.footer;
  const [logoFailed, setLogoFailed] = useState(false);

  const mapLocationQuery = `${STREET_ADDRESS}, ${CITY_ZIP}`;

  return (
    <footer className="wood-grain-band text-[#E4ECE5] border-t-4 border-[#409444]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-24 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-[#8BA38E]/20">
          {/* Business Identity */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              {biz.logoUrl && !logoFailed ? (
                <>
                  <span className="rounded-xl overflow-hidden bg-black p-1 ring-2 ring-[#6BBF59]/80 shadow-md shrink-0 inline-flex items-center justify-center">
                    <img
                      src={resolveAssetUrl(biz.logoUrl)}
                      alt={biz.businessName}
                      referrerPolicy="no-referrer"
                      onError={() => setLogoFailed(true)}
                      className="h-14 w-14 object-contain"
                    />
                  </span>
                  <span className="font-display font-bold text-xl text-white leading-tight uppercase">
                    {biz.businessName}
                  </span>
                </>
              ) : (
                <div className="flex items-center gap-3">
                  <BrandMark size="lg" variant="dark" />
                  <span className="font-display font-bold text-lg sm:text-xl text-white leading-tight uppercase">
                    {biz.businessName}
                  </span>
                </div>
              )}
            </div>
            <p className="text-sm text-[#DCE6DD] leading-relaxed max-w-sm">
              {footerCopy.tagline[language]}
            </p>
            <p className="text-xs font-semibold text-[#A9E09B]">
              {heroCopy.licensedLabel[language]} · {heroCopy.spanishBadge[language]}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={GOOGLE_BUSINESS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#8BA38E]/30 bg-white/5 hover:bg-white/10 hover:border-[#6BBF59] px-2.5 py-1.5 text-xs font-semibold text-white transition-colors"
              >
                <span>Google</span>
                <ExternalLink className="w-3 h-3 text-[#6BBF59]" aria-hidden="true" />
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#8BA38E]/30 bg-white/5 hover:bg-white/10 hover:border-[#6BBF59] px-2.5 py-1.5 text-xs font-semibold text-white transition-colors"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3 h-3 text-[#6BBF59]" aria-hidden="true" />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#8BA38E]/30 bg-white/5 hover:bg-white/10 hover:border-[#6BBF59] px-2.5 py-1.5 text-xs font-semibold text-white transition-colors"
              >
                <span>Instagram</span>
                <ExternalLink className="w-3 h-3 text-[#6BBF59]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Contact & Office */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#6BBF59] uppercase">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#6BBF59] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-white font-medium">{STREET_ADDRESS}</p>
                  <p className="text-[#DCE6DD]">{CITY_ZIP}</p>
                  <p className="text-xs font-mono text-[#A9C2AC] mt-0.5">
                    {SERVICE_BASE_TAG}
                  </p>
                </div>
              </li>
              {hasPhone && (
                <li>
                  <a
                    href={biz.phoneHref}
                    onClick={(e) => {
                      e.preventDefault();
                      openCallModal();
                    }}
                    className="inline-flex items-center gap-2.5 text-white hover:text-[#A9E09B] font-mono tabular-nums transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#6BBF59] shrink-0" aria-hidden="true" />
                    <span>{biz.phone}</span>
                  </a>
                </li>
              )}
              {biz.email && (
                <li>
                  <a
                    href={`mailto:${biz.email}`}
                    className="inline-flex items-center gap-2.5 hover:text-[#A9E09B] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#6BBF59] shrink-0" aria-hidden="true" />
                    <span>{biz.email}</span>
                  </a>
                </li>
              )}
              <li>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white hover:text-[#A9E09B] transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-[#6BBF59] shrink-0" aria-hidden="true" />
                  <span>{language === 'es' ? 'Cómo llegar en Google Maps' : 'Google Maps Directions'}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-1">
                <ShieldCheck
                  className="w-4 h-4 text-[#E4ECE5] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-xs text-[#E4ECE5]">
                  {language === 'es'
                    ? '4.8★ en Google · Abierto 7 días · Residencial y Comercial'
                    : '4.8★ Google Rated · Open 7 Days · Residential & Commercial'}
                </span>
              </li>
            </ul>
          </div>

          {/* Hours & Service Areas */}
          <div className="lg:col-span-3 space-y-5">
            <div className="space-y-2">
              <h3 className="text-xs font-semibold tracking-wide text-[#6BBF59] uppercase">
                {t.footer.hoursTitle}
              </h3>
              <div className="flex items-start gap-2 text-xs font-mono text-white">
                <Clock className="w-3.5 h-3.5 text-[#6BBF59] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{biz.operatingHours[language]}</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xs font-semibold tracking-wide text-[#6BBF59] uppercase">
                {t.footer.serviceAreaTitle}
              </h3>
              <p className="text-sm text-[#DCE6DD] leading-relaxed">
                {biz.serviceArea}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#6BBF59] uppercase">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#estimator" className="hover:text-[#A9E09B] transition-colors">
                  {t.nav.estimator}
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-[#A9E09B] transition-colors">
                  {t.nav.schedule}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#A9E09B] transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#our-work" className="hover:text-[#A9E09B] transition-colors">
                  {t.nav.ourWork}
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#A9E09B] transition-colors">
                  {t.nav.reviews}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#A9E09B] transition-colors">
                  {t.nav.faq}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Location Map & Directions Bar */}
        <div className="py-8 border-b border-[#8BA38E]/20">
          <div className="rounded-xl overflow-hidden border border-[#8BA38E]/25 bg-[var(--cv-dark-card)]">
            <div className="px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#8BA38E]/15">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#6BBF59] shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    {language === 'es'
                      ? `Base Operativa: ${mapLocationQuery}`
                      : `Service Base: ${mapLocationQuery}`}
                  </p>
                  <p className="text-xs text-[#A9C2AC]">
                    {SERVICE_BASE_TAG}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white px-3.5 py-2 text-xs font-bold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Google Maps</span>
                </a>
              </div>
            </div>

            <div className="px-4 sm:px-5 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#0D141A] via-[#17222B] to-[#264D28]/65">
              <div className="space-y-1 max-w-2xl">
                <p className="text-sm font-medium text-[#F3F7F3]">
                  {language === 'es'
                    ? 'Sirviendo a St. Petersburg, Clearwater, Tampa y todo Tampa Bay: limpieza de terrenos, excavación, nivelación, demolición, acarreo, retiro de escombros, césped y piedra decorativa.'
                    : 'Serving St. Petersburg, Clearwater, Tampa & Greater Tampa Bay with land clearing, excavation, grading, demolition, hauling, junk removal, sod, hardscaping & rock installation.'}
                </p>
                <p className="text-xs text-[#A9C2AC]">
                  {language === 'es'
                    ? 'Agenda una visita gratis en el calendario o llama al (727) 580-3320 (Lun–Dom, 7 AM – 7 PM).'
                    : 'Schedule your free walkthrough on the calendar or call (727) 580-3320 (Mon–Sun, 7 AM – 7 PM).'}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 shrink-0">
                {biz.serviceCities.slice(0, 6).map((city) => (
                  <span
                    key={city}
                    className="rounded bg-[#0D141A]/90 border border-[#8BA38E]/30 px-2.5 py-1 text-xs font-medium text-[#F3F7F3]"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#DCE6DD]">
          <div className="flex flex-wrap items-center gap-3">
            <p>
              © {new Date().getFullYear()} {biz.businessName}. {footerCopy.rightsReserved[language]}
            </p>
            <a
              href="https://rafaellora.net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] border border-[#6BBF59]/35 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-colors whitespace-nowrap"
            >
              <span>Designed &amp; Developed by RafaelLora.net</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenOwnerDashboard}
              className="text-[#A9E09B] hover:text-white underline underline-offset-4 transition-colors cursor-pointer font-semibold"
            >
              {t.footer.ownerAgendaButton}
            </button>
            <button
              type="button"
              onClick={onOpenContractorTool}
              className="text-[#E4ECE5] hover:text-[#A9E09B] underline underline-offset-4 transition-colors cursor-pointer"
            >
              {t.footer.contractorToolButton}
            </button>
            <a
              href="/admin"
              onClick={(e) => {
                e.preventDefault();
                onNavigateAdmin();
              }}
              className="text-[#A9C2AC] hover:text-[#A9E09B] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Admin CMS
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
