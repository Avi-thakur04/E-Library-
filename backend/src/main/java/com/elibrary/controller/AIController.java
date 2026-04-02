package com.elibrary.controller;

import com.elibrary.dto.AIRequest;
import com.elibrary.service.AIService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AIController {

    private final AIService aiService;

    @PostMapping("/process")
    public ResponseEntity<?> processText(@RequestBody AIRequest request) {
        if (request.getText() == null || request.getText().isEmpty()) {
            return ResponseEntity.badRequest().body("Text cannot be empty");
        }

        String result = aiService.processText(request.getText(), request.getCommand(), request.getTargetLanguage());
        return ResponseEntity.ok(Map.of("result", result));
    }
}
