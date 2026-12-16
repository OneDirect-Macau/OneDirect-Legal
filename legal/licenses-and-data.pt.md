<link rel="stylesheet" href="../assets/css/style.css">

<a id="top"></a>

<p align="right">
  <a href="./licenses-and-data.en.md">English (UK)</a> ·
  <a href="./licenses-and-data.pt.md"><strong>Português</strong></a> ·
  <a href="./licenses-and-data.zh.md">繁體中文</a> ·
  <a href="../README.md">Início do Repositório</a>
</p>

<p align="center">
  <img src="../assets/readme/licenses-banner.pt.png" alt="OneDirect Licenças e Dados banner" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-1.0-0b0d10?style=flat-square" alt="Version 1.0" />
  <img src="https://img.shields.io/badge/Effective%3A-2026--12--15-1457d9?style=flat-square" alt="Effective: 2026-12-15" />
  <img src="https://img.shields.io/badge/Jurisdiction-Macau%20SAR-343a43?style=flat-square" alt="Jurisdiction: Macau SAR" />
  <img src="https://img.shields.io/badge/Governing-EN%20%26%20PT-0c3fa6?style=flat-square" alt="Governing: EN &amp; PT" />
</p>

<div class="legal-content markdown-document" markdown="1">

> **Aviso de Língua Prevalecente.** As versões inglesa (`.en.md`) e portuguesa (`.pt.md`) deste aviso constituem as versões jurídicas prevalecentes (*The English and Portuguese versions shall prevail*). A versão em chinês tradicional (`.zh.md`) é disponibilizada apenas para referência e comodidade. Em caso de ambiguidade, conflito ou divergência entre a versão em chinês tradicional e a versão inglesa ou portuguesa, prevalecem as versões inglesa e portuguesa. Subsistindo divergência entre as versões inglesa e portuguesa, prevalece a versão portuguesa em Macau, salvo se a lei imperativa ou a licença de código aberto aplicável dispuser de outro modo. Os textos oficiais ingleses das licenças nos Anexos A e B regem as respetivas licenças e não são modificados por tradução.

O presente aviso explica o limite de propriedade intelectual, o licenciamento por repositório, a atribuição de software de terceiros, a proveniência de dados de transportes públicos, as obrigações de redistribuição e o processo de resposta a reclamações aplicáveis ao OneDirect. Faz parte do Centro Jurídico e de Ajuda e deve ser lido em conjunto com os [Termos de Serviço](terms-of-service.pt.md) e com a [Política de Privacidade](privacy-policy.pt.md). O OneDirect é um projeto independente. Não é o Governo da Região Administrativa Especial de Macau, a Direcção dos Serviços para os Assuntos de Tráfego (DSAT), a TCM, a Transmac, a sociedade do metro ligeiro de Macau, a MTR, a Mapbox, a OpenStreetMap nem qualquer outro operador de transportes ou de mapas. A referência a esses nomes descreve fontes, tecnologias ou limites jurídicos e não implica aprovação, patrocínio, parceria ou qualidade oficial.

<div class="toc-box" markdown="1">
<h4>Índice Completo</h4>
<ol>
<li><a href="#pt-1">1. Âmbito, Identidade, Definições e Interpretação</a></li>
<li><a href="#pt-2">2. Titularidade de Direitos de Autor e Limites por Repositório</a></li>
<li><a href="#pt-3">3. Licença MIT para Materiais Originais do Site Jurídico</a></li>
<li><a href="#pt-4">4. Repositórios Existentes de Software e Dados Abertos do OneDirect</a></li>
<li><a href="#pt-5">5. Componentes de Aplicação, Interface e Construção de Terceiros</a></li>
<li><a href="#pt-6">6. Dependências Transitivas, Binários de Plataforma e Bibliotecas de Mapas</a></li>
<li><a href="#pt-7">7. Compatibilidade de Licenças, Avisos, SPDX e Disponibilidade de Código</a></li>
<li><a href="#pt-8">8. Atribuição de Dados da DSAT e do Serviço de Autocarros</a></li>
<li><a href="#pt-9">9. Metro Ligeiro de Macau, Serviços de Mapas e Atribuição Geoespacial</a></li>
<li><a href="#pt-10">10. Propriedade Intelectual ao Abrigo da Lei de Macau</a></li>
<li><a href="#pt-11">11. Marcas, Identidade Visual, Uso Nominativo e Reclamações</a></li>
<li><a href="#pt-12">12. Redistribuição, Modificação, Uso Comercial e Conformidade</a></li>
<li><a href="#pt-13">13. Limites de Proteção de Dados, Cibersegurança e Segurança Rodoviária</a></li>
<li><a href="#pt-14">14. Garantia, Responsabilidade, Aplicação e Correções</a></li>
<li><a href="#pt-15">15. Disposições Gerais, Lei Aplicável, Jurisdição e Língua</a></li>
</ol>
</div>

<a id="pt-1"></a>

### 1. Âmbito, Identidade, Definições e Interpretação

**1.1 Finalidade e responsabilidade do projeto.** O presente aviso registra a posição de licenciamento e atribuição do projeto independente OneDirect para a publicação Centro Jurídico e de Ajuda e para os materiais separados de software e dados abertos a que se refere. O OneDirect é um projeto de código aberto, sem conta, de navegação multimodal em Macau que abrange autocarros públicos, o metro ligeiro de Macau e ligações pedonais. Não é um serviço de informação governamental, regulador de transportes, concessionário, operador de metro ligeiro, empresa de mapas ou consultor jurídico. Este aviso é um registo público técnico e jurídico de atribuição e licenciamento; não cria uma relação de agência oficial, garantia de titularidade ou relação advogado-cliente.

**1.2 Definições.** Neste aviso:

(a) «**Materiais Originais do Site Jurídico**» designa os modelos, layouts, folhas de estilo, estruturas de navegação, scripts, ícones e textos originais preparados por contribuidores do OneDirect especificamente para este repositório independente do Centro Jurídico e de Ajuda, excluindo componentes de terceiros assinalados separadamente, dados de transportes de origem, mosaicos de mapas, nomes de serviços e marcas.

(b) «**Software OneDirect**» designa código-fonte, módulos, bibliotecas, interfaces, algoritmos, testes, esquemas e documentação originais do OneDirect distribuídos num repositório que identifica a sua própria licença, incluindo o repositório público separado OneDirect-Open-Source quando aplicável.

(c) «**Dados Abertos OneDirect**» designa a seleção, disposição, esquema, normalização, indexação, correções, geometria calculada, documentação e ficheiros JSON ou de catálogo estruturados originais preparados por contribuidores do OneDirect a partir de fontes lícitas e publicados ao abrigo da licença específica do repositório, incluindo o repositório público separado OneDirect-Open-Data quando aplicável. Não significa que o OneDirect seja proprietário dos factos oficiais de transportes subjacentes ou dos registos de origem.

(d) «**Componente de Terceiros**» designa software, dependência, binário, fonte, conjunto de ícones, renderizador de mapas, campo de dados, marca, mosaico ou outra obra pertencente ou licenciada por pessoa diferente dos contribuidores do OneDirect.

(e) «**Dados de Origem**» designam informação proveniente da DSAT, de um operador de autocarros, da sociedade do metro ligeiro de Macau, de um aviso de operador, de um fornecedor de mapas, da OpenStreetMap ou de outra fonte pública ou licenciada antes de o OneDirect a transformar ou compilar.

(f) «**Distribuição**» designa o fornecimento de uma cópia de material abrangido a outra pessoa ou sistema, incluindo publicação num repositório, pacote de site, pacote de aplicação, arquivo, imagem de contentor ou versão compilada.

