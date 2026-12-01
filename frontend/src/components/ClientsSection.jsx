import React from 'react';

const CLIENTS = [
  {
    id: 'ajmera',
    name: 'Ajmera Cityscapes',
    category: 'Flagship Deployment, Mumbai',
    logo: '/clients/ajmera-cityscapes.png',
    alt: 'Ajmera Cityscapes logo',
    scaleClass: 'max-h-[76%] max-w-[78%]',
  },
  {
    id: 'empire',
    name: 'Empire Developers',
    category: 'Residential Developments',
    logo: '/clients/empire-developers.png',
    alt: 'Empire Developers logo',
    scaleClass: 'max-h-[68%] max-w-[82%]',
  },
  {
    id: 'nr-greenwood',
    name: 'NR Greenwood',
    category: 'Residential Communities',
    logo: '/clients/nr-greenwood.png',
    alt: 'NR Greenwood logo',
    scaleClass: 'max-h-[72%] max-w-[82%]',
  },
  {
    id: 'gajora',
    name: 'Gajora Infra',
    category: 'Urban Developments',
    logo: '/clients/gajora-infra.png',
    alt: 'Gajora Infra logo',
    scaleClass: 'max-h-[76%] max-w-[76%]',
  },
];

const ClientsSection = () => {
  return (
    <section
      id="clients"
      aria-label="Developer Deployments"
      className="scroll-mt-20 py-20 sm:py-28 lg:py-32 bg-[#F7F8F7] border-b border-black/[0.08]"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-5xl font-medium text-[#0A0B0A] tracking-[-0.035em] leading-[1.04]">
            Deployed with residential developers across India.
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 max-w-md">
            Live flagship experience running with Ajmera Cityscapes in Mumbai alongside growing project rollouts.
          </p>
        </div>

        <div
          data-testid="clients-logo-grid"
          className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7"
        >
          {CLIENTS.map((client) => (
            <div key={client.id} data-testid={`client-card-${client.id}`}>
              <div className="h-28 sm:h-36 rounded-2xl bg-white px-5 py-4 flex items-center justify-center">
                <img
                  src={client.logo}
                  alt={client.alt}
                  loading="lazy"
                  decoding="async"
                  className={`${client.scaleClass} w-auto h-auto object-contain`}
                />
              </div>

              <div className="pt-3.5">
                <div className="text-sm sm:text-base font-medium text-[#0A0B0A]">
                  {client.name}
                </div>
                <div className="text-xs text-neutral-500 mt-0.5 leading-snug">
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
