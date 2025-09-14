# 🎀 Mary Kay - Raspadinha Digital

Uma experiência interativa de raspadinha digital desenvolvida para campanhas promocionais da Mary Kay, oferecendo prêmios exclusivos aos participantes.

## ✨ Funcionalidades

- **Raspadinha Interativa**: Interface touch-friendly que funciona tanto no desktop quanto em dispositivos móveis
- **Sistema de Prêmios Ponderado**: Controle inteligente da frequência de aparição dos prêmios
- **Design Responsivo**: Adaptação automática para diferentes tamanhos de tela
- **Integração WhatsApp**: Resgate direto de prêmios via WhatsApp com mensagem pré-formatada
- **Animações Elegantes**: Efeitos visuais suaves e confetes animados
- **Paleta Mary Kay**: Design fiel à identidade visual da marca

## 🎁 Prêmios Disponíveis

- 10% off na próxima compra
- R$10,00 de desconto em compras acima de R$100,00
- Compre 2, leve 3 batons (frequência reduzida)
- Brinde Surpresa
- Sessão VIP de cuidados com a pele gratuita
- Agendamento de auto maquiagem personalizada online/presencial

## 🚀 Como Usar

### Instalação Local

1. Clone ou baixe os arquivos do projeto
2. Navegue até a pasta do projeto
3. Inicie um servidor HTTP local:

```bash
python -m http.server 8000
```

4. Acesse `http://localhost:8000` no navegador

### Uso da Aplicação

1. **Raspe a área**: Use o mouse ou toque na tela para raspar a área cinza
2. **Revele o prêmio**: Raspe pelo menos 70% da área para revelar automaticamente
3. **Resgate**: Clique no botão "Resgatar Prêmio" para ser direcionado ao WhatsApp
4. **Contato**: A mensagem será enviada automaticamente para a consultora

## 📁 Estrutura do Projeto

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e Canvas API
- **CSS3**: Gradientes, animações e design responsivo
- **JavaScript**: Lógica interativa e manipulação do Canvas
- **Google Fonts**: Tipografia Poppins
- **WhatsApp API**: Integração para resgate de prêmios

## 🎨 Características Técnicas

### Sistema de Pesos dos Prêmios

O sistema utiliza pesos para controlar a frequência dos prêmios:

```javascript
const prizeWeights = {
    "10% off na próxima compra": 20,
    "R$10,00 de desconto em compras acima de R$100,00": 20,
    "Compre 2, leve 3 batons": 5,  // Menor frequência
    "Brinde Surpresa": 20,
    "Sessão VIP de cuidados com a pele gratuita": 20,
    "Agendamento de auto maquiagem personalizada online/presencial": 15
};
```

### Responsividade

- **Desktop**: Canvas 300x200px
- **Tablet**: Canvas 280x180px  
- **Mobile**: Canvas 250x160px

### Detecção de Raspagem

- **Limiar**: 70% da área raspada para revelar o prêmio
- **Método**: Análise de pixels transparentes no Canvas
- **Performance**: Otimizada para dispositivos móveis

## 📱 Integração WhatsApp

O sistema gera automaticamente uma URL do WhatsApp com:

- **Número**: Configurável no código (atualmente: +55 85 99771-1192)
- **Mensagem**: Pré-formatada com o prêmio ganho
- **Ação**: Abertura em nova aba/aplicativo

## 🎯 Personalização

### Alterar Prêmios

Modifique o array `prizes` em `script.js`:

```javascript
const prizes = [
    "Seu novo prêmio aqui",
    // ... outros prêmios
];
```

### Ajustar Frequência

Modifique os pesos em `prizeWeights` no `script.js`:

```javascript
const prizeWeights = {
    "Seu prêmio": 10,  // Menor número = menor frequência
};
```

### Alterar Número do WhatsApp

Modifique a variável `phoneNumber` na função `redeemPrize()`:

```javascript
const phoneNumber = '5585999999999';  // Seu número aqui
```

## 🎨 Paleta de Cores

- **Rosa Principal**: #FF69B4
- **Rosa Claro**: #FFB6C1  
- **Rosa Escuro**: #FF1493
- **Rosa Suave**: #FFC0CB
- **Branco**: #FFFFFF
- **Cinza**: #444444

## 📱 Compatibilidade

- ✅ Chrome (Desktop/Mobile)
- ✅ Firefox (Desktop/Mobile)
- ✅ Safari (Desktop/Mobile)
- ✅ Edge (Desktop/Mobile)
- ✅ Dispositivos iOS
- ✅ Dispositivos Android

## 🔧 Configurações Avançadas

### Ajustar Sensibilidade da Raspagem

Modifique o raio do "pincel" em `script.js`:

```javascript
ctx.arc(x, y, 25, 0, 2 * Math.PI);  // 25 = raio do pincel
```

### Alterar Limiar de Revelação

Modifique a porcentagem em `checkScratchProgress()`:

```javascript
if (scratchPercentage >= 70 && !scratchComplete) {  // 70% = limiar
```

## 📄 Licença

Este projeto foi desenvolvido para uso promocional de uma consultora Mary Kay. Todos os direitos reservados.

## 👥 Suporte

Para suporte técnico ou dúvidas sobre implementação, entre em contato através do WhatsApp configurado na aplicação.

---

**Desenvolvido com 💖 para Mary Kay**