import React, { useState, useMemo } from 'react';
import { telemetry } from '../utils/telemetry';
import {
  Orbit,
  LayoutGrid,
  Activity,
  Zap,
  Layers,
  Eye,
  Cpu,
  Globe2,
  ShieldCheck,
} from 'lucide-react';
import {
  UnrealEngineLogo,
  EpicGamesLogo,
  NvidiaLogo,
  AwsLogo,
  CesiumLogo,
  GoogleMapsLogo,
  MetaLogo,
  AppleLogo,
  AutodeskLogo,
  ElevenLabsLogo,
  SamsungLogo,
  EpsonLogo,
  AnthropicLogo,
  MatterportEmblem,
} from './TechLogos';
import { images } from '../data/mock';

const TECH_PARTNERS = [
  {
    id: 'unreal',
    name: 'Unreal Engine 5',
    vendor: 'Epic Games',
    category: 'Engine Pipeline',
    layer: '3d',
    tag: 'Nanite & Lumen',
    description:
      'Virtual micro-polygon geometry and dynamic global illumination rendering residential interiors and exteriors live at high frame rates.',
    stats: '60 FPS Ultra-HD',
    latency: '< 16.6ms Frame',
    coords: { x: -14, y: -18 },
    Logo: UnrealEngineLogo,
    logoClass: 'w-7 h-7',
  },
  {
    id: 'nvidia',
    name: 'NVIDIA RTX',
    vendor: 'NVIDIA Corporation',
    category: 'GPU Cloud Streaming',
    layer: '3d',
    tag: 'DLSS & RTX Cloud',
    description:
      'Hardware ray reconstruction and dedicated RTX cloud streaming delivering crisp interactive scenes straight to standard mobile and laptop browsers.',
    stats: 'Sub-50ms Stream',
    latency: 'DLSS Neural',
    coords: { x: 14, y: -18 },
    Logo: NvidiaLogo,
    logoClass: 'w-7 h-7',
  },
  {
    id: 'epic',
    name: 'Epic Games',
    vendor: 'Epic Games Ecosystem',
    category: 'Surface Materials',
    layer: '3d',
    tag: 'Quixel Megascans',
    description:
      'Scanned Italian marbles, veneers, stone tiles, and physically calibrated architectural materials matching developer finish schedules.',
    stats: 'Calibrated PBR',
    latency: 'Physical Shaders',
    coords: { x: -30, y: -30 },
    Logo: EpicGamesLogo,
    logoClass: 'w-7 h-7',
  },
  {
    id: 'cesium',
    name: 'Cesium 3D',
    vendor: 'Cesium GS',
    category: 'Geospatial Terrain',
    layer: 'cloud',
    tag: '3D Tiles OGC',
    description:
      'Open-standard geospatial terrain and surrounding urban elevation context anchoring view corridors accurately across forty residential floors.',
    stats: 'WGS84 Accurate',
    latency: 'OGC 3D Tiles',
    coords: { x: -19, y: 17 },
    Logo: CesiumLogo,
    logoClass: 'w-7 h-7',
  },
  {
    id: 'aws',
    name: 'AWS Cloud',
    vendor: 'Amazon Web Services',
    category: 'Global Edge Delivery',
    layer: 'cloud',
    tag: 'CloudFront CDN',
    description:
      'Multi-region edge infrastructure ensuring NRI buyers across Dubai, London, Singapore, and the US load interactive walkthrough links smoothly.',
    stats: 'Global Edge POPs',
    latency: 'High Availability',
    coords: { x: 19, y: 17 },
    Logo: AwsLogo,
    logoClass: 'w-9 h-7',
  },
  {
    id: 'google-maps',
    name: 'Google 3D Maps',
    vendor: 'Google Cloud Geospatial',
    category: 'Urban Surrounding Mesh',
    layer: 'cloud',
    tag: 'Photorealistic 3D',
    description:
      'Surrounding city blocks, arterial highways, and coastline geometry aligned strictly to plot boundaries and cardinal solar orientation.',
    stats: '2,500+ Cities',
    latency: 'Geospatial Mesh',
    coords: { x: 30, y: -30 },
    Logo: GoogleMapsLogo,
    logoClass: 'w-7 h-7',
  },
  {
    id: 'meta',
    name: 'Meta Quest & WebXR',
    vendor: 'Meta Platforms',
    category: 'Untethered WebXR',
    layer: 'spatial',
    tag: 'Browser WebXR',
    description:
      'Zero-install browser WebXR support available when developer experience galleries include untethered headset walk-ins.',
    stats: 'WebXR Ready',
    latency: '90Hz Refresh',
    coords: { x: -36, y: -2 },
    Logo: MetaLogo,
    logoClass: 'w-8 h-7',
  },
  {
    id: 'apple',
    name: 'Apple Vision Pro',
    vendor: 'Apple Inc.',
    category: 'Spatial Computing',
    layer: 'spatial',
    tag: 'visionOS Optics',
    description:
      'High-density spatial optical clarity supported for private promoter suites and penthouse flagship previews.',
    stats: 'Micro-OLED 4K',
    latency: 'Stereo Optics',
    coords: { x: 36, y: -2 },
    Logo: AppleLogo,
    logoClass: 'w-7 h-7',
  },
  {
    id: 'autodesk',
    name: 'Autodesk BIM',
    vendor: 'Autodesk Inc.',
    category: 'CAD / BIM Pipeline',
    layer: '3d',
    tag: 'Revit & 3ds Max',
    description:
      'Direct ingestion of architectural CAD, Revit, and BIM blueprints enabling 2 to 4 week developer deployments without manual geometry rebuilding.',
    stats: '2–4 Week Build',
    latency: 'IFC / RVT Native',
    coords: { x: -32, y: 29 },
    Logo: AutodeskLogo,
    logoClass: 'w-7 h-7',
  },
  {
    id: 'matterport',
    name: 'Matterport & Scans',
    vendor: 'Matterport Inc.',
    category: 'LiDAR Reality Capture',
    layer: '3d',
    tag: 'As-Built LiDAR',
    description:
      'Centimeter-accurate LiDAR interior captures aligned directly alongside upcoming floor configurations and material options.',
    stats: 'LiDAR Verified',
    latency: 'Point Cloud Sync',
    coords: { x: -11, y: 33 },
    Logo: MatterportEmblem,
    logoClass: 'w-7 h-7',
  },
  {
    id: 'elevenlabs',
    name: 'ElevenLabs AI',
    vendor: 'ElevenLabs',
    category: 'Multilingual Audio',
    layer: 'ai',
    tag: 'ElevenLabs Grants',
    description:
      'Multilingual voice narration workflows supporting guided project orientation across Indian and international buyer languages.',
    stats: '29+ Languages',
    latency: 'Low-Latency TTS',
    coords: { x: 11, y: 33 },
    Logo: ElevenLabsLogo,
    logoClass: 'w-7 h-7',
  },
  {
    id: 'samsung',
    name: 'Samsung Enterprise',
    vendor: 'Samsung Electronics',
    category: 'Gallery MicroLED',
    layer: 'spatial',
    tag: 'The Wall Displays',
    description:
      'Synchronized control pairing large-format MicroLED gallery walls directly with handheld advisor tablets inside sales lounges.',
    stats: '8K HDR Native',
    latency: 'Multi-Panel Sync',
    coords: { x: 32, y: 29 },
    Logo: SamsungLogo,
    logoClass: 'w-12 h-6',
  },
  {
    id: 'epson',
    name: 'Epson Pro Laser',
    vendor: 'Epson America',
    category: 'Gallery Projection',
    layer: 'spatial',
    tag: 'Multi-Projector',
    description:
      'Geometric blending and color calibration supporting wrap-around architectural projection rooms at experience centers.',
    stats: '30,000 Lumens',
    latency: '3LCD Laser Array',
    coords: { x: 0, y: -35 },
    Logo: EpsonLogo,
    logoClass: 'w-12 h-6',
  },
  {
    id: 'anthropic',
    name: 'Claude AI',
    vendor: 'Anthropic PBC',
    category: 'Spatial Copilot R&D',
    layer: 'ai',
    tag: 'Claude Startups',
    description:
      'Natural language buyer assistance workflows exploring sunlight hours, apartment dimensions, and finish comparisons.',
    stats: 'Claude Startups',
    latency: 'Reasoning Core',
    coords: { x: 0, y: 24 },
    Logo: AnthropicLogo,
    logoClass: 'w-7 h-7',
  },
];

