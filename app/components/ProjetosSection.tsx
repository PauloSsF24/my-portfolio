'use client';

import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

type Projeto = {
  titulo: string;
  descricao: string;
  imagem: string;
  linkSite: string;
  linkCodigo: string;
};

export default function ProjetosSection() {
  const projetos: Projeto[] = [
    {
      titulo: 'FourFoots',
      descricao:
        'Landing Page responsiva de um petshop fictício utilizando Next.js e TailwindCSS',
      imagem: '/projetos/fourFoots.png',
      linkSite: 'https://fourfoots-landingpage.vercel.app/',
      linkCodigo: 'https://github.com/PauloSsF24/fourfoots-landingpage',
    },
    {
      titulo: 'Finance Controller',
      descricao:
        'Sistema de controle financeiro para caminhoneiros, com autenticação e dashboard interativo.',
      imagem: '/projetos/financeapp.png',
      linkSite: 'https://financeapp-travel.streamlit.app/',
      linkCodigo: 'https://github.com/PauloSsF24/finance-controller',
    },
    {
      titulo: 'Pokémon Center',
      descricao:
        'Sistema completo para registro, monitoramento e controle de Pokémons em Centros Pokémon.',
      imagem: '/projetos/pokemon-center.png',
      linkSite: 'https://desafio-pokemon-omega.vercel.app/',
      linkCodigo: 'https://github.com/PauloSsF24/desafio_pokemon',
    },
  ];

  const hasCarousel = projetos.length >= 3;

  return (
    <section
      id="projetos"
      className="min-h-screen flex flex-col items-center justify-center px-6 py-20 bg-[#0a0a0a]"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-primary mb-12 text-center">
        Meus Projetos
        <span className="block w-16 h-1 bg-primary mx-auto mt-3 rounded-full" />
      </h2>

      {hasCarousel ? (
        <Swiper
          modules={[Navigation, Pagination]}
          navigation
          pagination={{ clickable: true }}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="w-full max-w-6xl pb-12"
        >
          {projetos.map((projeto, index) => (
            <SwiperSlide key={index}>
              <ProjectCard projeto={projeto} />
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {projetos.map((projeto, index) => (
            <ProjectCard key={index} projeto={projeto} />
          ))}
        </div>
      )}
    </section>
  );
}

function ProjectCard({ projeto }: { projeto: Projeto }) {
  return (
    <div
      className="bg-[#141414] border border-primary/30 rounded-2xl overflow-hidden
      shadow-[0_0_30px_-5px_rgba(255,115,0,0.2)]
      hover:scale-[1.02]
      hover:shadow-[0_0_50px_-10px_rgba(255,115,0,0.6)]
      transition-all duration-300"
    >
      <div className="relative w-full h-[220px] md:h-[260px]">
        <Image
          src={projeto.imagem}
          alt={projeto.titulo}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-6 text-center flex flex-col">
        <h3 className="text-2xl font-semibold text-primary mb-3">
          {projeto.titulo}
        </h3>

        <p className="text-light/80 mb-6 text-base">
          {projeto.descricao}
        </p>

        <div className="flex justify-center gap-4 mt-auto">
          <a
            href={projeto.linkSite}
            target="_blank"
            className="px-5 py-2 bg-primary text-dark font-semibold rounded-md hover:bg-orange-500 transition"
          >
            Ver Projeto
          </a>

          <a
            href={projeto.linkCodigo}
            target="_blank"
            className="px-5 py-2 border border-primary text-primary rounded-md hover:bg-primary hover:text-dark transition"
          >
            Código
          </a>
        </div>
      </div>
    </div>
  );
}




