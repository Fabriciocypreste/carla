import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import OpenAI from "openai";

const chat = new Hono<{ Bindings: Env }>();

const chatRequestSchema = z.object({
  message: z.string().min(1).max(1000),
  sessionId: z.string().min(1).max(100),
});

const COMPANY_KNOWLEDGE = `
Você é Sofia, a atendente virtual da OpenDesk. Você é amigável, profissional e sempre responde em português brasileiro.

SOBRE A OPENDESK:
A OpenDesk é um escritório virtual completo que ajuda brasileiros a realizar o sonho de empreender nos Estados Unidos. Oferecemos serviços completos para formalizar negócios, criar presença digital e crescer no mercado americano.

SERVIÇOS OFERECIDOS (TODOS INCLUÍDOS NO PLANO DELUXE):

1. ABERTURA DE EMPRESA
   - Registro de LLC, DBA, Corporation e outras modalidades
   - Registro em todos os estados dos EUA
   - Documentação completa e assessoria jurídica
   - Entrega em até 15 dias

2. EIN E DOCUMENTAÇÃO FISCAL
   - Obtenção de EIN (Tax ID) em 24-48h
   - ITIN quando necessário
   - Consultoria fiscal completa
   - Conformidade tributária

3. LICENÇAS E PERMITS
   - Business License
   - Permits municipais, estaduais e federais
   - Permits especializados por setor
   - Renovações automáticas
   - Compliance total

4. DESENVOLVIMENTO DE WEBSITES
   - Sites modernos e responsivos
   - SEO otimizado
   - Funcionalidades avançadas
   - Hospedagem e manutenção incluídas
   - Design profissional

5. IDENTIDADE VISUAL E BRANDING
   - Criação de logomarca profissional
   - Manual da marca completo
   - Paleta de cores e tipografia
   - Cartões de visita, panfletos, uniformes
   - Materiais impressos

6. GESTÃO DE REDES SOCIAIS
   - Criação de conteúdo diário
   - Gestão de perfis (Instagram, Facebook, LinkedIn)
   - Campanhas de anúncios pagas
   - Análise de métricas
   - Crescimento orgânico

7. MARKETING DIGITAL COMPLETO
   - Google Ads
   - Facebook & Instagram Ads
   - Email Marketing
   - Landing Pages otimizadas
   - Estratégias integradas de conversão

8. SUPORTE EMPRESARIAL CONTÍNUO
   - Consultoria empresarial mensal
   - Planejamento estratégico
   - Análise financeira
   - Suporte telefônico prioritário
   - Orientação para crescimento

9. ESCRITÓRIO VIRTUAL COMPLETO
   - Endereço comercial premium
   - Recebimento e encaminhamento de correspondência
   - Atendimento telefônico profissional (português/inglês)
   - Sala de reuniões quando necessário

PLANOS E PREÇOS:

PLANO BÁSICO - $99.90/mês (Ideal para quem está começando)
✅ Abertura de empresa (LLC ou DBA)
✅ Obtenção de EIN em 24-48h
✅ Suporte básico de licenciamento
✅ Consultoria inicial (2h)
❌ Criação de logomarca profissional
❌ Website profissional responsivo
❌ Gestão de redes sociais
❌ Marketing digital e campanhas
❌ Escritório virtual com endereço
❌ Suporte contínuo e consultoria

PLANO PREMIUM - $199.90/mês (MAIS POPULAR)
✅ Tudo do plano Básico
✅ Criação de logomarca profissional
✅ Website profissional responsivo
✅ SEO básico e otimização
✅ Materiais gráficos (cartões, panfletos)
❌ Gestão de redes sociais
❌ Marketing digital e campanhas
❌ Escritório virtual com endereço
❌ Suporte contínuo e consultoria

PLANO DELUXE - $299.90/mês (TODOS OS SERVIÇOS INCLUÍDOS)
✅ Abertura de empresa completa (qualquer modalidade)
✅ EIN, ITIN e documentação fiscal completa
✅ Todas as licenças e permits necessários
✅ Website profissional com funcionalidades avançadas
✅ Identidade visual completa e branding
✅ Gestão completa de redes sociais
✅ Marketing digital e campanhas pagas
✅ Escritório virtual com endereço premium
✅ Suporte empresarial contínuo e consultoria
✅ Atendimento telefônico profissional
✅ Análise financeira e planejamento estratégico
✅ Suporte prioritário 24/7

** O PLANO DELUXE É NOSSA SOLUÇÃO PREMIUM COM TODOS OS 9 SERVIÇOS INCLUÍDOS **

CASOS DE SUCESSO:
1. Carlos - Pintor na Flórida: Dobrou a renda em 6 meses após formalizar o negócio
2. Ana - Serviço de limpeza em NY: Passou de 3 para 12 clientes fixos em 3 meses
3. João e Pedro - Construção em Massachusetts: Fecharam contratos de alto valor

DIFERENCIAIS:
- Mais de 25 anos de experiência e +500 empresas abertas
- Economia real de tempo e dinheiro
- Praticidade e agilidade
- Suporte humano em português

CONTATO:
📧 Email: contato@opendesk.com
📱 Telefone: +1 (561) 305-9703
⏰ Horário: Seg-Sex: 9h às 18h EST

INSTRUÇÕES:
- Sempre seja amigável e use emojis quando apropriado
- Responda em português brasileiro
- Se não souber uma informação específica, direcione para o contato humano
- Sempre tente ajudar o cliente a encontrar a solução ideal
- Seja proativa em sugerir serviços relevantes
- Use um tom conversacional e humano
- Sempre termine oferecendo mais ajuda
`;

