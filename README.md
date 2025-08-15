# 📋 Gerenciador de Tarefas Kanban

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/seu-usuario)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

> Um sistema moderno e intuitivo de gerenciamento de tarefas estilo Kanban, desenvolvido com tecnologias web nativas e design responsivo.

## ✨ Características

- 🎯 **Sistema Kanban**: Organize tarefas em 3 colunas (Backlog, Em Progresso, Concluído)
- 🖱️ **Drag & Drop**: Interface intuitiva para reorganizar e mover tarefas
- 📅 **Datas de Vencimento**: Controle de prazos com indicadores visuais
- 🏷️ **Sistema de Etiquetas**: Prioridades e categorias para organização
- 💾 **Persistência Local**: Salve suas tarefas no navegador
- 📱 **Design Responsivo**: Funciona perfeitamente em desktop e mobile
- 🎨 **Interface Moderna**: Design limpo e profissional
- ⚡ **Performance**: Sem dependências externas, carregamento rápido

## 🚀 Demonstração

![Demonstração do Sistema](https://via.placeholder.com/800x400/4a90e2/ffffff?text=Gerenciador+de+Tarefas+Kanban)

> **💡 Dica**: Arraste as tarefas entre as colunas para gerenciar seu fluxo de trabalho!

## 🛠️ Tecnologias Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Layout**: CSS Grid e Flexbox para responsividade
- **Armazenamento**: LocalStorage para persistência de dados
- **Design**: CSS customizado com animações e transições
- **Fontes**: Google Fonts (Poppins)

## 📦 Instalação

### Pré-requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Servidor web local (opcional, para desenvolvimento)

### Passos para Instalação

1. **Clone o repositório**
   ```bash
   git clone https://github.com/seu-usuario/gerenciador-tarefas-kanban.git
   cd gerenciador-tarefas-kanban
   ```

2. **Abra o projeto**
   - Abra o arquivo `index.html` em seu navegador
   - Ou use um servidor local:
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Node.js
     npx serve .
     
     # PHP
     php -S localhost:8000
     ```

3. **Acesse no navegador**
   ```
   http://localhost:8000
   ```

## 🎯 Como Usar

### 1. **Adicionar Tarefas**
- Preencha o campo "Nova Tarefa"
- Defina a data de vencimento (opcional)
- Selecione a prioridade (Baixa, Normal, Importante, Urgente)
- Escolha a categoria (Trabalho ou Pessoal)
- Clique em "Adicionar ✓"

### 2. **Gerenciar o Fluxo**
- **Backlog**: Tarefas pendentes
- **Em Progresso**: Tarefas sendo executadas
- **Concluído**: Tarefas finalizadas

### 3. **Drag & Drop**
- **Arraste entre colunas**: Mova tarefas conforme o progresso
- **Reorganize**: Mude a ordem das tarefas dentro da mesma coluna
- **Visual feedback**: Efeitos visuais durante o arrasto

### 4. **Controles**
- **Selecionar ↻**: Navegue entre as tarefas
- **Retirar ✗**: Remova tarefas selecionadas
- **Gravar ○**: Salve automaticamente no navegador

## 🎨 Sistema de Etiquetas

### Prioridades
| Etiqueta | Cor | Descrição |
|----------|-----|-----------|
| 🔴 Urgente | Vermelho | Tarefas críticas |
| 🟠 Importante | Laranja | Tarefas prioritárias |
| ⚪ Normal | Cinza | Tarefas padrão |
| 🟢 Baixa | Verde | Tarefas de baixa prioridade |

### Categorias
| Etiqueta | Cor | Descrição |
|----------|-----|-----------|
| 🔵 Trabalho | Azul | Tarefas profissionais |
| 🟣 Pessoal | Roxo | Tarefas pessoais |

## 📱 Responsividade

O sistema se adapta automaticamente a diferentes tamanhos de tela:

- **Desktop (1200px+)**: Layout completo com 5 colunas no formulário
- **Tablet (768px-1199px)**: Formulário em 2 colunas
- **Mobile (768px-)**: Layout empilhado e otimizado para touch

## 🔧 Estrutura do Projeto

```
gerenciador-tarefas-kanban/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos e layout
├── js/
│   └── index.js        # Lógica e funcionalidades
├── img/
│   └── agenda-removebg-preview.png  # Logo
└── README.md           # Este arquivo
```

## 🚀 Funcionalidades Técnicas

### Drag & Drop
- Implementação nativa com HTML5 Drag and Drop API
- Suporte para touch em dispositivos móveis
- Feedback visual durante o arrasto

### Persistência de Dados
- Armazenamento local no navegador
- Estrutura JSON para dados complexos
- Salvamento automático após cada mudança

### Sistema de Datas
- Validação de datas de vencimento
- Indicadores visuais para tarefas vencidas
- Formatação inteligente (ex: "Vence hoje", "Vence em 3 dias")

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Sugestões de Melhorias
- [ ] Filtros por prioridade/categoria
- [ ] Busca de tarefas
- [ ] Exportação de dados
- [ ] Temas personalizáveis
- [ ] Notificações de prazo
- [ ] Sincronização em nuvem

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Seu Nome**
- GitHub: [@seu-usuario](https://github.com/seu-usuario)
- LinkedIn: [Seu Nome](https://linkedin.com/in/seu-perfil)
- Email: seu-email@exemplo.com

## 🙏 Agradecimentos

- [Google Fonts](https://fonts.google.com/) pela fonte Poppins
- Comunidade open source por inspiração
- Todos os usuários que testaram e deram feedback

## 📊 Estatísticas

![GitHub Stars](https://img.shields.io/github/stars/seu-usuario/gerenciador-tarefas-kanban?style=social)
![GitHub Forks](https://img.shields.io/github/forks/seu-usuario/gerenciador-tarefas-kanban?style=social)
![GitHub Issues](https://img.shields.io/github/issues/seu-usuario/gerenciador-tarefas-kanban)
![GitHub Pull Requests](https://img.shields.io/github/issues-pr/seu-usuario/gerenciador-tarefas-kanban)

---

⭐ **Se este projeto te ajudou, considere dar uma estrela!**

---

*Desenvolvido com ❤️ e ☕*
