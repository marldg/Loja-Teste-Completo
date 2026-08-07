const { useState, useEffect } = React;

const API_BASE = 'http://localhost:8080';
const API_KEY = 'chave-local-dev';

// ─── helpers ──────────────────────────────────────────────────────────────────
function fmt(valor) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor);
}

// ─── componentes base ─────────────────────────────────────────────────────────
function Badge({ children, color = 'blue' }) {
  const colors = {
    blue:   'bg-blue-900/40 text-blue-400 border border-blue-800',
    green:  'bg-green-900/40 text-green-400 border border-green-800',
    red:    'bg-red-900/40 text-red-400 border border-red-800',
    yellow: 'bg-yellow-900/40 text-yellow-400 border border-yellow-800',
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors[color]}`}>
      {children}
    </span>
  );
}

function Card({ children, className = '' }) {
  return (
    <div className={`bg-[#161b22] border border-[#30363d] rounded-lg p-5 ${className}`}>
      {children}
    </div>
  );
}

function MetricCard({ label, value, sub, color = 'text-white' }) {
  return (
    <Card>
      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{label}</p>
      <p className={`text-2xl font-semibold ${color}`}>{value}</p>
      {sub && <p className="text-xs text-gray-500 mt-1">{sub}</p>}
    </Card>
  );
}

function LoadingSpinner() {
  return (
    <div className="flex items-center gap-2 text-gray-500 text-sm">
      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg>
      Carregando...
    </div>
  );
}

function EmptyState({ msg }) {
  return (
    <div className="text-center py-12 text-gray-600 text-sm">{msg}</div>
  );
}

