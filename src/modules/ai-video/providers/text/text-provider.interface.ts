export interface GenerateTextInput {
    systemPrompt?: string;
    userPrompt: string;
    temperature?: number;
    responseFormat?: 'text' | 'json';
}
  
export interface TextProvider {
    generateText(input: GenerateTextInput): Promise<string>;
}