import { Button, Heading } from "@modules/common/components/ui";

const Hero = () => {
  return (
    <div className="relative h-[75vh] w-full overflow-hidden border-b border-ui-border-base bg-gradient-to-br from-[#fff9f0] via-[#fff6ef] to-[#f3f7ff]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,189,89,0.25),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(73,141,255,0.18),_transparent_30%)]" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center gap-6 px-6 text-center small:px-32">
        <span className="rounded-full border border-[#f4c777] bg-[#fff7ea] px-4 py-2 text-sm font-medium text-[#8a5a1b]">
          Produtos feitos para o teu cão
        </span>

        <Heading
          level="h1"
          className="max-w-3xl text-4xl leading-tight text-ui-fg-base md:text-6xl"
        >
          Tudo para o melhor amigo do teu dia a dia
        </Heading>

        <Heading
          level="h2"
          className="max-w-2xl text-lg text-ui-fg-subtle md:text-2xl"
        >
          Rações premium, brinquedos resistentes, acessórios confortáveis e cuidados
          que ajudam o teu cão a viver mais feliz e saudável.
        </Heading>

        <div className="flex flex-col gap-4 sm:flex-row">
          <a href="/products">
            <Button variant="primary">Ver produtos</Button>
          </a>
          <a href="/collections/dogs">
            <Button variant="secondary">Coleções para cães</Button>
          </a>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-sm text-ui-fg-subtle">
          <span>✓ Ração premium</span>
          <span>✓ Brinquedos duradouros</span>
          <span>✓ Entrega rápida</span>
        </div>
      </div>
    </div>
  );
};

export default Hero;