// ─── seção automação ──────────────────────────────────────────────────────────
function AutomacaoSection() {
  const [produtos, setProdutos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [loadingP, setLoadingP] = useState(true);
  const [loadingC, setLoadingC] = useState(true);
  const [novoProduto, setNovoProduto] = useState({ nome: '', descricao: '', preco: '', quantidade: '' });
  const [novoCliente, setNovoCliente] = useState({ nome: '', email: '', telefone: '' });
  const [tab, setTab] = useState('produtos');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  const fetchProdutos = () => {
    setLoadingP(true);
    fetch(`${API_BASE}/produtos`)
      .then(r => r.json())
      .then(d => { setProdutos(d); setLoadingP(false); })
      .catch(() => setLoadingP(false));
  };

  const fetchClientes = () => {
    setLoadingC(true);
    fetch(`${API_BASE}/clientes`)
      .then(r => r.json())
      .then(d => { setClientes(d); setLoadingC(false); })
      .catch(() => setLoadingC(false));
  };

  useEffect(() => { fetchProdutos(); fetchClientes(); }, []);

  const notify = (msg, isErro = false) => {
    isErro ? setErro(msg) : setSucesso(msg);
    setTimeout(() => { setErro(''); setSucesso(''); }, 3000);
  };

  const cadastrarProduto = () => {
    if (!novoProduto.nome || !novoProduto.preco || !novoProduto.quantidade) {
      notify('Preencha nome, preço e quantidade.', true); return;
    }
    fetch(`${API_BASE}/produtos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...novoProduto, preco: parseFloat(novoProduto.preco), quantidade: parseInt(novoProduto.quantidade) })
    })
    .then(r => r.json())
    .then(() => { notify('Produto cadastrado!'); setNovoProduto({ nome: '', descricao: '', preco: '', quantidade: '' }); fetchProdutos(); })
    .catch(() => notify('Erro ao cadastrar produto.', true));
  };

  const cadastrarCliente = () => {
    if (!novoCliente.nome || !novoCliente.email) {
      notify('Preencha nome e email.', true); return;
    }
    fetch(`${API_BASE}/clientes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(novoCliente)
    })
    .then(r => r.json())
    .then(() => { notify('Cliente cadastrado!'); setNovoCliente({ nome: '', email: '', telefone: '' }); fetchClientes(); })
    .catch(() => notify('Erro ao cadastrar cliente.', true));
  };

  const deletarProduto = (id) => {
    fetch(`${API_BASE}/produtos/${id}`, { method: 'DELETE' })
      .then(() => { notify('Produto removido!'); fetchProdutos(); })
      .catch(() => notify('Erro ao remover.', true));
  };

  const deletarCliente = (id) => {
    fetch(`${API_BASE}/clientes/${id}`, { method: 'DELETE' })
      .then(() => { notify('Cliente removido!'); fetchClientes(); })
      .catch(() => notify('Erro ao remover.', true));
  };

  const inputClass = 'w-full bg-[#0d1117] border border-[#30363d] rounded-md px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary';

  return (
    <div>
      {/* notificações */}
      {sucesso && <div className="mb-4 p-3 rounded-md bg-green-900/40 border border-green-800 text-green-400 text-sm">{sucesso}</div>}
      {erro && <div className="mb-4 p-3 rounded-md bg-red-900/40 border border-red-800 text-red-400 text-sm">{erro}</div>}

      {/* tabs */}
      <div className="flex gap-1 mb-6 bg-[#161b22] border border-[#30363d] rounded-lg p-1 w-fit">
        {['produtos', 'clientes'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${tab === t ? 'bg-[#21262d] text-white' : 'text-gray-500 hover:text-gray-300'}`}>
            {t === 'produtos' ? 'Produtos' : 'Clientes'}
          </button>
        ))}
      </div>

      {tab === 'produtos' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* form */}
          <Card className="lg:col-span-1">
            <h3 className="text-sm font-medium mb-4 text-gray-300">Novo produto</h3>
            <div className="flex flex-col gap-3">
              <input className={inputClass} placeholder="Nome *" value={novoProduto.nome} onChange={e => setNovoProduto({ ...novoProduto, nome: e.target.value })} />
              <input className={inputClass} placeholder="Descrição" value={novoProduto.descricao} onChange={e => setNovoProduto({ ...novoProduto, descricao: e.target.value })} />
              <input className={inputClass} placeholder="Preço *" type="number" value={novoProduto.preco} onChange={e => setNovoProduto({ ...novoProduto, preco: e.target.value })} />
              <input className={inputClass} placeholder="Quantidade *" type="number" value={novoProduto.quantidade} onChange={e => setNovoProduto({ ...novoProduto, quantidade: e.target.value })} />
              <button onClick={cadastrarProduto} className="w-full bg-primary hover:bg-blue-600 text-white text-sm font-medium py-2 rounded-md transition-colors">
                Cadastrar produto
              </button>
            </div>
          </Card>

          {/* lista */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-3">
              <p className="text-sm text-gray-500">{produtos.length} produto{produtos.length !== 1 ? 's' : ''}</p>
              <button onClick={fetchProdutos} className="text-xs text-gray-500 hover:text-gray-300 transition-colors">↻ Atualizar</button>
            </div>
            {loadingP ? <LoadingSpinner /> : produtos.length === 0 ? <EmptyState msg="Nenhum produto cadastrado." /> : (
              <div className="flex flex-col gap-2">
                {produtos.map(p => (
                  <Card key={p.id} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{p.nome}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{p.descricao || 'Sem descrição'}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-sm font-medium text-primary">{fmt(p.preco)}</p>
                        <p className="text-xs text-gray-500">estoque: {p.quantidade}</p>
                      </div>
                      <Badge color={p.quantidade > 0 ? 'green' : 'red'}>{p.quantidade > 0 ? 'disponível' : 'esgotado'}</Badge>
                      <button onClick={() => deletarProduto(p.id)} className="text-gray-600 hover:text-red-400 transition-colors text-xs">✕</button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'clientes' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-1">
            <h3 className="text-sm font-medium mb-4 text-gray-300">Novo cliente</h3>
            <div className="flex flex-col gap-3">
              <input className={inputClass} placeholder="Nome *" value={novoCliente.nome} onChange={e => setNovoCliente({ ...novoCliente, nome: e.target.value })} />
              <input className={inputClass} placeholder="Email *" type="email" value={novoCliente.email} onChange={e => setNovoCliente({ ...novoCliente, email: e.target.value })} />
              <input className={inputClass} placeholder="Telefone" value={novoCliente.telefone} onChange={e => setNovoCliente({ ...novoCliente, telefone: e.target.value })} />
              <button onClick={cadastrarCliente} className="w-full bg-primary hover:bg-blue-600 text-white text-sm font-medium py-2 rounded-md transition-colors">
                Cadastrar cliente
              </button>
            </div>
          </Card>

          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-3">
              <p className="text-sm text-gray-500">{clientes.length} cliente{clientes.length !== 1 ? 's' : ''}</p>
              <button onClick={fetchClientes} className="text-xs text-gray-500 hover:text-gray-300 transition-colors">↻ Atualizar</button>
            </div>
            {loadingC ? <LoadingSpinner /> : clientes.length === 0 ? <EmptyState msg="Nenhum cliente cadastrado." /> : (
              <div className="flex flex-col gap-2">
                {clientes.map(c => (
                  <Card key={c.id} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{c.nome}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{c.email}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <p className="text-xs text-gray-500">{c.telefone || 'sem telefone'}</p>
                      <button onClick={() => deletarCliente(c.id)} className="text-gray-600 hover:text-red-400 transition-colors text-xs">✕</button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── seção analise ────────────────────────────────────────────────────────────
function AnaliseSection() {
  const [dados, setDados] = useState(null);
  const [vendas, setVendas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingV, setLoadingV] = useState(true);
  const [novaVenda, setNovaVenda] = useState({ clienteId: '', itens: [{ produtoId: '', quantidade: '' }] });
  const [clientes, setClientes] = useState([]);
  const [produtos, setProdutos] = useState([]);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  const fetchDados = () => {
    setLoading(true);
    fetch(`${API_BASE}/api/dados`, { headers: { 'X-API-Key': API_KEY } })
      .then(r => r.json())
      .then(d => { setDados(d); setLoading(false); })
      .catch(() => setLoading(false));
  };

  const fetchVendas = () => {
    setLoadingV(true);
    fetch(`${API_BASE}/vendas`)
      .then(r => r.json())
      .then(d => { setVendas(d); setLoadingV(false); })
      .catch(() => setLoadingV(false));
  };

  useEffect(() => {
    fetchDados(); fetchVendas();
    fetch(`${API_BASE}/clientes`).then(r => r.json()).then(setClientes).catch(() => {});
    fetch(`${API_BASE}/produtos`).then(r => r.json()).then(setProdutos).catch(() => {});
  }, []);

  const notify = (msg, isErro = false) => {
    isErro ? setErro(msg) : setSucesso(msg);
    setTimeout(() => { setErro(''); setSucesso(''); }, 3000);
  };

  const addItem = () => setNovaVenda({ ...novaVenda, itens: [...novaVenda.itens, { produtoId: '', quantidade: '' }] });
  const removeItem = (i) => setNovaVenda({ ...novaVenda, itens: novaVenda.itens.filter((_, idx) => idx !== i) });
  const updateItem = (i, field, val) => {
    const itens = [...novaVenda.itens];
    itens[i] = { ...itens[i], [field]: val };
    setNovaVenda({ ...novaVenda, itens });
  };

  const registrarVenda = () => {
    if (!novaVenda.clienteId) { notify('Selecione um cliente.', true); return; }
    const itens = novaVenda.itens.filter(it => it.produtoId && it.quantidade);
    if (itens.length === 0) { notify('Adicione pelo menos um item.', true); return; }

    fetch(`${API_BASE}/vendas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        clienteId: parseInt(novaVenda.clienteId),
        itens: itens.map(it => ({ produtoId: parseInt(it.produtoId), quantidade: parseInt(it.quantidade) }))
      })
    })
    .then(r => { if (!r.ok) throw new Error(); return r.json(); })
    .then(() => {
      notify('Venda registrada!');
      setNovaVenda({ clienteId: '', itens: [{ produtoId: '', quantidade: '' }] });
      fetchVendas(); fetchDados();
    })
    .catch(() => notify('Erro ao registrar venda.', true));
  };

  const selectClass = 'w-full bg-[#0d1117] border border-[#30363d] rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-primary';
  const inputClass = 'w-full bg-[#0d1117] border border-[#30363d] rounded-md px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary';

  return (
    <div>
      {sucesso && <div className="mb-4 p-3 rounded-md bg-green-900/40 border border-green-800 text-green-400 text-sm">{sucesso}</div>}
      {erro && <div className="mb-4 p-3 rounded-md bg-red-900/40 border border-red-800 text-red-400 text-sm">{erro}</div>}

      {/* métricas */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {loading ? (
          <Card className="sm:col-span-3"><LoadingSpinner /></Card>
        ) : dados ? (
          <>
            <MetricCard label="Total em vendas" value={fmt(dados.totalVendas)} color="text-primary" />
            <MetricCard label="Pedidos registrados" value={dados.quantidadePedidos} sub="total de vendas" />
            <MetricCard label="Status da automação" value={dados.statusAutomacao} color="text-green-400" />
          </>
        ) : (
          <Card className="sm:col-span-3"><EmptyState msg="Não foi possível conectar ao dashboard. Verifique se a API está rodando." /></Card>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* form nova venda */}
        <Card className="lg:col-span-1">
          <h3 className="text-sm font-medium mb-4 text-gray-300">Registrar venda</h3>
          <div className="flex flex-col gap-3">
            <select className={selectClass} value={novaVenda.clienteId} onChange={e => setNovaVenda({ ...novaVenda, clienteId: e.target.value })}>
              <option value="">Selecione o cliente</option>
              {clientes.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
            </select>

            {novaVenda.itens.map((item, i) => (
              <div key={i} className="flex gap-2 items-center">
                <select className={selectClass} value={item.produtoId} onChange={e => updateItem(i, 'produtoId', e.target.value)}>
                  <option value="">Produto</option>
                  {produtos.map(p => <option key={p.id} value={p.id}>{p.nome} (est: {p.quantidade})</option>)}
                </select>
                <input className="w-20 bg-[#0d1117] border border-[#30363d] rounded-md px-2 py-2 text-sm text-white text-center focus:outline-none focus:border-primary"
                  type="number" min="1" placeholder="Qtd" value={item.quantidade} onChange={e => updateItem(i, 'quantidade', e.target.value)} />
                {i > 0 && <button onClick={() => removeItem(i)} className="text-gray-600 hover:text-red-400 text-xs">✕</button>}
              </div>
            ))}

            <button onClick={addItem} className="text-xs text-gray-500 hover:text-gray-300 transition-colors text-left">+ Adicionar item</button>
            <button onClick={registrarVenda} className="w-full bg-primary hover:bg-blue-600 text-white text-sm font-medium py-2 rounded-md transition-colors">
              Registrar venda
            </button>
          </div>
        </Card>

        {/* histórico de vendas */}
        <div className="lg:col-span-2">
          <div className="flex justify-between items-center mb-3">
            <p className="text-sm text-gray-500">{vendas.length} venda{vendas.length !== 1 ? 's' : ''} registrada{vendas.length !== 1 ? 's' : ''}</p>
            <button onClick={() => { fetchVendas(); fetchDados(); }} className="text-xs text-gray-500 hover:text-gray-300 transition-colors">↻ Atualizar</button>
          </div>
          {loadingV ? <LoadingSpinner /> : vendas.length === 0 ? <EmptyState msg="Nenhuma venda registrada." /> : (
            <div className="flex flex-col gap-2">
              {vendas.map(v => (
                <Card key={v.id} className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium">{v.nomeCliente}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{v.itens?.length || 0} ite{v.itens?.length !== 1 ? 'ns' : 'm'}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-primary">{fmt(v.total)}</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {v.dataVenda ? new Date(v.dataVenda).toLocaleDateString('pt-BR') : '—'}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── app principal ────────────────────────────────────────────────────────────
function App() {
  const [secao, setSecao] = useState('automacao');

  return (
    <div className="min-h-screen bg-[#0d1117]">
      {/* navbar */}
      <nav className="sticky top-0 z-10 bg-[#0d1117]/95 backdrop-blur border-b border-[#30363d] px-6 py-3 flex items-center justify-between">
        <span className="font-semibold text-white text-sm">🛒 Loja Dashboard</span>
        <div className="flex gap-1 bg-[#161b22] border border-[#30363d] rounded-lg p-1">
          <button onClick={() => setSecao('automacao')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${secao === 'automacao' ? 'bg-[#21262d] text-white' : 'text-gray-500 hover:text-gray-300'}`}>
            Automação
          </button>
          <button onClick={() => setSecao('analise')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${secao === 'analise' ? 'bg-[#21262d] text-white' : 'text-gray-500 hover:text-gray-300'}`}>
            Análise
          </button>
        </div>
      </nav>

      {/* conteúdo */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-xl font-semibold">
            {secao === 'automacao' ? 'Automação de Loja' : 'Análise de Dados'}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {secao === 'automacao'
              ? 'Gerencie produtos e clientes da loja'
              : 'Acompanhe vendas e métricas em tempo real'}
          </p>
        </div>
        {secao === 'automacao' ? <AutomacaoSection /> : <AnaliseSection />}
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);