import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import L from 'leaflet';
import {
  MapPin,
  Copy,
  Check,
  Send,
  Linkedin,
  Github,
  Instagram,
  Download,
  ArrowUpRight,
  Mountain,
  Maximize2,
  Hand,
  Lock,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PROFILE, type FieldSite, type UILabels } from '../data/portfolio';
import { useIsMobile } from '../hooks/useIsMobile';
import { useInViewOnce } from '../hooks/useInViewOnce';

interface FieldMapContactProps {
  labels: UILabels['contact'];
  sites: FieldSite[];
  onOpenProject: (projectId: string) => void;
}

export function FieldMapContact({ labels, sites, onOpenProject }: FieldMapContactProps) {
  const isMobile = useIsMobile();
  const { ref: contactGridRef, inView: contactInView } = useInViewOnce<HTMLDivElement>({
    threshold: 0.06,
    rootMargin: '0px',
  });
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersRef = useRef<Map<string, L.CircleMarker>>(new Map());

  const [selectedSiteId, setSelectedSiteId] = useState<string>('tnbts');
  const selectedSite = sites.find((s) => s.id === selectedSiteId) ?? sites[0];
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setLightboxIdx(null);
  }, [selectedSiteId]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const total = selectedSite.photos.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight' && total > 1) setLightboxIdx((i) => ((i ?? 0) + 1) % total);
      if (e.key === 'ArrowLeft' && total > 1) setLightboxIdx((i) => ((i ?? 0) - 1 + total) % total);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx, selectedSite.photos.length]);

  const [basemapMode, setBasemapMode] = useState<'topo' | 'satellite'>('topo');
  const [mapDragEnabled, setMapDragEnabled] = useState(() =>
    typeof window !== 'undefined' ? !window.matchMedia('(pointer: coarse)').matches : true
  );
  const [copied, setCopied] = useState(false);

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    const map = L.map(container, {
      center: [-7.95, 112.4],
      zoom: 7,
      scrollWheelZoom: false,
      dragging: !isTouchDevice,
      touchZoom: !isTouchDevice,
      zoomControl: true,
    });

    const topoLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Tiles &copy; Esri &mdash; World Topographic Map',
        maxZoom: 18,
      }
    ).addTo(map);
    tileLayerRef.current = topoLayer;

    L.polyline(
      sites.map((s) => s.coords),
      {
        color: '#1E4D3B',
        weight: 2,
        opacity: 0.55,
        dashArray: '6 8',
      }
    ).addTo(map);

    sites.forEach((site) => {
      const marker = L.circleMarker(site.coords, {
        radius: site.id === selectedSiteId ? 10 : 8,
        fillColor: site.id === selectedSiteId ? '#D97736' : '#1E4D3B',
        color: '#F5F3EC',
        weight: 2.5,
        fillOpacity: 0.95,
      }).addTo(map);

      marker.bindTooltip(`${site.name} (${site.elevation})`, {
        direction: 'top',
        offset: [0, -8],
      });

      marker.on('click', () => {
        setSelectedSiteId(site.id);
        map.flyTo(site.coords, 10, { duration: 0.85 });
      });

      markersRef.current.set(site.id, marker);
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      tileLayerRef.current = null;
      markersRef.current.clear();
    };
  }, []);

  // Update tooltips when language changes
  useEffect(() => {
    sites.forEach((site) => {
      const marker = markersRef.current.get(site.id);
      marker?.setTooltipContent(`${site.name} (${site.elevation})`);
    });
  }, [sites]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    const url =
      basemapMode === 'topo'
        ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
        : 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
    const attr =
      basemapMode === 'topo'
        ? 'Tiles &copy; Esri &mdash; World Topographic Map'
        : 'Tiles &copy; Esri &mdash; World Imagery';
    tileLayerRef.current = L.tileLayer(url, { attribution: attr, maxZoom: 18 }).addTo(map);
  }, [basemapMode]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    if (mapDragEnabled) {
      map.dragging.enable();
      map.touchZoom.enable();
    } else {
      map.dragging.disable();
      map.touchZoom.disable();
    }
  }, [mapDragEnabled]);

  useEffect(() => {
    markersRef.current.forEach((marker, id) => {
      const isSelected = id === selectedSiteId;
      marker.setStyle({
        radius: isSelected ? 10.5 : 8,
        fillColor: isSelected ? '#D97736' : '#1E4D3B',
      });
    });
  }, [selectedSiteId]);

  const handleSelectSite = (site: FieldSite) => {
    setSelectedSiteId(site.id);
    mapInstanceRef.current?.flyTo(site.coords, 10, { duration: 0.85 });
  };

  const handleResetMapView = () => {
    const map = mapInstanceRef.current;
    if (!map) return;
    const bounds = L.latLngBounds(sites.map((s) => s.coords));
    map.flyToBounds(bounds, { padding: [44, 44], maxZoom: 8, duration: 0.85 });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const buildEmailDraft = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Hi Yosanda,\n\n${messageText.trim()}\n\n— ${senderName.trim() || 'Visitor'}${
        senderEmail.trim() ? ` (${senderEmail.trim()})` : ''
      }`
    );
    return { subject, body };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { subject, body } = buildEmailDraft();
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 4500);
  };

  const handleOpenGmailWeb = () => {
    const { subject, body } = buildEmailDraft();
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PROFILE.email
    )}&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 bg-topo-light text-[#13221B] pt-12 pb-12 sm:pt-20 sm:pb-20 px-4 sm:px-8 border-t border-[#13221B]/10"
    >
      <div className="max-w-6xl mx-auto space-y-8 sm:space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3.5 sm:gap-4">
          <div className="space-y-1 sm:space-y-1.5">
            <h2 className="font-extrabold text-2xl sm:text-5xl tracking-[-0.03em] text-[#13221B]">
              {labels.heading}
            </h2>
            <p className="text-xs sm:text-base text-[#485B51] max-w-xl">{labels.sub}</p>
          </div>
          <a
            href={PROFILE.cvUrl}
            download="CV_Yosanda_Rifky_Saputra.pdf"
            className="inline-flex items-center gap-2 self-start sm:self-auto whitespace-nowrap shrink-0 px-5 py-2.5 rounded-full bg-[#13221B] hover:bg-[#1E4D3B] text-[#F4F1EA] text-sm font-semibold transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>{labels.downloadCv}</span>
          </a>
        </div>

        <div
          ref={isMobile ? contactGridRef : undefined}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          <div
            style={
              isMobile
                ? {
                    transition: 'transform 580ms cubic-bezier(0.22,1,0.36,1), opacity 500ms ease-out',
                    opacity: contactInView ? 1 : 0,
                    transform: contactInView
                      ? 'translate3d(0, 0, 0)'
                      : 'translate3d(0, 20px, 0)',
                  }
                : undefined
            }
            className="lg:col-span-7 rounded-3xl bg-white border border-[#13221B]/12 shadow-[0_18px_46px_rgba(19,34,27,0.08)] overflow-hidden flex flex-col transform-gpu"
          >
            <div className="p-4 sm:p-5 bg-[#FAF8F3] border-b border-[#13221B]/10 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap gap-2">
                {sites.map((site) => {
                  const isSelected = site.id === selectedSiteId;
                  return (
                    <button
                      key={site.id}
                      type="button"
                      onClick={() => handleSelectSite(site)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#1E4D3B] text-[#F4F1EA]'
                          : 'bg-white text-[#33463C] border border-[#13221B]/12 hover:border-[#1E4D3B]/40'
                      }`}
                    >
                      <MapPin
                        className={`w-3.5 h-3.5 ${
                          isSelected ? 'text-[#D97736]' : 'text-[#1E4D3B]'
                        }`}
                      />
                      <span>{site.shortLabel}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={handleResetMapView}
                  title={labels.allJava}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-white text-[#485B51] border border-[#13221B]/12 hover:border-[#1E4D3B]/45 hover:text-[#13221B] transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3 h-3" />
                  <span>{labels.allJava}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMapDragEnabled((prev) => !prev)}
                  className={`sm:hidden inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border transition-all active:scale-95 cursor-pointer ${
                    mapDragEnabled
                      ? 'bg-[#D97736] text-[#F4F1EA] border-[#D97736]'
                      : 'bg-white text-[#13221B] border-[#13221B]/16'
                  }`}
                >
                  {mapDragEnabled ? (
                    <>
                      <Lock className="w-3 h-3" />
                      <span>{labels.lockMap}</span>
                    </>
                  ) : (
                    <>
                      <Hand className="w-3 h-3 text-[#1E4D3B]" />
                      <span>{labels.unlockMap}</span>
                    </>
                  )}
                </button>

                <div className="inline-flex items-center p-0.5 rounded-full bg-white border border-[#13221B]/12 font-mono-tech text-[11px]">
                  <button
                    type="button"
                    onClick={() => setBasemapMode('topo')}
                    className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                      basemapMode === 'topo'
                        ? 'bg-[#13221B] text-[#F4F1EA]'
                        : 'text-[#485B51] hover:text-[#13221B]'
                    }`}
                  >
                    {labels.topo}
                  </button>
                  <button
                    type="button"
                    onClick={() => setBasemapMode('satellite')}
                    className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                      basemapMode === 'satellite'
                        ? 'bg-[#13221B] text-[#F4F1EA]'
                        : 'text-[#485B51] hover:text-[#13221B]'
                    }`}
                  >
                    {labels.satellite}
                  </button>
                </div>
              </div>
            </div>

            <div className="relative h-[250px] sm:h-[340px] w-full z-10">
              <div ref={mapContainerRef} className="w-full h-full" />
              {/* Scroll-safe shield on mobile while map is locked so page scrolling never gets hijacked */}
              {!mapDragEnabled && (
                <div
                  aria-hidden="true"
                  className="sm:hidden absolute inset-0 z-[1000] touch-pan-y bg-transparent"
                />
              )}
            </div>

            <div className="p-5 sm:p-6 bg-[#111E18] text-[#F4F1EA] flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-lg sm:text-xl tracking-[-0.02em] text-[#F4F1EA]">
                      {selectedSite.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 font-mono-tech text-xs text-[#D97736]">
                      <Mountain className="w-3.5 h-3.5" />
                      {selectedSite.elevation}
                    </span>
                  </div>
                  <p className="font-mono-tech text-xs text-[#9FB0A6]">
                    {selectedSite.region} ({selectedSite.coordLabel})
                  </p>
                  <p className="text-sm leading-relaxed text-[#D0DAD3] pt-1">
                    {selectedSite.summary}
                  </p>
                </div>

                {/* Integrated Location Photo Strip (replaces separate redundant collage section) */}
                {selectedSite.photos.length > 0 && (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedSite.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className={`grid gap-2.5 pt-1 ${
                        selectedSite.photos.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
                      }`}
                    >
                      {selectedSite.photos.map((photo, idx) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => setLightboxIdx(idx)}
                          className="group relative aspect-[16/10] rounded-xl overflow-hidden bg-[#0B1410] border border-[#F4F1EA]/14 hover:border-[#499F78]/70 transition-colors text-left touch-manipulation cursor-zoom-in"
                        >
                          <img
                            src={photo.src}
                            alt={photo.caption}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-center transition-transform duration-400 group-hover:scale-105"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1410]/80 via-transparent to-transparent" />
                          <span className="pointer-events-none absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-[#0B1410]/75 text-[#F4F1EA] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <ZoomIn className="w-3 h-3" />
                          </span>
                          <span className="pointer-events-none absolute inset-x-2 bottom-1.5 text-[10px] font-medium text-[#F4F1EA]/95 truncate">
                            {photo.caption}
                          </span>
                        </button>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#F4F1EA]/12">
                <span className="font-mono-tech text-xs text-[#499F78]">
                  {selectedSite.projectTitle}
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  {selectedSite.secondaryProjectId && selectedSite.secondaryProjectLabel && (
                    <button
                      type="button"
                      onClick={() => onOpenProject(selectedSite.secondaryProjectId!)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#9FB0A6] hover:text-[#F4F1EA] transition-colors cursor-pointer"
                    >
                      <span>{selectedSite.secondaryProjectLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenProject(selectedSite.relatedProjectId)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#F4F1EA] hover:text-[#D97736] transition-colors cursor-pointer"
                  >
                    <span>{labels.openCaseStudy}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div
            style={
              isMobile
                ? {
                    transition: 'transform 600ms cubic-bezier(0.22,1,0.36,1) 100ms, opacity 520ms ease-out 100ms',
                    opacity: contactInView ? 1 : 0,
                    transform: contactInView
                      ? 'translate3d(0, 0, 0)'
                      : 'translate3d(0, 22px, 0)',
                  }
                : undefined
            }
            className="lg:col-span-5 flex flex-col gap-5 sm:gap-6 transform-gpu"
          >
            <div className="rounded-2xl sm:rounded-3xl bg-white border border-[#13221B]/12 p-4 sm:p-6 shadow-[0_14px_38px_rgba(19,34,27,0.06)] space-y-4 sm:space-y-5">
              <div>
                <h3 className="font-bold text-xl tracking-[-0.02em] text-[#13221B]">
                  {labels.formTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#485B51] mt-0.5">{labels.formSub}</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#33463C] mb-1">
                    {labels.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={labels.namePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F3EC] border border-[#13221B]/14 text-base sm:text-sm text-[#13221B] placeholder:text-[#708379] focus:border-[#1E4D3B] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#33463C] mb-1">
                    {labels.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder={labels.emailPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F3EC] border border-[#13221B]/14 text-base sm:text-sm text-[#13221B] placeholder:text-[#708379] focus:border-[#1E4D3B] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-msg" className="block text-xs font-semibold text-[#33463C] mb-1">
                    {labels.messageLabel}
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={3}
                    required
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder={labels.messagePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F3EC] border border-[#13221B]/14 text-base sm:text-sm text-[#13221B] placeholder:text-[#708379] focus:border-[#1E4D3B] focus:outline-none resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1E4D3B] hover:bg-[#2D6A4F] active:scale-[0.98] text-[#F4F1EA] text-sm font-semibold transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{labels.sendBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleOpenGmailWeb}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FAF8F3] hover:bg-[#EAE6DA] active:scale-[0.98] text-[#13221B] border border-[#13221B]/16 text-sm font-semibold transition-all cursor-pointer"
                  >
                    <span>{labels.gmailWebBtn}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#B55D2D]" />
                  </button>
                </div>

                {submittedNotice && (
                  <p className="text-xs text-[#1E4D3B] font-medium">
                    {labels.sentNotice(PROFILE.email)}
                  </p>
                )}
              </form>
            </div>

            <div className="rounded-2xl sm:rounded-3xl bg-white border border-[#13221B]/12 p-4 sm:p-6 shadow-[0_14px_38px_rgba(19,34,27,0.06)] space-y-4">
              <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#F5F3EC] border border-[#13221B]/10">
                <div className="min-w-0">
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#5A6E63]">
                    {labels.directEmailLabel}
                  </div>
                  <div className="font-mono-tech text-xs sm:text-sm font-medium text-[#13221B] truncate">
                    {PROFILE.email}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#13221B] hover:bg-[#1E4D3B] active:scale-95 text-[#F4F1EA] text-xs font-semibold transition-all touch-manipulation cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#499F78]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? labels.copied : labels.copy}</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center sm:justify-between gap-1 px-2 sm:px-3 py-2.5 rounded-xl bg-[#FAF8F3] hover:bg-[#1E4D3B] hover:text-[#F4F1EA] border border-[#13221B]/10 text-[11px] sm:text-xs font-semibold transition-colors touch-manipulation"
                >
                  <span className="inline-flex items-center gap-1 sm:gap-1.5 truncate">
                    <Linkedin className="w-3.5 h-3.5 shrink-0" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="hidden sm:block w-3.5 h-3.5 opacity-60 shrink-0" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center sm:justify-between gap-1 px-2 sm:px-3 py-2.5 rounded-xl bg-[#FAF8F3] hover:bg-[#1E4D3B] hover:text-[#F4F1EA] border border-[#13221B]/10 text-[11px] sm:text-xs font-semibold transition-colors touch-manipulation"
                >
                  <span className="inline-flex items-center gap-1 sm:gap-1.5 truncate">
                    <Github className="w-3.5 h-3.5 shrink-0" />
                    GitHub
                  </span>
                  <ArrowUpRight className="hidden sm:block w-3.5 h-3.5 opacity-60 shrink-0" />
                </a>

                <a
                  href={PROFILE.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center sm:justify-between gap-1 px-2 sm:px-3 py-2.5 rounded-xl bg-[#FAF8F3] hover:bg-[#1E4D3B] hover:text-[#F4F1EA] border border-[#13221B]/10 text-[11px] sm:text-xs font-semibold transition-colors touch-manipulation"
                >
                  <span className="inline-flex items-center gap-1 sm:gap-1.5 truncate">
                    <Instagram className="w-3.5 h-3.5 shrink-0" />
                    Instagram
                  </span>
                  <ArrowUpRight className="hidden sm:block w-3.5 h-3.5 opacity-60 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <footer className="pt-8 border-t border-[#13221B]/12 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left text-xs text-[#485B51]">
          <div>
            &copy; 2027 <strong className="text-[#13221B]">{PROFILE.name}</strong> —{' '}
            {labels.footerDegree}
          </div>
          <div className="font-mono-tech text-[11px] text-[#5A6E63]">{labels.footerRight}</div>
        </footer>
      </div>

      {/* Location Photo Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && selectedSite.photos[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[90] bg-[#0B1410]/88 backdrop-blur-md flex items-center justify-center p-4 overscroll-contain"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-[#F5F3EC] rounded-3xl overflow-hidden shadow-2xl border border-[#F4F1EA]/20"
            >
              <div
                onTouchStart={(e) => {
                  touchStartX.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  if (touchStartX.current === null || selectedSite.photos.length <= 1) return;
                  const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
                  const delta = endX - touchStartX.current;
                  touchStartX.current = null;
                  if (Math.abs(delta) < 40) return;
                  const total = selectedSite.photos.length;
                  setLightboxIdx((i) =>
                    delta < 0 ? ((i ?? 0) + 1) % total : ((i ?? 0) - 1 + total) % total
                  );
                }}
                className="relative bg-[#0B1410] flex items-center justify-center select-none touch-pan-y"
              >
                <img
                  src={selectedSite.photos[lightboxIdx].src}
                  alt={selectedSite.photos[lightboxIdx].caption}
                  className="w-full max-h-[70vh] object-contain"
                />
                <span className="absolute top-3 left-3 font-mono-tech text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#0B1410]/80 text-[#F4F1EA] border border-[#F4F1EA]/15">
                  {lightboxIdx + 1} / {selectedSite.photos.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close photo"
                  className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#0B1410]/82 text-[#F4F1EA] flex items-center justify-center hover:bg-[#2D6A4F] active:scale-95 transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                {selectedSite.photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx(
                          (i) =>
                            ((i ?? 0) - 1 + selectedSite.photos.length) %
                            selectedSite.photos.length
                        )
                      }
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1410]/80 hover:bg-[#2D6A4F] text-[#F4F1EA] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx((i) => ((i ?? 0) + 1) % selectedSite.photos.length)
                      }
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1410]/80 hover:bg-[#2D6A4F] text-[#F4F1EA] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
              <div className="p-4 sm:p-5 flex items-center justify-between gap-4">
                <div>
                  <div className="font-bold text-sm sm:text-base text-[#13221B]">
                    {selectedSite.photos[lightboxIdx].caption}
                  </div>
                  <div className="text-xs text-[#485B51]">{selectedSite.name}</div>
                </div>
                <span className="shrink-0 inline-flex items-center gap-1.5 font-mono-tech text-xs px-2.5 py-1 rounded-full bg-[#1E4D3B]/10 text-[#1E4D3B]">
                  <Mountain className="w-3.5 h-3.5" />
                  {selectedSite.elevation}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
