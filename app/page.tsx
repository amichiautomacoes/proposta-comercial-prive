import Image from "next/image";
import Script from "next/script";
import { PlanServices } from "./plan-services";
import { completePackage, pillars, plans, type Price } from "./proposal";

const secondaryFrameSizes = "(max-width: 700px) 44vw, (max-width: 1378px) 22vw, 284px";
const gallery = [
  { file: "podio", width: 1280, height: 720, sizes: "(max-width: 700px) 90vw, (max-width: 1378px) 44vw, 580px", alt: "Os três primeiros colocados no pódio, com luz dourada e confetes" },
  { file: "desafiante", width: 960, height: 432, sizes: secondaryFrameSizes, alt: "Cena O Desafiante, que celebra o segundo colocado com espadas cruzadas e luz prateada" },
  { file: "lider-da-noite", width: 960, height: 432, sizes: secondaryFrameSizes, alt: "Cena Líder da Noite, que destaca o primeiro colocado ao lado de um trono dourado" },
];

const pillarIllustrations = {
  bronze: (
    <>
      <path className="pillar-art-detail" d="M12 35V17h18m120 0h18v18m0 38v18h-18M30 91H12V73M39 37h36M39 52h23M39 67h17" />
      <circle className="pillar-art-tint" cx="104" cy="49" r="26" />
      <circle cx="104" cy="49" r="16" />
      <path d="m123 68 18 18M104 43v12m-6-6h12" />
    </>
  ),
  silver: (
    <>
      <path className="pillar-art-detail" d="M16 54h148M89 11v86M46 18l86 72m0-72L46 90" />
      <path className="pillar-art-tint" d="M55 20a48 48 0 0 0 0 68m68-68a48 48 0 0 1 0 68" />
      <path d="M66 31a33 33 0 0 0 0 46m46-46a33 33 0 0 1 0 46M76 41a18 18 0 0 0 0 26m26-26a18 18 0 0 1 0 26" />
      <circle cx="89" cy="54" r="4" fill="currentColor" stroke="none" />
    </>
  ),
  gold: (
    <>
      <path className="pillar-art-detail" d="M18 87h144M18 65h144M18 43h144M18 21h144" />
      <path className="pillar-art-tint" d="M34 87V74h18v13m16 0V63h18v24m16 0V54h18v33m16 0V36h18v51" />
      <path d="m35 59 36-17 31 2 50-27m-15 0h15v15" />
    </>
  ),
};

function PriceAmount({ price }: { price: Price }) {
  return (
    <span className="price-amount">
      {price.previous && <del><span className="sr-only">De </span>{price.previous}</del>}
      <strong>{price.previous && <span className="sr-only">Por </span>}{price.current}</strong>
      {price.discount && <span className="price-discount">{price.discount}</span>}
    </span>
  );
}

