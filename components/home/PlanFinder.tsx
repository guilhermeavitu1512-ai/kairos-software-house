"use client";

import { useState } from "react";
import { sitePlans, type PlanId } from "@/data/pricing";
import { ProblemFlowTrigger } from "@/components/kairos/problem-flow/ProblemFlow";
import { Pricing, priceSummary } from "@/components/ui/pricing";
import styles from "./Home.module.css";

const NEEDS: { label: string; plan: PlanId }[] = [
  { label: "Ser encontrado e receber mensagens", plan: "simples" },
  { label: "Receber agendamentos", plan: "agendamento" },
  { label: "Receber pedidos ou vender", plan: "pedidos" },
  { label: "Aparecer no Google e ter avaliações", plan: "presenca" },
];

// Os quatro pacotes ficam à vista, com a Presença completa em destaque; só as regras ficam em "ver detalhes".
export default function PlanFinder() {
  const [need, setNeed] = useState<PlanId | null>(null);
  const action = (plan: (typeof sitePlans)[number], highlighted: boolean) => (
    <ProblemFlowTrigger className={styles.planCta} data-highlight={highlighted} subject={`${plan.name}: ${priceSummary(plan)}`} data-conversion="plan_contact" data-plan-id={plan.id}>{plan.cta} <span aria-hidden="true">→</span></ProblemFlowTrigger>
  );
  const choose = (plan: PlanId) => {
    setNeed(plan);
    const card = document.getElementById(`plano-${plan}`);
    card?.focus({ preventScroll: true });
    card?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  return (
    <section id="precos" className={styles.section} aria-labelledby="plans-title">
      <div className={styles.shell}>
        <header className={styles.head}>
          <p className={styles.kicker}>Pacotes</p>
          <h2 id="plans-title">Compare os planos</h2>
          <p><strong>Você vê o site pronto antes de pagar.</strong> Montamos, você testa no seu celular e só então fecha.</p>
        </header>
        <div className={styles.needs} role="group" aria-label="O que você precisa">
          {NEEDS.map((item) => <button key={item.plan} type="button" aria-pressed={need === item.plan} onClick={() => choose(item.plan)}>{item.label}</button>)}
        </div>
        <Pricing plans={sitePlans} highlightId={need ?? "presenca"} badge={need ? "Indicado para você" : "Mais completo"} renderAction={action} />
        <details className={styles.moreDetails}>
          <summary>O que a mensalidade cobre e como cancelar <span aria-hidden="true">+</span></summary>
          <div className={styles.moreBody}>
        <ul className={styles.planRules}>
          <li><strong>O que o pagamento único cobre:</strong> a criação do site.</li>
          <li><strong>R$ 29/mês</strong> nos três primeiros pacotes: hospedagem, suporte e 1 alteração pequena por mês. Domínio próprio não incluído.</li>
          <li><strong>Já é cliente?</strong> Nada muda: você continua sem mensalidade. A regra nova vale para quem fechar a partir desta tabela.</li>
          <li><strong>Cancelamento:</strong> sem multa, com aviso de 30 dias. O site sai da hospedagem da Kairos, mas você recebe os arquivos, e o domínio, se houver, continua no seu nome.</li>
        </ul>
          </div>
        </details>
      </div>
    </section>
  );
}
