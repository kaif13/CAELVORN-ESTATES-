import { FiArrowLeft, FiHome } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell';

export default function NotFound() {
  return (
    <PageShell>
      <section className="page-hero min-h-[80vh]">
        <div className="mx-auto max-w-5xl">
          <p className="eyebrow">404 / Silent corridor</p>
          <h1 className="mt-5 font-display text-5xl leading-none text-white sm:text-7xl">
            This private address is not in our public portfolio.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-ice/62">
            Return to the portfolio or brief the private desk for off-market intelligence.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/properties" className="btn-primary">
              <FiArrowLeft /> View Portfolio
            </Link>
            <Link to="/" className="btn-secondary">
              <FiHome /> Home
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