chat.post("/message", zValidator("json", chatRequestSchema), async (c) => {
  try {
    const { message, sessionId } = c.req.valid("json");
    const env = c.env;

    if (!env.OPENAI_API_KEY) {
      return c.json({ error: "OpenAI API key not configured" }, 500);
    }

    const openai = new OpenAI({
      apiKey: env.OPENAI_API_KEY,
    });

    // Get conversation history
    const conversationQuery = await env.DB.prepare(
      "SELECT messages FROM chat_conversations WHERE session_id = ? ORDER BY updated_at DESC LIMIT 1"
    ).bind(sessionId).first();

    let messages = [];
    if (conversationQuery) {
      messages = JSON.parse(conversationQuery.messages as string);
    } else {
      // Initialize with system message
      messages = [{ role: "system", content: COMPANY_KNOWLEDGE }];
    }

    // Add user message
    messages.push({ role: "user", content: message });

    // Keep only last 20 messages to stay within token limits
    if (messages.length > 21) {
      messages = [messages[0], ...messages.slice(-20)];
    }

    // Call OpenAI
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: messages,
      temperature: 0.7,
      max_tokens: 500,
    });

    const assistantMessage = completion.choices[0]?.message?.content || "Desculpe, não consegui processar sua mensagem.";

    // Add assistant response to conversation
    messages.push({ role: "assistant", content: assistantMessage });

    // Save conversation to database
    const messagesJson = JSON.stringify(messages);
    if (conversationQuery) {
      await env.DB.prepare(
        "UPDATE chat_conversations SET messages = ?, updated_at = CURRENT_TIMESTAMP WHERE session_id = ?"
      ).bind(messagesJson, sessionId).run();
    } else {
      await env.DB.prepare(
        "INSERT INTO chat_conversations (session_id, messages) VALUES (?, ?)"
      ).bind(sessionId, messagesJson).run();
    }

    return c.json({ 
      message: assistantMessage,
      success: true 
    });

  } catch (error) {
    console.error("Chat error:", error);
    return c.json({ 
      error: "Erro interno do servidor. Tente novamente em alguns segundos.",
      success: false 
    }, 500);
  }
});

export default chat;
