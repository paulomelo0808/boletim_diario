// =========================================================================
// 1. DADOS INICIAIS DOS 4 ESPAÇOS
// =========================================================================

const PAINEL_DATA = {
  dateLabel: 'Domingo, 20 de dez. de 2026',
  lastUpdated: '07:52 (BRT)',
  agenda: {
    status: 'Agenda livre hoje e amanhã',
    todayCount: 0,
    tomorrowCount: 0,
    items: []
  },
  emails: [
    { id: 'em-1', from: 'Cobrança / Financeiro', subject: 'Aviso de vencimento próximo: fatura mensal', time: '07:14', tag: 'Cobrança' },
    { id: 'em-2', from: 'LinkedIn', subject: 'Alerta de vaga: Engenheiro de Software & IA (Remoto)', time: '06:50', tag: 'LinkedIn' },
    { id: 'em-3', from: 'GitHub', subject: '[boletim_diario] Status do deploy no Pages', time: '06:12', tag: 'Dev' },
    { id: 'em-4', from: 'Vercel', subject: 'Novo domínio pronto para vinculação', time: '05:40', tag: 'Infra' },
    { id: 'em-5', from: 'Google Workspace', subject: 'Resumo de segurança da conta secundária', time: 'Ontem, 22:10', tag: 'Conta' },
    { id: 'em-6', from: 'IEEE Newsletter', subject: 'Edição semanal: semicondutores e sistemas', time: 'Ontem, 19:30', tag: 'Leitura' },
    { id: 'em-7', from: 'Portal Acadêmico', subject: 'Lembrete de calendário do próximo semestre', time: 'Ontem, 16:45', tag: 'Acadêmico' },
    { id: 'em-8', from: 'LinkedIn', subject: '3 pessoas visualizaram seu perfil esta semana', time: 'Ontem, 14:20', tag: 'LinkedIn' },
    { id: 'em-9', from: 'Banco Digital', subject: 'Comprovante de pagamento processado', time: 'Ontem, 11:05', tag: 'Financeiro' },
    { id: 'em-10', from: 'Comunidade GIS Brasil', subject: 'Novo seminário online sobre MapBiomas e sensoriamento', time: 'Ontem, 09:18', tag: 'Geo' }
  ],
  driveFiles: [
    { id: 'dr-1', name: 'Suspensao_FIES_Comprovante.pdf', modified: 'Modificado há 10 dias', type: 'PDF', highlight: true, url: 'https://drive.google.com/' },
    { id: 'dr-2', name: 'Cronograma_Estudos_2027.xlsx', modified: 'Modificado há 12 dias', type: 'Planilha', url: 'https://drive.google.com/' },
    { id: 'dr-3', name: 'Arquitetura_Boletim_Diario.md', modified: 'Modificado há 14 dias', type: 'Doc', url: 'https://drive.google.com/' },
    { id: 'dr-4', name: 'Notas_Sensoriamento_Remoto.pdf', modified: 'Modificado há 16 dias', type: 'PDF', url: 'https://drive.google.com/' },
    { id: 'dr-5', name: 'Orcamento_Pessoal_Dez2026.xlsx', modified: 'Modificado há 18 dias', type: 'Planilha', url: 'https://drive.google.com/' },
    { id: 'dr-6', name: 'Lista_Artistas_Spotify_Export.csv', modified: 'Modificado há 20 dias', type: 'CSV', url: 'https://drive.google.com/' },
    { id: 'dr-7', name: 'Resumo_Rust_Sistemas.pdf', modified: 'Modificado há 23 dias', type: 'PDF', url: 'https://drive.google.com/' },
    { id: 'dr-8', name: 'Mapa_Uso_Solo_MG.geojson', modified: 'Modificado há 25 dias', type: 'GeoJSON', url: 'https://drive.google.com/' },
    { id: 'dr-9', name: 'Apresentacao_Projeto_Final.pptx', modified: 'Modificado há 28 dias', type: 'Slides', url: 'https://drive.google.com/' },
    { id: 'dr-10', name: 'Backup_Config_Dev_2026.txt', modified: 'Modificado há 30 dias', type: 'Texto', url: 'https://drive.google.com/' }
  ]
};