(g) «**Modificação**» designa alterar, traduzir, adaptar, combinar, recalcular, gerar ou produzir uma obra derivada de material abrangido de forma que crie um ficheiro alterado ou uma nova obra, conforme a licença aplicável.

(h) «**Identificador SPDX**» designa um identificador como `MIT`, `Apache-2.0`, `MPL-2.0`, `BSD-3-Clause`, `BSD-2-Clause`, `ISC` ou `0BSD`, utilizado para descrever uma licença em formato legível por máquina.

(i) «**Dados Oficiais de Transportes de Origem**» designam factos e registos oficiais de carreiras, paragens, estações, horários, avisos de serviço, fontes de geometria ou informação semelhante publicados pela DSAT, por um operador de autocarros, pela sociedade do metro ligeiro, pela MTR ou por outra autoridade ou operador. Esses factos e registos não são código original do OneDirect, e quaisquer direitos sobre eles permanecem com os respetivos titulares, nos limites da lei aplicável.

(j) «**Catálogo Estruturado OneDirect**» designa o esquema, seleção, disposição, identificadores normalizados, indexação, correções, geometria calculada, metadados e compilação estruturada em JSON ou catálogo produzidos por contribuidores do OneDirect. É licenciado ao abrigo da licença do repositório OneDirect relevante apenas na medida em que os contribuidores tenham legitimidade para o licenciar e não transfere nem relicencia Dados Oficiais de Transportes de Origem.

(k) «**Caminho de Repositório Público**» designa o nome e localização de publicação do repositório separado efetivamente disponibilizado para acesso público, como OneDirect-Open-Data ou OneDirect-Open-Source, e não o nome de uma pasta local de desenvolvimento que não seja publicada.

**1.3 Hierarquia de documentos aplicáveis e avisos conflituantes.** Em caso de conflito, prevalece, na medida da inconsistência: (a) a lei imperativa; (b) o texto real da licença, o aviso de direitos de autor e os termos NOTICE distribuídos com a obra específica; (c) um identificador SPDX ou cabeçalho de origem que indique expressamente outra licença; (d) o `LICENSE`, manifesto ou aviso da versão do repositório; e (e) o resumo explicativo desta página. Os anexos reproduzem os textos oficiais ingleses da Licença MIT e da Apache License 2.0. A tradução de um resumo de licença não altera o texto oficial, e uma frase explicativa deste aviso não reduz uma permissão expressamente concedida pela licença aplicável.

Se um único ficheiro, pacote ou versão contiver avisos de licença, identificadores SPDX, declarações NOTICE, termos de terceiros ou uma afirmação que não possa ser reconciliada com a fonte real, o OneDirect deve suspender a redistribuição pública desse ficheiro, pacote ou versão até que a proveniência e a licença aplicável sejam verificadas por escrito. O projeto deve corrigir, remover ou substituir o material conflituante antes de retomar a distribuição; não se infere qualquer permissão da existência de um ficheiro público nem do silêncio durante o período de verificação.

**1.4 Ausência de aconselhamento jurídico e de autorização universal.** Este aviso explica o limite de licenciamento pretendido pelo projeto, mas não determina se uma utilização concreta de terceiros, produto comercial, direito sobre base de dados, segredo comercial, obrigação de privacidade, regra de consumo ou condição de serviço de mapas se aplica na jurisdição do utilizador. O distribuidor continua responsável pela sua própria análise jurídica, avisos, impacto na privacidade, segurança e conformidade, mesmo quando o código subjacente é de código aberto.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="pt-2"></a>

### 2. Titularidade de Direitos de Autor e Limites por Repositório

**2.1 Os materiais OneDirect são obras protegidas.** Os direitos de autor e direitos conexos sobre materiais originais do OneDirect — incluindo modelos e textos originais do Centro Jurídico e de Ajuda, arquitetura de software, código-fonte, lógica de encaminhamento e pesquisa, desenhos de interface, diagramas, elementos visuais, documentação e conteúdo editorial original — pertencem aos contribuidores do OneDirect ou ao terceiro titular aplicável e são protegidos, quando aplicável, pelo Regime do Direito de Autor e dos Direitos Conexos (Decreto-Lei n.º 43/99/M) e por outra legislação aplicável. A visibilidade pública de um repositório não coloca o conteúdo em domínio público, não renuncia a direitos morais e não concede direitos além da licença aplicável.

**2.2 Licenciamento por repositório.** O OneDirect está organizado em mais de um limite de publicação, e cada limite pode ter uma licença diferente. Os nomes dos repositórios públicos controlam a localização publicada; o nome de uma pasta local de desenvolvimento não substitui o repositório público real.

(a) **Centro Jurídico e de Ajuda.** Salvo indicação específica num ficheiro, os Materiais Originais do Site Jurídico neste repositório independente são licenciados ao abrigo da Licença MIT reproduzida no Anexo A e no `LICENSE` da raiz.

(b) **OneDirect-Open-Source.** O repositório público separado OneDirect-Open-Source contém ficheiros Apache License 2.0 com identificador SPDX `Apache-2.0` e o aviso «Copyright 2026 OneDirect contributors» para os pacotes de software, módulos, interfaces, testes, esquemas e documentação originais que publica. Controlam o seu próprio `LICENSE`, NOTICE, cabeçalhos de ficheiro e manifesto de versão.

(c) **OneDirect-Open-Data.** O repositório público separado OneDirect-Open-Data contém um ficheiro Apache License 2.0 para os catálogos estruturados, ficheiros JSON, seleção, normalização, indexação, correções, geometria calculada, metadados e documentação originais que os contribuidores tenham legitimidade para licenciar. Não reivindica propriedade nem relicencia Dados Oficiais de Transportes de Origem da DSAT, de um operador de autocarros, da sociedade do metro ligeiro, da MTR ou de outra fonte. Os factos e registos de origem permanecem sujeitos aos termos e direitos da fonte.

(d) **Pastas locais de trabalho.** Nomes de pastas usados durante o desenvolvimento, incluindo qualquer pasta sob uma área de trabalho privada, não são caminhos de repositórios públicos e não alteram a licença de um ficheiro. O utilizador deve verificar o nome real do repositório público, commit, etiqueta, manifesto e `LICENSE` antes da redistribuição.

(e) **Outras publicações OneDirect.** Um futuro repositório pode usar Apache-2.0, MIT, MPL-2.0 ou outra licença indicada nos seus próprios ficheiros. Uma menção nesta página não substitui a licença desse repositório.

**2.3 Exceções ao nível do ficheiro e material de terceiros.** Um ficheiro pode conter o seu próprio cabeçalho de direitos de autor, identificador SPDX, NOTICE ou atribuição de terceiros. Quando um ficheiro indica expressamente outra licença, essa licença controla-o na medida indicada. Um componente de terceiros continua regido pela sua própria licença mesmo quando é distribuído juntamente com código OneDirect. Um logótipo proprietário, credencial privada, ponto de acesso interno, mosaico de mapa, conjunto de dados pago ou marca de operador não deve ser tratado como código aberto apenas porque outros materiais na mesma pasta o são.

**2.4 Ausência de relicenciamento ou fusão automáticos.** A apresentação de componentes MIT, Apache-2.0, MPL-2.0, BSD, ISC ou proprietários numa única interface não funde os respetivos titulares, não altera os termos das licenças, não amplia as permissões de uma licença nem converte uma licença noutra. A Licença MIT não transforma um pacote Apache-2.0 em MIT, e a Apache-2.0 não transforma dados de origem da DSAT ou de operadores em Apache-2.0. Cada componente e cada direito de origem devem ser identificados na sua fonte e licença.

