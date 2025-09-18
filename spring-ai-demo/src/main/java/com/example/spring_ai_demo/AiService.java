package com.example.spring_ai_demo;

import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.model.ChatResponse;
import org.springframework.ai.document.Document;
import org.springframework.ai.transformer.splitter.TextSplitter;
import org.springframework.ai.transformer.splitter.TokenTextSplitter;
import org.springframework.ai.vectorstore.SearchRequest;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Objects;

/**
 * @author Yash Patel
 * @since 9/16/25 1:28PM
 */
@Service
@Slf4j
public class AiService {

    private final ChatClient chatClient;
    private final VectorStore vectorStore;

    public AiService(ChatClient.Builder builder,
                     VectorStore vectorStore) {
        this.chatClient = builder.build();
        this.vectorStore = vectorStore;
    }

    public String generateFunction(String prompt, List<MultipartFile> files) {
        try {

            // Process and store uploaded files
            List<Document> docs = new ArrayList<>();
            // chunkSize = 200 tokens
            // minChunkSizeChars = 50 characters
            // minChunkLengthToEmbed = 50 characters
            // maxNumChunks = 1000 (arbitrary large cap)
            // keepSeparator = false
            TextSplitter splitter = new TokenTextSplitter(200, 50, 50, 1000, false);

            for (MultipartFile file : files) {
                String content = new String(file.getBytes());

                Map<String, Object> metadata = Map.of("filename", Objects.requireNonNull(file.getOriginalFilename()));
                List<Document> splitDocs = splitter.split(
                        new Document(content, metadata)
                );
                docs.addAll(splitDocs);
            }
            // Store chunks in Redis (will generate embeddings automatically)
            vectorStore.add(docs);

            // Query Redis for relevant context
            SearchRequest searchRequest = SearchRequest.builder()
                    .query(prompt)
                    .topK(5)
                    .build();
            List<Document> similarDocs = vectorStore.similaritySearch(searchRequest);

            String context = similarDocs.stream()
                    .map(Document::getText)
                    .reduce("", (a, b) -> a + "\n---\n" + b);

            String fullPrompt = """
                    You are a specialized coding assistant that generates complete, working functions.
                    Your Task:
                    Analyze and learn from the provided reference files (existing components, CSS, helper functions, etc.).
                    Generate a new function that fulfills the user's request and only return function definition.
                    Ensure the generated function seamlessly integrates with and adheres to the existing codebase shown in the reference files.
                    The generated function must be a complete, ready-to-use solution, and the language can be either React/JavaScript or Java, as specified by the user.

                    Context from project files:
                    %s

                    User Request:
                    %s

                    Rules:
                    - Return ONLY the function code (no explanations, no markdown formatting).
                    - Make sure it integrates with existing codebase.
                    """.formatted(context, prompt);

            ChatClient.CallResponseSpec responseSpec = chatClient.prompt()
                    .user(fullPrompt)
                    .call();

            ChatResponse chatResponse = responseSpec.chatResponse();
            assert chatResponse != null;
            if (chatResponse.getMetadata().getUsage() != null) {
                var usage = chatResponse.getMetadata().getUsage();
                log.info("Prompt tokens: {}", usage.getPromptTokens());
                log.info("Completion tokens: {}", usage.getCompletionTokens());
                log.info("Total tokens: {}", usage.getTotalTokens());
            }

            return chatResponse.getResults().getFirst().getOutput().getText();

        } catch (Exception e) {
            return "Error: " + e.getMessage();
        }
    }
}
