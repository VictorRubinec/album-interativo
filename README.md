# Album de Fotos Interativo - Documentação de Arquitetura

Este documento detalha a arquitetura, o fluxo de dados e a infraestrutura do projeto de Álbum de Fotos Interativo. O sistema foi projetado para ser hospedado localmente em uma infraestrutura caseira, mantendo altos padrões de segurança, isolamento e resiliência.

O objetivo do software é fornecer uma plataforma privada onde usuários autorizados possam visualizar uma galeria de fotos, ler e adicionar comentários, e interagir com as imagens para reproduzir músicas ou vídeos atrelados a elas de forma nativa.

---

## 1. Infraestrutura e Rede

O sistema roda em um servidor bare-metal dedicado (um notebook configurado como servidor headless, sem suspensão de energia) executando uma distribuição Linux (Ubuntu Server ou Debian).

Para garantir a segurança da rede local e evitar a abertura de portas no roteador (Port Forwarding), a aplicação é exposta à internet exclusivamente através de túneis criptografados.

* **Cloudflare Tunnels (`cloudflared`):** Cria uma conexão de saída do servidor local para a rede da Cloudflare. Todo o tráfego de entrada chega pelo domínio gerenciado na Cloudflare e é roteado internamente para o proxy reverso da aplicação.

## 2. Orquestração e Containers (Docker)

Toda a aplicação é isolada utilizando Docker e gerenciada via `docker-compose.yml`. A arquitetura é dividida em seis containers principais que se comunicam através de uma rede interna do Docker:

1.  **Frontend (React/Vite + Nginx):** Interface do usuário construída em React. O Nginx atua como servidor web de alta performance para entregar os arquivos estáticos e gerenciar o roteamento do lado do cliente.
2.  **Backend Core (Node.js + Express):** O núcleo da regra de negócios. Responsável por gerenciar rotas de API, sessões de usuários, upload direto de imagens/vídeos e comunicação com o banco de dados.
3.  **Microsserviço de Extração (Python + Flask):** Uma API interna dedicada exclusivamente a receber links externos (YouTube, Spotify) e utilizar a biblioteca `yt-dlp` para efetuar o download e a conversão de mídias (áudio/vídeo) para formatos web compatíveis (.mp3, .mp4), salvando-os no armazenamento local.
4.  **Banco de Dados (PostgreSQL):** Banco de dados relacional responsável por armazenar as entidades do sistema (Usuários, Fotos, Comentários) e os caminhos absolutos para os arquivos físicos armazenados no disco.
5.  **Túnel (Cloudflared):** Container dedicado a manter o daemon da Cloudflare rodando e conectado ao domínio.
6.  **CD/Atualização (Watchtower):** Serviço que monitora o repositório de imagens Docker e atualiza os containers automaticamente quando uma nova versão do código é publicada.

## 3. Fluxos de Funcionamento

### 3.1. Autenticação e Whitelist
O sistema é estritamente privado. O acesso é controlado pelo seguinte fluxo:
* O usuário realiza o login ou cadastro através do Google OAuth ou credenciais locais (gerenciado via `Passport.js`).
* O registro é salvo no banco de dados com a flag de status `pending`. O acesso às mídias permanece bloqueado.
* O Backend Node.js utiliza a biblioteca `Nodemailer` para disparar um e-mail automatizado aos administradores do sistema.
* O administrador altera o status do usuário para `approved` via interface ou banco de dados, liberando o acesso total à plataforma e aos comentários.

### 3.2. Upload e Processamento de Mídia
O fluxo de adição de novo conteúdo ocorre em múltiplas etapas para separar responsabilidades:
1.  O usuário faz o upload de uma foto e fornece um link de música (ex: YouTube/Spotify).
2.  O Node.js recebe o payload, salva o arquivo de imagem no volume local mapeado e registra a entrada inicial no PostgreSQL.
3.  O Node.js envia o link da música via requisição HTTP POST interna para o Microsserviço Python.
4.  O Microsserviço Python executa o `yt-dlp`, faz o download do áudio, processa o arquivo, salva no volume local de mídias e retorna o caminho do arquivo para o Node.js.
5.  O Node.js atualiza o registro no PostgreSQL atrelando a foto ao caminho físico da música recém-baixada.

## 4. CI/CD (Integração e Entrega Contínuas)

O fluxo de desenvolvimento e deploy é totalmente automatizado, dispensando acesso manual ao servidor para atualizações de código:
* **Versionamento:** O código é mantido em um repositório remoto (ex: GitHub).
* **Integração (GitHub Actions):** Ao realizar um `git push` na branch principal, pipelines automatizados constroem as novas imagens Docker do Frontend, Backend e Microsserviço.
* **Registro (GHCR):** As imagens construídas são publicadas no GitHub Container Registry.
* **Entrega (Watchtower):** O Watchtower, rodando no servidor local, detecta a nova imagem no GHCR, baixa a atualização e reinicia os respectivos containers de forma transparente, com tempo de inatividade quase nulo.

## 5. Persistência de Dados e Backup

Como os containers são efêmeros, todos os dados críticos são mapeados para volumes externos no sistema de arquivos do servidor host (ex: `/opt/album-app/data`).

A estratégia de prevenção de desastres (Disaster Recovery) consiste em:
* **Volumes Locais:** Diretórios segregados para banco de dados (`/db`) e arquivos estáticos (`/media/images`, `/media/audio`, `/media/videos`).
* **Rotina de Backup Automático:** Um script Shell configurado no `cron` do sistema operacional Linux é executado diariamente.
* **Dump do Banco:** O script invoca o `pg_dump` para criar um snapshot atualizado do PostgreSQL.
* **Sincronização na Nuvem:** O script utiliza a ferramenta `rclone` para realizar a sincronização delta (apenas arquivos novos ou modificados) de toda a pasta de volumes, enviando as imagens, músicas, vídeos e o dump do banco de dados para um provedor de armazenamento em nuvem (ex: Google Drive).

## 6. Estrutura de Diretórios do Repositório

```text
/
├── frontend/             # Código fonte React, Vite e configurações do Nginx
├── backend-node/         # API Express, middlewares de auth e rotas
├── backend-python/       # API Flask e scripts de integração com yt-dlp
├── infra/                # Scripts de backup (.sh) e configurações do cloudflared
├── docker-compose.yml    # Arquivo de orquestração principal
└── .github/workflows/    # Pipelines de CI/CD do GitHub Actions
```