**2.5 Recursos não licenciados por este repositório.** A Licença MIT deste repositório não se aplica, e não deve ser apresentada como aplicável, a publicações da DSAT, horários ou marcas de operadores de autocarros, avisos do metro ligeiro, mosaicos ou serviços Mapbox, dados ou recursos de mosaicos da OpenStreetMap, serviços GitHub, conteúdos de lojas de aplicações, fontes ou ícones de terceiros, nem a qualquer material proprietário que o contribuidor não tenha legitimidade para licenciar. Uma ligação pública ou uma página livremente acessível não constitui, por si só, licença para copiar, recolher automaticamente, republicar ou utilizar comercialmente os dados.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="pt-3"></a>

### 3. Licença MIT para Materiais Originais do Site Jurídico

**3.1 A concessão.** Nos limites da Secção 2 e da licença aplicável, o OneDirect concede autorização gratuita a qualquer pessoa que obtenha uma cópia dos Materiais Originais do Site Jurídico para os utilizar sem restrições, incluindo os direitos de usar, copiar, modificar, fundir, publicar, distribuir, sublicenciar e vender cópias, sujeito às condições da Licença MIT. A autorização abrange modelos, layouts, estilos, scripts, código de navegação e textos originais identificados como parte desta publicação independente do Centro Jurídico e de Ajuda.

**3.2 Condição de atribuição.** A condição central da Licença MIT é incluir o aviso de direitos de autor e de autorização — incluindo a exclusão de garantias — em todas as cópias ou partes substanciais dos materiais abrangidos. Um distribuidor deve incluir o ficheiro `LICENSE` da raiz ou uma cópia legível equivalente, manter a linha «Copyright (c) 2026 OneDirect contributors» e assegurar que uma cópia modificada não sugira que o OneDirect a escreveu, aprovou ou subscreveu.

**3.3 Modificações permitidas e uso comercial.** É possível adaptar o site jurídico para outro idioma, alterar estilos, acrescentar secções, combiná-lo com outro site estático, alojá-lo noutro serviço ou utilizá-lo numa publicação comercial, desde que as condições MIT sejam cumpridas e nenhum direito de terceiros ou marca seja violado. A Licença MIT não obriga o contribuidor a divulgar modificações proprietárias, mas exige a conservação do aviso aplicável. Um site modificado deve identificar alterações materiais quando isso evite confusão sobre a origem ou o efeito jurídico.

**3.4 Ausência de aprovação e de licença de marca.** A Licença MIT concede permissão de direitos de autor; não autoriza o uso do nome, logótipo ou outras marcas OneDirect como identidade de um produto não relacionado nem permite que um distribuidor reclame estatuto oficial. Uma declaração factual como «baseado no Centro Jurídico e de Ajuda OneDirect, licenciado ao abrigo de MIT» é normalmente compatível com uma atribuição precisa, enquanto «Centro Jurídico Oficial OneDirect» para uma bifurcação não autorizada é enganoso. A lei imperativa e a secção autónoma sobre marcas controlam a avaliação final.

**3.5 Passos práticos de redistribuição do site.** Um fluxo de conformidade prático consiste em:

(a) conservar o ficheiro `LICENSE` deste repositório e o aviso de direitos de autor;

(b) preservar o aviso MIT no pacote de origem redistribuído, no conjunto de site acessível ou no arquivo;

(c) assinalar alterações materiais num `CHANGELOG`, nota de versão ou histórico de commits;

(d) remover ou substituir qualquer marca de terceiros, mosaico de mapa ou material de origem que o distribuidor não tenha legitimidade para redistribuir;

(e) não descrever um site modificado como publicação oficial do OneDirect ou do Governo da RAEM; e

(f) se um distribuidor a jusante alterar o conteúdo de um documento jurídico ou o aplicar a outra jurisdição, deve atualizar ou remover as declarações originais de língua prevalecente e jurisdição conforme adequado, assinalar claramente o resultado como versão modificada e indicar quem preparou a modificação. Não pode manter uma declaração de que as versões inglesa e portuguesa prevalecem, ou de que os tribunais de Macau têm jurisdição exclusiva, se essa declaração já não descrever corretamente o documento modificado. A Licença MIT permite a modificação, mas não torna o documento modificado um texto jurídico oficial do OneDirect nem transfere o nome ou as marcas OneDirect.

**3.6 Exclusões da autorização MIT.** A Licença MIT não concede direitos sobre o OneDirect Open Source Kit, OneDirect Open Data, código privado do produto, dados de operadores ou autoridades públicas, serviços de mapas ou dependências de terceiros, salvo se a respetiva licença o declarar expressamente. Esses materiais devem ser obtidos ao abrigo das respetivas licenças e avisos. O texto oficial integral da MIT consta do Anexo A.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="pt-4"></a>

### 4. Repositórios Existentes de Software e Dados Abertos do OneDirect

**4.1 Apache License 2.0 nos repositórios públicos separados.** O repositório público separado OneDirect-Open-Source e o repositório público separado OneDirect-Open-Data contêm, cada um, um ficheiro Apache License 2.0 com identificador SPDX `Apache-2.0` e aviso «Copyright 2026 OneDirect contributors» para o material que o respetivo repositório tem legitimidade para publicar ao abrigo dessa licença. O texto integral da Apache License 2.0 é reproduzido no Anexo B. A existência deste Centro Jurídico e de Ajuda não relicencia esses repositórios, não revoga a sua licença nem altera a titularidade dos direitos de autor. Os Dados Oficiais de Transportes de Origem permanecem com os respetivos titulares e não passam a ser Apache-2.0 apenas por serem normalizados ou compilados no OneDirect-Open-Data.

**4.2 Âmbito da Apache-2.0.** A Apache License 2.0 concede uma licença ampla de direitos de autor e uma licença de patentes para contribuições, sujeita aos seus termos. Permite reprodução, modificação, distribuição e uso comercial, mas exige que os distribuidores forneçam uma cópia da licença, conservem os avisos de direitos de autor, patentes, marcas e atribuição aplicáveis, assinalem ficheiros modificados e incluam qualquer conteúdo NOTICE exigido. A cláusula de cessação de patentes também é relevante: quem instaurar litígio de patentes alegando que a obra ou uma contribuição infringe uma patente pode perder a licença de patentes para a obra afetada, nos termos da licença.

**4.3 O que a Apache-2.0 não cobre.** A Apache-2.0 não concede licença de marca, não transforma dados de terceiros ou mosaicos de mapas em material Apache e não afasta a privacidade, segurança, segurança rodoviária ou legislação de consumo. O aviso «Copyright 2026 OneDirect contributors» não significa que o OneDirect seja proprietário dos horários da DSAT, dos avisos da TCM ou da Transmac, dos nomes das estações do metro ligeiro ou dos serviços Mapbox. Uma bifurcação redistribuída deve conservar a licença e os avisos, assinalar modificações e evitar apresentar-se como versão oficial do OneDirect.

**4.4 Manifestos e integridade das versões de dados abertos.** Uma versão de dados abertos deve incluir um manifesto ou README que descreva o conjunto de dados, o esquema, a versão, a cobertura, o sistema de referência de coordenadas, os checksums, as notas de origem, as limitações conhecidas e o histórico de correções. O consumidor deve verificar o checksum e ler o README antes de confiar num registo. O checksum confirma a integridade do ficheiro, mas não prova que um horário de origem está atualizado ou que o registo é uma fonte oficial.

