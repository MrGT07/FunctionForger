package com.example.spring_ai_demo;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

/**
 * @author Yash Patel
 * @since 9/16/25 1:29 PM
 */
@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AiController {

    private final AiService aiService;

    @PostMapping(value = "/generate", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Map<String, String>> generateFunction(
            @RequestParam("prompt") String prompt,
            @RequestPart("files") List<MultipartFile> files) {
        return ResponseEntity.ok(Map.of("result", aiService.generateFunction(prompt, files)));
    }
}