const ENG_EDITIONS = [
  {
    id: 'eng-2026-12-20',
    dateISO: '2026-12-20',
    dateLabel: 'DOMINGO, 20 DE DEZEMBRO DE 2026',
    headline: 'IA sob controle: chips rastreados, código provado e agentes supervisionados',
    lead: 'O fio condutor do dia é o controle sobre a expansão da IA em todas as camadas da computação: a Intel tenta validar comercialmente um acelerador próprio enquanto os Estados Unidos preparam rastreamento de localização para chips avançados. No software, provas formais e orquestração supervisionada ganham tração para tirar agentes do campo experimental.',
    trends: [
      'Governança física de silício (telemetria criptográfica e geolocalização de GPUs de treino).',
      'Verificação formal assistida por LLMs em código crítico (Rust/Lean 4) reduzindo revisão manual.',
      'Agentes de produção migrando para arquiteturas human-in-the-loop com orçamento de execução.'
    ],
    news: [
      {
        id: 'e-20-1', nature: 'Fato', area: 'Hardware/Microeletrônica', source: 'IEEE Spectrum', date: '20 dez 2026',
        title: 'EUA avançam em protocolo de rastreamento geográfico criptográfico para aceleradores de IA',
        summary: 'Reguladores e fabricantes testam atestação em nível de firmware que valida a localização física de clusters de treino de alta densidade via latência e chaves assinadas em silício.',
        technicalImportance: 'Introduz uma nova raiz de confiança (RoT) fora do sistema operacional hospedeiro, exigindo canais seguros de telemetria.',
        practicalImpact: 'Datacenters precisarão atualizar BIOS/BMC e auditar rotas de rede para evitar bloqueio de carga em GPUs exportadas.',
        expandableAnalysis: 'Trade-off: aumenta a rastreabilidade geopolítica, mas adiciona superfície de ataque no plano de controle do hardware e risco de falso-positivo em VPNs corporativas.',
        url: 'https://spectrum.ieee.org/'
      },
      {
        id: 'e-20-2', nature: 'Anúncio Oficial', area: 'Engenharia de Software', source: 'ACM Queue', date: '20 dez 2026',
        title: 'Nova camada de verificação formal gera provas Lean 4 para kernels críticos em Rust',
        summary: 'Ferramenta open source combina modelos de raciocínio com provadores de teoremas para garantir ausência de data races e estouro de inteiros.',
        technicalImportance: 'Separa a geração heurística da prova da verificação determinística feita pelo kernel lógico.',
        practicalImpact: 'Equipes de sistemas embarcados e infraestrutura financeira ganham garantias matemáticas antes do deploy.',
        expandableAnalysis: 'Trade-off: valida apenas a especificação formal escrita pelo time; especificações incompletas ainda deixam brechas e aumentam o tempo de CI.',
        url: 'https://queue.acm.org/'
      },
      {
        id: 'e-20-3', nature: 'Anúncio Oficial', area: 'IA', source: 'Ars Technica', date: '20 dez 2026',
        title: 'Intel detalha arquitetura de acelerador de inferência voltado a clusters corporativos eficientes',
        summary: 'Nova geração foca em largura de banda HBM e quantização nativa FP4/INT4 para reduzir custo por milhão de tokens on-premises.',
        technicalImportance: 'Aposta em interconexão Ethernet aberta para destravar comunicação all-reduce em inferência distribuída.',
        practicalImpact: 'Empresas com restrição de privacidade ganham alternativa para rodar modelos localmente sem fila em nuvem pública.',
        expandableAnalysis: 'Trade-off: ótima eficiência energética por token, mas o ecossistema de compiladores ainda exige mais otimização manual.',
        url: 'https://arstechnica.com/'
      },
      {
        id: 'e-20-4', nature: 'Fato', area: 'Cibersegurança', source: 'BleepingComputer', date: '19 dez 2026',
        title: 'Agentes autônomos de código sofrem ataques de injeção indireta em pipelines CI/CD',
        summary: 'Pesquisadores demonstraram que comentários maliciosos em pull requests externos conseguem induzir agentes revisores a aprovar dependências comprometidas.',
        technicalImportance: 'Misturar plano de dados (diff não confiável) com plano de controle quebra o princípio de menor privilégio.',
        practicalImpact: 'Times DevSecOps passam a exigir sandboxing estrito, tokens efêmeros e aprovação humana em mudanças de dependências.',
        expandableAnalysis: 'Trade-off: portões humanos reduzem o ganho de velocidade da automação, mas evitam escalonamento silencioso na cadeia de suprimentos.',
        url: 'https://www.bleepingcomputer.com/'
      },
      {
        id: 'e-20-5', nature: 'Anúncio Oficial', area: 'Brasil', source: 'Convergência Digital', date: '20 dez 2026',
        title: 'Universidades brasileiras ampliam consórcio de supercomputação aberta para IA aplicada',
        summary: 'Iniciativa integra clusters regionais em MG, SP e PE com foco em saúde pública, agronegócio e monitoramento ambiental.',
        technicalImportance: 'Adota orquestração federada multi-site e suporte a datasets soberanos compatíveis com LGPD.',
        practicalImpact: 'Laboratórios e startups deep tech ganham acesso subsidiado a GPUs para validação antes de escalar comercialmente.',
        expandableAnalysis: 'Trade-off: democratiza compute nacional, mas latência entre sites restringe treinos síncronos massivos.',
        url: 'https://www.convergenciadigital.com.br/'
      },
      {
        id: 'e-20-6', nature: 'Fato', area: 'Embarcados/IoT', source: 'Hackaday', date: '19 dez 2026',
        title: 'Microcontroladores RISC-V de baixo consumo adotam isolamento físico para TinyML',
        summary: 'Novos SoCs industriais combinam extensões vetoriais leves com partições protegidas por hardware para detecção de anomalias na borda.',
        technicalImportance: 'Executa redes quantizadas sem expor chaves criptográficas ou stack de rádio LoRaWAN/BLE.',
        practicalImpact: 'Sensores industriais mantêm bateria por meses e reduzem em mais de 70% o tráfego bruto enviado à nuvem.',
        expandableAnalysis: 'Trade-off: reduz custo de banda, mas complica atualizações OTA porque modelo e firmware precisam ser versionados juntos.',
        url: 'https://hackaday.com/'
      },
      {
        id: 'e-20-7', nature: 'Rumor', area: 'Infraestrutura/Nuvem', source: 'The Information', date: '20 dez 2026',
        title: 'Hyperscalers testam roteamento dinâmico de inferência guiado por custo de energia',
        summary: 'Fontes indicam migração automática de lotes assíncronos de IA entre regiões conforme preço spot da rede elétrica e clima.',
        technicalImportance: 'Exige camada de agendamento consciente de carbono, estado replicado e SLA flexível.',
        practicalImpact: 'Workloads batch tendem a ficar mais baratos fora de pico; APIs interativas permanecem fixas.',
        expandableAnalysis: 'Trade-off: otimiza OpEx energético, mas adiciona complexidade em soberania de dados entre fronteiras.',
        url: 'https://www.theinformation.com/'
      },
      {
        id: 'e-20-8', nature: 'Opinião', area: 'Pesquisa Científica', source: 'Nature Briefing', date: '19 dez 2026',
        title: 'Por que benchmarks estáticos de raciocínio estão deixando de medir confiabilidade real',
        summary: 'Pesquisadores defendem migração para avaliações dinâmicas com falhas injetadas e supervisão contínua.',
        technicalImportance: 'Separa memorização estatística de generalização robusta em ambientes ruidosos.',
        practicalImpact: 'Equipes devem trocar leaderboards públicos por suites internas de regressão com telemetria real.',
        expandableAnalysis: 'Trade-off: avaliações contínuas refletem melhor o risco operacional, porém são caras e difíceis de comparar entre papers.',
        url: 'https://www.nature.com/'
      }
    ]
  },
  ...['19', '18', '17', '16', '15', '14'].map((day, idx) => ({
    id: `eng-2026-12-${day}`,
    dateISO: `2026-12-${day}`,
    dateLabel: `EDIÇÃO DE ${day} DE DEZEMBRO DE 2026`,
    headline: [
      'Eficiência acima da força bruta: compressão de contexto e silício óptico',
      'Orquestração multi-agente em produção e novos padrões de observabilidade',
      'Segurança de memória em escala e queda de CVEs em infraestrutura crítica',
      'Memória HBM4 entra em amostras para validação de datacenters',
      'Ferramentas de build incrementais reduzem tempo de CI em monorepos',
      'Criptografia pós-quântica híbrida ultrapassa 40% do tráfego TLS moderno'
    ][idx],
    lead: `Resumo consolidado da edição arquivada de ${day}/12/2026 (8 notícias selecionadas sem repetição entre as 10 áreas + Brasil).`,
    trends: [`Tendência principal registrada em ${day}/12 sobre otimização de custo, segurança e latência.`],
    news: Array.from({ length: 8 }, (_, nIdx) => ({
      id: `e-${day}-${nIdx + 1}`,
      nature: ['Fato', 'Anúncio Oficial', 'Rumor', 'Opinião'][nIdx % 4],
      area: ['IA', 'Hardware/Microeletrônica', 'Engenharia de Software', 'Cibersegurança', 'Embarcados/IoT', 'Infraestrutura/Nuvem', 'Tecnologias Emergentes', 'Brasil'][nIdx],
      source: ['IEEE Spectrum', 'ACM Queue', 'Ars Technica', 'InfoQ', 'Reuters Tech', 'Cloudflare Blog', 'EE Times', 'Convergência Digital'][nIdx],
      date: `${day} dez 2026`,
      title: `[Arquivo ${day}/12] Avanço técnico #${nIdx + 1} em ${['IA', 'Hardware', 'Software', 'Segurança', 'IoT', 'Nuvem', 'Emergentes', 'Brasil'][nIdx]}`,
      summary: `Síntese técnica registrada na edição de ${day} de dezembro de 2026, preservada no histórico semanal de 56 notícias.`,
      technicalImportance: 'Relevância arquitetural avaliada para sistemas distribuídos e engenharia moderna.',
      practicalImpact: 'Impacto direto em custo operacional, desempenho ou superfície de ataque.',
      expandableAnalysis: 'Trade-off: equilíbrio entre maturidade do ecossistema, latência e custo de manutenção.',
      url: 'https://spectrum.ieee.org/'
    }))
  }))
];

const GEO_AREAS = [
  'SIG/geoprocessamento',
  'sensoriamento remoto',
  'satélites e missões',
  'drones/fotogrametria 3D',
  'IA e geointeligência',
  'plataformas e ferramentas',
  'aplicações ambientais',
  'geotecnologias no Brasil',
  'pesquisa científica'
];