**4.5 Correções e titularidade de origem.** O OneDirect pode normalizar identificadores, harmonizar coordenadas de paragens e estações, calcular geometria de carreiras, construir índices e publicar uma compilação corrigida. Essas transformações não transferem a titularidade da publicação de origem. Se um titular de origem identificar erro, registo desatualizado ou dados restritos, o OneDirect deve analisar o aviso de boa-fé e corrigir, substituir ou remover o registo afetado. Um pedido de correção deve ser dirigido a [legal@onedirect.com](mailto:legal@onedirect.com) com o repositório, ficheiro, versão e alteração pretendida.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="pt-5"></a>

### 5. Componentes de Aplicação, Interface e Construção de Terceiros

**5.1 Um inventário de licenças, não uma reivindicação de propriedade.** O OneDirect utiliza ou foi verificado face aos componentes de código aberto abaixo indicados. A tabela regista as versões observadas na fotografia do projeto analisada em 15 de dezembro de 2026 e identifica a família de licença indicada para o componente. As versões e dependências transitivas podem mudar entre lockfiles. O lockfile e o `LICENSE` ou `LICENSE.txt` do próprio pacote são aplicáveis a uma determinada construção.

| Componente | Versão ou versões observadas | Licença indicada | Função e nota de distribuição |
|---|---:|---|---|
| React / React DOM | 18.3.1 | MIT | Runtime de interface em módulos opcionais; conservar aviso e licença |
| lucide-react | 0.468.0 / 1.61.0 | ISC | Componentes de ícones; conservar aviso ISC |
| TypeScript | 7.0.2 | Apache-2.0 | Sistema de tipos e compilador; obrigações Apache para cópias distribuídas |
| Vite | 8.3.5 / 8.3.8 | MIT | Ferramentas de desenvolvimento e construção |
| @vitejs/plugin-react | 6.3.0 | MIT | Integração React para Vite |
| tsx | 4.23.15 | MIT | Execução de TypeScript |
| Fastify e plugins de primeira parte | 5.12.8; versões no lockfile PWA | MIT | Runtime opcional de API e middleware HTTP |
| Zod | 4.6.7 | MIT | Validação de esquemas em execução |
| Tailwind CSS | 3.4.19 | MIT | Framework de utilitários CSS no pacote PWA analisado |
| @vis.gl/react-mapbox | 8.1.3 | MIT | Envolvente React opcional para mapas |
| mapbox-gl | 3.33.0 | Licença indicada no `LICENSE.txt` do pacote | Renderizador opcional; devem observar-se a licença do pacote e as condições de serviço Mapbox |
| dotenv | 18.0.10 | BSD-2-Clause | Carregamento de configuração em ferramentas opcionais |
| playwright-core | 1.65.0 | Apache-2.0 | Automação de navegador e verificação |
| @babel/parser / @babel/types | 7.29.9 / 7.29.8 | MIT | Ferramentas de análise e transformação |
| esbuild | 0.28.2 | MIT | Motor de agrupamento e transformação |
| lightningcss | 1.33.0 | MPL-2.0 | Processamento CSS; obrigações MPL ao nível do ficheiro |
| postcss | 8.5.33 | MIT | Processamento CSS |
| rolldown | 1.2.19 | MIT | Agrupamento |
| source-map-js | 1.2.4 | BSD-3-Clause | Suporte de mapas de código-fonte |
| tinyglobby | 0.2.17 | MIT | Correspondência de ficheiros |

**5.2 Utilização dos componentes.** React e React DOM suportam interfaces opcionais; lucide-react fornece ícones; TypeScript, Vite, tsx, Babel, esbuild, Rolldown, PostCSS e Lightning CSS suportam compilação e empacotamento; Fastify e Zod suportam uma camada opcional de API; Playwright suporta verificação; e os pacotes de mapas suportam uma camada opcional de apresentação. Um componente indicado como ferramenta de construção não é necessariamente enviado ao utilizador final, mas o repositório e qualquer código-fonte ou binário redistribuído devem conservar os avisos exigidos pela sua licença.

**5.3 Construção e distribuição em execução.** Uma auditoria deve distinguir uma dependência apenas de desenvolvimento de código incorporado num pacote de navegador, binário de aplicação, imagem de servidor ou arquivo de código-fonte. Por exemplo, um compilador pode ser usado apenas durante a construção enquanto uma pequena biblioteca de execução é distribuída no pacote. O distribuidor deve inspecionar o pacote final e incluir avisos para os componentes efetivamente redistribuídos. O lockfile é o ponto de partida, não substitui a inspeção do artefacto lançado.

**5.4 Ausência de aprovação ou garantia dos autores.** Cada componente de terceiros é fornecido pelo seu autor ao abrigo da sua licença e exclusão. A inclusão de um componente não implica aprovação do OneDirect pelo autor nem do componente pelo OneDirect. Um problema de segurança ou defeito num componente deve ser comunicado ao mantenedor de origem e ao OneDirect quando afete o Serviço.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="pt-6"></a>

### 6. Dependências Transitivas, Binários de Plataforma e Bibliotecas de Mapas

**6.1 Pacotes transitivos nos lockfiles.** O projeto analisado inclui pacotes transitivos adicionais registados no `package-lock.json` pertinente. Entre outros: `csstype` 3.2.4 (MIT), `fdir` 6.5.0 (MIT), `scheduler` 0.23.2 (MIT), `undici-types` 7.24.6 (MIT), `detect-libc` 2.1.2 (Apache-2.0), `nanoid` 3.3.20 (MIT), `picocolors` 1.1.1 (ISC), `picomatch` 4.0.7 (MIT), `source-map-js` 1.2.4 (BSD-3-Clause) e binários opcionais específicos de plataforma. As versões do lockfile no momento da construção são as versões aplicáveis; um nome de licença num quadro resumo não substitui o texto real do pacote.

**6.2 MPL-2.0 e obrigações ao nível do ficheiro.** Quando `lightningcss` ou outro componente MPL-2.0 é distribuído, o distribuidor deve cumprir as regras MPL-2.0 de aviso e disponibilidade de código para os ficheiros abrangidos. A MPL-2.0 não determina que todo o código de um repositório passe a ser MPL; as obrigações ligam-se aos ficheiros abrangidos e às modificações, nos termos da licença. O distribuidor deve identificar os ficheiros MPL, conservar avisos e disponibilizar o código correspondente quando exigido.

**6.3 Avisos BSD, ISC e Apache.** BSD-2-Clause, BSD-3-Clause, ISC, 0BSD, MIT e Apache-2.0 têm termos diferentes de atribuição e aviso. Um produto que inclua `source-map-js`, `dotenv`, React, TypeScript ou outro componente deve conservar os textos de direitos de autor e exclusão aplicáveis e, para Apache-2.0, qualquer NOTICE ou declaração de ficheiro modificado exigido. Um crédito genérico de «código aberto» que omita o texto exigido pode não satisfazer a licença.

**6.4 Mapbox GL e serviços Mapbox.** O pacote `mapbox-gl` indica a sua própria licença no `LICENSE.txt`; os termos exatos desse ficheiro controlam o renderizador. Separadamente, mosaicos, estilos, geocodificação, orientação pedonal, tokens e serviços de conta Mapbox regem-se pelos termos de serviço e aviso de privacidade da Mapbox. Uma licença permissiva ou personalizada sobre um renderizador não concede acesso ilimitado a mosaicos ou APIs Mapbox, não fornece token e não afasta limites de atribuição, utilização, cache ou armazenamento. O OneDirect deve manter tokens do servidor fora dos dispositivos cliente, restringir tokens públicos quando suportado e não afirmar que a Mapbox aprova o projeto.

