# Das 7 Alpha

Compartilhe uma janela ou tela com áudio e acompanhe várias transmissões na mesma sala. Este é um **Alpha experimental para Windows 11 x64**. Use conteúdo de teste e evite janelas ou conversas confidenciais.

[**Baixar o instalador 0.1.16**](https://github.com/Sitr3n01/Das7/releases/download/v0.1.16-alpha/Das7-0.1.16-Instalador-x64.exe) · [Histórico de versões](https://github.com/Sitr3n01/Das7/releases) · [Enviar feedback](https://github.com/Sitr3n01/Das7/issues/new?template=feedback.yml)

## Primeiro teste

1. Baixe o instalador da seção Releases e confira o SHA-256 com o arquivo SHA256SUMS.txt da mesma versão. O aplicativo requer WebView2. O instalador ainda não tem certificado de editor do Windows. Se não puder confirmar a origem do arquivo, interrompa a instalação.
2. Abra **Das 7 Alpha**, escolha um nick e gere um PIN para criar uma sala. Guarde o código de recuperação em privado.
3. Escolha uma janela de teste, confira a prévia e a origem de áudio, e só então confirme a transmissão. Experimente pausar, minimizar e voltar.
4. Para testar com amigos, configurem o mesmo servidor Das 7 por HTTPS em **Preferências → Avançado → Servidor da sala**. O servidor padrão é local. Não há servidor público incluído neste Alpha. Conexões diretas podem revelar o endereço IP aos participantes.

## Feedback e privacidade

Em **Preferências → Enviar feedback**, conte o que tentou fazer, o que esperava e o que aconteceu. As issues são públicas. Não inclua PIN, convites, códigos, IPs, nomes pessoais, chaves ou capturas de tela com conteúdo privado.

Os registros básicos ficam no PC por até sete dias. O diagnóstico avançado é opcional, dura 30 minutos e os detalhes vencem em 24 horas. Para gerar uma cópia, use **Preferências → Avançado → Estatísticas e diagnóstico → Revisar relatório**. Confira a prévia, escolha o destino e confirme a gravação. O aplicativo não envia a cópia. Revise-a antes de compartilhar e evite anexar arquivos em público.

**Correção do LEIA-ME incluído no instalador 0.1.16.** Se o Alpha não abrir, o resumo de emergência desta edição fica em `%LOCALAPPDATA%\com.das7.alpha\diagnosticos\ultima-falha.txt`. A pasta `com.das7.desktop` pertence a outra edição. Confira a data do resumo e não publique o arquivo em uma issue.

## Atualizações e recuperação

O Alpha consulta seu próprio canal no GitHub. Você pode adiar uma atualização. O download exige aceite e a instalação exige verificação da assinatura de atualização. A instalação e o perfil são separados do Das 7 original. Evite manter as duas edições abertas ao mesmo tempo, pois ambas usam a mesma porta local.

Se uma atualização falhar, feche o aplicativo e execute novamente o instalador da mesma versão ou de uma versão Alpha mais recente. Preserve os dados do perfil. Se já houver outra edição associada aos convites, cole o convite no campo de entrada deste Alpha.

Este repositório contém os materiais públicos de distribuição e feedback do Alpha.
