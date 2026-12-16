# Proposta comercial · Privé Lounge

Página da ATIVOS Tecnologia para o Privé Lounge. A proposta usa Next.js, TypeScript e exportação estática. Todo o conteúdo e os arquivos usados pela página ficam neste diretório.

## Rodar localmente

Com Node.js 22, execute os comandos abaixo na raiz deste repositório.

```bash
npm ci
npm run dev
```

A página abre em `http://localhost:3000`. Para conferir a versão de produção, execute `npm run build`. A exportação fica em `out/`.

## Publicar na Vercel

1. Importe o repositório em um projeto na Vercel e mantenha a raiz do repositório como **Root Directory**.
2. Use o preset **Next.js** e o Node.js **22.x**. Mantenha os comandos padrão de instalação e build.
3. Clique em **Deploy**. O projeto dispensa variáveis de ambiente.

[Configuração de diretório na Vercel](https://vercel.com/docs/monorepos)

## Atualizar a proposta

Os planos, preços, descontos e o pacote completo estão em `app/proposal.ts`. O conteúdo das demais seções está em `app/page.tsx`.

As imagens da proposta estão em `public/media`. A seção de entregas usa frames extraídos do vídeo `Design sem nome (1).mp4`. A marca Privé e as fontes Inter e Playfair Display vieram do mini-app do projeto. As licenças das fontes estão em `public/fonts`.

A seção de entregas usa o efeito `picture-develops` da skill Taste, com sua licença em `public/assets`.
