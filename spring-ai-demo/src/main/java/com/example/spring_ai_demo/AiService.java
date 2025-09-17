package com.example.spring_ai_demo;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

/**
 * @author Yash Patel
 * @since 9/16/25 1:28PM
 */
@Service
public class AiService {

    private final ChatClient chatClient;

    public AiService(ChatClient.Builder builder) {
        chatClient = builder.build();
    }

    public String generateFunction(String prompt, List<MultipartFile> files) {
        try {
            StringBuilder fileContent = new StringBuilder();
            for (MultipartFile file : files) {
                fileContent.append("\n--- File: ").append(file.getOriginalFilename()).append(" ---\n");
                fileContent.append(new String(file.getBytes()));
            }

            String fullPrompt = """
                    You are a specialized coding assistant that generates complete, working functions.
                    Your Task:
                    Analyze and learn from the provided reference files (existing components, CSS, helper functions, etc.).
                    Generate a new function that fulfills the user's request and only return function definition.
                    Ensure the generated function seamlessly integrates with and adheres to the existing codebase shown in the reference files.
                    The generated function must be a complete, ready-to-use solution, and the language can be either React/JavaScript or Java, as specified by the user.

                    Request:
                    %s

                    Reference files:
                    %s
                    """.formatted(prompt, fileContent);

            return chatClient.prompt()
                    .user(fullPrompt)
                    .call()
                    .content();

        } catch (Exception e) {
            return "Error: " + e.getMessage();
        }
    }
}
