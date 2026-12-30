import Link from "@docusaurus/Link";
import Admonition from "@theme/Admonition";
import Heading from "@theme/Heading";
import Layout from "@theme/Layout";
import clsx from "clsx";
import type { ReactNode } from "react";

import styles from "./index.module.css";

const pillars = [
  {
    title: "Documentado por Aprendizado",
    icon: (
      <>
        <path d="M12 7v14" />
        <path d="M3 18V5a2 2 0 0 1 2-2h3a4 4 0 0 1 4 4 4 4 0 0 1 4-4h3a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1h-4a4 4 0 0 0-4 2 4 4 0 0 0-4-2H4a1 1 0 0 1-1-1Z" />
      </>
    ),
    description: (
      <>
        Cada tema presente neste projeto foi documentado com os{" "}
        <strong>conteúdos aprendidos</strong> e{" "}
        <strong>referências adicionais</strong> vistos em estudos e workshops
        que participei e resolvi compartilhar.
      </>
    ),
  },
  {
    title: "Consolidação de Conhecimento",
    icon: (
      <>
        <path d="M9 18h6M10 22h4" />
        <path d="M15.1 14a6 6 0 1 0-6.2 0c.7.5 1.1 1.1 1.1 2h4c0-.9.4-1.5 1.1-2Z" />
      </>
    ),
    description: (
      <>
        Explico cada tema com <strong>minhas próprias palavras</strong>, assim o
        aprendizado se torna muito mais do que apenas assistir a aulas.
      </>
    ),
  },
  {
    title: "Referência Ética",
    icon: (
      <>
        <path d="m12 3 2 2.1 2.9-.3.6 2.8 2.5 1.5-1.2 2.7 1.2 2.7-2.5 1.5-.6 2.8-2.9-.3L12 21l-2-2.1-2.9.3-.6-2.8L4 14.9l1.2-2.7L4 9.5 6.5 8l.6-2.8 2.9.3L12 3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    description: (
      <>
        Cada projeto vinculado com <strong>créditos ao curso/instrutor</strong>.
        Conhecimento compartilhado e origem respeitada.
      </>
    ),
  },
  {
    title: "Prova de Valor",
    icon: (
      <>
        <path d="m3 17 6-6 4 4 7-7" />
        <path d="M15 8h5v5" />
      </>
    ),
    description: (
      <>
        Uma wiki pessoal bem estruturada conta mais sobre a{" "}
        <strong>maturidade técnica</strong> do que 10 cursos completados
        isoladamente.
      </>
    ),
  },
];

function HomepageHeader() {
  return (
    <header className={clsx("hero hero--primary", styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          Bibliotech
        </Heading>
        <p className="hero__subtitle">
          Um repositório vivo de conhecimento e experiências
        </p>
        <p className={styles.heroDescription}>
          Este espaço documenta minha evolução técnica e serve como guia
          estruturado para transformar o que seriam os "repositórios parados" em{" "}
          <strong>conhecimento consolidado</strong>.
        </p>
        <div className={styles.buttons}>
          <Link
            className={clsx("button button--lg", styles.primaryButton)}
            to="/docs/intro"
          >
            Saiba mais sobre mim <span aria-hidden="true">→</span>
          </Link>
          <Link
            className={clsx("button button--lg", styles.secondaryButton)}
            to="/docs/power-bi/visao-negocio"
          >
            Explorar Biblioteca <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

function ContentSection() {
  return (
    <section className={styles.contentSection} aria-labelledby="pillars-title">
      <div className="container">
        <div className={styles.sectionHeading}>
          <Heading as="h2" id="pillars-title">
            Como Este Projeto Funciona?
          </Heading>
          <p>
            Quatro princípios que transformam anotações de estudo em
            documentação técnica reutilizável.
          </p>
        </div>
        <div className={styles.pillars}>
          {pillars.map(({ title, icon, description }) => (
            <article className={styles.pillar} key={title}>
              <span className={styles.iconBadge} aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {icon}
                </svg>
              </span>
              <Heading as="h3">{title}</Heading>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className={styles.importance}>
          <Admonition type="info" title="Por Que Este Projeto é Importante?">
            <p>
              Este projeto é mais do que um portfólio: é uma{" "}
              <strong>biblioteca tecnológica</strong> que documenta minha{" "}
              <strong>evolução técnica</strong>, consolida aprendizados e mostra
              crescimento real. Dessa forma, ele funciona como um guia
              estruturado para <strong>transformar repositórios parados</strong>{" "}
              em conhecimento útil e duradouro.
            </p>
          </Admonition>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Bibliotech"
      description="Um projeto e repositório vivo que documenta meus aprendizados e evolução técnica com foco em crescimento profissional"
    >
      <HomepageHeader />
      <main>
        <ContentSection />
      </main>
    </Layout>
  );
}
