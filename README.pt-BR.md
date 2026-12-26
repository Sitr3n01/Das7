# Das 7

**[English](README.md)** · **Português (Brasil)**

**Compartilhe tela e áudio com até 15 pessoas por sala no Windows 11. Acompanhe várias transmissões ao mesmo tempo ou destaque uma delas no Cinema.**

[![Versão beta](https://img.shields.io/github/v/release/Sitr3n01/Das7?include_prereleases&sort=semver&label=beta)](https://github.com/Sitr3n01/Das7/releases)
[![Plataforma](https://img.shields.io/badge/plataforma-Windows%2011%20x64-0078D6?logo=windows)](#requisitos)
[![Estado](https://img.shields.io/badge/estado-beta-b48ead)](#limites-conhecidos)
[![Base](https://img.shields.io/badge/Rust%20%C2%B7%20Tauri%202%20%C2%B7%20WebRTC-000000?logo=rust)](#como-funciona)

<p align="center">
  <img src="docs/images/mosaico.png" width="880" alt="Mosaico com três transmissões. Uma ocupa a esquerda e duas ficam à direita. A barra na parte inferior mostra os controles da sala.">
  <br>
  <sub>Três transmissões ao mesmo tempo no mosaico, vistas pela quarta pessoa da sala. Fontes de teste e nicks inventados.</sub>
</p>

[**Windows · Baixar a Beta 0.1.23**](https://github.com/Sitr3n01/Das7/releases/download/v0.1.23-beta/Das7-0.1.23-Instalador-x64.exe) · [Notas da versão](https://github.com/Sitr3n01/Das7/releases/tag/v0.1.23-beta) · [Enviar feedback](https://github.com/Sitr3n01/Das7/issues/new?template=feedback.yml)

[**Android · Baixar o APK 0.2.0-rc.2**](https://github.com/Sitr3n01/Das7/releases/download/android-v0.2.0-rc.2/Das7-Beta-Android-0.2.0-rc.2.apk) · [Instruções e limitações](https://github.com/Sitr3n01/Das7/releases/tag/android-v0.2.0-rc.2) · [Enviar feedback](https://github.com/Sitr3n01/Das7/issues/new?template=feedback.yml)

A Beta para Android 10 ou superior (ARM64 e x86_64) funciona sem USB. Para vincular, use o QR do Das 7 Beta no PC e confira os seis dígitos nos dois aparelhos. Se você usa a rc.1, instale este APK por cima dela uma vez. A partir da rc.2, o app busca atualizações, pode baixá-las no Wi-Fi sem franquia e deixa você escolher quando instalar. O modo **Assistida pelo PC** está em testes. Recomendamos **Direta (P2P)**.

**Atualização obrigatória para o app instalado no Windows.** Na Beta 0.1.23, a tela inicial separa **Entrar com convite**, **Criar uma sala** e **Salas recentes**. Você pode terminar a sessão atual e atualizar antes de entrar na próxima sala. [Veja como atualizar](#instalar-e-atualizar).

## O que mudou na Beta 0.1.23

- **Cinema.** Um clique alterna entre foco e mosaico. Dois cliques alternam a tela cheia. A barra se oculta sem mudar o tamanho do vídeo, inclusive depois do ajuste de volume. Para reduzir o movimento, use **Preferências → Reduzir animações**.
- **Memória.** O Das 7 tenta liberar a RAM dos quadros antigos durante a captura e pede ao Windows que recupere memória ociosa ao sair da sala. Quando todas as janelas ficam ocultas, a interface passa a pedir menos memória. Com o vídeo flutuante visível, o modo normal continua ativo.
- **Vídeo e segunda tela.** Recolha as miniaturas sob o vídeo ou leve as transmissões para outro monitor. A janela de Picture-in-Picture acompanha as proporções do vídeo em foco. O painel compacto prioriza a nitidez e pode exibir menos quadros por segundo.
- **PIN e salas recentes.** Quem entrou por convite pode voltar com o novo PIN. A troca do PIN preserva o acesso de quem administra a sala. Corrigimos também o reaparecimento de salas excluídas ao atualizar o perfil.
- **Conexão.** Se um vídeo congelar, o app tenta recuperá-lo. Para tentar de novo manualmente, clique com o botão direito no vídeo e escolha **Reconectar transmissão**. Os alertas de queda de FPS usam medições seguidas da mesma conexão.
- **Novidades.** Depois que o atualizador confirmar a instalação, a lista aparece uma vez. Para consultá-la de novo, abra **Preferências → Ver novidades**.

## O que ele faz

| Área | O que você tem |
|---|---|
| **Salas** | Em **Entrar com convite**, cole um link ou digite o PIN. Para abrir uma sala, clique em **Criar uma sala** e escolha o modo de transmissão. Volte às salas salvas em **Salas recentes** |
| **Compartilhar** | Escolha uma janela ou a tela inteira, com ou sem áudio. Confira a prévia antes de começar. Você pode pausar ou encerrar a transmissão a qualquer momento |
| **Assistir** | Veja o mosaico, destaque um vídeo, abra em tela cheia ou use Picture-in-Picture. Ajuste o volume de cada transmissão |
| **Áudio** | O som da própria fonte ou o sistema inteiro, exceto o Das 7, com **Separar o Discord** para quem está na sua chamada não se ouvir |
| **Qualidade** | A taxa de bits se ajusta à conexão. Na primeira execução, o app verifica o PC e sugere um codec para a placa de vídeo |
| **Administração** | Quem cria a sala pode trocar o PIN, expulsar alguém (e trocar o PIN para a pessoa não voltar) e recuperar a administração com um código de uso único |
| **Sons de feedback** | Em Preferências, ouça as 32 prévias, ligue ou desligue cada aviso e ajuste o volume dos efeitos. O Das 7 não envia esses sons para a sala. |
| **Atualizações** | O app instalado mostra o resumo antes do download. Após sua confirmação, verifica a assinatura e espera você sair da sala para instalar |

## Telas

| Início | Foco |
|---|---|
| ![Tela inicial da Beta 0.1.21 com campo de convite ou PIN e botão para criar uma sala](docs/images/entrada.png) | ![Uma transmissão em foco e duas miniaturas no canto inferior direito](docs/images/foco.png) |
| **Pessoas na sala** | **Expulsar alguém** |
| ![Quatro participantes, estado de conexão e controles de administração](docs/images/pessoas.png) | ![Confirmação de expulsão com a opção de trocar o PIN](docs/images/expulsar.png) |

<details>
<summary>Preferências</summary>
<br>
<img src="docs/images/preferencias.png" width="600" alt="Preferências de aparência, escala, qualidade e volume na Beta 0.1.21">
<br>
<sub>Preferências com histórico de versões e envio de feedback.</sub>
</details>

<sub>Estas [imagens da Beta 0.1.21](docs/images/README.md) usam fontes de teste e nomes fictícios. A tela inicial e os controles mudaram na 0.1.23.</sub>

## Resultados em resumo

Os números de desempenho abaixo vêm de testes anteriores em um PC com Ryzen 7 7700X e Radeon RX 9070 XT. Os resultados variam com a rede, o equipamento e a carga. A tabela separa os testes por versão.

| Medida | Resultado |
|---|---|
| Transmissão com o processador em 100% | **60 FPS** para uma pessoa (antes caía para 15 FPS em cerca de 25 s) e **55 a 60 FPS** para duas, com o maior intervalo entre quadros em 44 ms (antes travava por 390 a 480 ms) |
| Placa de vídeo no limite | A captura mantém **59 FPS**, com intervalos de até 68 ms (antes, 44 FPS com intervalos de até 201 ms). Limitar o jogo a 60 FPS libera o codificador, e a transmissão volta aos 60 FPS |
| Recepção | Um PC recebe **2, 4, 9 e 14** transmissões ao mesmo tempo na suíte de WebRTC |
| Alguém expulso da sala | O vídeo para de chegar em menos de **2 s**, medido no tráfego da rede, mesmo com um app adulterado que nunca fecha as conexões. Os outros continuam assistindo |
| Servidor fora do ar | As transmissões continuam por até 2 minutos. Depois o envio pausa até o servidor confirmar quem está na sala |
| Testes da 0.1.23 | Passaram 98 testes de interface, privacidade e segurança e 10 testes do atualizador |
| Testes da 0.1.22 | Mídia, salas e WebRTC 73/73, interface, privacidade e segurança 29/29, atualizações 10/10. O teste local de áudio no Windows não detectou o aviso de nova transmissão nas quatro formas de captura |
| Suítes de teste da 0.1.21 | Servidor 8/8 no Windows e no Linux, desktop 20/20, mídia 60/60, salas e WebRTC 10/10, interface, privacidade e segurança 24/24 |

## Como funciona

O diagrama mostra o modo recomendado, **Direta (P2P)**.

```mermaid
flowchart LR
    A["Seu PC<br/>Das 7"] -- "nick, PIN ou convite,<br/>quem está na sala" --> S["Servidor do Das 7<br/>só as salas"]
    B["PC de um amigo<br/>Das 7"] -- "o mesmo" --> S
    A <== "vídeo e áudio, criptografados,<br/>direto entre os PCs" ==> B
```

O servidor confere o PIN ou o convite, mantém a lista de participantes e ajuda os PCs a estabelecer a conexão. No modo direto, a imagem e o áudio passam de um PC para o outro. O WebRTC criptografa a mídia entre os PCs com DTLS-SRTP. O estabelecimento da conexão depende da integridade das informações que o servidor repassa.

## Privacidade

| O quê | Para onde vai |
|---|---|
| Seu nick e a sala em que você entra | O servidor do Das 7 |
| Versão do app ao criar uma sala ou entrar | O servidor oficial do Das 7 verifica a compatibilidade |
| Sua tela e seu som | No modo direto, vão do seu PC para os participantes que assistem. No teste de assistência, um PC voluntário da sala pode receber e repassar vídeo do Android |
| Seu endereço IP | As outras pessoas da sala podem vê-lo, porque a conexão é direta. O app avisa antes de você entrar |
| Registros e diagnóstico | Ficam no seu PC. Os registros básicos vencem em 7 dias. O diagnóstico avançado é opcional, dura 30 minutos e os detalhes vencem em 24 horas. Nada é enviado automaticamente |
| Dados de acesso salvos neste PC | O Windows protege o cofre local com a sua conta (DPAPI) |
| Perfil e sincronização | Se você ativar a sincronização, o servidor compatível recebe os dados das salas sincronizadas e as preferências selecionadas |

O app só captura o que você escolhe e confirma. Ninguém da sala consegue iniciar uma captura no seu PC, e a galeria de escolha se esconde da captura e pula janelas protegidas.

## Requisitos

- No PC, Windows 11 x64 com o WebView2 (já vem na maioria dos PCs). No celular, Android 10 ou superior em ARM64 ou x86_64.
- Uma rede que permita conexão direta entre os PCs. Veja os [limites conhecidos](#limites-conhecidos).

## Instalar e atualizar

1. Baixe o [instalador da Beta 0.1.23](https://github.com/Sitr3n01/Das7/releases/download/v0.1.23-beta/Das7-0.1.23-Instalador-x64.exe) e confira o SHA-256 com o [SHA256SUMS.txt](https://github.com/Sitr3n01/Das7/releases/download/v0.1.23-beta/SHA256SUMS.txt) da mesma versão.
2. O Windows pode avisar que o editor é desconhecido porque o instalador ainda não tem certificado Authenticode. Se a origem ou o hash do arquivo não conferir, interrompa a instalação.
3. Abra o Das 7, escolha um nick e selecione **Criar uma sala → Direta (P2P) → Criar sala**. Guarde o código de recuperação em privado. Envie o PIN ou o convite aos amigos.

**Já instalou a Beta 0.1.22?** Saia da sala e escolha **Atualizar e reiniciar** no aviso. Você também pode abrir **Preferências → Buscar atualização**. Se a oferta já estiver disponível, escolha **Ver atualização**.

**Na Beta 0.1.21**, clique com o botão direito no ícone do Das 7 na bandeja do Windows e escolha **Buscar atualização**. Se o aviso não aparecer, feche o app e instale a nova versão por cima da anterior, com a mesma conta do Windows, para preservar suas salas e preferências.

## Limites conhecidos

- **Redes restritivas.** Quando a rede bloqueia conexões diretas, os participantes podem aparecer na sala sem receber vídeo. Recomendamos **Direta (P2P)**.
- **Servidor experimental.** Se o servidor cair, o app avisa e tenta se reconectar. As transmissões podem continuar por até dois minutos.
- **Celular e perfil.** O vínculo por QR Code exige a Beta Android e um servidor compatível. Antes de confirmar, confira se os seis dígitos coincidem nos dois aparelhos. A opção **Assistida pelo PC** para repassar vídeo do Android ainda está em testes e pode apresentar instabilidade.
- **Disponibilidade.** As Betas para Windows e Android têm interface em português. A versão Android ainda está em testes. Consulte **Preferências → Buscar atualização**. O Android pode pedir confirmação para instalar.

## Feedback

Use [**Enviar feedback**](https://github.com/Sitr3n01/Das7/issues/new?template=feedback.yml), também em **Preferências → Enviar feedback**. Conte o que tentou, o que esperava e o que aconteceu. Os relatos são públicos. Oculte PINs, convites, QR Codes, códigos de recuperação, IPs, nomes pessoais e qualquer conteúdo privado nas capturas.

## Sobre este repositório

Este repositório guarda as versões públicas, os canais de atualização e o feedback do Das 7. O código-fonte não é publicado aqui.

| Branch | Conteúdo |
|---|---|
| `beta` | Esta página e o manifesto de atualização do beta |

A arte da tela inicial é material de divulgação de *Honkai: Star Rail*, © miHoYo. O Das 7 é um projeto de fã, gratuito e sem vínculo com a miHoYo ou a HoYoverse.