const GEO_EDITIONS = [
  {
    id: 'geo-2026-12-20',
    dateISO: '2026-12-20',
    dateLabel: 'DOMINGO, 20 DE DEZEMBRO DE 2026',
    synthesis: 'O Brasil concentra os principais movimentos do dia: o fortalecimento do monitoramento por satélite via Fundo Amazônia/INPE, o uso rigoroso dos dados do Prodes na análise de crédito rural e o avanço do MapBiomas Carbono consolidam o país como referência em geointeligência ambiental.',
    opportunities: [
      'Demanda crescente por validação automática de CAR (Cadastro Ambiental Rural) via séries temporais Sentinel-2 e Planet.',
      'Integração de nuvens de pontos LiDAR embarcado em drones com modelos de estimação de biomassa para mercado de carbono.'
    ],
    items: [
      {
        id: 'g-20-1', nature: 'Anúncio Oficial', area: 'geotecnologias no Brasil', source: 'INPE / MMA', date: '20 dez 2026',
        title: 'Fundo Amazônia/INPE amplia capacidade de monitoramento quase em tempo real',
        summary: 'Novos aportes modernizam infraestrutura de processamento de imagens ópticas e radar para resposta rápida contra desmatamento ilegal e queimadas.',
        technology: 'Radar de Abertura Sintética (SAR), pipelines em nuvem e séries temporais de alta revisita.',
        technicalImportance: 'Supera a cobertura de nuvens persistente na região amazônica integrando dados SAR com validação óptica.',
        practicalApplications: 'Fiscalização integrada, alertas táticos diários e auditoria internacional de metas climáticas.',
        availability: 'Em operação e expansão gradual nos painéis públicos do TerraBrasilis.',
        url: 'https://www.gov.br/inpe/'
      },
      {
        id: 'g-20-2', nature: 'Anúncio Oficial', area: 'aplicações ambientais', source: 'Banco Central / MapBiomas', date: '20 dez 2026',
        title: 'Dados do Prodes ganham integração mais rígida na análise de crédito rural',
        summary: 'Instituições financeiras passam a cruzar polígonos de propriedade diretamente com histórico de supressão vegetal antes de liberar financiamento.',
        technology: 'APIs REST espaciais, interseção vetorial PostGIS e bases oficiais do Prodes.',
        technicalImportance: 'Padroniza critérios geoespaciais de elegibilidade eliminando divergências entre bases cadastrais.',
        practicalApplications: 'Compliance socioambiental bancário, rastreabilidade da cadeia produtiva e redução de risco jurídico.',
        availability: 'Disponível para instituições integradas ao Sicor e consultorias agrícolas.',
        url: 'https://brasil.mapbiomas.org/'
      },
      {
        id: 'g-20-3', nature: 'Resultado Científico', area: 'pesquisa científica', source: 'MapBiomas Carbono', date: '20 dez 2026',
        title: 'MapBiomas Carbono detalha dinâmica de estoque no solo e vegetação brasileira',
        summary: 'Nova coleção oferece séries históricas anuais com resolução espacial refinada para estimar emissões e remoções por bioma.',
        technology: 'Modelagem biogeoquímica acoplada a classificação de uso e cobertura da terra.',
        technicalImportance: 'Permite quantificar o impacto líquido de restauração florestal e agricultura regenerativa.',
        practicalApplications: 'Inventários estaduais de gases de efeito estufa e projetos de crédito de carbono verificáveis.',
        availability: 'Acesso aberto para consulta e download em formato raster/tabular.',
        url: 'https://brasil.mapbiomas.org/'
      },
      {
        id: 'g-20-4', nature: 'Lançamento Comercial', area: 'SIG/geoprocessamento', source: 'QGIS / Comunidade OSGeo', date: '19 dez 2026',
        title: 'Motores vetoriais em nuvem aceleram renderização de milhões de polígonos no desktop',
        summary: 'Otimizações de índice espacial e formato GeoParquet reduzem em até 5x o tempo de abertura de camadas estaduais complexas.',
        technology: 'GeoParquet, DuckDB Spatial e STAC API.',
        technicalImportance: 'Reduz gargalo de I/O em arquivos Shapefile legados e permite consultas colunares diretamente no armazenamento de objetos.',
        practicalApplications: 'Análises regionais em municípios e secretarias de meio ambiente sem necessidade de servidor GIS dedicado.',
        availability: 'Disponível via plugins atualizados e bibliotecas open source.',
        url: 'https://qgis.org/'
      },
      {
        id: 'g-20-5', nature: 'Resultado Científico', area: 'sensoriamento remoto', source: 'Remote Sensing of Environment', date: '19 dez 2026',
        title: 'Índices hiperespectrais aprimoram detecção precoce de estresse hídrico em culturas',
        summary: 'Bandas estreitas no infravermelho próximo identificam perda de vigor dias antes dos sintomas visíveis no RGB ou NDVI tradicional.',
        technology: 'Espectroscopia de imagem e calibração radiométrica atmosférica.',
        technicalImportance: 'Reduz confusão espectral entre solo exposto e dossel inicial em lavouras jovens.',
        practicalApplications: 'Irrigação de precisão e manejo preventivo em regiões de semiárido como o Norte de Minas.',
        availability: 'Metodologia publicada em acesso aberto; requer sensores compatíveis.',
        url: 'https://www.sciencedirect.com/'
      },
      {
        id: 'g-20-6', nature: 'Anúncio Oficial', area: 'satélites e missões', source: 'ESA / Copernicus', date: '20 dez 2026',
        title: 'Constelação de radar e óptica amplia frequência de passagem sobre a América do Sul',
        summary: 'Ajustes orbitais entre missões parceiras garantem janelas menores de revisita em áreas sujeitas a desastres climáticos e enchentes.',
        technology: 'Sensores ópticos multiespectrais e radar banda C em órbita heliossíncrona.',
        technicalImportance: 'Aumenta consistência de séries temporais sem lacunas durante estações chuvosas.',
        practicalApplications: 'Defesa civil, monitoramento de barragens e acompanhamento de safra.',
        availability: 'Produtos gratuitos no ecossistema Copernicus Data Space.',
        url: 'https://dataspace.copernicus.eu/'
      },
      {
        id: 'g-20-7', nature: 'Teste Experimental', area: 'drones/fotogrametria 3D', source: 'DroneDeploy / Pesquisa', date: '19 dez 2026',
        title: 'Gaussian Splatting aplicado a voos RTK acelera reconstrução 3D de obras e taludes',
        summary: 'Testes comparativos indicam visualizações realistas em metade do tempo de processamento de malhas fotogramétricas clássicas.',
        technology: '3D Gaussian Splatting, RTK/PPK e câmeras oblíquas.',
        technicalImportance: 'Preserva detalhes finos em estruturas metálicas e vegetação rala onde SfM tradicional gera ruído.',
        practicalApplications: 'Inspeção de infraestrutura, topografia rápida e acompanhamento visual de encostas.',
        availability: 'Em fase experimental em fluxos de engenharia especializada.',
        url: 'https://www.dronedeploy.com/'
      },
      {
        id: 'g-20-8', nature: 'Lançamento Comercial', area: 'IA e geointeligência', source: 'GeoAI Weekly', date: '20 dez 2026',
        title: 'Modelos fundacionais geoespaciais reduzem necessidade de rótulos manuais em 80%',
        summary: 'Backbones pré-treinados em petabytes de imagens orbitais permitem fine-tuning rápido para mapear estradas vicinais, pivôs e edificações.',
        technology: 'Vision Transformers espaciais, embeddings multitemporais e few-shot learning.',
        technicalImportance: 'Generaliza características espectrais e geométricas entre diferentes biomas e resoluções.',
        practicalApplications: 'Atualização cadastral municipal, mapeamento agrícola e detecção de ocupações irregulares.',
        availability: 'Disponível via APIs em nuvem e checkpoints abertos para pesquisa.',
        url: 'https://huggingface.co/'
      },
      {
        id: 'g-20-9', nature: 'Rumor', area: 'plataformas e ferramentas', source: 'GeoSpatial World', date: '20 dez 2026',
        title: 'Grandes plataformas em nuvem estudam integração nativa de agentes GIS por linguagem natural',
        summary: 'Ferramentas SaaS de mapas estariam testando assistentes capazes de encadear buffers, recortes e cálculos raster a partir de prompts.',
        technology: 'LLMs com function calling sobre APIs espaciais e catálogos STAC.',
        technicalImportance: 'Aproxima analistas de negócio da análise espacial sem exigir domínio prévio de scripts Python.',
        practicalApplications: 'Prototipagem rápida de estudos de mercado, logística e relatórios ambientais.',
        availability: 'Sem data oficial; indícios em programas beta fechados.',
        url: 'https://www.geospatialworld.net/'
      }
    ]
  },
  ...['19', '18', '17', '16', '15', '14'].map((day, idx) => ({
    id: `geo-2026-12-${day}`,
    dateISO: `2026-12-${day}`,
    dateLabel: `EDIÇÃO DE ${day} DE DEZEMBRO DE 2026`,
    synthesis: `Síntese geoespacial arquivada de ${day}/12/2026 (9 itens, cobrindo todas as 9 áreas monitoradas).`,
    opportunities: [`Oportunidade registrada em ${day}/12 para automação de dados orbitais e aplicações ambientais.`],
    items: GEO_AREAS.map((area, aIdx) => ({
      id: `g-${day}-${aIdx + 1}`,
      nature: ['Anúncio Oficial', 'Resultado Científico', 'Teste Experimental', 'Lançamento Comercial', 'Rumor'][aIdx % 5],
      area,
      source: ['INPE', 'ESA', 'MapBiomas', 'OSGeo', 'GeoAI'][aIdx % 5],
      date: `${day} dez 2026`,
      title: `[Arquivo ${day}/12] Destaque em ${area}`,
      summary: `Item arquivado referente à edição de ${day} de dezembro de 2026 (totalizando 63 itens nas 7 edições).`,
      technology: 'Sensoriamento remoto, dados vetoriais/raster e processamento em nuvem.',
      technicalImportance: 'Amplia acurácia espacial ou reduz tempo de resposta em análises territoriais.',
      practicalApplications: 'Gestão ambiental, planejamento urbano e agricultura de precisão.',
      availability: 'Documentação e referências mantidas no histórico.',
      url: 'https://brasil.mapbiomas.org/'
    }))
  }))
];

const INITIAL_ARTISTS = [
  { id: 'art-1', name: 'Pabllo Vittar', genre: 'Pop / Dance', releases: 18, latest: 'VOLTA LOGO (17/12/2026)', spotify: 'https://open.spotify.com/' },
  { id: 'art-2', name: 'Anitta', genre: 'Pop / Funk', releases: 22, latest: 'Single Especial (04/12/2026)', spotify: 'https://open.spotify.com/' },
  { id: 'art-3', name: 'Gloria Groove', genre: 'Pop / R&B', releases: 14, latest: 'Ao Vivo SP (29/11/2026)', spotify: 'https://open.spotify.com/' },
  { id: 'art-4', name: 'Liniker', genre: 'MPB / Soul', releases: 11, latest: 'Acústico (18/11/2026)', spotify: 'https://open.spotify.com/' },
  { id: 'art-5', name: 'Duda Beat', genre: 'Pop Alternativo', releases: 10, latest: 'Remix Pack (02/11/2026)', spotify: 'https://open.spotify.com/' },
  { id: 'art-6', name: 'Marina Sena', genre: 'Pop / MPB', releases: 9, latest: 'Verão 2026 (22/10/2026)', spotify: 'https://open.spotify.com/' },
  { id: 'art-7', name: 'Billie Eilish', genre: 'Alt-Pop', releases: 16, latest: 'Live Session (15/10/2026)', spotify: 'https://open.spotify.com/' },
  { id: 'art-8', name: 'The Weeknd', genre: 'R&B / Synth-pop', releases: 24, latest: 'Horizon Edit (08/10/2026)', spotify: 'https://open.spotify.com/' }
];