**6.5 Dados e serviços de mosaicos OpenStreetMap.** Os dados geográficos da OpenStreetMap estão habitualmente sujeitos à Open Database License e a requisitos de atribuição, enquanto servidores de mosaicos, estilos de renderização e serviços de geocodificação podem ter políticas próprias. O OneDirect deve apresentar a atribuição exigida pela camada aplicável e não pode reivindicar a propriedade dos dados OSM, dos mosaicos de um prestador ou de um estilo de terceiros. Um distribuidor deve verificar a origem e a atribuição exatas de cada camada que ativa.

**6.6 Binários específicos de plataforma.** Pacotes opcionais como `esbuild`, `lightningcss`, `@rolldown` ou outras dependências binárias específicas podem ser instalados apenas num determinado sistema operativo ou arquitetura. A sua presença num lockfile não significa que todos os binários sejam distribuídos em todas as versões. A auditoria de origem e de lançamento deve verificar o que é efetivamente incluído ou servido.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="pt-7"></a>

### 7. Compatibilidade de Licenças, Avisos, SPDX e Disponibilidade de Código

**7.1 Obrigações por família de licenças.** O OneDirect utiliza várias famílias de licenças, que devem ser tratadas separadamente:

(a) **MIT, ISC, BSD e 0BSD.** Estas licenças permissivas exigem geralmente a conservação de avisos de direitos de autor, autorização e exclusão. Podem permitir uso comercial e modificação, mas as cláusulas exatas devem ser reproduzidas no material distribuído.

(b) **Apache-2.0.** Exige cópia da licença, conservação de avisos, declarações de ficheiros modificados e tratamento de NOTICE, além de conter cláusulas de patentes. O texto Apache do Anexo B deve ser conservado na redistribuição de código OneDirect licenciado em Apache.

(c) **MPL-2.0.** Aplica-se ao nível do ficheiro, preserva a licença para os ficheiros abrangidos e exige disponibilidade de código e avisos para esses ficheiros. Não converte automaticamente ficheiros não relacionados numa obra combinada.

(d) **Termos de renderização e serviços de mapas.** O `LICENSE.txt` do pacote e as condições de serviço do prestador podem impor condições distintas sobre renderização, acesso a mosaicos, geocodificação, cache e atribuição.

**7.2 Ficheiros NOTICE e localização da atribuição.** Um repositório pode incluir `NOTICE`, `THIRD_PARTY_NOTICES.md`, `LICENSES_AND_OPEN_DATA` ou documento semelhante. O distribuidor deve preservar o conteúdo relevante num local razoavelmente acessível ao destinatário — como ficheiro `NOTICE`, ecrã «Sobre» ou «Licenças», arquivo de código-fonte ou documentação — conforme exigido pela licença aplicável. O importante é que o destinatário possa ler o aviso sem engenharia inversa.

**7.3 SPDX e cabeçalhos de ficheiro.** Um identificador SPDX é um resumo útil, não substitui o texto da licença quando este deve acompanhar a obra. Um cabeçalho de ficheiro pode indicar uma licença diferente da raiz do repositório. O mantenedor não deve acrescentar SPDX incompatível com a licença real do componente, e o distribuidor não deve remover um cabeçalho SPDX apenas porque o resumo do repositório menciona outra licença.

**7.4 Disponibilidade de código e artefactos de versão.** Se uma versão incluir ficheiros MPL ou outro componente que exija disponibilidade de código, deve identificar a versão, tag ou arquivo do código correspondente e disponibilizá-lo de forma prática. Um source map, pacote minificado ou ficheiro gerado não deve ocultar a obrigação de aviso ou de código. Quando o componente não exige divulgação de código, o projeto deve mesmo assim conservar a atribuição e o texto de licença aplicáveis.

**7.5 Auditoria de uma nova dependência.** Antes de acrescentar uma dependência, o mantenedor deve verificar a licença direta, dependências transitivas, binários de plataforma, cláusulas de patentes ou atribuição, segurança, manutenção e compatibilidade com a distribuição pretendida. Após uma atualização, deve atualizar o lockfile, confirmar que a licença não mudou de forma inesperada, atualizar avisos quando necessário e registar a nova versão nas notas.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="pt-8"></a>

### 8. Atribuição de Dados da DSAT e do Serviço de Autocarros

**8.1 Informação pública da DSAT.** O OneDirect pode integrar, normalizar, corrigir ou derivar informação de dados do serviço público de autocarros publicados ou disponibilizados pela Direcção dos Serviços para os Assuntos de Tráfego (DSAT). A informação pode incluir números e nomes de carreiras, sentidos, nomes e códigos de paragens, identificadores de plataforma, sequências de paragens, períodos de serviço, padrões de horários ou intervalos e geometria de carreiras. As referências aos princípios de informação pública associados aos contratos de concessão do serviço público de transporte colectivo de passageiros em autocarro descrevem a origem e o contexto de serviço público dessa informação; não fazem do OneDirect publicador, licenciado ou agente oficial da DSAT.

**8.2 Operadores de autocarros.** Informação de carreiras e operação pode dizer respeito a serviços explorados pela Sociedade de Transportes Colectivos de Macau, S.A. (TCM), pela Transmac — Transportes Urbanos de Macau, S.A.R.L. ou outro operador relevante. Nomes, logótipos, marcas de carreira e dados operacionais pertencem aos respetivos titulares. O OneDirect pode utilizar um nome para identificar uma carreira ou atribuir uma fonte, mas não deve utilizá-lo de modo que sugira patrocínio, certificação ou aprovação oficial.

**8.3 Transformações do OneDirect.** O OneDirect pode criar um registo legível por máquina selecionando campos, normalizando identificadores, harmonizando nomes de paragens, conciliando IDs de plataforma, validando relações entre carreiras e paragens, calculando geometria, indexando registos e acrescentando data e hora ou versão. Essas transformações podem gerar direitos de autor, direitos sobre bases de dados ou compilação que os contribuidores tenham legitimidade para licenciar ao abrigo da licença do repositório. Não transferem a titularidade da publicação da DSAT, de um horário de operador, de um documento de concessão ou de uma marca de terceiros.

**8.4 Ausência de estatuto oficial ou de completude garantida.** O OneDirect é integrador independente de informação de transportes, não é a DSAT nem um operador de autocarros. Não garante que a lista de carreiras esteja completa, que o nome de uma paragem seja atual, que um horário abranja todos os feriados ou serviços especiais, ou que uma plataforma seja acessível. Se existir discrepância entre o OneDirect e um aviso oficial, prevalecem o aviso oficial e o painel físico da paragem. O utilizador deve comunicar uma correção com carreira, sentido, paragem, data e fonte pública, omitindo dados pessoais.

**8.5 ETA, desvios e condições severas.** Informação de chegada em tempo real ou estimada, desvios de carreira, paragens temporárias, alterações de plataforma, medidas de ciclone, chuva intensa e controlos especiais de trânsito podem sofrer atrasos ou mudanças sem aviso. O OneDirect pode mostrar um resultado em cache, estimado, desatualizado ou indisponível. Um ETA não é promessa oficial, e uma carreira previamente descarregada não prova que o serviço funciona durante condições meteorológicas severas. O Utilizador deve consultar a DSAT, o operador relevante, anúncios oficiais, sinalização no local e instruções do pessoal.

**8.6 Ausência de relicenciamento de direitos de origem.** Os avisos de Código Aberto e Dados Abertos não pretendem licenciar material da DSAT ou de operadores além dos direitos disponíveis ao OneDirect. Se os termos de uma fonte proibirem reprodução, exigirem atribuição específica, limitarem o uso comercial ou exigirem remoção após aviso, o OneDirect deve respeitá-los. Um terceiro que pretenda republicar ou comercializar a informação de origem deve verificar os termos da fonte e a licença da versão OneDirect.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="pt-9"></a>