const ARCHITECTURE_LAYERS = [
  { id: 'all', label: 'All Partners', count: 14, icon: Orbit },
  { id: '3d', label: 'Engine & BIM', count: 5, icon: Cpu },
  { id: 'cloud', label: 'Cloud & Maps', count: 3, icon: Globe2 },
  { id: 'spatial', label: 'Gallery Hardware', count: 4, icon: Eye },
  { id: 'ai', label: 'AI Ecosystems', count: 2, icon: Layers },
];

const TechStackShowcase = () => {
  const [activePartnerId, setActivePartnerId] = useState('unreal');
  const [hoveredPartnerId, setHoveredPartnerId] = useState(null);
  const [viewMode, setViewMode] = useState('diagram'); // 'diagram' | 'matrix'
  const [selectedLayer, setSelectedLayer] = useState('all');

  const activePartner = useMemo(() => {
    return (
      TECH_PARTNERS.find((p) => p.id === (hoveredPartnerId || activePartnerId)) ||
      TECH_PARTNERS[0]
    );
  }, [hoveredPartnerId, activePartnerId]);

  const filteredPartners = useMemo(() => {
    if (selectedLayer === 'all') return TECH_PARTNERS;
    return TECH_PARTNERS.filter((p) => p.layer === selectedLayer);
  }, [selectedLayer]);

  const handleSelectPartner = (partner) => {
    setActivePartnerId(partner.id);
    telemetry.ctaClick(`tech_partner_${partner.id}`);
  };

  return (
    <div id="industry-leaders">
      {/* Header & Clean Mode Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6">
        <div>
          <h2 className="text-2xl sm:text-4xl font-medium text-[#0A0B0A] tracking-[-0.03em] leading-[1.08]">
            Built on production 3D and cloud standards.
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 mt-2 max-w-2xl">
            Every architectural partner and streaming protocol powering photorealistic interiors, accurate skyline geometry, and instant browser delivery.
          </p>
        </div>

        <div className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex p-1 rounded-xl bg-white border border-black/12 gap-1 shrink-0">
          <button
            type="button"
            onClick={() => {
              setViewMode('diagram');
              telemetry.ctaClick('tech_view_diagram');
            }}
            className={`flex items-center justify-center gap-2 min-h-[44px] px-3 sm:px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              viewMode === 'diagram'
                ? 'bg-[#0A0B0A] text-white font-semibold'
                : 'text-neutral-600 hover:text-black'
            }`}
          >
            <Orbit className={`w-4 h-4 shrink-0 ${viewMode === 'diagram' ? 'text-[#22E55A]' : ''}`} />
            <span>System Diagram</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setViewMode('matrix');
              telemetry.ctaClick('tech_view_matrix');
            }}
            className={`flex items-center justify-center gap-2 min-h-[44px] px-3 sm:px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              viewMode === 'matrix'
                ? 'bg-[#0A0B0A] text-white font-semibold'
                : 'text-neutral-600 hover:text-black'
            }`}
          >
            <LayoutGrid className={`w-4 h-4 shrink-0 ${viewMode === 'matrix' ? 'text-[#22E55A]' : ''}`} />
            <span>All 14 Partners</span>
          </button>
        </div>
      </div>

      {/* Swipeable Protocol Filter Rail */}
      <div className="flex sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6 -mx-1 px-1">
        {ARCHITECTURE_LAYERS.map((layer) => {
          const isCurrent = selectedLayer === layer.id;
          const Icon = layer.icon;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => {
                setSelectedLayer(layer.id);
                telemetry.ctaClick(`tech_layer_${layer.id}`);
              }}
              className={`shrink-0 flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                isCurrent
                  ? 'bg-[#22E55A] text-[#0A0B0A] border-[#0A0B0A] font-semibold'
                  : 'bg-white border-black/12 text-neutral-700 hover:border-black hover:text-black'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{layer.label}</span>
              <span className="font-mono text-[11px] opacity-75">({layer.count})</span>
            </button>
          );
        })}
      </div>

      {/* VIEW MODE 1: WHITE ARCHITECTURAL SYSTEM DIAGRAM */}
      {viewMode === 'diagram' && (
        <div>
          {/* Desktop Interactive Schematic Board */}
          <div className="hidden md:block relative w-full h-[425px] rounded-2xl bg-schematic-grid border border-black/12 overflow-hidden">
            {/* Crisp Vector Hairlines & Active Signal Trace */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50%" cy="50%" r="120" fill="none" stroke="rgba(10,11,10,0.08)" strokeDasharray="3 5" />
              <circle cx="50%" cy="50%" r="195" fill="none" stroke="rgba(10,11,10,0.06)" strokeDasharray="4 8" />
              <circle cx="50%" cy="50%" r="265" fill="none" stroke="rgba(10,11,10,0.045)" strokeDasharray="2 6" />

              {filteredPartners.map((p) => (
                <line
                  key={`trace-${p.id}`}
                  x1="50%"
                  y1="50%"
                  x2={`${50 + p.coords.x}%`}
                  y2={`${50 + p.coords.y}%`}
                  stroke="rgba(10,11,10,0.08)"
                  strokeWidth="1"
                />
              ))}

              {activePartner && (
                <line
                  x1="50%"
                  y1="50%"
                  x2={`${50 + activePartner.coords.x}%`}
                  y2={`${50 + activePartner.coords.y}%`}
                  stroke="#22E55A"
                  strokeWidth="2.5"
                />
              )}
            </svg>

            {/* Center Core Anchor */}
            <div
              style={{ transform: 'translate(-50%, -50%)' }}
              className="absolute top-1/2 left-1/2 z-20 flex flex-col items-center pointer-events-none"
            >
              <div className="px-4 py-3 rounded-xl bg-[#0A0B0A] border-2 border-[#22E55A] shadow-lg flex items-center justify-center">
                <img
                  src={images.logo}
                  alt="Flik Explorer Core"
                  className="h-7 w-auto"
                />
              </div>
              <span className="mt-1.5 px-2.5 py-0.5 rounded bg-white border border-black/15 text-[10px] font-mono uppercase tracking-wider text-[#0A0B0A]">
                Flik Core Engine
              </span>
            </div>

            {/* 14 Interactive Partner Nodes */}
            {TECH_PARTNERS.map((partner) => {
              const isSelected = activePartner.id === partner.id;
              const matchesFilter = selectedLayer === 'all' || partner.layer === selectedLayer;
              const LogoComponent = partner.Logo;
              const leftPercent = 50 + partner.coords.x;
              const topPercent = 50 + partner.coords.y;

              return (
                <button
                  key={partner.id}
                  type="button"
                  style={{
                    left: `${leftPercent}%`,
                    top: `${topPercent}%`,
                    transform: 'translate(-50%, -50%)',
                    opacity: matchesFilter ? 1 : 0.25,
                  }}
                  onMouseEnter={() => setHoveredPartnerId(partner.id)}
                  onMouseLeave={() => setHoveredPartnerId(null)}
                  onClick={() => handleSelectPartner(partner)}
                  className={`absolute z-30 cursor-pointer flex flex-col items-center transition-transform ${
                    isSelected ? 'scale-105 z-40' : 'hover:scale-105'
                  }`}
                >
                  <div
                    className={`p-2.5 rounded-xl border transition-colors ${
                      isSelected
                        ? 'bg-[#0A0B0A] border-[#0A0B0A] text-[#22E55A] shadow-md'
                        : 'bg-white border-black/15 hover:border-black text-[#0A0B0A]'
                    }`}
                  >
                    <LogoComponent className={partner.logoClass} />
                  </div>
                  <span
                    className={`mt-1 px-2 py-0.5 rounded text-[11px] font-medium whitespace-nowrap border ${
                      isSelected
                        ? 'bg-[#22E55A] text-[#0A0B0A] border-[#0A0B0A] font-semibold'
                        : 'bg-white/95 text-neutral-700 border-black/10'
                    }`}
                  >
                    {partner.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile 2-Column Partner Selector (Zero Truncated Names) */}
          <div className="md:hidden mb-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {filteredPartners.map((partner) => {
                const isSelected = activePartner.id === partner.id;
                const LogoComponent = partner.Logo;
                return (
                  <button
                    key={partner.id}
                    type="button"
                    onClick={() => handleSelectPartner(partner)}
                    className={`min-h-[78px] px-3 py-3 rounded-xl border flex flex-col items-center justify-center gap-2 text-center transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#0A0B0A] border-[#0A0B0A] text-[#22E55A]'
                        : 'bg-white border-black/12 text-[#0A0B0A]'
                    }`}
                  >
                    <LogoComponent className="w-6 h-6 shrink-0" />
                    <span
                      className={`text-xs leading-tight font-medium ${
                        isSelected ? 'text-white' : 'text-[#0A0B0A]'
                      }`}
                    >
                      {partner.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Partner Specification Bar */}
          <div className="mt-4 rounded-xl bg-white border border-black/12 p-5 sm:p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#0A0B0A] text-[#22E55A] flex items-center justify-center shrink-0">
                  {React.createElement(activePartner.Logo, { className: 'w-7 h-7 sm:w-8 sm:h-8' })}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="text-lg sm:text-xl font-medium text-[#0A0B0A] tracking-tight">
                      {activePartner.name}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded bg-[#22E55A]/20 text-[#0A0B0A] text-[11px] font-mono font-medium">
                      {activePartner.tag}
                    </span>
                    <span className="text-xs text-neutral-500 font-mono">
                      {activePartner.vendor}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-2xl">
                    {activePartner.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:flex gap-2.5 shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-black/10">
                <div className="px-3.5 py-2.5 rounded-lg bg-[#F6F7F6] border border-black/8 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#18A844] shrink-0" />
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block">
                      Standard
                    </span>
                    <span className="font-mono text-[#0A0B0A] font-semibold text-xs">
                      {activePartner.stats}
                    </span>
                  </div>
                </div>

                <div className="px-3.5 py-2.5 rounded-lg bg-[#F6F7F6] border border-black/8 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#0A0B0A] shrink-0" />
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block">
                      Protocol
                    </span>
                    <span className="font-mono text-[#0A0B0A] font-semibold text-xs">
                      {activePartner.latency}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW MODE 2: CLEAN 4-COLUMN ARCHITECTURAL MATRIX */}
      {viewMode === 'matrix' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-black/12 bg-white rounded-2xl overflow-hidden shadow-sm">
          {filteredPartners.map((partner) => {
            const isSelected = activePartnerId === partner.id;
            const LogoComponent = partner.Logo;
            return (
              <button
                key={partner.id}
                type="button"
                onClick={() => handleSelectPartner(partner)}
                className={`text-left p-5 sm:p-6 border-r border-b border-black/12 flex flex-col justify-between transition-colors cursor-pointer ${
                  isSelected ? 'bg-[#0A0B0A] text-white' : 'bg-white text-[#0A0B0A] hover:bg-neutral-50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className={isSelected ? 'text-[#22E55A]' : 'text-[#0A0B0A]'}>
                      <LogoComponent className="w-7 h-7" />
                    </div>
                    <span
                      className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border ${
                        isSelected
                          ? 'border-white/25 text-neutral-300'
                          : 'border-black/10 text-neutral-500'
                      }`}
                    >
                      {partner.tag}
                    </span>
                  </div>

                  <h3 className={`text-base font-medium ${isSelected ? 'text-white' : 'text-[#0A0B0A]'}`}>
                    {partner.name}
                  </h3>
                  <div
                    className={`text-xs font-mono mt-0.5 mb-2.5 ${
                      isSelected ? 'text-[#22E55A]' : 'text-neutral-500'
                    }`}
                  >
                    {partner.category}
                  </div>
                  <p className={`text-xs leading-relaxed ${isSelected ? 'text-neutral-300' : 'text-neutral-600'}`}>
                    {partner.description}
                  </p>
                </div>

                <div
                  className={`mt-5 pt-3 border-t flex items-center justify-between text-[11px] font-mono ${
                    isSelected ? 'border-white/15' : 'border-black/10'
                  }`}
                >
                  <span className={isSelected ? 'text-[#22E55A] font-semibold' : 'text-[#0A0B0A] font-medium'}>
                    {partner.stats}
                  </span>
                  <span className={isSelected ? 'text-neutral-400' : 'text-neutral-500'}>
                    {partner.latency}
                  </span>
                </div>
              </button>
            );
          })}

          {selectedLayer === 'all' && (
            <div className="sm:col-span-2 p-6 sm:p-8 border-r border-b border-black/12 bg-[#0A0B0A] text-white flex flex-col justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#22E55A] text-[#0A0B0A] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-medium text-white">
                    Direct Engine & Cloud Deployment
                  </h4>
                  <p className="text-xs sm:text-sm text-neutral-300 mt-1.5 leading-relaxed max-w-lg">
                    Built on browser-streamed GPU nodes, zero client software installs, and dedicated project isolation across sales lounges and overseas buyer devices.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                <span className="px-3 py-1 rounded bg-white/10 text-white">Unreal 5.4+</span>
                <span className="px-3 py-1 rounded bg-[#22E55A] text-[#0A0B0A] font-semibold">RTX Cloud</span>
                <span className="px-3 py-1 rounded bg-white/10 text-white">Cesium OGC</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TechStackShowcase;