const INITIAL_MUSIC_RELEASES = {
  featured: {
    id: 'rel-featured',
    title: 'VOLTA LOGO',
    artist: 'Pabllo Vittar',
    type: 'Single',
    tracks: 1,
    date: '17/12/2026',
    appleUrl: 'https://music.apple.com/'
  },
  recent90: [
    { id: 'rel-1', title: 'Noite Quente (Edit)', artist: 'Anitta', type: 'Single', date: '04/12/2026', appleUrl: 'https://music.apple.com/' },
    { id: 'rel-2', title: 'Sessão Ao Vivo SP', artist: 'Gloria Groove', type: 'EP', date: '29/11/2026', appleUrl: 'https://music.apple.com/' },
    { id: 'rel-3', title: 'Luz Baixa (Acústico)', artist: 'Liniker', type: 'Single', date: '18/11/2026', appleUrl: 'https://music.apple.com/' },
    { id: 'rel-4', title: 'Pista Molhada (Remixes)', artist: 'Duda Beat', type: 'EP', date: '02/11/2026', appleUrl: 'https://music.apple.com/' }
  ],
  older: [
    { id: 'rel-5', title: 'Verão 2026', artist: 'Marina Sena', type: 'Single', date: '22/08/2026' },
    { id: 'rel-6', title: 'Live Session', artist: 'Billie Eilish', type: 'Single', date: '15/07/2026' },
    { id: 'rel-7', title: 'Horizon Edit', artist: 'The Weeknd', type: 'Álbum', date: '03/06/2026' }
  ]
};

// =========================================================================
// 2. ESTADO GLOBAL & LOCALSTORAGE
// =========================================================================
const STORE_KEY = 'central_inteligencia_state_v1';

function loadState() {
  const defaults = {
    activeSpace: 'painel',
    engTab: 'edicao',
    engViewingId: null,
    engSaved: [],
    engRead: [],
    engUpdated: '20 de dez. de 2026, 10:33 (BRT)',
    geoTab: 'edicao',
    geoViewingId: null,
    geoSearch: '',
    geoAreaFilter: 'todas',
    geoSaved: [],
    geoRead: [],
    geoUpdated: '20 de dez. de 2026, 11:33 (BRT)',
    painelUpdated: '07:52 (BRT)',
    musicUpdated: '11:10 (BRT)',
    musicListened: [],
    artists: INITIAL_ARTISTS,
    apiEndpoint: '/api/atualizar'
  };
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
  } catch {
    return defaults;
  }
}

let state = loadState();

function saveState() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Falha ao salvar no localStorage', e);
  }
}

// =========================================================================
// 3. HELPERS DE UI, TOAST E MODAL
// =========================================================================
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.add('hidden'), 3000);
}

function openModal(title, htmlContent) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = htmlContent;
  document.getElementById('modalOverlay').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.add('hidden');
}

function openConfigModal() {
  openModal('Integração Vercel / API', `
    <p class="text-xs leading-relaxed">
      Os botões de atualização tentam primeiro um <code class="text-iceBlue">POST/GET</code> em seu endpoint Serverless na Vercel. Se o backend não estiver ativo, o app mantém os dados locais intactos.
    </p>
    <div>
      <label class="block text-[11px] uppercase tracking-wider text-textMuted font-semibold mb-1.5">Endpoint de atualização</label>
      <input id="apiEndpointInput" type="text" value="${escapeAttr(state.apiEndpoint)}" class="w-full px-3 py-2 rounded-xl bg-bgDeep border border-borderSubtle text-textPrimary text-xs focus:outline-none focus:border-iceBlue" placeholder="/api/atualizar" />
    </div>
    <div class="flex justify-end gap-2 pt-2">
      <button onclick="closeModal()" class="px-3.5 py-2 rounded-full bg-bgDeep border border-borderSubtle text-xs font-medium text-textSecondary cursor-pointer">Cancelar</button>
      <button onclick="saveApiConfig()" class="px-4 py-2 rounded-full bg-iceBlue text-bgDeep text-xs font-semibold cursor-pointer">Salvar</button>
    </div>
  `);
}

function saveApiConfig() {
  const val = document.getElementById('apiEndpointInput').value.trim();
  state.apiEndpoint = val || '/api/atualizar';
  saveState();
  closeModal();
  showToast('Configuração de endpoint salva localmente.');
}

function escapeHTML(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}
function escapeAttr(str) {
  return escapeHTML(str);
}

function natureClass(nature) {
  const n = (nature || '').toLowerCase();
  if (n.includes('fato') || n.includes('resultado')) return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
  if (n.includes('anúncio') || n.includes('anuncio') || n.includes('lançamento')) return 'bg-sky-500/15 text-sky-300 border-sky-500/30';
  if (n.includes('rumor') || n.includes('teste')) return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
  return 'bg-purple-500/15 text-purple-300 border-purple-500/30';
}

function toggleAccordion(id) {
  const el = document.getElementById(`acc-${id}`);
  const icon = document.getElementById(`acc-icon-${id}`);
  if (!el) return;
  const open = el.classList.toggle('open');
  if (icon) icon.style.transform = open ? 'rotate(180deg)' : 'rotate(0deg)';
}

// =========================================================================
// 4. ATUALIZAÇÃO VIA /api/atualizar (VERCEL SERVERLESS)
// =========================================================================
async function triggerRefresh(spaceKey, btnId) {
  const btn = document.getElementById(btnId);
  const icon = btn ? btn.querySelector('svg') : null;
  if (btn) btn.disabled = true;
  if (icon) icon.classList.add('animate-spin-fast');

  try {
    const res = await fetch(`${state.apiEndpoint}?espaco=${encodeURIComponent(spaceKey)}`, {
      method: 'GET',
      headers: { Accept: 'application/json' }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await res.json();
    const nowTime = new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit', minute: '2-digit'
    }).format(new Date()) + ' (BRT)';
    if (spaceKey === 'painel') state.painelUpdated = nowTime;
    if (spaceKey === 'engenharia') state.engUpdated = `${new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: 'short', year: 'numeric' }).format(new Date())}, ${nowTime}`;
    if (spaceKey === 'geo') state.geoUpdated = `${new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: 'short', year: 'numeric' }).format(new Date())}, ${nowTime}`;
    if (spaceKey === 'musicas') state.musicUpdated = nowTime;
    saveState();
    render();
    showToast('Atualizado via /api/atualizar!');
  } catch {
    showToast('Backend /api/atualizar não detectado. Exibindo dados locais (configure em "API / Vercel").');
  } finally {
    if (btn) btn.disabled = false;
    if (icon) icon.classList.remove('animate-spin-fast');
  }
}

// =========================================================================
// 5. NAVEGAÇÃO ENTRE ESPAÇOS
// =========================================================================
function updateSpacePills() {
  document.querySelectorAll('.space-pill').forEach(btn => {
    const active = btn.dataset.space === state.activeSpace;
    btn.className = active
      ? 'space-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all shrink-0 cursor-pointer bg-iceBlue text-bgDeep shadow-sm'
      : 'space-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all shrink-0 cursor-pointer bg-bgCard text-textSecondary border border-borderSubtle hover:text-textPrimary';
  });
}

