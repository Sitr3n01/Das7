# Das 7

**[English](README.md)** · **Português (Brasil)**

**Compartilhamento de tela e áudio para salas pequenas no Windows 11: até 15 pessoas, várias transmissões ao mesmo tempo, e a imagem vai direto entre os PCs, então o jogo ou o filme mantém os FPS e o som.**

[![Versão beta](https://img.shields.io/github/v/release/Sitr3n01/Das7?include_prereleases&sort=semver&label=beta)](https://github.com/Sitr3n01/Das7/releases)
[![Plataforma](https://img.shields.io/badge/plataforma-Windows%2011%20x64-0078D6?logo=windows)](#requisitos)
[![Estado](https://img.shields.io/badge/estado-beta-b48ead)](#limites-conhecidos)
[![Base](https://img.shields.io/badge/Rust%20%C2%B7%20Tauri%202%20%C2%B7%20WebRTC-000000?logo=rust)](#como-funciona)

<p align="center">
  <img src="docs/images/mosaico.png" width="880" alt="Uma sala do Das 7 no modo mosaico: três pessoas transmitem ao mesmo tempo, uma tela grande à esquerda e duas empilhadas à direita, cada uma com o nick de quem compartilha; a barra da sala embaixo mostra 4 pessoas, Convidar, Compartilhar tela e Foco">
  <br>
  <sub>Três transmissões ao mesmo tempo no mosaico, vistas pela quarta pessoa da sala. Fontes de teste e nicks inventados.</sub>
</p>

[**Baixar o instalador do beta 0.1.22**](https://github.com/Sitr3n01/Das7/releases/download/v0.1.22-beta/Das7-0.1.22-Instalador-x64.exe) · [Notas da versão](https://github.com/Sitr3n01/Das7/releases/tag/v0.1.22-beta) · [Enviar feedback](https://github.com/Sitr3n01/Das7/issues/new?template=feedback.yml)

**Atualização obrigatória para entrar nas salas.** A Beta 0.1.22 inclui 32 sons de piano configuráveis, proteção contra o efeito espelho na prévia e correções na troca do PIN e nos avisos de atualização.

## O problema

Assistir junto pelo Discord é uma transmissão por vez, com limite de qualidade, e quem está na chamada ouve a própria voz voltando pelo áudio compartilhado. Ferramentas no navegador perdem quadros assim que o PC fica ocupado, e a maioria dos apps de "assistir junto" só toca um link, não um jogo ou uma janela.

O Das 7 é feito para um grupo de amigos que quer ver a tela um do outro ao mesmo tempo:

- **Várias pessoas transmitem juntas.** Todo mundo vê um mosaico e pode pôr qualquer transmissão em foco, com as outras numa faixa ao lado.
- **A imagem vai de PC para PC.** Um servidor pequeno só reúne a sala; vídeo e som nunca passam por ele.
- **O Discord fica fora da transmissão.** O áudio do sistema pode deixar o Discord de fora, para ninguém da chamada ouvir a si mesmo.
- **Aguenta o PC ocupado.** Quando o jogo puxa o processador ou a placa de vídeo, a transmissão reduz só o necessário e diz o motivo, em vez de travar.

## O que ele faz

| Área | O que você tem |
|---|---|
| **Salas** | Escolha um nick uma vez e crie uma sala com um clique ou entre com um PIN ou link de convite. **Minhas salas**, na tela inicial, abre uma sala já usada com um clique. Até 15 pessoas por sala |
| **Compartilhar** | Uma janela ou a tela inteira, com ou sem o som. Uma prévia mostra exatamente o que vai sair antes de confirmar. Pausar, parar, e a transmissão volta sozinha depois de uma queda curta |
| **Assistir** | Mosaico com todas as transmissões, foco em uma com as outras ao lado, tela cheia, Picture-in-Picture e volume por transmissão |
| **Áudio** | O som da própria fonte ou o sistema inteiro, exceto o Das 7, com **Separar o Discord** para quem está na sua chamada não se ouvir |
| **Qualidade** | Bitrate automático que busca 20 Mbps ou mais e recua quando a conexão não aguenta. Na primeira vez, o app conhece o PC e sugere o melhor codec para a sua placa de vídeo |
| **Administração** | Quem cria a sala pode trocar o PIN, expulsar alguém (e trocar o PIN para a pessoa não voltar) e recuperar a administração com um código de uso único |
| **Sons de feedback** | Em Preferências, ouça as 32 prévias, ligue ou desligue cada aviso e ajuste o volume dos efeitos. O Das 7 não envia esses sons para a sala. |
| **Atualizações** | O app instalado mostra as novidades antes do download. Depois do seu aceite, confere a assinatura e espera você sair da sala para instalar. Em Preferências, você pode rever as atualizações opcionais adiadas |

## Telas

| Início | Foco |
|---|---|
| ![A tela inicial: "Olá, Lumi", um campo para colar o convite ou digitar o PIN, o botão Criar sala nova e "Beta 0.1.21" no canto, ao lado da arte promocional](docs/images/entrada.png) | ![Modo foco: uma transmissão ocupa a janela e as outras duas aparecem em miniatura no canto inferior direito, com a barra da sala embaixo](docs/images/foco.png) |
| **Pessoas na sala** | **Expulsar alguém** |
| ![A janela Pessoas na sala: quatro pessoas, ao vivo ou na sala, com conexão direta e o botão Expulsar ao lado de cada uma, além de Convidar amigos e Administração da sala](docs/images/pessoas.png) | ![A janela Expulsar da sala: a pessoa sai agora e os convites que ela criou deixam de valer, com a opção de trocar também o PIN da sala para ela não voltar](docs/images/expulsar.png) |

<details>
<summary>Preferências</summary>
<br>
<img src="docs/images/preferencias.png" width="600" alt="Preferências: aparência, escala da interface, qualidade recebida, miniaturas em foco e volume geral, e a seção Das 7 Beta 0.1.21 com os botões Histórico de versões e Enviar feedback">
<br>
<sub>Preferências, com a seção do beta: histórico de versões e feedback.</sub>
</details>

<sub>Todas as telas vêm da interface 0.1.21 com um servidor local de teste, fontes de teste e nicks inventados. De onde vem cada imagem: [docs/images](docs/images/README.md).</sub>

## Resultados em resumo

Desempenho medido no PC de desenvolvimento (Ryzen 7 7700X, Radeon RX 9070 XT) na avaliação anterior. Os resultados dos testes estão separados por versão.

| Medida | Resultado |
|---|---|
| Transmissão com o processador em 100% | **60 FPS** para uma pessoa (antes caía para 15 FPS em cerca de 25 s) e **55 a 60 FPS** para duas, com o maior intervalo entre quadros em 44 ms (antes travava por 390 a 480 ms) |
| Placa de vídeo no limite | A captura mantém **59 FPS**, com intervalos de até 68 ms (antes, 44 FPS com intervalos de até 201 ms). Limitar o jogo a 60 FPS libera o codificador, e a transmissão volta aos 60 FPS |
| Recepção | Um PC recebe **2, 4, 9 e 14** transmissões ao mesmo tempo na suíte de WebRTC |
| Alguém expulso da sala | O vídeo para de chegar em menos de **2 s**, medido no tráfego da rede, mesmo com um app adulterado que nunca fecha as conexões. Os outros continuam assistindo |
| Servidor fora do ar | As transmissões continuam por 2 minutos; depois o envio pausa até o servidor confirmar quem está na sala |
| Testes da 0.1.22 | Mídia, salas e WebRTC 73/73, interface, privacidade e segurança 29/29, atualizações 10/10. O teste local de áudio no Windows não detectou o aviso de nova transmissão nas quatro formas de captura |
| Suítes de teste da 0.1.21 | Servidor 8/8 no Windows e no Linux, desktop 20/20, mídia 60/60, salas e WebRTC 10/10, interface, privacidade e segurança 24/24 |

## Como funciona

```mermaid
flowchart LR
    A["Seu PC<br/>Das 7"] -- "nick, PIN ou convite,<br/>quem está na sala" --> S["Servidor do Das 7<br/>só as salas"]
    B["PC de um amigo<br/>Das 7"] -- "o mesmo" --> S
    A <== "vídeo e áudio, criptografados,<br/>direto entre os PCs" ==> B
```

O servidor confere o PIN ou o convite, guarda a lista de quem está em cada sala e repassa a combinação da conexão entre os PCs. Ele nunca recebe vídeo nem som. O WebRTC criptografa a mídia entre cada par de PCs (DTLS-SRTP). Como é o servidor que repassa essa combinação, ainda é preciso confiar que ele não a altera; um código de segurança opcional, para comparar com um amigo, está planejado.

## Privacidade

| O quê | Para onde vai |
|---|---|
| Seu nick e a sala em que você entra | O servidor do Das 7 |
| Versão do app ao criar uma sala ou entrar | O servidor oficial do Das 7 verifica a compatibilidade |
| Sua tela e seu som | Só para quem está na sala, direto do seu PC |
| Seu endereço IP | As outras pessoas da sala podem vê-lo, porque a conexão é direta. O app avisa antes de você entrar |
| Registros e diagnóstico | Ficam no seu PC. Os registros básicos vencem em 7 dias. O diagnóstico avançado é opcional, dura 30 minutos e os detalhes vencem em 24 horas. Nada é enviado automaticamente |
| PINs, convites e chaves de administração | No cofre de credenciais do Windows (DPAPI) da sua conta |

O app só captura o que você escolhe e confirma. Ninguém da sala consegue iniciar uma captura no seu PC, e a galeria de escolha se esconde da captura e pula janelas protegidas.

## Requisitos

- Windows 11 x64 com o WebView2 (já vem na maioria dos PCs).
- Uma rede que permita conexão direta entre os PCs. Veja os [limites conhecidos](#limites-conhecidos).

## Instalar e atualizar

1. Baixe o instalador da [versão beta mais recente](https://github.com/Sitr3n01/Das7/releases) e confira o SHA-256 com o `SHA256SUMS.txt` da mesma versão.
2. O Windows pode avisar que o editor é desconhecido: o instalador ainda não tem certificado Authenticode. Se não puder confirmar de onde veio o arquivo, pare.
3. Abra o Das 7, escolha um nick e clique em **Criar sala nova**. Guarde o código de recuperação em privado. Mande o PIN ou um convite para os amigos.

**Já instalou a 0.1.21?** Saia da sala. Clique com o botão direito no ícone do Das 7 na bandeja do Windows e escolha **Buscar atualização → Atualizar e reiniciar**. Se o aviso não aparecer, feche o app e use o instalador da nova Beta na mesma conta do Windows, sem desinstalar a versão anterior.

## Limites conhecidos

- **Redes restritivas.** Ainda não há servidor de retransmissão. Em redes que bloqueiam conexão direta, as pessoas aparecem na sala, mas o vídeo não abre.
- **O servidor é experimental** e pode sair do ar. O app avisa, mantém as transmissões por 2 minutos e reconecta sozinho.
- **Instalador sem assinatura.** Ao baixar manualmente, espere o aviso do SmartScreen. As atualizações dentro do app conferem a própria assinatura.
- **Só para Windows,** em português.

## Feedback

Use [**Enviar feedback**](https://github.com/Sitr3n01/Das7/issues/new?template=feedback.yml), também em **Preferências → Enviar feedback**. Conte o que tentou, o que esperava e o que aconteceu. As issues são públicas: não inclua PIN, convites, códigos de recuperação, IPs, nomes pessoais nem capturas com conteúdo privado.

## Sobre este repositório

Este repositório guarda as versões públicas, os canais de atualização e o feedback do Das 7. O código-fonte não é publicado aqui.

| Branch | Conteúdo |
|---|---|
| `beta` | Esta página e o manifesto de atualização do beta |

A arte da tela inicial é material de divulgação de *Honkai: Star Rail*, © miHoYo. O Das 7 é um projeto de fã, gratuito e sem vínculo com a miHoYo ou a HoYoverse.
