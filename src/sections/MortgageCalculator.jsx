import { useMemo, useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { formatPrice } from '../utils/format';

export default function MortgageCalculator() {
  const [price, setPrice] = useState(15000000);
  const [down, setDown] = useState(35);
  const [rate, setRate] = useState(5.2);

  const monthly = useMemo(() => {
    const principal = price * (1 - down / 100);
    const monthlyRate = rate / 100 / 12;
    const months = 25 * 12;
    return (principal * monthlyRate * (1 + monthlyRate) ** months) / ((1 + monthlyRate) ** months - 1);
  }, [price, down, rate]);

  return (
    <section className="section-pad snap-start">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeader
          eyebrow="Finance"
          title="Mortgage scenario modeling for cross-border acquisitions."
          copy="A fast investor-facing estimate for conversations with private banks and lending partners."
        />
        <div className="glass-panel p-6">
          <div className="grid gap-6">
            <label className="calculator-label">
              Asset price <span>{formatPrice(price)}</span>
              <input type="range" min="5000000" max="45000000" step="500000" value={price} onChange={(event) => setPrice(Number(event.target.value))} />
            </label>
            <label className="calculator-label">
              Down payment <span>{down}%</span>
              <input type="range" min="20" max="70" step="5" value={down} onChange={(event) => setDown(Number(event.target.value))} />
            </label>
            <label className="calculator-label">
              Interest rate <span>{rate.toFixed(1)}%</span>
              <input type="range" min="3.5" max="8" step="0.1" value={rate} onChange={(event) => setRate(Number(event.target.value))} />
            </label>
          </div>
          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="text-xs uppercase tracking-[0.28em] text-ice/45">Estimated monthly payment</p>
            <p className="mt-3 font-display text-5xl text-platinum">{formatPrice(monthly)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