export default function ProposalPage() {
  return (
    <>
      <main id="conteudo">
        <section className="hero" id="inicio" aria-labelledby="titulo" data-enter>
          <div className="wrap hero-inner">
            <div className="hero-art">
              <Image src="/media/prive-lounge-capa.png" fill sizes="(max-width: 700px) 92vw, (max-width: 1280px) 50vw, 640px" preload alt="Logo do Privé Lounge" />
            </div>
            <div className="hero-copy">
              <div className="hero-rule" aria-hidden="true" />
              <h1 id="titulo">Proposta<br /><span>Comercial</span></h1>
              <div className="hero-signature">
                <Image src="/media/ativos-assinatura.webp" width={54} height={54} alt="" />
                <span>Ativos Tecnologia</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section proof" id="entregas" aria-labelledby="titulo-entregas">
          <div className="proof-backdrop" aria-hidden="true" data-moment="picture-develops">
            <Image src="/media/lounge.webp" fill sizes="100vw" alt="" />
          </div>
          <div className="wrap proof-inner">
            <div className="proof-copy">
              <h2 id="titulo-entregas">Uma parceria que <span>já gera valor.</span></h2>
              <ul className="proof-points">
                <li>Ranking de consumo em tempo real.</li>
                <li>Gamificação para incentivar o consumo.</li>
                <li>Automação de telões e celebrações.</li>
                <li>Produção audiovisual com IA.</li>
                <li>Experiência interativa e personalizada.</li>
              </ul>
            </div>
            <div className="proof-gallery">
              {gallery.map(({ file, ...image }) => (
                <Image key={file} src={`/media/${file}.webp`} {...image} data-source="Design sem nome (1).mp4" />
              ))}
            </div>
          </div>
        </section>

        <section className="section section-context" id="objetivos" aria-labelledby="titulo-objetivos">
          <div className="wrap pillar-layout">
            <h2 className="pillar-heading" id="titulo-objetivos">O próximo passo da <span>nossa parceria.</span></h2>
            <ol className="pillar-list" role="list">
              {plans.map(({ id }) => (
                <li className="pillar" data-plan={id} key={id}>
                  <div className="pillar-copy">
                    <h3>{pillars[id].title}</h3>
                    <p>{pillars[id].description}</p>
                  </div>
                  <svg className="pillar-art" viewBox="0 0 180 108" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {pillarIllustrations[id]}
                  </svg>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section investment" id="investimento" aria-labelledby="titulo-investimento">
          <div className="wrap">
            <div className="section-heading">
              <h2 id="titulo-investimento">Qual o investimento para <span>ampliar seu sucesso?</span></h2>
            </div>
            <div className="investment-list">
              {plans.map((plan) => (
                <article className="investment-plan" key={plan.id} data-plan={plan.id}>
                  <h3><span className="plan-dot" aria-hidden="true" />{plan.name}</h3>
                  <dl>
                    <div><dt>Implantação</dt><dd><PriceAmount price={plan.setup} /></dd></div>
                    <div><dt>Mensalidade</dt><dd><PriceAmount price={plan.monthly} /></dd></div>
                  </dl>
                  <PlanServices name={plan.name} services={plan.services} />
                </article>
              ))}
            </div>
            <article className="complete-package" id="pacote-completo" aria-labelledby="titulo-pacote-completo">
              <h3 id="titulo-pacote-completo">
                <span className="plan-dots" aria-hidden="true">{plans.map(({ id }) => <span key={id} className="plan-dot" data-plan={id} />)}</span>
                {completePackage.name}
              </h3>
              <dl>
                <div><dt>Implantação</dt><dd><PriceAmount price={completePackage.setup} /></dd></div>
                <div><dt>Mensalidade</dt><dd><PriceAmount price={completePackage.monthly} /></dd></div>
              </dl>
              <p className="package-savings"><strong>{completePackage.savings}</strong></p>
            </article>
          </div>
        </section>

        <section className="section partnership" id="proximos-passos" aria-labelledby="titulo-parceria">
          <div className="wrap">
            <header className="partnership-header">
              <h2 id="titulo-parceria">O potencial <span>dessa parceria.</span></h2>
              <p className="partnership-lead"><strong>Mais clientes. Mais vendas. Menos trabalho operacional.</strong></p>
            </header>
            <ul className="partnership-pillars" role="list">
              <li className="partnership-pillar">
                <h3>Mais visibilidade</h3>
                <ul className="partnership-benefits" role="list">
                  <li><strong>Google e Site:</strong> mais pessoas encontrando e conhecendo a Privé.</li>
                  <li><strong>Produção audiovisual:</strong> maior valorização da marca e divulgação dos eventos.</li>
                </ul>
              </li>
              <li className="partnership-pillar">
                <h3>Mais vendas</h3>
                <ul className="partnership-benefits" role="list">
                  <li><strong>Tráfego pago:</strong> mais clientes frequentando a casa.</li>
                  <li><strong>Cardápio digital:</strong> mais facilidade para comprar e consumir.</li>
                </ul>
              </li>
              <li className="partnership-pillar">
                <h3>Mais eficiência</h3>
                <ul className="partnership-benefits" role="list">
                  <li><strong>Automação de pedidos:</strong> atendimento mais rápido, menos erros e maior controle.</li>
                  <li><strong>Dashboard de vendas:</strong> saber o que mais vende, quanto vende e onde melhorar.</li>
                </ul>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <Script src="/assets/moments/moments.js" type="module" strategy="afterInteractive" />
    </>
  );
}