### 9. Metro Ligeiro de Macau, Serviços de Mapas e Atribuição Geoespacial

**9.1 Informação do metro ligeiro de Macau.** Nomes de linhas, estações, sequências, geometria, horários, estado de serviço e anúncios públicos do metro ligeiro podem dizer respeito à rede de metro ligeiro de Macau e à sociedade ou operador relevante, incluindo a Sociedade do Metro Ligeiro de Macau, S.A. e referências habitualmente apresentadas sob o nome MTR. O OneDirect não é o Operador do MLM nem emite avisos oficiais do metro ligeiro. Um registo de horário ou estação no OneDirect é uma compilação independente, sujeito a exatidão factual, atribuição e anúncios oficiais do operador.

**9.2 Renderização e serviços Mapbox.** Se uma implantação ativar Mapbox GL, estilos, mosaicos, geocodificação ou orientação pedonal Mapbox, aplicam-se os termos de conta, token, serviço, atribuição, cache, privacidade e utilização Mapbox, além da licença do pacote do renderizador. Mosaicos e conteúdo geoespacial Mapbox não devem ser redistribuídos fora do permitido por esses termos. O OneDirect não deve sugerir que a Mapbox patrocina ou aprova o projeto. O fornecedor pode receber informação técnica como endereço IP, coordenadas de mosaicos, hora e User-Agent; a Política de Privacidade explica a finalidade limitada e a conservação dessa informação.

**9.3 OpenStreetMap e dados geoespaciais abertos.** Se uma implantação usar dados, mosaicos ou outro serviço da OpenStreetMap, devem ser revistos e apresentados a Open Database License, as orientações de atribuição, a política do serviço de mosaicos e a licença do estilo aplicáveis. A comunidade OSM não é operadora do OneDirect nem o aprova. Uma geometria de carreiras ou coordenada de paragem compilada pelo OneDirect não torna os dados OpenStreetMap propriedade do OneDirect nem elimina a obrigação de atribuição.

**9.4 Não redistribuição fora dos termos do prestador.** Uma captura de ecrã ou mosaico de mapa não é automaticamente um recurso reutilizável. O distribuidor deve verificar se o prestador permite capturas, cache, mosaicos offline, mosaicos derivados, armazenamento de resultados de geocodificação ou uso comercial. A licença de código aberto do OneDirect não amplia a permissão do prestador. Se este exigir eliminação ou alteração de atribuição, o OneDirect deve atualizar a camada, versão ou aviso.

**9.5 Avisos de direitos sobre mapas e transportes.** Se um titular considerar que uma página ou repositório OneDirect utiliza um mapa, mosaico, horário, nome ou marca sem atribuição adequada ou autorização, pode enviar aviso para [legal@onedirect.com](mailto:legal@onedirect.com), identificando repositório, versão, página, obra e correção pretendida. O projeto deve analisar o aviso de boa-fé e pode corrigir atribuição, substituir a fonte, desativar a camada ou remover o material.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="pt-10"></a>

### 10. Propriedade Intelectual ao Abrigo da Lei de Macau

**10.1 Decreto-Lei n.º 43/99/M e direitos de autor.** O Regime do Direito de Autor e dos Direitos Conexos (Decreto-Lei n.º 43/99/M) protege obras literárias e artísticas originais, software, compilações e bases de dados elegíveis, bem como direitos conexos e direitos morais nos termos desse regime. O código-fonte original, lógica algorítmica, textos de interface, diagramas, textos jurídicos, documentação e compilações originais de dados do OneDirect podem beneficiar de proteção quando cumpram o critério de originalidade ou compilação aplicável. Uma licença pode conceder direitos patrimoniais, mas não renuncia automaticamente a direitos morais de atribuição, integridade ou outros reservados por lei aos autores.

**10.2 Decreto-Lei n.º 97/99/M e propriedade industrial.** O Regime Jurídico da Propriedade Industrial (Decreto-Lei n.º 97/99/M), juntamente com regras de marcas, nomes comerciais, concorrência desleal e legislação conexa, protege sinais distintivos registados e não registados, logótipos, nomes e outros interesses de propriedade industrial na medida prevista na lei. O nome, identidade visual e identificadores de produto do próprio OneDirect ficam reservados aos respetivos titulares legítimos. Nomes e marcas de terceiros permanecem com os seus titulares. Uma licença de direitos de autor sobre código não concede licença de marca.

**10.3 Software, interfaces e compilações.** O software de código aberto pode ser protegido como obra literária, e uma base de dados, seleção, arranjo ou transformação pode gerar proteção quando atinja o limiar legal. Um contribuidor não deve descrever um conjunto de dados de origem como «propriedade do OneDirect» apenas porque o normalizou ou indexou. Um distribuidor não deve remover avisos de autoria ou origem, reivindicar autoria única de uma implementação copiada nem apresentar uma compilação derivada como obra original não relacionada sem atribuição precisa.

**10.4 Nomes de terceiros e uso descritivo.** O OneDirect pode referir descritivamente DSAT, TCM, Transmac, a sociedade do metro ligeiro de Macau, MTR, Mapbox, OpenStreetMap, GitHub, Apple, Google, Android, React, Vite, TypeScript ou outros prestadores para identificar fontes, compatibilidade, segurança ou obrigações de licença. Tais referências devem ser exatas, não enganosas e limitadas à identificação. Não devem sugerir que o prestador aprovou o código, os dados, as práticas de privacidade ou o estatuto jurídico do projeto.

**10.5 Avisos de licença e autoria.** Remover um aviso de direitos de autor, texto de licença, identificador SPDX, cabeçalho de origem ou NOTICE pode violar uma licença mesmo quando o código subjacente é visível ao público. O distribuidor deve manter a atribuição exata, assinalar modificações quando exigido e evitar acrescentar uma nova reivindicação de direitos de autor que oculte a autoria original. Quando um contribuidor cedeu ou licenciou direitos, os termos escritos desse acordo controlam os direitos do contribuidor, sem prejuízo da lei aplicável.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="pt-11"></a>

### 11. Marcas, Identidade Visual, Uso Nominativo e Reclamações

**11.1 Marcas de terceiros.** Nomes, logótipos, cores, marcas de carreira, marcas de estações e nomes de produtos associados à DSAT, TCM, Transmac, MTR, sociedade do metro ligeiro de Macau, Mapbox, OpenStreetMap, GitHub, Apple, Google, Android, React, Vite, TypeScript e outros prestadores pertencem aos respetivos titulares. O OneDirect não concede licença para usar essas marcas além do permitido pelo titular ou pela lei imperativa. A menção de um nome de terceiros numa nota de origem, declaração de compatibilidade, etiqueta de carreira ou lista de licenças não é uma reivindicação de propriedade.

**11.2 Marcas OneDirect e atribuição.** O nome, logótipo, identidade visual e elementos distintivos de interface do OneDirect ficam reservados aos contribuidores e titulares legítimos do projeto. Quem redistribuir o site MIT ou um pacote Apache-2.0 pode indicar corretamente a origem do material, mas não deve usar a marca OneDirect como nome de produto não relacionado, reivindicar afiliação oficial nem alterar o logótipo para sugerir aprovação. As licenças MIT e Apache não concedem permissão de marca.

