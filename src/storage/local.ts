/**
 * Camada única de persistência local. Nenhum componente deve chamar
 * localStorage diretamente — sempre por aqui (regra do Documento 01 §9 / 03).
 */
export function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeLocal<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    // dispara um evento sintético na própria aba — o evento nativo 'storage'
    // só dispara em OUTRAS abas, então replicamos aqui pra quem também
    // quiser ouvir mudança na mesma aba (ex.: hooks derivados).
    window.dispatchEvent(new CustomEvent('chico:local-write', { detail: { key } }));
  } catch {
    // localStorage indisponível (modo privado sem suporte, quota etc.) — silencioso,
    // o protótipo continua funcionando em memória até recarregar a página.
  }
}

/**
 * Ouve mudanças na chave tanto de outra aba (evento nativo 'storage')
 * quanto da mesma aba (evento sintético 'chico:local-write').
 */
export function subscribeLocal(key: string, callback: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === key) callback();
  };
  const onLocalWrite = (e: Event) => {
    const detail = (e as CustomEvent<{ key: string }>).detail;
    if (detail?.key === key) callback();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener('chico:local-write', onLocalWrite);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('chico:local-write', onLocalWrite);
  };
}
