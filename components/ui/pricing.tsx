"use client";

import { useRef, type ReactNode } from "react";
import { m, useInView } from "framer-motion";
import { useMediaQuery } from "@/hooks/use-media-query";
import styles from "./pricing.module.css";

export interface PricingPlan {
  id: string;
  name: string;
  pricePrefix?: string;
  upfront: string;
  installment?: string;
  monthly?: string;
  delivery?: string;
  description: string;
  features: readonly string[];
  note?: string;
}

/** Resumo do preço em uma linha, usado na mensagem de contato. */
export function priceSummary(plan: PricingPlan) {
  const upfront = `${plan.pricePrefix ? `${plan.pricePrefix} ` : ""}R$ ${plan.upfront}${plan.installment ? ` à vista ou 12x de R$ ${plan.installment}` : ""}`;
  return plan.monthly ? `${upfront} + R$ ${plan.monthly}/mês` : upfront;
}

interface PricingProps<Plan extends PricingPlan> {
  plans: readonly Plan[];
  highlightId: string;
  badge: string;
  renderAction: (plan: Plan, highlighted: boolean) => ReactNode;
}

export function Pricing<Plan extends PricingPlan>({ plans, highlightId, badge, renderAction }: PricingProps<Plan>) {
  const isDesktop = useMediaQuery("(min-width: 861px)");
  const gridRef = useRef<HTMLDivElement>(null);
  const inView = useInView(gridRef, { once: true, amount: 0.2 });

  return (
    <div>
      <div ref={gridRef} className={styles.grid}>
        {plans.map((plan, index) => {
          const highlighted = plan.id === highlightId;
          const shift = plans.length === 3 ? (index === 0 ? 24 : index === 2 ? -24 : 0) : 0;
          return (
            <m.article
              key={plan.id}
              id={`plano-${plan.id}`}
              tabIndex={-1}
              aria-label={plan.name}
              style={{ scrollMarginTop: "7rem" }}
              className={styles.card}
              data-highlight={highlighted}
              initial={false}
              animate={isDesktop && inView ? { y: highlighted ? -16 : 0, x: highlighted ? 0 : shift, scale: highlighted ? 1 : 0.95 } : { y: 0, x: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 100, damping: 22 }}
            >
              {highlighted && <p className={styles.badge}>★ {badge}</p>}
              <h3>{plan.name}</h3>
              {plan.pricePrefix && <p className={styles.prefix}>{plan.pricePrefix}</p>}
              <p className={styles.price}><strong>R$ {plan.upfront}</strong><small>{plan.pricePrefix ? "criação" : "à vista"}</small></p>
              {plan.installment && <p className={styles.setup}>ou 12x de R$ {plan.installment} sem juros</p>}
              {plan.monthly && <p className={styles.monthly}>+ R$ {plan.monthly}/mês</p>}
              {plan.delivery && <p className={styles.terms}>{plan.delivery}</p>}
              <p className={styles.description}>{plan.description}</p>
              <ul>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              {plan.note && <p className={styles.note}>{plan.note}</p>}
              {renderAction(plan, highlighted)}
            </m.article>
          );
        })}
      </div>
    </div>
  );
}
