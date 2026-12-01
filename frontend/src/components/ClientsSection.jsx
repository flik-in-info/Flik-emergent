import React from 'react';

const CLIENTS = [
  {
    id: 'ajmera',
    name: 'Ajmera Cityscapes',
    category: 'Flagship Deployment, Mumbai',
    logo: '/clients/ajmera-cityscapes.png',
    alt: 'Ajmera Cityscapes logo',
    scaleClass: 'max-h-[78%] max-w-[78%]',
  },
  {
    id: 'empire',
    name: 'Empire Developers',
    category: 'Residential Developments',
    logo: '/clients/empire-developers.png',
    alt: 'Empire Developers logo',
    scaleClass: 'max-h-[70%] max-w-[82%]',
  },
  {
    id: 'nr-greenwood',
    name: 'NR Greenwood',
    category: 'Residential Communities',
    logo: '/clients/nr-greenwood.png',
    alt: 'NR Greenwood logo',
    scaleClass: 'max-h-[74%] max-w-[82%]',
  },
  {
    id: 'gajora',
    name: 'Gajora Infra',
    category: 'Urban Developments',
    logo: '/clients/gajora-infra.png',
    alt: 'Gajora Infra logo',
    scaleClass: 'max-h-[78%] max-w-[76%]',
  },
];

const ClientsSection = () => {
  return (
    <section
      id="clients"
      aria-label="Developer Deployments"
      className="scroll-mt-20 py-16 sm:py-24 lg:py-28 bg-[#F6F7F6] border-b border-black/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-medium text-[#0A0B0A] tracking-[-0.03em]">
              Deployed with residential developers across India.
            </h2>
            <p className="text-sm text-neutral-600 mt-1.5">
              Live flagship experience running with Ajmera Cityscapes in Mumbai alongside growing project rollouts.
            </p>
          </div>
        </div>

        <div
          data-testid="clients-logo-grid"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5"
        >
          {CLIENTS.map((client) => (
            <div
              key={client.id}
              data-testid={`client-card-${client.id}`}
              className="rounded-xl overflow-hidden bg-white border border-black/10 flex flex-col"
            >
              <div className="h-28 sm:h-32 bg-white px-5 py-4 flex items-center justify-center">
                <img
                  src={client.logo}
                  alt={client.alt}
                  loading="lazy"
                  decoding="async"
                  className={`${client.scaleClass} w-auto h-auto object-contain`}
                />
              </div>

              <div className="px-4 py-3 border-t border-black/10 bg-[#FAFAFA]">
                <div className="text-xs sm:text-sm font-medium text-[#0A0B0A] truncate">
                  {client.name}
                </div>
                <div className="text-[11px] text-neutral-500 leading-snug mt-0.5">
                  {client.category}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
