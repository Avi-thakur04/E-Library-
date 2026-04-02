package com.elibrary.dto;

import lombok.Data;

@Data
public class AIRequest {
    private String text;
    private String command; // "summarize", "translate", "explain"
    private String targetLanguage; // for translation
}