function switchSpace(space) {
  state.activeSpace = space;
  saveState();
  updateSpacePills();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =========================================================================
// 6. RENDER: PAINEL DO DIA
// =========================================================================
function renderPainel() {
  return `
    <section class="space-y-6">
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p class="text-[11px] font-mono tracking-[0.14em] uppercase text-amberEditorial mb-1.5">
            RESUMO DIÁRIO · 3 CONTAS GOOGLE
          </p>
          <h1 class="font-serif text-3xl sm:text-4xl font-bold text-textPrimary leading-tight">
            Painel do Dia
          </h1>
          <p class="text-sm text-textSecondary mt-1">${PAINEL_DATA.dateLabel} · Atualizado às <span class="font-mono text-iceBlue">${escapeHTML(state.painelUpdated)}</span></p>
        </div>
        <button id="refreshPainelBtn" onclick="triggerRefresh('painel', 'refreshPainelBtn')" class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-iceBlue hover:bg-iceBlueHover text-bgDeep text-xs sm:text-sm font-semibold transition-all cursor-pointer disabled:opacity-60">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
          Atualizar painel
        </button>
      </div>

      <!-- Widget Resumo -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div class="rounded-2xl bg-bgCard border border-borderSubtle p-4 flex items-center justify-between">
          <div>
            <p class="text-[11px] uppercase tracking-wider text-textMuted font-semibold">Agenda</p>
            <p class="text-base font-semibold text-textPrimary mt-0.5">${PAINEL_DATA.agenda.status}</p>
          </div>
          <span class="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-300 flex items-center justify-center font-mono text-sm font-bold">0</span>
        </div>
        <div class="rounded-2xl bg-bgCard border border-borderSubtle p-4 flex items-center justify-between">
          <div>
            <p class="text-[11px] uppercase tracking-wider text-textMuted font-semibold">E-mails não lidos</p>
            <p class="text-base font-semibold text-textPrimary mt-0.5">Fora de Promoções e Social</p>
          </div>
          <span class="w-10 h-10 rounded-xl bg-iceBlue/15 text-iceBlue flex items-center justify-center font-mono text-sm font-bold">${PAINEL_DATA.emails.length}</span>
        </div>
      </div>

      <!-- Seção 1: Agenda -->
      <div class="rounded-2xl bg-bgCard border border-borderSubtle p-5">
        <div class="flex items-center justify-between mb-3">
          <h2 class="text-xs uppercase tracking-[0.14em] font-semibold text-iceBlue">Agenda (Hoje e amanhã)</h2>
          <span class="text-[11px] font-mono text-textMuted">Google Calendar</span>
        </div>
        <div class="rounded-xl bg-bgDeep/80 border border-borderSubtle/70 p-4 text-sm text-textSecondary flex items-center gap-3">
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0"></span>
          <span>Nenhum compromisso marcado. <strong class="text-textPrimary">Agenda livre hoje e amanhã.</strong></span>
        </div>
      </div>

      <!-- Seção 2: E-mails importantes -->
      <div class="rounded-2xl bg-bgCard border border-borderSubtle p-5 space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="text-xs uppercase tracking-[0.14em] font-semibold text-amberEditorial">E-mails importantes (${PAINEL_DATA.emails.length})</h2>
          <span class="text-[11px] font-mono text-textMuted">Gmail · Não lidos</span>
        </div>
        <div class="divide-y divide-borderSubtle/70">
          ${PAINEL_DATA.emails.map(em => `
            <div class="py-3 flex items-start justify-between gap-3">
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-2 mb-0.5">
                  <span class="text-xs font-semibold text-textPrimary">${escapeHTML(em.from)}</span>
                  <span class="px-1.5 py-0.5 rounded text-[10px] font-medium bg-bgDeep text-textMuted border border-borderSubtle">${escapeHTML(em.tag)}</span>
                </div>
                <p class="text-xs text-textSecondary truncate">${escapeHTML(em.subject)}</p>
              </div>
              <span class="text-[11px] font-mono text-textMuted shrink-0">${escapeHTML(em.time)}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Seção 3: Arquivos recentes do Drive -->
      <div class="rounded-2xl bg-bgCard border border-borderSubtle p-5 space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="text-xs uppercase tracking-[0.14em] font-semibold text-iceBlue">Arquivos recentes (${PAINEL_DATA.driveFiles.length})</h2>
          <span class="text-[11px] font-mono text-textMuted">Google Drive</span>
        </div>
        <div class="space-y-2">
          ${PAINEL_DATA.driveFiles.map(f => `
            <a href="${escapeAttr(f.url)}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between gap-3 p-3 rounded-xl border transition-all ${f.highlight ? 'bg-iceBlue/10 border-iceBlue/40 hover:bg-iceBlue/15' : 'bg-bgDeep/70 border-borderSubtle/70 hover:border-textMuted/50'}">
              <div class="min-w-0">
                <p class="text-xs sm:text-sm font-medium ${f.highlight ? 'text-iceBlue' : 'text-textPrimary'} truncate">${escapeHTML(f.name)}</p>
                <p class="text-[11px] text-textMuted">${escapeHTML(f.modified)} · ${escapeHTML(f.type)}</p>
              </div>
              <span class="text-xs font-medium text-textSecondary shrink-0">Abrir ↗</span>
            </a>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

// =========================================================================
// 7. RENDER: ENGENHARIA DA COMPUTAÇÃO
// =========================================================================
function toggleEngSave(id) {
  state.engSaved = state.engSaved.includes(id) ? state.engSaved.filter(x => x !== id) : [...state.engSaved, id];
  saveState(); render(); showToast('Lista de salvos atualizada.');
}
function toggleEngRead(id) {
  state.engRead = state.engRead.includes(id) ? state.engRead.filter(x => x !== id) : [...state.engRead, id];
  saveState(); render();
}
function switchEngTab(tab, edId = null) {
  state.engTab = tab; state.engViewingId = edId; saveState(); render();
}

function renderEngNewsCard(item, idx = null) {
  const isSaved = state.engSaved.includes(item.id);
  const isRead = state.engRead.includes(item.id);
  return `
    <article class="rounded-2xl bg-bgCard border border-borderSubtle p-4 sm:p-5 ${isRead ? 'opacity-60' : ''}">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div class="flex flex-wrap items-center gap-1.5">
          ${idx !== null ? `<span class="text-[11px] font-mono text-textMuted font-semibold">${String(idx + 1).padStart(2, '0')}</span>` : ''}
          <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold border ${natureClass(item.nature)}">${escapeHTML(item.nature)}</span>
          <span class="px-2 py-0.5 rounded-full text-[11px] font-medium bg-bgDeep text-iceBlue border border-borderSubtle">${escapeHTML(item.area)}</span>
        </div>
        <span class="text-[11px] text-textMuted font-mono">${escapeHTML(item.source)} · ${escapeHTML(item.date)}</span>
      </div>
      <h3 class="text-base sm:text-lg font-semibold text-textPrimary leading-snug mb-2">${escapeHTML(item.title)}</h3>
      <p class="text-sm text-textSecondary leading-relaxed mb-3.5">${escapeHTML(item.summary)}</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3">
        <div class="rounded-xl bg-bgDeep/80 border border-borderSubtle/70 p-3">
          <p class="text-[10px] uppercase tracking-wider font-semibold text-iceBlue mb-1">Importância técnica</p>
          <p class="text-xs text-textSecondary leading-relaxed">${escapeHTML(item.technicalImportance)}</p>
        </div>
        <div class="rounded-xl bg-bgDeep/80 border border-borderSubtle/70 p-3">
          <p class="text-[10px] uppercase tracking-wider font-semibold text-amberEditorial mb-1">Impacto prático</p>
          <p class="text-xs text-textSecondary leading-relaxed">${escapeHTML(item.practicalImpact)}</p>
        </div>
      </div>
      <div class="border-t border-borderSubtle/70 pt-2.5 mb-2.5">
        <button onclick="toggleAccordion('${item.id}')" class="w-full flex items-center justify-between text-xs font-semibold text-iceBlue cursor-pointer py-1">
          <span>Análise expansível · trade-offs</span>
          <svg id="acc-icon-${item.id}" class="w-4 h-4 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
        </button>
        <div id="acc-${item.id}" class="accordion-content"><div class="accordion-inner"><p class="text-xs text-textSecondary leading-relaxed pt-1.5">${escapeHTML(item.expandableAnalysis)}</p></div></div>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-borderSubtle/60">
        <a href="${escapeAttr(item.url)}" target="_blank" rel="noopener noreferrer" class="text-xs font-medium text-textSecondary hover:text-iceBlue">Ler fonte ↗</a>
        <div class="flex items-center gap-2">
          <button onclick="toggleEngSave('${item.id}')" class="px-3 py-1 rounded-full text-xs font-medium border cursor-pointer ${isSaved ? 'bg-iceBlue/15 text-iceBlue border-iceBlue/40' : 'bg-bgDeep text-textSecondary border-borderSubtle'}">${isSaved ? 'Salva' : 'Salvar'}</button>
          <button onclick="toggleEngRead('${item.id}')" class="px-3 py-1 rounded-full text-xs font-medium border cursor-pointer ${isRead ? 'bg-borderSubtle text-textPrimary border-borderSubtle' : 'bg-bgDeep text-textSecondary border-borderSubtle'}">${isRead ? 'Lida' : 'Marcar lida'}</button>
        </div>
      </div>
    </article>
  `;
}

function renderEngenharia() {
  const allNews = ENG_EDITIONS.flatMap(e => e.news);
  const tabBtn = (id, label) => `
    <button onclick="switchEngTab('${id}')" class="px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 cursor-pointer transition-all ${state.engTab === id ? 'bg-textPrimary text-bgDeep' : 'bg-bgCard text-textSecondary border border-borderSubtle'}">
      ${label}
    </button>`;

  let body = '';
  if (state.engTab === 'edicao') {
    const ed = state.engViewingId ? ENG_EDITIONS.find(e => e.id === state.engViewingId) || ENG_EDITIONS[0] : ENG_EDITIONS[0];
    body = `
      ${state.engViewingId && state.engViewingId !== ENG_EDITIONS[0].id ? `<button onclick="switchEngTab('arquivo')" class="text-xs text-iceBlue hover:underline cursor-pointer mb-4 inline-block">← Voltar ao Arquivo</button>` : ''}
      <p class="text-[11px] font-mono tracking-[0.12em] uppercase text-amberEditorial mb-2">EDIÇÃO · ${escapeHTML(ed.dateLabel)} · ${ed.news.length} NOTÍCIAS</p>
      <h1 class="font-serif text-3xl sm:text-[2.45rem] font-bold leading-[1.12] text-textPrimary mb-3">${escapeHTML(ed.headline)}</h1>
      <p class="text-base text-textSecondary leading-relaxed mb-5">${escapeHTML(ed.lead)}</p>
      <div class="rounded-2xl bg-bgCard border border-borderSubtle p-4 mb-6">
        <p class="text-[11px] uppercase tracking-[0.14em] font-semibold text-iceBlue mb-2.5">Tendências para acompanhar</p>
        <ul class="space-y-2">
          ${ed.trends.map(t => `<li class="flex gap-2 text-sm text-textSecondary"><span class="w-1.5 h-1.5 rounded-full bg-amberEditorial mt-2 shrink-0"></span><span>${escapeHTML(t)}</span></li>`).join('')}
        </ul>
      </div>
      <div class="space-y-4">${ed.news.map((n, i) => renderEngNewsCard(n, i)).join('')}</div>
    `;
  } else if (state.engTab === 'semana') {
    const counts = {};
    allNews.forEach(n => counts[n.area] = (counts[n.area] || 0) + 1);
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const max = sorted[0]?.[1] || 1;
    body = `
      <h1 class="font-serif text-3xl font-bold text-textPrimary mb-2">Panorama da Semana</h1>
      <p class="text-sm text-textSecondary mb-5">Consolidado de 14 a 20/12 · 7 edições · ${allNews.length} notícias.</p>
      <div class="grid grid-cols-3 gap-3 mb-5">
        <div class="rounded-2xl bg-bgCard border border-borderSubtle p-4 text-center"><p class="text-2xl font-bold text-iceBlue">7</p><p class="text-[11px] text-textMuted">Edições</p></div>
        <div class="rounded-2xl bg-bgCard border border-borderSubtle p-4 text-center"><p class="text-2xl font-bold text-textPrimary">${allNews.length}</p><p class="text-[11px] text-textMuted">Notícias</p></div>
        <div class="rounded-2xl bg-bgCard border border-borderSubtle p-4 text-center"><p class="text-2xl font-bold text-amberEditorial">${state.engRead.length}</p><p class="text-[11px] text-textMuted">Lidas</p></div>
      </div>
      <div class="rounded-2xl bg-bgCard border border-borderSubtle p-5 space-y-3">
        <p class="text-[11px] uppercase tracking-[0.14em] font-semibold text-iceBlue">Distribuição por área</p>
        ${sorted.map(([a, c]) => `
          <div>
            <div class="flex justify-between text-xs mb-1"><span>${escapeHTML(a)}</span><span class="font-mono text-textMuted">${c}</span></div>
            <div class="h-2 rounded-full bg-bgDeep overflow-hidden"><div class="h-full rounded-full bg-iceBlue/80" style="width:${Math.round((c / max) * 100)}%"></div></div>
          </div>
        `).join('')}
      </div>
    `;
  } else if (state.engTab === 'salvos') {
    const saved = allNews.filter(n => state.engSaved.includes(n.id));
    body = `
      <h1 class="font-serif text-3xl font-bold text-textPrimary mb-4">Notícias Salvas (${saved.length})</h1>
      ${saved.length ? `<div class="space-y-4">${saved.map(n => renderEngNewsCard(n)).join('')}</div>` : `<div class="rounded-2xl bg-bgCard border border-borderSubtle p-8 text-center text-sm text-textMuted">Nenhuma notícia salva em Engenharia ainda.</div>`}
    `;
  } else {
    body = `
      <h1 class="font-serif text-3xl font-bold text-textPrimary mb-1">Arquivo de Edições</h1>
      <p class="text-sm text-textSecondary mb-5">7 edições de 14 a 20/12 · 56 notícias no total.</p>
      <div class="space-y-3">
        ${ENG_EDITIONS.map((ed, i) => `
          <button onclick="switchEngTab('edicao', '${ed.id}')" class="w-full text-left rounded-2xl bg-bgCard hover:bg-bgCardHover border border-borderSubtle p-4 cursor-pointer">
            <div class="flex justify-between text-[11px] font-mono text-amberEditorial mb-1"><span>${escapeHTML(ed.dateLabel)}</span><span class="text-textMuted">${ed.news.length} notícias ${i === 0 ? '· Atual' : ''}</span></div>
            <h3 class="font-serif text-xl font-bold text-textPrimary mb-1">${escapeHTML(ed.headline)}</h3>
            <p class="text-xs text-textSecondary line-clamp-2">${escapeHTML(ed.lead)}</p>
          </button>
        `).join('')}
      </div>
    `;
  }

  return `
    <section class="space-y-5">
      <div class="space-y-3">
        <p class="text-[11px] tracking-[0.16em] uppercase text-textMuted font-medium">BOLETIM DIÁRIO · 10 ÁREAS MONITORADAS</p>
        <div class="flex flex-wrap items-center justify-between gap-3">
          <button id="refreshEngBtn" onclick="triggerRefresh('engenharia', 'refreshEngBtn')" class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-iceBlue hover:bg-iceBlueHover text-bgDeep text-xs sm:text-sm font-semibold cursor-pointer disabled:opacity-60">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
            Atualizar edição
          </button>
          <p class="text-xs text-textMuted font-mono">Última atualização: ${escapeHTML(state.engUpdated)}</p>
        </div>
        <div class="flex items-center gap-2 overflow-x-auto no-scrollbar whitespace-nowrap pt-1">
          ${tabBtn('edicao', 'Edição')}
          ${tabBtn('semana', 'Semana')}
          ${tabBtn('salvos', `Salvos${state.engSaved.length ? ` (${state.engSaved.length})` : ''}`)}
          ${tabBtn('arquivo', 'Arquivo')}
        </div>
      </div>
      <div>${body}</div>
    </section>
  `;
}

// =========================================================================
// 8. RENDER: GEOTECNOLOGIAS E SENSORIAMENTO REMOTO
// =========================================================================
function toggleGeoSave(id) {
  state.geoSaved = state.geoSaved.includes(id) ? state.geoSaved.filter(x => x !== id) : [...state.geoSaved, id];
  saveState(); render(); showToast('Salvos de Geotecnologias atualizado.');
}
function toggleGeoRead(id) {
  state.geoRead = state.geoRead.includes(id) ? state.geoRead.filter(x => x !== id) : [...state.geoRead, id];
  saveState(); render();
}
function switchGeoTab(tab, edId = null) {
  state.geoTab = tab; state.geoViewingId = edId; saveState(); render();
}
function updateGeoSearch(val) { state.geoSearch = val; render(); }
function updateGeoArea(val) { state.geoAreaFilter = val; render(); }

function renderGeoCard(item, idx = null) {
  const isSaved = state.geoSaved.includes(item.id);
  const isRead = state.geoRead.includes(item.id);
  return `
    <article class="rounded-2xl bg-bgCard border border-borderSubtle p-4 sm:p-5 ${isRead ? 'opacity-60' : ''}">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div class="flex flex-wrap items-center gap-1.5">
          ${idx !== null ? `<span class="text-[11px] font-mono text-textMuted font-semibold">${String(idx + 1).padStart(2, '0')}</span>` : ''}
          <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold border ${natureClass(item.nature)}">${escapeHTML(item.nature)}</span>
          <span class="px-2 py-0.5 rounded-full text-[11px] font-medium bg-bgDeep text-iceBlue border border-borderSubtle">${escapeHTML(item.area)}</span>
        </div>
        <span class="text-[11px] text-textMuted font-mono">${escapeHTML(item.source)} · ${escapeHTML(item.date)}</span>
      </div>
      <h3 class="text-base sm:text-lg font-semibold text-textPrimary leading-snug mb-2">${escapeHTML(item.title)}</h3>
      <p class="text-sm text-textSecondary leading-relaxed mb-3">${escapeHTML(item.summary)}</p>
      <p class="text-xs text-textMuted mb-3"><strong class="text-iceBlue">Tecnologia envolvida:</strong> ${escapeHTML(item.technology)}</p>
      <div class="border-t border-borderSubtle/70 pt-2.5 mb-2.5">
        <button onclick="toggleAccordion('${item.id}')" class="w-full flex items-center justify-between text-xs font-semibold text-iceBlue cursor-pointer py-1">
          <span>Análise expansível · técnica, práticas e disponibilidade</span>
          <svg id="acc-icon-${item.id}" class="w-4 h-4 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
        </button>
        <div id="acc-${item.id}" class="accordion-content">
          <div class="accordion-inner space-y-2 pt-2 text-xs text-textSecondary">
            <p><strong class="text-iceBlue">Importância técnica:</strong> ${escapeHTML(item.technicalImportance)}</p>
            <p><strong class="text-amberEditorial">Aplicações práticas:</strong> ${escapeHTML(item.practicalApplications)}</p>
            <p><strong class="text-emerald-300">Disponibilidade:</strong> ${escapeHTML(item.availability)}</p>
          </div>
        </div>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-borderSubtle/60">
        <a href="${escapeAttr(item.url)}" target="_blank" rel="noopener noreferrer" class="text-xs font-medium text-textSecondary hover:text-iceBlue">Ler fonte ↗</a>
        <div class="flex items-center gap-2">
          <button onclick="toggleGeoSave('${item.id}')" class="px-3 py-1 rounded-full text-xs font-medium border cursor-pointer ${isSaved ? 'bg-iceBlue/15 text-iceBlue border-iceBlue/40' : 'bg-bgDeep text-textSecondary border-borderSubtle'}">${isSaved ? 'Salva' : 'Salvar'}</button>
          <button onclick="toggleGeoRead('${item.id}')" class="px-3 py-1 rounded-full text-xs font-medium border cursor-pointer ${isRead ? 'bg-borderSubtle text-textPrimary border-borderSubtle' : 'bg-bgDeep text-textSecondary border-borderSubtle'}">${isRead ? 'Lida' : 'Marcar lida'}</button>
        </div>
      </div>
    </article>
  `;
}

function renderGeo() {
  const allItems = GEO_EDITIONS.flatMap(e => e.items);
  const tabBtn = (id, label) => `
    <button onclick="switchGeoTab('${id}')" class="px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 cursor-pointer transition-all ${state.geoTab === id ? 'bg-textPrimary text-bgDeep' : 'bg-bgCard text-textSecondary border border-borderSubtle'}">
      ${label}
    </button>`;

  const filterBar = `
    <div class="flex flex-col sm:flex-row gap-2.5">
      <input type="text" value="${escapeAttr(state.geoSearch)}" oninput="updateGeoSearch(this.value)" placeholder="Buscar por tema, satélite, INPE, MapBiomas..." class="flex-1 px-3.5 py-2 rounded-xl bg-bgCard border border-borderSubtle text-xs text-textPrimary placeholder:text-textMuted focus:outline-none focus:border-iceBlue" />
      <select onchange="updateGeoArea(this.value)" class="px-3 py-2 rounded-xl bg-bgCard border border-borderSubtle text-xs text-textPrimary focus:outline-none focus:border-iceBlue">
        <option value="todas" ${state.geoAreaFilter === 'todas' ? 'selected' : ''}>Todas as 9 áreas</option>
        ${GEO_AREAS.map(a => `<option value="${escapeAttr(a)}" ${state.geoAreaFilter === a ? 'selected' : ''}>${escapeHTML(a)}</option>`).join('')}
      </select>
    </div>
  `;

  const applyFilters = list => list.filter(it => {
    const matchArea = state.geoAreaFilter === 'todas' || it.area === state.geoAreaFilter;
    const q = (state.geoSearch || '').toLowerCase().trim();
    const matchQ = !q || it.title.toLowerCase().includes(q) || it.summary.toLowerCase().includes(q) || it.area.toLowerCase().includes(q);
    return matchArea && matchQ;
  });

  let body = '';
  if (state.geoTab === 'edicao') {
    const ed = state.geoViewingId ? GEO_EDITIONS.find(e => e.id === state.geoViewingId) || GEO_EDITIONS[0] : GEO_EDITIONS[0];
    const filtered = applyFilters(ed.items);
    body = `
      ${state.geoViewingId && state.geoViewingId !== GEO_EDITIONS[0].id ? `<button onclick="switchGeoTab('arquivo')" class="text-xs text-iceBlue hover:underline cursor-pointer mb-3 inline-block">← Voltar ao Arquivo</button>` : ''}
      <p class="text-[11px] font-mono tracking-[0.12em] uppercase text-amberEditorial mb-2">EDIÇÃO GEO · ${escapeHTML(ed.dateLabel)} · ${ed.items.length} ITENS</p>
      <h1 class="font-serif text-3xl sm:text-4xl font-bold leading-tight text-textPrimary mb-3">Brasil no centro do monitoramento orbital</h1>
      <p class="text-sm sm:text-base text-textSecondary leading-relaxed mb-4">${escapeHTML(ed.synthesis)}</p>
      <div class="rounded-2xl bg-bgCard border border-borderSubtle p-4 mb-5">
        <p class="text-[11px] uppercase tracking-[0.14em] font-semibold text-iceBlue mb-2">Tendências e oportunidades</p>
        <ul class="space-y-1.5">${ed.opportunities.map(o => `<li class="flex gap-2 text-xs sm:text-sm text-textSecondary"><span class="w-1.5 h-1.5 rounded-full bg-amberEditorial mt-1.5 shrink-0"></span><span>${escapeHTML(o)}</span></li>`).join('')}</ul>
      </div>
      <div class="mb-4">${filterBar}</div>
      <div class="space-y-4">
        ${filtered.length ? filtered.map((it, i) => renderGeoCard(it, i)).join('') : `<div class="rounded-2xl bg-bgCard border border-borderSubtle p-6 text-center text-xs text-textMuted">Nenhum item encontrado com os filtros atuais.</div>`}
      </div>
    `;
  } else if (state.geoTab === 'salvos') {
    const saved = applyFilters(allItems.filter(it => state.geoSaved.includes(it.id)));
    body = `
      <h1 class="font-serif text-3xl font-bold text-textPrimary mb-3">Itens Salvos (${saved.length})</h1>
      <div class="mb-4">${filterBar}</div>
      ${saved.length ? `<div class="space-y-4">${saved.map(it => renderGeoCard(it)).join('')}</div>` : `<div class="rounded-2xl bg-bgCard border border-borderSubtle p-8 text-center text-sm text-textMuted">Nenhum item salvo em Geotecnologias ainda.</div>`}
    `;
  } else {
    body = `
      <h1 class="font-serif text-3xl font-bold text-textPrimary mb-1">Arquivo de Edições</h1>
      <p class="text-sm text-textSecondary mb-5">7 edições de 14 a 20/12 · 63 itens no total.</p>
      <div class="space-y-3">
        ${GEO_EDITIONS.map((ed, i) => `
          <button onclick="switchGeoTab('edicao', '${ed.id}')" class="w-full text-left rounded-2xl bg-bgCard hover:bg-bgCardHover border border-borderSubtle p-4 cursor-pointer">
            <div class="flex justify-between text-[11px] font-mono text-amberEditorial mb-1"><span>${escapeHTML(ed.dateLabel)}</span><span class="text-textMuted">${ed.items.length} itens ${i === 0 ? '· Atual' : ''}</span></div>
            <p class="text-xs text-textSecondary line-clamp-2">${escapeHTML(ed.synthesis)}</p>
          </button>
        `).join('')}
      </div>
    `;
  }

  return `
    <section class="space-y-5">
      <div class="space-y-3">
        <p class="text-[11px] tracking-[0.16em] uppercase text-textMuted font-medium">GEOTECNOLOGIAS E SENSORIAMENTO REMOTO · 9 ÁREAS</p>
        <div class="flex flex-wrap items-center justify-between gap-3">
          <button id="refreshGeoBtn" onclick="triggerRefresh('geo', 'refreshGeoBtn')" class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-iceBlue hover:bg-iceBlueHover text-bgDeep text-xs sm:text-sm font-semibold cursor-pointer disabled:opacity-60">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
            Atualizar edição
          </button>
          <p class="text-xs text-textMuted font-mono">Última atualização: ${escapeHTML(state.geoUpdated)}</p>
        </div>
        <div class="flex items-center gap-2 overflow-x-auto no-scrollbar whitespace-nowrap pt-1">
          ${tabBtn('edicao', 'Edição')}
          ${tabBtn('salvos', `Salvos${state.geoSaved.length ? ` (${state.geoSaved.length})` : ''}`)}
          ${tabBtn('arquivo', 'Arquivo')}
        </div>
      </div>
      <div>${body}</div>
    </section>
  `;
}

// =========================================================================
// 9. RENDER: MÚSICAS, BANDAS E CANTORES
// =========================================================================
function toggleMusicListened(id) {
  state.musicListened = state.musicListened.includes(id) ? state.musicListened.filter(x => x !== id) : [...state.musicListened, id];
  saveState(); render();
}
function addArtist() {
  const inp = document.getElementById('newArtistInput');
  const name = (inp?.value || '').trim();
  if (!name) return showToast('Digite o nome do artista.');
  state.artists.push({
    id: `art-${Date.now()}`,
    name,
    genre: 'Adicionado manualmente',
    releases: 1,
    latest: 'Aguardando sincronização',
    spotify: `https://open.spotify.com/search/${encodeURIComponent(name)}`
  });
  state.artists.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
  saveState(); render(); showToast(`${name} adicionado à lista!`);
}
function removeArtist(id) {
  state.artists = state.artists.filter(a => a.id !== id);
  saveState(); render(); showToast('Artista removido.');
}
function openSpotifyImportModal() {
  openModal('Importar do Spotify (Manual)', `
    <p class="text-xs leading-relaxed">Cole nomes de artistas separados por vírgula ou quebra de linha. Novos salvos no Spotify não entram automaticamente.</p>
    <textarea id="spotifyBatchInput" rows="4" class="w-full p-3 rounded-xl bg-bgDeep border border-borderSubtle text-xs text-textPrimary focus:outline-none focus:border-iceBlue" placeholder="Ex: Luedji Luna, BaianaSystem, Céu"></textarea>
    <div class="flex justify-end gap-2">
      <button onclick="closeModal()" class="px-3.5 py-2 rounded-full bg-bgDeep border border-borderSubtle text-xs cursor-pointer">Cancelar</button>
      <button onclick="importSpotifyBatch()" class="px-4 py-2 rounded-full bg-iceBlue text-bgDeep text-xs font-semibold cursor-pointer">Importar</button>
    </div>
  `);
}
function importSpotifyBatch() {
  const raw = (document.getElementById('spotifyBatchInput')?.value || '');
  const names = raw.split(/[\n,]+/).map(s => s.trim()).filter(Boolean);
  if (!names.length) return showToast('Nenhum nome informado.');
  names.forEach((name, i) => {
    if (!state.artists.some(a => a.name.toLowerCase() === name.toLowerCase())) {
      state.artists.push({
        id: `art-imp-${Date.now()}-${i}`,
        name,
        genre: 'Spotify Import',
        releases: 0,
        latest: 'Verificar Apple Music',
        spotify: `https://open.spotify.com/search/${encodeURIComponent(name)}`
      });
    }
  });
  state.artists.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
  saveState(); closeModal(); render(); showToast(`${names.length} artista(s) processado(s).`);
}

function renderMusicas() {
  const feat = INITIAL_MUSIC_RELEASES.featured;
  const isFeatListened = state.musicListened.includes(feat.id);
  const totalArtists = Math.max(38, state.artists.length + 30);

  return `
    <section class="space-y-6">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p class="text-[11px] font-mono tracking-[0.14em] uppercase text-amberEditorial mb-1">
            ${totalArtists} ARTISTAS · 302 LANÇAMENTOS (54 NOS ÚLTIMOS 90 DIAS)
          </p>
          <h1 class="font-serif text-3xl sm:text-4xl font-bold text-textPrimary">Músicas, Bandas e Cantores</h1>
          <p class="text-xs text-textMuted font-mono mt-1">Atualizado às ${escapeHTML(state.musicUpdated)} · Fonte: iTunes / Apple Music</p>
        </div>
        <button id="refreshMusicBtn" onclick="triggerRefresh('musicas', 'refreshMusicBtn')" class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-iceBlue hover:bg-iceBlueHover text-bgDeep text-xs sm:text-sm font-semibold cursor-pointer disabled:opacity-60">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
          Atualizar lançamentos
        </button>
      </div>

      <!-- Destaque MAIS RECENTE -->
      <div class="rounded-3xl bg-gradient-to-br from-[#1d2a34] via-bgCard to-[#11181e] border border-iceBlue/30 p-5 sm:p-6">
        <p class="text-[10px] tracking-[0.2em] uppercase font-bold text-iceBlue mb-3">MAIS RECENTE</p>
        <div class="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <!-- Capa estilizada -->
          <div class="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-tr from-rose-500/80 via-fuchsia-600/80 to-iceBlue/70 shadow-lg flex items-end p-3 shrink-0 border border-white/15">
            <span class="font-serif font-bold text-white text-sm leading-none drop-shadow">PV · 2026</span>
          </div>
          <div class="space-y-2 flex-1 min-w-0">
            <h2 class="font-serif text-3xl sm:text-4xl font-bold text-textPrimary leading-none">${escapeHTML(feat.title)}</h2>
            <p class="text-base text-iceBlue font-medium">${escapeHTML(feat.artist)}</p>
            <p class="text-xs text-textMuted font-mono">${escapeHTML(feat.type)} · ${feat.tracks} faixa · ${escapeHTML(feat.date)}</p>
            <div class="flex flex-wrap items-center gap-2.5 pt-2">
              <a href="${escapeAttr(feat.appleUrl)}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-full bg-textPrimary text-bgDeep text-xs font-semibold hover:opacity-90">Ouvir no Apple Music ↗</a>
              <button onclick="toggleMusicListened('${feat.id}')" class="px-4 py-2 rounded-full text-xs font-semibold border cursor-pointer ${isFeatListened ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-bgDeep text-textSecondary border-borderSubtle hover:text-textPrimary'}">
                ${isFeatListened ? '✓ Ouvido' : 'Marcar como ouvido'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Controles de Artistas -->
      <div class="rounded-2xl bg-bgCard border border-borderSubtle p-4 flex flex-col sm:flex-row gap-2.5">
        <input id="newArtistInput" type="text" placeholder="Adicionar artista pelo nome..." class="flex-1 px-3.5 py-2 rounded-xl bg-bgDeep border border-borderSubtle text-xs text-textPrimary focus:outline-none focus:border-iceBlue" />
        <div class="flex gap-2">
          <button onclick="addArtist()" class="px-4 py-2 rounded-xl bg-iceBlue text-bgDeep text-xs font-semibold cursor-pointer">Adicionar</button>
          <button onclick="openSpotifyImportModal()" class="px-3.5 py-2 rounded-xl bg-bgDeep border border-borderSubtle text-xs font-medium text-textSecondary hover:text-iceBlue cursor-pointer">Importar do Spotify</button>
        </div>
      </div>

      <!-- Novidades dos últimos 90 dias -->
      <div class="space-y-3">
        <h2 class="text-xs uppercase tracking-[0.14em] font-semibold text-iceBlue">Novidades dos últimos 90 dias (54)</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${INITIAL_MUSIC_RELEASES.recent90.map(r => {
            const heard = state.musicListened.includes(r.id);
            return `
              <div class="rounded-2xl bg-bgCard border border-borderSubtle p-4 flex flex-col justify-between gap-3 ${heard ? 'opacity-65' : ''}">
                <div>
                  <p class="text-[11px] font-mono text-amberEditorial">${escapeHTML(r.type)} · ${escapeHTML(r.date)}</p>
                  <h3 class="text-base font-semibold text-textPrimary mt-0.5">${escapeHTML(r.title)}</h3>
                  <p class="text-xs text-textSecondary">${escapeHTML(r.artist)}</p>
                </div>
                <div class="flex items-center justify-between gap-2 pt-2 border-t border-borderSubtle/60">
                  <a href="${escapeAttr(r.appleUrl)}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-medium text-iceBlue hover:underline">Apple Music ↗</a>
                  <button onclick="toggleMusicListened('${r.id}')" class="text-[11px] font-medium text-textSecondary hover:text-textPrimary cursor-pointer">${heard ? '✓ Ouvido' : 'Marcar ouvido'}</button>
                </div>
              </div>`;
          }).join('')}
        </div>
      </div>

      <!-- Lançamentos anteriores -->
      <div class="rounded-2xl bg-bgCard border border-borderSubtle p-5 space-y-2.5">
        <h2 class="text-xs uppercase tracking-[0.14em] font-semibold text-textMuted">Lançamentos anteriores</h2>
        <div class="divide-y divide-borderSubtle/70">
          ${INITIAL_MUSIC_RELEASES.older.map(r => `
            <div class="py-2.5 flex items-center justify-between gap-3 text-xs">
              <div><span class="font-semibold text-textPrimary">${escapeHTML(r.title)}</span> <span class="text-textMuted">· ${escapeHTML(r.artist)}</span></div>
              <span class="font-mono text-textMuted shrink-0">${escapeHTML(r.type)} · ${escapeHTML(r.date)}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Artistas que você acompanha -->
      <div class="rounded-2xl bg-bgCard border border-borderSubtle p-5 space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="text-xs uppercase tracking-[0.14em] font-semibold text-iceBlue">Artistas que você acompanha (A–Z)</h2>
          <span class="text-[11px] font-mono text-textMuted">${state.artists.length} exibidos</span>
        </div>
        <div class="divide-y divide-borderSubtle/70">
          ${[...state.artists].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR')).map(a => `
            <div class="py-3 flex flex-wrap items-center justify-between gap-3">
              <div class="min-w-0">
                <p class="text-sm font-semibold text-textPrimary">${escapeHTML(a.name)} <span class="text-[11px] font-normal text-textMuted">· ${escapeHTML(a.genre)}</span></p>
                <p class="text-[11px] text-textSecondary">${a.releases} lançamentos · Último: ${escapeHTML(a.latest)}</p>
              </div>
              <div class="flex items-center gap-2">
                <a href="${escapeAttr(a.spotify)}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-full bg-bgDeep border border-borderSubtle text-[11px] font-medium text-emerald-300 hover:border-emerald-500/40">Spotify ↗</a>
                <button onclick="removeArtist('${a.id}')" class="px-2.5 py-1 rounded-full bg-bgDeep border border-borderSubtle text-[11px] text-textMuted hover:text-rose-400 cursor-pointer">Remover</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

// =========================================================================
// 10. RENDER PRINCIPAL E INICIALIZAÇÃO
// =========================================================================
function render() {
  const root = document.getElementById('appRoot');
  if (state.activeSpace === 'painel') root.innerHTML = renderPainel();
  else if (state.activeSpace === 'engenharia') root.innerHTML = renderEngenharia();
  else if (state.activeSpace === 'geo') root.innerHTML = renderGeo();
  else root.innerHTML = renderMusicas();
}

updateSpacePills();
render();
