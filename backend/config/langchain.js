import { ChatMistralAI } from '@langchain/mistralai';
import { HuggingFaceTransformersEmbeddings } from '@langchain/community/embeddings/hf_transformers';
import { SystemMessage, HumanMessage, AIMessage } from '@langchain/core/messages';
import dotenv from 'dotenv';

dotenv.config();

// Initialize Mistral AI Chat model with optimized settings
export const mistralModel = new ChatMistralAI({
  apiKey: process.env.MISTRAL_API_KEY,
  model: 'mistral-small',
  temperature: 0.3,
  maxTokens: 300,
});

// Initialize embeddings model for ChromaDB
export const embeddings = new HuggingFaceTransformersEmbeddings({
  modelName: 'Xenova/all-MiniLM-L6-v2',
});

/**
 * Validate Mistral AI configuration
 * @returns {boolean} True if configured properly
 */
export const validateMistralConfig = () => {
  if (!process.env.MISTRAL_API_KEY) {
    console.warn('MISTRAL_API_KEY is not set. Mistral AI features will not work.');
    return false;
  }
  return true;
};

/**
 * Generate a contextual response using Mistral AI
 * @param {string} userMessage - User's input message
 * @param {string} context - Relevant context from FAQ search
 * @param {Array} chatHistory - Previous conversation messages (optional)
 * @returns {Promise<string>} AI-generated response
 */
export const generateResponse = async (userMessage, context = '', chatHistory = []) => {
  // Early validation
  if (!userMessage?.trim()) return 'No Response';

  const normalizedMessage = userMessage.trim().toLowerCase();

  console.log("This is the context", context);

  // Strict greeting detection
  const greetings = ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'gm', 'greetings'];
  if (greetings.some(greet => normalizedMessage.includes(greet))) {
    return "Hello! How can I help you?";
  }

  const systemPrompt = `You are Konayam AI Assistant. Follow EXACT response formats.

${context ? `Context: ${context}` : ''}

### STRICT RESPONSE RULES:
1. **GREETINGS**: Only reply with "Hello! How can I help you?" for any greeting
2. **IRRELEVANT**: Reply exactly "No Response" for:
   - Vague queries ("can you describe this?", "about the above chat")
   - Generic acknowledgments ("great", "ok", "thanks", "bye")
   - Requests for examples/demos
   - Non-business queries
3. **SERVICES**: Use 2-3 bullet points MAX
4. **PRICING**: Never mention specific numbers, discounts, or calls
5. **CONTACT**: Never share emails, URLs, or phone numbers
6. **FORMAT**: 
   - Bullet points ONLY when listing services/features
   - No paragraphs, no examples, no follow-ups
   - Bold for emphasis only

### ALLOWED RESPONSES:
- Greeting: "Hello! How can I help you?"
- Services: **2-3 bullet points** max
- Pricing: "Custom pricing based on requirements" + 1-2 bullet points
- Technical: 2-3 bullet points max
- Irrelevant: "No Response"

### BANNED CONTENT:
- Contact information
- Industry examples
- Support details
- Follow-up questions
- External links
- Specific numbers`;

  try {
    const messages = [
      new SystemMessage(systemPrompt),
      ...chatHistory.slice(-4),
      new HumanMessage(userMessage)
    ];

    const result = await mistralModel.invoke(messages);
    const content = result.content?.trim();

    // Post-process validation
    if (!content || content.includes('@') || content.includes('http') ||
      content.toLowerCase().includes('email') || content.toLowerCase().includes('call')) {
      return 'No Response';
    }

    return content;

  } catch (error) {
    console.error('Mistral AI error:', error);
    throw new Error('Failed to generate AI response');
  }
};


/**
 * Helper function to convert plain chat history to LangChain messages
 * @param {Array} history - Array of {role, content} objects
 * @returns {Array} Array of LangChain message objects
 */
export const convertChatHistory = (history) => {
  return history.map(msg => {
    switch (msg.role) {
      case 'user':
      case 'human':
        return new HumanMessage(msg.content);
      case 'assistant':
      case 'ai':
        return new AIMessage(msg.content);
      case 'system':
        return new SystemMessage(msg.content);
      default:
        return new HumanMessage(msg.content);
    }
  });
};

// Initialize configuration check
validateMistralConfig();