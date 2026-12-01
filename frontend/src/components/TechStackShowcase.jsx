import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { telemetry } from '../utils/telemetry';
import {
  Orbit,
  LayoutGrid,
  Activity,
  Zap,
  Layers,
  Radio,
  Cpu,
  Globe2,
  Eye,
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
import FlikLogo from './FlikLogo';

const TECH_PARTNERS = [
  {
    id: 'unreal',
    name: 'Unreal Engine 5',
    vendor: 'Epic Games',
    category: 'Core 3D Engine',
    layer: '3d',
    tag: 'Nanite & Lumen 5.4+',
    description:
      'Nanite virtualized micro-polygon geometry and Lumen dynamic global illumination rendering architectural interiors and exteriors at high frame rates.',
    stats: '60 FPS Ultra-HD',
    latency: '< 16.6ms frame',
    accent: '#0284c7',
    softBg: '#f0f9ff',
    glow: 'rgba(2, 132, 199, 0.22)',
    coords: { x: -17, y: -19 },
    Logo: UnrealEngineLogo,
    logoClass: 'w-7 h-7',
  },
  {
    id: 'nvidia',
    name: 'NVIDIA RTX',
    vendor: 'NVIDIA Corporation',
    category: 'Neural Cloud Streaming',
    layer: '3d',
    tag: 'DLSS 3.5 & RTX Cloud',
    description:
      'Official NVIDIA Inception member pipeline using hardware ray reconstruction and RTX cloud instances for crisp browser delivery.',
    stats: 'Sub-50ms Latency',
    latency: 'DLSS 3.5 Neural',
    accent: '#5ea300',
    softBg: '#f4fce3',
    glow: 'rgba(94, 163, 0, 0.22)',
    coords: { x: 17, y: -19 },
    Logo: NvidiaLogo,
    logoClass: 'w-7 h-7',
  },
  {
    id: 'epic',
    name: 'Epic Games',
    vendor: 'Epic Games Ecosystem',
    category: 'Runtime Architecture',
    layer: '3d',
    tag: 'Unreal Enterprise',
    description:
      'Enterprise engine toolchain, Quixel Megascans surface photogrammetry, and calibrated PBR shaders matching physical stone and timber schedules.',
    stats: 'Enterprise License',
    latency: 'PBR Shaders',
    accent: '#0a0b0a',
    softBg: '#f5f5f5',
    glow: 'rgba(10, 11, 10, 0.16)',
    coords: { x: -33, y: -27 },
    Logo: EpicGamesLogo,
    logoClass: 'w-7 h-7',
  },
  {
    id: 'cesium',
    name: 'Cesium 3D',
    vendor: 'Cesium GS',
    category: 'Geospatial & 3D Tiles',
    layer: 'cloud',
    tag: '3D Tiles OGC Standard',
    description:
      'Open-standard geospatial terrain and surrounding urban elevation context anchoring balcony sightlines accurately across every floor.',
    stats: 'WGS84 Accurate',
    latency: 'OGC 3D Tiles',
    accent: '#0d9488',
    softBg: '#f0fdfa',
    glow: 'rgba(13, 148, 136, 0.22)',
    coords: { x: -23, y: 11 },
    Logo: CesiumLogo,
    logoClass: 'w-7 h-7',
  },
  {
    id: 'aws',
    name: 'AWS Cloud',
    vendor: 'Amazon Web Services',
    category: 'Global Edge Delivery',
    layer: 'cloud',
    tag: 'CloudFront Edge CDN',
    description:
      'AWS Activate cloud architecture distributing low-latency tour links so NRI families across Dubai, London, Singapore, and the US join together.',
    stats: 'Global Edge POPs',
    latency: 'Multi-Region CDN',
    accent: '#d97706',
    softBg: '#fffbeb',
    glow: 'rgba(217, 119, 6, 0.22)',
    coords: { x: 23, y: 11 },
    Logo: AwsLogo,
    logoClass: 'w-9 h-7',
  },
  {
    id: 'google-maps',
    name: 'Google 3D Maps',
    vendor: 'Google Cloud Geospatial',
    category: 'Photorealistic Urban Context',
    layer: 'cloud',
    tag: 'Photorealistic 3D Tiles',
    description:
      'Ingests surrounding arterial roads, city geometry, coastline contours, and true cardinal solar orientation directly around the development plot.',
    stats: '2,500+ Cities',
    latency: 'Geospatial Mesh',
    accent: '#2563eb',
    softBg: '#eff6ff',
    glow: 'rgba(37, 99, 235, 0.22)',
    coords: { x: 33, y: -27 },
    Logo: GoogleMapsLogo,
    logoClass: 'w-7 h-7',
  },
  {
    id: 'meta',
    name: 'Meta Quest & WebXR',
    vendor: 'Meta Platforms',
    category: 'Spatial VR Immersion',
    layer: 'spatial',
    tag: 'Untethered VR & WebXR',
    description:
      'Zero-install browser WebXR and Meta Quest support available when developer experience galleries incorporate untethered headset walk-ins.',
    stats: 'WebXR Ready',
    latency: '90Hz Refresh',
    accent: '#0064e0',
    softBg: '#eff6ff',
    glow: 'rgba(0, 100, 224, 0.22)',
    coords: { x: -36, y: 0 },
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
      'High-density spatial optical clarity and spatial audio tuned for private developer lounges and penthouse previews.',
    stats: 'Micro-OLED 4K',
    latency: 'Stereo Optics',
    accent: '#0a0b0a',
    softBg: '#f5f5f5',
    glow: 'rgba(10, 11, 10, 0.16)',
    coords: { x: 36, y: 0 },
    Logo: AppleLogo,
    logoClass: 'w-7 h-7',
  },
  {
    id: 'autodesk',
    name: 'Autodesk BIM',
    vendor: 'Autodesk Inc.',
    category: 'CAD / BIM Interop',
    layer: '3d',
    tag: 'Revit & 3ds Max Sync',
    description:
      'Direct ingestion of architectural CAD, Revit, and IFC drawings enabling 2 to 4 week deployment and painless structural revision updates.',
    stats: '2–4 Wk Pipeline',
    latency: 'IFC / RVT Native',
    accent: '#dc2626',
    softBg: '#fef2f2',
    glow: 'rgba(220, 38, 38, 0.22)',
    coords: { x: -33, y: 25 },
    Logo: AutodeskLogo,
    logoClass: 'w-7 h-7',
  },
  {
    id: 'matterport',
    name: 'Matterport & Scans',
    vendor: 'Matterport Inc.',
    category: 'Reality Capture LiDAR',
    layer: '3d',
    tag: 'Digital Twin LiDAR',
    description:
      'Centimeter-accurate LiDAR interior captures aligned directly alongside upcoming floor configurations and material options.',
    stats: 'LiDAR Precision',
    latency: 'Point Cloud Sync',
    accent: '#e11d48',
    softBg: '#fff1f2',
    glow: 'rgba(225, 29, 72, 0.22)',
    coords: { x: -16, y: 31 },
    Logo: MatterportEmblem,
    logoClass: 'w-7 h-7',
  },
  {
    id: 'elevenlabs',
    name: 'ElevenLabs AI',
    vendor: 'ElevenLabs Inc.',
    category: 'Generative Audio Voice',
    layer: 'ai',
    tag: 'ElevenLabs Grants',
    description:
      'Backed by ElevenLabs Grants to narrate floor attributes, sunlight orientation, and amenity walkthroughs across 29+ buyer languages.',
    stats: '29+ Languages',
    latency: 'Multilingual Voice',
    accent: '#7c3aed',
    softBg: '#f5f3ff',
    glow: 'rgba(124, 58, 237, 0.22)',
    coords: { x: 16, y: 31 },
    Logo: ElevenLabsLogo,
    logoClass: 'w-7 h-7',
  },
  {
    id: 'samsung',
    name: 'Samsung Enterprise',
    vendor: 'Samsung Electronics',
    category: 'Experience Center Displays',
    layer: 'spatial',
    tag: 'The Wall MicroLED',
    description:
      'Tuned output scaling for large-format curved display walls and multi-touch negotiation tables inside flagship sales centers.',
    stats: '8K HDR Wall',
    latency: '120Hz Gallery Sync',
    accent: '#1d4ed8',
    softBg: '#eff6ff',
    glow: 'rgba(29, 78, 216, 0.22)',
    coords: { x: 33, y: 25 },
    Logo: SamsungLogo,
    logoClass: 'w-11 h-5',
  },
  {
    id: 'epson',
    name: 'Epson Pro Laser',
    vendor: 'Epson Corporation',
    category: 'Immersive Projection',
    layer: 'spatial',
    tag: 'Cave Projection 360°',
    description:
      'Multi-projector edge-blending and geometric warping profiles built for wrap-around sales lounge rooms and projection pods.',
    stats: '360° Projection',
    latency: 'Laser Blending',
    accent: '#2563eb',
    softBg: '#eff6ff',
    glow: 'rgba(37, 99, 235, 0.22)',
    coords: { x: 0, y: -33 },
    Logo: EpsonLogo,
    logoClass: 'w-11 h-5',
  },
  {
    id: 'anthropic',
    name: 'Claude AI',
    vendor: 'Anthropic PBC',
    category: 'Spatial Reasoning Engine',
    layer: 'ai',
    tag: 'Claude Startups',
    description:
      'Natural language buyer assistance workflows exploring sunlight hours, apartment dimensions, and finish comparisons.',
    stats: 'Claude Startups',
    latency: 'Reasoning Core',
    accent: '#c25e00',
    softBg: '#fff7ed',
    glow: 'rgba(194, 94, 0, 0.22)',
    coords: { x: 0, y: 22 },
    Logo: AnthropicLogo,
    logoClass: 'w-7 h-7',
  },
];

const ARCHITECTURE_LAYERS = [
  { id: 'all', label: 'All Protocols', count: 14, icon: Orbit },
  { id: '3d', label: '3D Engine & CAD', count: 5, icon: Cpu },
  { id: 'cloud', label: 'Cloud & Geospatial', count: 3, icon: Globe2 },
  { id: 'spatial', label: 'Spatial Hardware', count: 4, icon: Eye },
  { id: 'ai', label: 'AI Ecosystems', count: 2, icon: Layers },
];

const TechStackShowcase = () => {
  const [activePartnerId, setActivePartnerId] = useState('unreal');
  const [viewMode, setViewMode] = useState('constellation'); // 'constellation' | 'matrix'
  const [hoveredPartnerId, setHoveredPartnerId] = useState(null);
  const [selectedLayer, setSelectedLayer] = useState('all');
  const [autoTourActive, setAutoTourActive] = useState(false);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const [radarAngle, setRadarAngle] = useState(0);

  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  const filteredPartners = useMemo(() => {
    if (selectedLayer === 'all') return TECH_PARTNERS;
    return TECH_PARTNERS.filter((p) => p.layer === selectedLayer);
  }, [selectedLayer]);

  const activePartner = useMemo(() => {
    return (
      TECH_PARTNERS.find((p) => p.id === (hoveredPartnerId || activePartnerId)) ||
      TECH_PARTNERS[0]
    );
  }, [hoveredPartnerId, activePartnerId]);

  const handleSelectPartner = (partner) => {
    setActivePartnerId(partner.id);
    setAutoTourActive(false);
    telemetry.ctaClick(`tech_partner_${partner.id}`, 'technology_showcase');
  };

  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const normX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const normY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setMouseTilt({
      x: Math.max(-1, Math.min(1, normX)),
      y: Math.max(-1, Math.min(1, normY)),
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setMouseTilt({ x: 0, y: 0 });
    setHoveredPartnerId(null);
  }, []);

  useEffect(() => {
    let animId;
    const startTime = Date.now();
    const animate = () => {
      const elapsed = (Date.now() - startTime) / 1000;
      setRadarAngle((elapsed * 26) % 360);
      animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  useEffect(() => {
    if (!autoTourActive) return;
    const interval = setInterval(() => {
      setActivePartnerId((curr) => {
        const list = filteredPartners.length ? filteredPartners : TECH_PARTNERS;
        const idx = list.findIndex((p) => p.id === curr);
        return list[(idx + 1) % list.length].id;
      });
    }, 3500);
    return () => clearInterval(interval);
  }, [autoTourActive, filteredPartners]);

  // Subtle architectural grid dust & streaming photons on pure white canvas
  useEffect(() => {
    if (viewMode !== 'constellation') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const nodes = Array.from({ length: 28 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.4 + 0.6,
      alpha: Math.random() * 0.08 + 0.03,
      speed: Math.random() * 0.1 + 0.03,
    }));

    const photons = Array.from({ length: 5 }, (_, i) => ({
      progress: i / 5,
      speed: 0.011,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      nodes.forEach((n) => {
        n.y -= n.speed;
        if (n.y < 0) n.y = height;
        ctx.fillStyle = `rgba(10, 11, 10, ${n.alpha})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2);
        ctx.fill();
      });

      if (activePartner && width > 0 && height > 0) {
        const cx = width / 2;
        const cy = height / 2;
        const tx = cx + (activePartner.coords.x / 100) * width;
        const ty = cy + (activePartner.coords.y / 100) * height;
        const color = activePartner.accent || '#18A844';

        photons.forEach((p) => {
          p.progress += p.speed;
          if (p.progress > 1) p.progress = 0;

          const px = cx + (tx - cx) * p.progress;
          const py = cy + (ty - cy) * p.progress;

          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(px, py, 2.8, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [activePartner, viewMode]);

  return (
    <div id="industry-leaders">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
        <div>
          <h2 className="text-2xl sm:text-4xl font-medium text-[#0A0B0A] tracking-[-0.03em] leading-[1.08] max-w-2xl">
            Built on production 3D and cloud standards.
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 mt-2.5 max-w-2xl">
            Every architectural partner and streaming protocol powering photorealistic interiors, accurate skyline geometry, and instant browser delivery.
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
          {viewMode === 'constellation' && (
            <button
              type="button"
              onClick={() => {
                setAutoTourActive(!autoTourActive);
                telemetry.ctaClick(`tech_autotour_${!autoTourActive}`);
              }}
              className={`hidden md:inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-xs font-mono border transition-colors cursor-pointer ${
                autoTourActive
                  ? 'bg-[#22E55A] border-[#0A0B0A] text-[#0A0B0A] font-semibold'
                  : 'bg-white border-black/15 text-neutral-700 hover:border-black'
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              <span>{autoTourActive ? 'Auto-Scan On' : 'Live Tour'}</span>
            </button>
          )}

          <div className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex p-1 rounded-xl bg-white border border-black/12 gap-1">
            <button
              type="button"
              onClick={() => setViewMode('constellation')}
              className={`flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                viewMode === 'constellation'
                  ? 'bg-[#0A0B0A] text-white font-semibold'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              <Orbit className={`w-3.5 h-3.5 ${viewMode === 'constellation' ? 'text-[#22E55A]' : ''}`} />
              <span>System Orbit</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('matrix')}
              className={`flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                viewMode === 'matrix'
                  ? 'bg-[#0A0B0A] text-white font-semibold'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              <LayoutGrid className={`w-3.5 h-3.5 ${viewMode === 'matrix' ? 'text-[#22E55A]' : ''}`} />
              <span>All 14 Protocols</span>
            </button>
          </div>
        </div>
      </div>

      {/* Swipeable Layer Filter Strip */}
      <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2 mb-6 -mx-1 px-1">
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
              className={`shrink-0 flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg text-xs font-mono border transition-colors cursor-pointer ${
                isCurrent
                  ? 'bg-[#22E55A] border-[#0A0B0A] text-[#0A0B0A] font-semibold'
                  : 'bg-white border-black/12 text-neutral-700 hover:border-black'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{layer.label}</span>
              <span className="text-[10px] opacity-70">({layer.count})</span>
            </button>
          );
        })}
      </div>

      {/* VIEW MODE 1: SPACIOUS WHITE-BG ORBITAL CONSTELLATION */}
      {viewMode === 'constellation' && (
        <div>
          {/* Desktop Interactive Spatial Stage on Pure White */}
          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: '1200px' }}
            className="hidden md:block relative w-full h-[580px] lg:h-[620px] rounded-3xl bg-white border border-black/12 overflow-hidden shadow-[0_24px_70px_-30px_rgba(0,0,0,0.12)]"
          >
            {/* Subtle Architectural Coordinate Grid & Photons */}
            <div className="absolute inset-0 bg-schematic-grid opacity-45 pointer-events-none" />
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full pointer-events-none z-10"
            />

            {/* Tilting Orbital Stage */}
            <div
              style={{
                transform: `rotateX(${-mouseTilt.y * 3.5}deg) rotateY(${mouseTilt.x * 5}deg)`,
                transformStyle: 'preserve-3d',
                transition: 'transform 0.16s cubic-bezier(0.2, 0, 0, 1)',
              }}
              className="absolute inset-0 w-full h-full"
            >
              {/* Orbital SVG Rings, Radar Sweep & Active Beam */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <radialGradient id="coreHubLightGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#22E55A" stopOpacity="0.14" />
                    <stop offset="55%" stopColor="#22E55A" stopOpacity="0.03" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                  </radialGradient>

                  <linearGradient id="beamLightGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#18A844" stopOpacity="0.92" />
                    <stop offset="65%" stopColor={activePartner.accent || '#18A844'} stopOpacity="0.88" />
                    <stop offset="100%" stopColor={activePartner.accent || '#18A844'} stopOpacity="0.5" />
                  </linearGradient>

                  <linearGradient id="radarLightSweep" x1="50%" y1="50%" x2="100%" y2="50%">
                    <stop offset="0%" stopColor="transparent" stopOpacity="0" />
                    <stop offset="85%" stopColor="#18A844" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#18A844" stopOpacity="0.26" />
                  </linearGradient>
                </defs>

                <circle cx="50%" cy="50%" r="340" fill="url(#coreHubLightGlow)" />
                <circle cx="50%" cy="50%" r="150" fill="none" stroke="rgba(10,11,10,0.08)" strokeDasharray="4 6" />
                <circle cx="50%" cy="50%" r="245" fill="none" stroke="rgba(10,11,10,0.06)" strokeDasharray="6 9" />
                <circle cx="50%" cy="50%" r="345" fill="none" stroke="rgba(10,11,10,0.045)" strokeDasharray="3 8" />

                {/* Clean crosshair axes */}
                <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="rgba(10,11,10,0.05)" strokeWidth="1" />
                <line x1="50%" y1="0%" x2="50%" y2="100%" stroke="rgba(10,11,10,0.05)" strokeWidth="1" />

                {/* Rotating Precision Sweep */}
                <g style={{ transform: `rotate(${radarAngle}deg)`, transformOrigin: '50% 50%' }}>
                  <line
                    x1="50%"
                    y1="50%"
                    x2="86%"
                    y2="50%"
                    stroke="url(#radarLightSweep)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </g>

                {/* Non-overlapping Perimeter Telemetry Coordinates */}
                <text x="50%" y="22" textAnchor="middle" fill="rgba(10,11,10,0.42)" fontSize="10" fontFamily="monospace">
                  000° NORTH
                </text>
                <text x="50%" y="97.2%" textAnchor="middle" fill="rgba(10,11,10,0.42)" fontSize="10" fontFamily="monospace">
                  180° SOUTH
                </text>
                <text x="20" y="48.5%" textAnchor="start" fill="rgba(10,11,10,0.42)" fontSize="10" fontFamily="monospace">
                  270° WEST
                </text>
                <text x="98%" y="48.5%" textAnchor="end" fill="rgba(10,11,10,0.42)" fontSize="10" fontFamily="monospace">
                  090° EAST
                </text>

                {/* Passive Spokes to Visible Nodes */}
                {filteredPartners.map((p) => (
                  <line
                    key={`spoke-${p.id}`}
                    x1="50%"
                    y1="50%"
                    x2={`${50 + p.coords.x}%`}
                    y2={`${50 + p.coords.y}%`}
                    stroke="rgba(10,11,10,0.07)"
                    strokeWidth="1"
                  />
                ))}

                {/* Active Highlighted Link */}
                {activePartner && (
                  <g>
                    <line
                      x1="50%"
                      y1="50%"
                      x2={`${50 + activePartner.coords.x}%`}
                      y2={`${50 + activePartner.coords.y}%`}
                      stroke={activePartner.accent || '#18A844'}
                      strokeWidth="5"
                      strokeOpacity="0.14"
                      strokeLinecap="round"
                    />
                    <line
                      x1="50%"
                      y1="50%"
                      x2={`${50 + activePartner.coords.x}%`}
                      y2={`${50 + activePartner.coords.y}%`}
                      stroke="url(#beamLightGradient)"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                    />
                  </g>
                )}
              </svg>

              {/* Center Core Hub on Pure White */}
              <div
                style={{ transform: 'translate(-50%, -50%) translateZ(36px)' }}
                className="absolute top-1/2 left-1/2 z-20 flex flex-col items-center pointer-events-none"
              >
                <div className="px-5 py-3.5 rounded-2xl bg-white border-2 border-[#22E55A] shadow-[0_14px_40px_-10px_rgba(34,229,90,0.3)] flex items-center justify-center">
                  <FlikLogo variant="light" className="h-8 w-auto" />
                </div>
                <div className="mt-2.5 px-3 py-0.5 rounded bg-[#F6F7F6] border border-[#22E55A]/45 text-[9px] font-mono text-[#148F37] font-medium tracking-[0.14em] uppercase">
                  FLIK SPATIAL CORE
                </div>
              </div>

              {/* 14 Orbiting Official Vector Partner Nodes */}
              {TECH_PARTNERS.map((partner) => {
                const isSelected = activePartner.id === partner.id;
                const matchesFilter = selectedLayer === 'all' || partner.layer === selectedLayer;
                const LogoComponent = partner.Logo;
                const leftPercent = 50 + partner.coords.x;
                const topPercent = 50 + partner.coords.y;
                const depthZ = isSelected ? 48 : 20 + Math.abs(partner.coords.x) * 0.4;

                return (
                  <button
                    key={partner.id}
                    type="button"
                    style={{
                      left: `${leftPercent}%`,
                      top: `${topPercent}%`,
                      transform: `translate(-50%, -50%) translateZ(${depthZ}px)`,
                      opacity: matchesFilter ? 1 : 0.24,
                      filter: matchesFilter ? 'none' : 'grayscale(100%)',
                      transition: 'opacity 0.25s ease, transform 0.2s ease',
                    }}
                    onMouseEnter={() => setHoveredPartnerId(partner.id)}
                    onMouseLeave={() => setHoveredPartnerId(null)}
                    onClick={() => handleSelectPartner(partner)}
                    className={`absolute z-30 cursor-pointer group flex flex-col items-center ${
                      isSelected ? 'scale-108 z-40' : 'hover:scale-105'
                    }`}
                  >
                    <div
                      style={{
                        borderColor: isSelected ? partner.accent : undefined,
                        backgroundColor: isSelected ? partner.softBg : undefined,
                        color: isSelected ? partner.accent : undefined,
                        boxShadow: isSelected ? `0 12px 30px -8px ${partner.glow}` : undefined,
                      }}
                      className={`w-[62px] h-[54px] rounded-xl border flex items-center justify-center transition-all duration-200 ${
                        isSelected
                          ? 'border-2'
                          : 'bg-white border-black/12 group-hover:border-black/40 text-[#0A0B0A] shadow-[0_6px_18px_-8px_rgba(0,0,0,0.12)]'
                      }`}
                    >
                      <LogoComponent className={partner.logoClass} />
                    </div>

                    <div className="mt-1.5 whitespace-nowrap flex justify-center pointer-events-none">
                      <span
                        style={{
                          borderColor: isSelected ? partner.accent : undefined,
                          color: isSelected ? partner.accent : undefined,
                          backgroundColor: isSelected ? partner.softBg : undefined,
                        }}
                        className={`text-[11px] font-medium tracking-tight px-2.5 py-0.5 rounded border transition-colors ${
                          isSelected
                            ? 'font-semibold shadow-sm'
                            : 'text-neutral-700 group-hover:text-black bg-white/95 border-black/10'
                        }`}
                      >
                        {partner.name}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Light Spatial Partner Console */}
          <div className="md:hidden rounded-2xl bg-white border border-black/12 p-4 sm:p-5 mb-5 shadow-sm">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-black/10">
              <div className="flex items-center gap-2.5">
                <FlikLogo variant="light" className="h-5 w-auto" />
                <span className="text-[11px] font-mono text-[#18A844] font-medium">14 Protocols</span>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                Tap to inspect
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {filteredPartners.map((partner) => {
                const isSelected = activePartner.id === partner.id;
                const LogoComponent = partner.Logo;
                return (
                  <button
                    key={partner.id}
                    type="button"
                    onClick={() => handleSelectPartner(partner)}
                    style={{
                      borderColor: isSelected ? partner.accent : undefined,
                      backgroundColor: isSelected ? partner.softBg : undefined,
                      color: isSelected ? partner.accent : undefined,
                    }}
                    className={`min-h-[88px] px-3 py-3.5 rounded-xl border flex flex-col items-center justify-center gap-2.5 text-center transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-2 font-semibold'
                        : 'bg-[#F6F7F6] border-black/10 text-[#0A0B0A]'
                    }`}
                  >
                    <LogoComponent className={`${partner.logoClass} shrink-0`} />
                    <span className="text-xs leading-snug font-medium text-[#0A0B0A]">
                      {partner.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Unified White Specification Inspector Dock */}
          <div
            style={{
              borderColor: `${activePartner.accent}66`,
            }}
            className="mt-5 p-5 sm:p-7 rounded-2xl bg-white border text-[#0A0B0A] relative overflow-hidden shadow-[0_18px_45px_-22px_rgba(0,0,0,0.12)]"
          >
            <div
              style={{ backgroundColor: activePartner.accent }}
              className="absolute top-0 left-0 right-0 h-[3px]"
            />

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="flex items-start sm:items-center gap-4 sm:gap-5">
                <div
                  style={{
                    borderColor: `${activePartner.accent}55`,
                    backgroundColor: activePartner.softBg,
                    color: activePartner.accent,
                  }}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl border flex items-center justify-center shrink-0"
                >
                  {React.createElement(activePartner.Logo, { className: 'w-7 h-7 sm:w-8 sm:h-8' })}
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <h3 className="text-lg sm:text-xl font-medium text-[#0A0B0A] tracking-tight">
                      {activePartner.name}
                    </h3>
                    <span
                      style={{
                        backgroundColor: activePartner.softBg,
                        borderColor: `${activePartner.accent}55`,
                        color: activePartner.accent,
                      }}
                      className="px-2.5 py-0.5 rounded border text-[11px] font-mono font-semibold"
                    >
                      {activePartner.tag}
                    </span>
                    <span className="text-xs font-mono text-neutral-500">
                      — {activePartner.vendor}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-2xl">
                    {activePartner.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:flex gap-3 shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-black/10">
                <div className="px-4 py-3 rounded-xl bg-[#F6F7F6] border border-black/10 flex items-center gap-2.5">
                  <Activity className="w-4 h-4 text-[#18A844] shrink-0" />
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-500 block">
                      Benchmark
                    </span>
                    <span className="font-mono text-[#0A0B0A] font-semibold text-xs whitespace-nowrap">
                      {activePartner.stats}
                    </span>
                  </div>
                </div>

                <div className="px-4 py-3 rounded-xl bg-[#F6F7F6] border border-black/10 flex items-center gap-2.5">
                  <Zap className="w-4 h-4 text-[#0284c7] shrink-0" />
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-500 block">
                      Telemetry
                    </span>
                    <span className="font-mono text-[#0A0B0A] font-semibold text-xs whitespace-nowrap">
                      {activePartner.latency}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW MODE 2: WHITE ARCHITECTURE MATRIX GRID */}
      {viewMode === 'matrix' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {filteredPartners.map((partner) => {
            const isSelected = activePartner.id === partner.id;
            const LogoComponent = partner.Logo;
            return (
              <button
                key={partner.id}
                type="button"
                onClick={() => handleSelectPartner(partner)}
                style={{
                  borderColor: isSelected ? partner.accent : undefined,
                  backgroundColor: isSelected ? partner.softBg : undefined,
                }}
                className={`text-left group relative p-6 rounded-2xl cursor-pointer transition-colors border flex flex-col justify-between bg-white text-[#0A0B0A] ${
                  isSelected
                    ? 'border-2 shadow-sm'
                    : 'border-black/12 hover:border-black/40'
                }`}
              >
                <div
                  style={{ backgroundColor: isSelected ? partner.accent : undefined }}
                  className={`absolute top-0 left-0 right-0 h-[3px] ${
                    isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-hover:bg-[#0A0B0A]'
                  }`}
                />

                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      style={{
                        borderColor: isSelected ? `${partner.accent}55` : undefined,
                        color: isSelected ? partner.accent : undefined,
                      }}
                      className="p-2.5 rounded-xl border border-black/10 bg-[#F6F7F6] text-[#0A0B0A]"
                    >
                      <LogoComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-[#F6F7F6] border border-black/10 text-neutral-600">
                      {partner.tag}
                    </span>
                  </div>

                  <h3 className="text-base font-medium text-[#0A0B0A]">{partner.name}</h3>
                  <p className="text-xs font-mono text-[#18A844] mt-0.5 mb-2.5">{partner.category}</p>
                  <p className="text-xs text-neutral-600 leading-relaxed">{partner.description}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-black/10 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#0A0B0A] font-medium">{partner.stats}</span>
                  <span className="text-neutral-500">{partner.latency}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TechStackShowcase;