**11.3 Como apresentar uma reclamação de direitos.** Uma reclamação de direitos de autor, marca, base de dados, atribuição ou camada de mapas deve ser enviada para [legal@onedirect.com](mailto:legal@onedirect.com). Um aviso útil inclui: nome e contacto do reclamante; identificação da obra, marca ou conjunto de dados protegido; localização exata do repositório, página, versão ou ficheiro; direito invocado; fundamento factual e jurídico; declaração de convicção de boa-fé; e declaração de exatidão e autorização para agir. Não envie imagem de cartão de identidade, palavra-passe ou dados pessoais não relacionados num primeiro aviso.

**11.4 Análise e resposta.** O OneDirect deve confirmar um aviso suficientemente específico, analisar o material afetado, solicitar esclarecimentos quando necessário e adotar medidas proporcionadas. As medidas possíveis incluem corrigir atribuição, acrescentar aviso de origem, substituir marca, desativar camada de mapas, remover ficheiro de uma versão atual ou explicar por que o material está licenciado ou permitido. O OneDirect pode não controlar cópias já descarregadas, bifurcadas, indexadas ou arquivadas por terceiros, mas pode documentar a ação corretiva no repositório.

**11.5 Antes da divulgação pública.** Um litígio de direitos deve ser tratado através do contacto privado, salvo se o assunto já for público e não puder ser discutido sem revelar informação pessoal ou confidencial. Um Issue público do GitHub não é local para publicar documentos de identidade, contratos privados, contactos pessoais ou prova de licenciamento não ocultada. O projeto pode manter registo confidencial do aviso para resposta e defesa jurídica.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="pt-12"></a>

### 12. Redistribuição, Modificação, Uso Comercial e Conformidade

**12.1 Redistribuir o Centro Jurídico e de Ajuda.** Quem redistribuir o site no todo ou uma parte substancial deve incluir a Licença MIT, conservar o aviso de direitos de autor e autorização, preservar a exclusão de garantias e identificar modificações materiais. Se o site redistribuído alterar o texto jurídico ou remover um aviso específico de jurisdição, o distribuidor deve avaliar as suas próprias obrigações legais e não deve sugerir que o OneDirect aprovou a redação modificada.

**12.2 Redistribuir software ou dados Apache-2.0.** Um distribuidor de uma versão OneDirect Apache-2.0 deve fornecer uma cópia da Apache License 2.0, conservar avisos de direitos de autor, patentes, marcas, atribuição e NOTICE, assinalar ficheiros modificados e preservar quaisquer termos de patente ou contribuição exigidos. Não deve descrever uma construção modificada como versão oficial OneDirect sem autorização. A licença permite uso comercial, mas o distribuidor continua responsável por marcas, privacidade, segurança, termos de dados de transportes e legislação de consumo.

**12.3 Obrigações MPL-2.0 e de outros componentes.** Um distribuidor que inclua ficheiros MPL-2.0 deve identificar os ficheiros abrangidos, conservar avisos e disponibilizar o código correspondente nos termos da MPL-2.0. Quem incluir componentes BSD, ISC, 0BSD, Apache-2.0 ou MIT deve reproduzir os textos de licença e exclusão aplicáveis. Não se deve confiar apenas no lockfile; deve inspecionar o artefacto real e o ficheiro de avisos de terceiros.

**12.4 Produtos comerciais e bifurcações.** O uso comercial de código MIT ou Apache-2.0 é permitido nos termos da licença. O uso comercial não concede permissão para usar marca de terceiros, mosaicos de mapas, dados de transportes ou informações pessoais. Uma bifurcação comercial deve deixar claro que é independente, indicar o seu próprio contacto e apoio, preservar a atribuição e cumprir as obrigações de proteção de dados, cibersegurança e segurança rodoviária aplicáveis ao seu mercado. Não pode sugerir que a DSAT, TCM, Transmac, a sociedade do metro ligeiro de Macau, MTR, Mapbox ou OneDirect a aprova.

**12.5 Republicação de dados de transportes.** Antes de republicar uma versão OneDirect Open Data, o utilizador deve verificar a licença, manifesto, checksum, notas de origem e quaisquer termos separados de origem. Não deve acrescentar dados pessoais, credenciais de operadores, feeds em tempo real não públicos, mosaicos de mapas ou conteúdo restrito a um repositório de dados abertos. Se previr uso comercial, deve rever se a fonte pública ou de operador permite reutilização comercial e se é necessária atribuição ou licença separada.

**12.6 Lista de verificação de uma versão.** Uma versão responsável deve incluir os ficheiros de licença aplicáveis, versão e data, manifesto, avisos de direitos de autor e terceiros, checksums, resumo de dependências ou SBOM quando disponível, histórico de correções e descrição exata da cobertura. Deve remover segredos, pontos de acesso internos, dados reais de clientes, capturas privadas e cargas não públicas de transportes, além de registar limitações conhecidas que possam afetar a decisão de um consumidor.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="pt-13"></a>

### 13. Limites de Proteção de Dados, Cibersegurança e Segurança Rodoviária

**13.1 Lei n.º 8/2005 e dados abertos.** A Lei n.º 8/2005 — Lei da Protecção de Dados Pessoais aplica-se quando a informação respeita a pessoa singular identificada ou identificável. Registos de carreiras, paragens, estações, horários e geometria não devem conter nomes, telefones, números de documentos de identidade, moradas, históricos pessoais de viagem ou dados de conta. Um contribuidor que receba uma correção, captura ou relatório deve remover informação pessoal antes de a acrescentar a um conjunto de dados ou issue público. Um Issue público não pode conter dados pessoais apenas porque o projeto é de código aberto.

**13.2 Lei n.º 13/2019 e integridade.** A Lei n.º 13/2019 — Lei da Cibersegurança promove sistemas resilientes e seguros para as entidades abrangidas pelo seu âmbito. Sem declarar que o OneDirect é operador de infraestrutura crítica designado, o projeto aplica práticas coerentes com esse objetivo: TLS em percursos de rede suportados, tratamento limitado de pedidos, limitação de taxa, validação de esquemas, verificação de checksums, atualizações atómicas de catálogo, acesso de privilégio mínimo, separação de segredos e resposta tempestiva a incidentes. Estas medidas protegem a integridade dos dados abertos e a privacidade dos metadados limitados de rede.

**13.3 Lei n.º 3/2007 e segurança rodoviária.** A Lei n.º 3/2007 — Lei do Trânsito Rodoviário e as regras de trânsito conexas aplicam-se sempre que um Dispositivo é usado num veículo, numa estrada ou perto de uma passagem. Uma licença de código aberto não autoriza o Utilizador a operar o Dispositivo durante a condução, a circular de bicicleta enquanto lê uma rota, a atravessar contra um sinal ou a seguir uma instrução pedonal que conflitue com uma indicação policial ou barreira física. Um produto de navegação redistribuído deve preservar o aviso de que o OneDirect é um auxiliar de informação e não um sistema crítico de segurança.

**13.4 ETA de transportes e condições severas.** Uma estimativa de chegada de autocarro ou metro ligeiro, desvio, paragem temporária, alteração de plataforma ou suspensão relacionada com ciclone pode estar atrasada, ser estimada ou estar errada. As licenças de código aberto e dados abertos do OneDirect não transformam um ETA numa promessa oficial do operador. Um produto derivado deve apresentar a incerteza e encaminhar o Utilizador para a DSAT, o operador, anúncios oficiais e avisos no local em condições severas ou medidas especiais.

**13.5 A segurança não termina com a licença.** Uma licença concede permissão para usar ou redistribuir material; não certifica que uma dependência está livre de vulnerabilidades, que um token de mapas é seguro para exposição, que um conjunto de dados é exato ou que uma implantação cumpre a lei. O distribuidor deve acompanhar avisos de segurança, revogar credenciais expostas, verificar artefactos e evitar dados pessoais ou tokens internos num repositório aberto.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="pt-14"></a>

