import { Link } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';

export function NotFoundPage() {
  return (
    <div className="container" style={{ paddingTop: 32 }}>
      <EmptyState
        asPageTitle
        title="Página não encontrada"
        description="Esse endereço não existe no protótipo."
        action={
          <Link to="/" className="btn btn--primary">
            Voltar ao início
          </Link>
        }
      />
    </div>
  );
}