### 14. Garantia, Responsabilidade, Aplicação e Correções

**14.1 As licenças oferecem garantias limitadas.** A Licença MIT e a Apache License 2.0 são fornecidas «no estado em que se encontram» e incluem as suas próprias exclusões de garantia. Os componentes de terceiros são fornecidos nas respetivas licenças. Nada neste aviso aumenta uma garantia, promete disponibilidade ininterrupta, garante a exatidão dos dados de transportes ou torna o OneDirect responsável por atos independentes de terceiros.

**14.2 Ausência de garantia de titularidade ou autoridade de origem.** O OneDirect considera que o seu código original e transformações são disponibilizados nas licenças indicadas, mas não garante que todos os dados de origem, mosaicos de mapas, nomes de operadores ou componentes de terceiros estejam disponíveis para qualquer finalidade em qualquer jurisdição. O utilizador deve avaliar a origem, a licença e as condições legais da sua própria utilização. A ausência de aviso de direitos de autor numa página de origem não prova que a página pode ser reutilizada livremente.

**14.3 Limitação de responsabilidade.** Na máxima medida permitida pela lei aplicável, os contribuidores do OneDirect não são responsáveis por perdas indiretas, incidentais, especiais, consequenciais, exemplares ou punitivas decorrentes do uso, modificação ou redistribuição dos materiais, incluindo perda de dados, transportes perdidos, interrupção de negócio ou reclamações de terceiros. Nada nesta Secção exclui responsabilidade que não possa ser legalmente excluída por lei imperativa.

**14.4 Aplicação das licenças.** Um titular de direitos pode contactar o OneDirect sobre alegada violação da sua licença, aviso em falta, atribuição incorreta ou uso não autorizado. O OneDirect pode pedir a correção, o fornecimento do aviso exigido, a remoção de um componente restrito ou a cessação da distribuição infringente. O projeto pode também corrigir ou substituir material no seu repositório por precaução. Um pedido de correção não constitui admissão de responsabilidade nem renúncia aos meios de tutela do titular.

**14.5 Correções e controlo de versões.** Uma correção de atribuição, substituição de dependência, esclarecimento de licença ou remoção de material restrito deve ser registada no histórico do repositório, notas de versão ou changelog, identificando o ficheiro ou versão e a ação tomada, sem dados pessoais desnecessários. Versões antigas podem permanecer em bifurcações ou arquivos de terceiros; o OneDirect não deve prometer que apagar de um repositório atual elimina todas as cópias externas.

**14.6 Relatórios de segurança e confidencialidade.** Uma reclamação de licença é diferente de um relatório de segurança. Se um relatório contiver credencial, ponto de acesso privado ou detalhe explorável, envie-o em privado para [security@onedirect.com](mailto:security@onedirect.com). Se um relatório disser respeito à divulgação acidental de dados pessoais ou a outro problema de privacidade, envie-o em privado para [privacy@onedirect.com](mailto:privacy@onedirect.com). Não publique nenhum destes relatórios num Issue público. O OneDirect pode pedir esclarecimentos e adotar medidas protetoras durante a análise.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="pt-15"></a>

### 15. Disposições Gerais, Lei Aplicável, Jurisdição e Língua

**15.1 Relação com outros documentos OneDirect.** Este aviso, os Termos de Serviço, a Política de Privacidade e qualquer licença ou aviso separado incorporado por referência descrevem a posição de licenciamento e atribuição do projeto. Quando um componente ou repositório específico tiver a sua própria licença aplicável, essa licença rege-o. Este aviso não amplia, reduz ou substitui um direito concedido pela Licença MIT, Apache License 2.0, MPL-2.0 ou outra licença aplicável.

**15.2 Divisibilidade, ausência de renúncia e direitos de terceiros.** Se uma disposição deste aviso for declarada inválida, ilegal ou inexequível, deve ser interpretada restritivamente ou separada apenas na medida mínima necessária, mantendo-se as restantes disposições e os textos das licenças aplicáveis. A falta de aplicação de uma disposição não constitui renúncia. Este aviso não cria direitos para terceiros além dos exigidos por lei e não reduz um direito imperativo, direito moral de autor, direito de titular de dados, direito de consumidor ou poder de autoridade pública.

**15.3 Atualizações e versões.** O OneDirect pode atualizar este aviso para refletir um novo repositório, dependência, licença, fonte de dados, direito de propriedade intelectual, requisito de segurança ou desenvolvimento jurídico. A página revista indicará nova Data de Entrada em Vigor, Data da Última Atualização e número de versão. Os ficheiros de licença e manifestos de versão continuam a reger os materiais distribuídos. A atualização desta página explicativa não altera retroativamente a licença de um componente anteriormente lançado.

**15.4 Contacto.** Questões sobre licenciamento, atribuição, dados de transportes públicos, componente de terceiros, redistribuição ou reclamação de direitos devem ser enviadas para [legal@onedirect.com](mailto:legal@onedirect.com). Inclua o repositório, versão, ficheiro ou página, a licença ou direito relevante e a ação pretendida. Não envie imagens de documentos de identidade, palavras-passe, tokens de acesso ou dados pessoais desnecessários.

**15.5 Lei aplicável e jurisdição.** Sem prejuízo da lei imperativa e dos termos aplicáveis de uma licença de código aberto, este aviso rege-se pelas leis da Região Administrativa Especial de Macau, e os litígios a ele relativos submetem-se à jurisdição exclusiva dos tribunais da Região Administrativa Especial de Macau. Os anúncios oficiais de transportes, avisos de operadores e instruções de segurança no local das autoridades e operadores competentes prevalecem independentemente deste aviso para viagens e segurança reais.

**15.6 Língua prevalecente e textos canónicos das licenças.** As versões inglesa (`.en.md`) e portuguesa (`.pt.md`) deste aviso são as versões jurídicas prevalecentes. A versão em chinês tradicional (`.zh.md`) é disponibilizada apenas para referência e comodidade. Em caso de ambiguidade, conflito ou divergência entre a versão em chinês tradicional e a versão inglesa ou portuguesa, prevalecem as versões inglesa e portuguesa. Subsistindo divergência entre as versões inglesa e portuguesa, prevalece a versão portuguesa em Macau, salvo se a lei imperativa ou a licença de código aberto aplicável dispuser de outro modo. Os textos ingleses da Licença MIT e da Apache License 2.0 nos Anexos A e B controlam as respetivas licenças e não são modificados por tradução. As versões inglesa e portuguesa prevalecem sobre qualquer outra tradução (*The English and Portuguese versions shall prevail*).

<p class="back-to-top"><a href="#top">Back to top</a></p>

---

<h2 id="appendix-a">Appendix A — MIT License</h2>

The following is the complete canonical English text of the MIT License applicable to the original Legal and Help Center materials described in this notice.

```text
MIT License

Copyright (c) 2026 OneDirect contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

<p class="back-to-top"><a href="#top">Back to top</a></p>

<h2 id="appendix-b">Appendix B — Apache License 2.0</h2>

The following text is reproduced from the Apache License 2.0 terms identified in the separate OneDirect Open Source Kit and Open Data publications reviewed for this notice. The header line below reflects the Open Source publication; the Open Data publication uses the same Apache License 2.0 terms under its own publication title. This appendix does not relicense this Legal and Help Center repository, but records the terms used by those separate publications.

```text
OneDirect Open Source
Copyright 2026 OneDirect contributors
SPDX-License-Identifier: Apache-2.0

                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "{}"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright {yyyy} {name of copyright owner}

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
```

<p class="back-to-top"><a href="#top">Back to top</a></p>

</div>
